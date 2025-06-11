import {
  AfterViewInit, ChangeDetectorRef,
  Component,
  ElementRef, EventEmitter,
  Input, OnChanges, OnDestroy,
  OnInit, Output,
  Renderer2,
  SimpleChanges,
  ViewChild
} from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {MatRow, MatRowDef, MatTable} from '@angular/material/table';
import {TableDataSource} from './table-datasource';
import { HttpClient } from "@angular/common/http";
import {Column} from "./model/column.model";
import {MatDialog} from "@angular/material/dialog";
import {SelectionModel} from "@angular/cdk/collections";
import {CdkDragDrop, moveItemInArray} from "@angular/cdk/drag-drop";
import {MatMenuTrigger} from "@angular/material/menu";
import {ColumnSorterComponent} from "./column-sorter/column-sorter.component";
import {DatePipe} from "@angular/common";
import {TableService} from "./table-service/table.service";
import {Subscription} from "rxjs";
import {drawRowTrigger} from "./animations";

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
  providers: [TableService],
  animations: [drawRowTrigger]
})
export class TableComponent implements AfterViewInit, OnInit, OnChanges, OnDestroy {
  @ViewChild(MatPaginator)
  paginator!: MatPaginator;
  @ViewChild(MatSort)
  sort!: MatSort;
  @ViewChild(MatTable)
  table!: MatTable<any>;
  @ViewChild(MatTable, {read: ElementRef})
  private matTableRef!: ElementRef;
  @ViewChild(MatMenuTrigger)
  settingMenu!: MatMenuTrigger
  @ViewChild('paggingSorter')
  paggingSorter!: ColumnSorterComponent;
  // @ViewChild('tableContainer')
  // private tableContainer!: ElementRef;

  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix: string = ''

  // выбранные записи
  @Input()
  selModel = new SelectionModel<any>(true, [], true);

  // Сохранять выбранные строки таблицы при перезагрузки.
  @Input()
  preserveSelection = false;

  /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
  @Input()
  columns: Column[] = [];
  //адрес запроса на получение данных
  @Input()
  url = 'http://localhost:3000/rows';
  //текущая страница
  @Input()
  currentPage = 0;
  //опции показа записей на странице
  @Input()
  paginatorOptions = [10, 20, 50, 200, 500];
  //текущее количество записей на странице
  @Input()
  pageSize = 50;
  //название параметра в ответе с сервера, в котором находится общее число записей в БД
  @Input()
  totalProperty = 'total'
  //название параметра в ответе где находятся данные для отображения в таблице
  @Input()
  dataProperty = 'rows'
  //Метод запроса для получения данных
  @Input()
  fetchMethod = 'post'
  //Параметры запроса для получения данных
  @Input()
  params = {}

  // Показывать заголовок колонок таблицы
  @Input()
  showHeader: boolean = true;
  //Показывать управление страницей
  @Input()
  showPaginator: boolean = true;
  //пользовательский стиль строки таблицы
  @Input()
  rowCls: string | undefined
  //пользовательский стиль строки ячейки таблицы
  @Input()
  cellCls: string | undefined
  // разрешить пользователю выбирать текст в таблице
  @Input()
  userSelectText = false

  @Input()
  data: any[] | undefined
  @Input()
  showNoDataMsg: boolean | undefined
  @Input()
  noDataMsg = 'No data';
  // show loading spinner by default we load data
  loading = true;

  //Двойной счелчек по строке
  @Output()
  dblclickTable: EventEmitter<any> = new EventEmitter<any>();

  dataSource: TableDataSource;
  displayedColumns: string[] = [];
  pressed = false;
  currentResizeIndex: number | undefined;
  startX: number = -1;
  startWidth: number = -1;
  isResizingRight: boolean = false;
  resizableMousemove!: (() => void);
  resizableMouseup!: (() => void);

  // флаг того что компонент не отправляет запросы, а оперирует только имеющимися данными
  offline = false;

  loadingSubscription?: Subscription;

  constructor(private renderer: Renderer2,
              public http: HttpClient,
              public dialog: MatDialog,
              private mainEl: ElementRef,
              public tableService: TableService,
              private cdr: ChangeDetectorRef,
  ) {
    this.dataSource = new TableDataSource(tableService);
  }


  ngOnInit(): void {
    this.tableService.fetchMethod = this.fetchMethod;
    this.tableService.url = this.url;
    this.tableService.dataProperty = this.dataProperty;
    this.tableService.totalProperty = this.totalProperty;
    // инициализируем набор столбцов для отобраджения
    this.initDisplayedColumns();

    // Если данные предоставляет пользователь, значит переходим в офлайн режим
    if (this.data) {
      this.tableService.data = this.data;
      this.offline = true;
    }

    this.loadingSubscription = this.tableService.loadingSubject.subscribe(
      value => {
        this.loading = value;
        this.cdr.detectChanges();
        if (!this.loading) {
          if (this.paginator) {
            this.paginator.length = this.tableService.total;
          }
        }
      }
    );

    if (this.sort)
      this.sort.sortChange.subscribe(
        () => this.getSortedData([...this.tableService.data]
        ));

    if (this.paginator) {
      this.paginator.page.subscribe(
        () => this.load()
      )
    } else {
      this.load()
    }
  }

