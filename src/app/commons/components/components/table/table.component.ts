import {
  AfterViewChecked,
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
import {TableDataSource, TableItem} from './table-datasource';
import {HttpClient} from "@angular/common/http";
import {Column} from "./model/column.model";
import {MatDialog} from "@angular/material/dialog";
import {SelectionModel} from "@angular/cdk/collections";
import {animate, style, transition, trigger} from "@angular/animations";
import {CdkDragDrop, moveItemInArray} from "@angular/cdk/drag-drop";
import {MatMenuTrigger} from "@angular/material/menu";
import {ColumnSorterComponent} from "./column-sorter/column-sorter.component";
import {DatePipe} from "@angular/common";
import {TableService} from "./table-service/table.service";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css'],
  providers: [TableService],
  animations: [
    trigger('drawRow', [
      transition(':enter', [
        style({opacity: 0, transform: 'translateX(-100%)'}),
        animate('250ms ease-out', style({opacity: 1, transform: 'translateX(0)'}))
      ])
    ])
  ]
})
export class TableComponent implements AfterViewInit, OnInit, OnChanges, AfterViewChecked, OnDestroy {
  @ViewChild(MatPaginator)
  paginator!: MatPaginator;
  @ViewChild(MatSort)
  sort!: MatSort;
  @ViewChild(MatTable)
  table!: MatTable<TableItem>;
  @ViewChild(MatTable, {read: ElementRef})
  private matTableRef!: ElementRef;
  @ViewChild(MatMenuTrigger)
  settingMenu!: MatMenuTrigger
  @ViewChild('paggingSorter')
  paggingSorter!: ColumnSorterComponent;
  @ViewChild('tableContainer')
  private tableContainer!: ElementRef;

  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix: string = ''

  // выбранные записи
  @Input()
  selModel = new SelectionModel<any>(true, [], true);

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
  private columnWidthInited = false;

  loadingSubscription: Subscription | undefined;

  constructor(private renderer: Renderer2,
              public http: HttpClient,
              public dialog: MatDialog,
              private mainEl: ElementRef,
              public tableService: TableService,
              private cdr: ChangeDetectorRef,
  ) {
    this.dataSource = new TableDataSource(this, dialog, tableService);
  }

  ngOnDestroy(): void {
    if (this.loadingSubscription)
      this.loadingSubscription.unsubscribe();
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
      this.dataSource.offline = true;
      // this.loading = false;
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
    )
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
      this.dataSource.load();
      return;
    }

    //если поменялись параметры запроса обновляем данные
    if (changes.hasOwnProperty('params') && changes['params'].previousValue !== undefined) {
      console.log('ngOnChanges', changes);
      this.dataSource.load();
      return;
    }

    //изменяем видимые столбцы таблицы
    if (changes.hasOwnProperty('columns') && changes['columns']) {
      this.columns = [...(<Column[]>changes['columns'].currentValue)];
      this.initDisplayedColumns();
    }
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    if (this.paginator)
      this.paginator._intl.itemsPerPageLabel = '';
    this.dataSource.paginator = this.paginator;
    this.table.dataSource = this.dataSource;
    this.setTableSize();

    // this.table.renderRows();
    this.dataSource.load();
  }


  ngAfterViewChecked() {
    if (!this.columnWidthInited && this.setColumnsWidth())
      this.columnWidthInited = true;
  }

  /**
   * выделяем двойное нажатие на строку таблицы
   * @param row
   * @param event
   */
  onRowDblClick(row: MatRowDef<any>) {
    // console.log('onRowDblClick',row)
    this.dblclickTable.next(row);
    this.selModel.setSelection(row)

    // this.selectedRows = [row];

    // this.selectedRowsEmmiter.next(this.selModel.selected);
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
      this.selModel.select(row);
    } else
      // если нажата SHIFT
    if (event.shiftKey) {

      // this.selectedRows = [];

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

  initDisplayedColumns() {
    this.displayedColumns = [];
    this.columns.forEach((column, index) => {
      if (!column.hidden)
        this.displayedColumns.push(column['dataIndex']);
    });
  }

  setColumnsWidth(): boolean {
    // let result = true;
    // for (const column of this.columns) {
    //   let subRes = this.setColumnWidth(column);
    //   if (!subRes)
    //     result = false;
    // }
    // return result;
    return true;
  }

  setTableSize() {
    //
    // let totalWidth = 50;
    // this.columns.forEach((column) => {
    //
    //   totalWidth += column.width;
    //
    // });
    // console.log('setTableSize',totalWidth)
    // // @ts-ignore
    // this.table.width=totalWidth;
    // // @ts-ignore
    // this.renderer.setStyle(this.tableContainer.nativeElement,'width',(totalWidth+'px'))
  }

  setTableResize(tableWidth: number) {
    let totWidth = 0;
    this.columns.forEach((column) => {
      totWidth += column.width;
    });
    console.log('tableWidth:', tableWidth, 'totWidth:', totWidth)
    const scale = (tableWidth - 5) / totWidth;
    this.columns.forEach((column) => {
      column.width *= scale;
      // this.setColumnWidth(column);
    });
  }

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
        // this.setColumnWidth(this.columns[index]);
        this.columns[j].width = newWidth;
        // this.setColumnWidth(this.columns[j]);
      }
    }
  }

  //
  // setColumnWidth(column: Column): boolean {
  //   console.log('setColumnWidth')
  //   // const className = 'mat-column-' + column.dataIndex;
  //   // const columnEls = Array.from(document.getElementsByClassName(className));
  //   // // console.log('setColumnWidth',columnEls.length,'mat-column-' + column.dataIndex)
  //   // if (columnEls.length === 0)
  //   //   return false;
  //   //
  //   // columnEls.forEach((el: Element) => {
  //   //   // console.log('width',column.width)
  //   //   // @ts-ignore
  //   //   el.style.width = column.width + 'px';
  //   // });
  //
  //   return true;
  // }

  // @HostListener('window:resize', ['$event'])
  onResize(event: MouseEvent) {
    console.log('onResize')
    this.setTableResize(this.matTableRef.nativeElement.clientWidth);
  }


  onColumnHideShowSort(columns: Column[]) {
    this.columns = columns;
    this.initDisplayedColumns();

  }

  onSettings(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    // this.settingMenu.openMenu();
    this.paggingSorter.getMenu().openMenu();
  }

  // onHideShowColumn(column: Column, event: Event) {
  //   event.stopPropagation();
  //   event.preventDefault()
  //   column.hidden = !column.hidden;
  //   this.initDisplayedColumns();
  // }

  drop(event: CdkDragDrop<Column | any>) {
    console.log('drop', event)
    moveItemInArray(this.columns, event.previousIndex, event.currentIndex);
    this.initDisplayedColumns();
  }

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
    let
      // tableTotalWidth=this.mainEl.nativeElement.querySelector('.user-table-container').scrollWidth,
      // tableWidth=this.mainEl.nativeElement.querySelector('.user-table-container').clientWidth,
      // scrollWidth=tableTotalWidth-tableWidth,
      //
      // totalWidth=tableTotalWidth-scrollWidth,
      totalWidth = this.mainEl.nativeElement.querySelector('.user-table-container').clientWidth,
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
}