  /**
   * Sort the data (client-side). If you're using server-side sorting,
   * this would be replaced by requesting the appropriate data from the server.
   */
  private getSortedData(data: any[]) {
    if (this.sort && this.sort.active && this.sort.direction !== '') {
      const sortDataIndex = this.sort.active;
      const sortedData = data.sort((a, b) => {
        const isAsc = this.sort?.direction === 'asc';
        if (!this.sort || !this.sort.active || this.tableService.data.length === 0) {
          return 0;
        }

        let colummnType: string = typeof this.tableService.data[0][this.sort.active];

        for (let column of this.columns) {
          if (column.dataIndex === sortDataIndex) {
            if (column.dateFormat) {
              colummnType = 'date'
              break;
            }
            if (column.dataType)
              colummnType = column.dataType;
            break;
          }
        }
        // console.log(sortDataIndex, colummnType);
        switch (colummnType) {
          case 'string':
            return this.compare(a[sortDataIndex], b[sortDataIndex], isAsc);
          case 'number':
            return this.compare(+a[sortDataIndex], +b[sortDataIndex], isAsc);
          case 'date':
            return this.compare(a[sortDataIndex], b[sortDataIndex], isAsc, true);
          default:
            return 0;
        }
      });
      // console.log(sortedData.map(data => data[sortDataIndex]));
      this.tableService.dataSubject.next(sortedData);
    }
  }

  compare(a: string | number, b: string | number, isAsc: boolean, isDate: boolean = false): number {
    // console.log(a, b)
    if (!isDate)
      return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
    return (new Date(a).getTime() < new Date(b).getTime() ? -1 : 1) * (isAsc ? 1 : -1);
  }

  /**
   * срабатывает когда @Input параметры были измеенны
   * @param changes
   */
  ngOnChanges(changes: SimpleChanges): void {
    // console.log('ngOnChanges data', changes);
    //если поменялись параметры запроса обновляем данные
    if (changes.hasOwnProperty('data') && changes['data'].previousValue !== undefined) {
      if (this.data)
        this.tableService.data = this.data;
      this.load();
      return;
    }

    //если поменялись параметры запроса обновляем данные
    if (changes.hasOwnProperty('params') && changes['params'].previousValue !== undefined) {
      console.log('ngOnChanges', changes);
      this.load();
      return;
    }

    //изменяем видимые столбцы таблицы
    if (changes.hasOwnProperty('columns') && changes['columns']) {
      this.columns = [...(<Column[]>changes['columns'].currentValue)];
      this.initDisplayedColumns();
    }
  }

  ngAfterViewInit(): void {
    if (this.paginator)
      this.paginator._intl.itemsPerPageLabel = '';

    this.load();
  }

  load() {
    // если мы не сохраняем выбранное, то удалем выбранное из выбора
    if (!this.preserveSelection)
      this.selModel.deselect(...this.selModel.selected);

    // console.log('datasource load',this.offline)
    let paramsObject: {};
    if (this.paginator) {
      const start = this.paginator.pageIndex * this.paginator.pageSize;
      paramsObject = {
        ...this.params,
        'page': this.paginator.pageIndex + 1,
        'limit': this.paginator.pageSize,
        start
      };
    } else
      paramsObject = {...this.params};

    if (!this.offline) {
      // если онлайн режим загружаем данные из сервера
      this.tableService.loadDataFromServer(paramsObject);
    } else {
      // если офлайн режим освежаем имеющиеся данные
      this.tableService.dataSubject.next(this.tableService.data);
    }
  }

  /**
   * выделяем двойное нажатие на строку таблицы
   * @param row
   */
  onRowDblClick(row: MatRowDef<any>) {
    // console.log('onRowDblClick',row)
    this.dblclickTable.next(row);
    this.selModel.setSelection(row)
  }

  /**
   * выделяем строку при клике по ней. Если был нажат shift выдкляем облаксть записей
   * @param row
   * @param event
   */
  onRowClick(row: MatRowDef<any>, event: MouseEvent) {
    event.stopPropagation();
    event.preventDefault();
    // если ничего не выбрано. выбираем
    if (this.selModel.selected.length == 0) {
      this.selModel.setSelection(row);
    }


    // нажата CTRL додавляем к выделению
    if (event.ctrlKey) {
      if (this.selModel.isSelected(row))
        this.selModel.deselect(row);
      else
        this.selModel.select(row);
    } else {
      // если нажата SHIFT
      if (event.shiftKey) {

        // ишем начало и конец области выбделения
        const idx1 = this.tableService.data.indexOf(this.selModel.selected[0]);
        const idx2 = this.tableService.data.indexOf(row);
        const start = Math.min(idx1, idx2);
        const end = Math.max(idx1, idx2);

        if (idx2 > idx1) {
          for (let i = start; i <= end; i++) {
            this.selModel.select(this.tableService.data[i]);
          }
        } else {
          for (let i = end; i >= start; i--) {
            this.selModel.select(this.tableService.data[i]);
          }
        }
      } else {
        this.selModel.setSelection(row);
      }
    }
  }

  initDisplayedColumns() {
    this.displayedColumns = [];
    this.columns.forEach((column) => {
      if (!column.hidden)
        this.displayedColumns.push(column['dataIndex']);
    });
  }

  // setTableResize(tableWidth: number) {
  //   let totWidth = 0;
  //   this.columns.forEach((column) => {
  //     totWidth += column.width;
  //   });
  //   // console.log('tableWidth:', tableWidth, 'totWidth:', totWidth)
  //   const scale = (tableWidth - 5) / totWidth;
  //   this.columns.forEach((column) => {
  //     column.width *= scale;
  //   });
  // }

  onResizeColumn(event: any, index: number) {
    // console.log(event.target.parentElement);
    this.checkResizing(event, index);
    this.currentResizeIndex = index;
    this.pressed = true;
    this.startX = event.pageX;
    this.startWidth = event.target.parentElement.clientWidth;
    event.preventDefault();
    this.mouseMove(index);
  }

  private checkResizing(event: MouseEvent, index: number) {
    const cellData = this.getCellData(index);
    if ((index === 0) || (Math.abs(event.pageX - cellData.right) < cellData.width / 2 && index !== this.columns.length - 1)) {
      this.isResizingRight = true;
    } else {
      this.isResizingRight = false;
    }
  }

  private getCellData(index: number) {
    const headerRow = this.matTableRef.nativeElement.children[0].querySelector('tr');
    const cell = headerRow.children[index];
    return cell.getBoundingClientRect();
  }

  mouseMove(index: number) {
    console.log('mouseMove')
    this.resizableMousemove = this.renderer.listen('document', 'mousemove', (event) => {
      if (this.pressed && event.buttons) {
        const dx = (this.isResizingRight) ? (event.pageX - this.startX) : (-event.pageX + this.startX);
        const width = this.startWidth + dx;
        if (this.currentResizeIndex === index && width > 50) {
          this.setColumnWidthChanges(index, width);
        }
      }
    });
    this.resizableMouseup = this.renderer.listen('document', 'mouseup', () => {
      if (this.pressed) {
        this.pressed = false;
        this.currentResizeIndex = -1;
        this.resizableMousemove();
        this.resizableMouseup();
      }
    });
  }

  setColumnWidthChanges(index: number, width: number) {
    // console.log('setColumnWidthChanges')
    const orgWidth = this.columns[index].width;
    const dx = width - orgWidth;
    if (dx !== 0) {
      const j = (this.isResizingRight) ? index + 1 : index - 1;
      const newWidth = this.columns[j].width - dx;
      if (newWidth > 50) {
        this.columns[index].width = width;
        this.columns[j].width = newWidth;
      }
    }
  }

  onColumnHideShowSort(columns: Column[]) {
    this.columns = columns;
    this.initDisplayedColumns();

  }

  onSettings(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.paggingSorter.getMenu().openMenu();
  }

  // drop(event: CdkDragDrop<Column | any>) {
  //   // console.log('drop', event)
  //   moveItemInArray(this.columns, event.previousIndex, event.currentIndex);
  //   this.initDisplayedColumns();
  // }

  /**
   * Определяет значение ячейки таблицы
   * @param column колонка
   * @param row ряд
   */
  calculateCellValue(column: Column, row: MatRow) {
    // @ts-ignore
    let value = row[column.dataIndex];

    if (!value || value.length === 0 || value == 'null')
      return '';

    // Если есть формат даты, то формируем дату по формату
    if (column.dateFormat && column.dateFormat.length > 0)
      return new DatePipe(column.dateFormat).transform(value);

    if (column.pipe)
      return column.pipe.transform(value, row)

    return value;
  }

  getColumnWidth4template(column: Column) {
    // console.log('getColumnWidth4template')
    if (!column.flex)
      return column.width + "px !important";
    else
      return this.calculateFlexWidth(column.flex) + "px !important";
  }

  /**
   * Высчитывает ширину динамического элемента таблицы
   * @param flex относительный размер
   */
  calculateFlexWidth(flex: number) {
    // console.log('calculateFlexWidth')
    // общая ширина таблицы
    let totalWidth = this.mainEl.nativeElement.querySelector('.user-table-container').clientWidth,
      totalFlex = 0;

    for (const column of this.columns) {
      // вычитаем известные значения ширин
      if (!column.flex)
        totalWidth = -column.width;
      else
        totalFlex += column.flex;
    }

    return (totalWidth / totalFlex) * flex;

  }

  ngOnDestroy(): void {
    if (this.loadingSubscription)
      this.loadingSubscription.unsubscribe();
  }
}
