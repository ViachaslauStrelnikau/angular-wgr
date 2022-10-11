import {
  AfterViewChecked,
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  OnInit,
  Renderer2,
  ViewChild
} from '@angular/core';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {MatRowDef, MatTable} from '@angular/material/table';
import {Column, TableDataSource, TableItem} from './table-datasource';
import {HttpClient} from "@angular/common/http";

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements AfterViewInit, OnInit, AfterViewChecked {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<TableItem>;
  @ViewChild(MatTable, {read: ElementRef}) private matTableRef!: ElementRef;

  /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */
  @Input()
  columns: Column[] = [];
  /**table prefix for translate*/
  @Input()
  prefix = '';
  /** URL data fetch*/
  @Input()
  url = 'http://localhost:3000/rows';
  /**Data fetching method*/
  @Input()
  fetchMethod = 'post'
  /**Data fetching params*/
  @Input()
  params = {}
  /** Current page*/
  @Input()
  currentPage = 0;
  /** Paginator options*/
  @Input()
  paginatorOptions = [10, 20, 50, 200, 500];
  /** Initial page size*/
  @Input()
  pageSize = 50;
  /**Property name of total record count*/
  @Input()
  totalProperty = 'total'
  /**Property name of records data*/
  @Input()
  dataProperty = 'rows'
  /** Table title*/
  @Input()
  title = ''
  /**Selected rows*/
  @Input()
  selectedRows: MatRowDef<any>[] = [];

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

  constructor(private renderer: Renderer2, public http: HttpClient) {
    this.dataSource = new TableDataSource(this);
  }

  /**
   * выделяем строку при клике по ней. Если был нажат shift выдкляем облаксть записей
   * @param row
   * @param event
   */
  onRowClick(row: MatRowDef<any>, event: MouseEvent) {
    if (event.shiftKey && this.selectedRows && this.selectedRows.length > 0) {
      const idx1 = this.dataSource.data.indexOf(this.selectedRows[0]);
      this.selectedRows = [];
      const idx2 = this.dataSource.data.indexOf(row);
      const start = Math.min(idx1, idx2);
      const end = Math.max(idx1, idx2);
      if (idx2 > idx1) {
        for (let i = start; i <= end; i++) {
          this.selectedRows.push(this.dataSource.data[i]);
        }
      } else {
        for (let i = end; i >= start; i--) {
          this.selectedRows.push(this.dataSource.data[i]);
        }
      }
    } else
      this.selectedRows = [row];
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.table.dataSource = this.dataSource;

    this.setTableResize(this.matTableRef.nativeElement.clientWidth);

    this.initDisplayedColumns();
    this.table.renderRows();
    this.dataSource.load();
  }

  onHeaderClick(event: MouseEvent) {
    console.log('onHeaderClick',event);
  }

  ngOnInit(): void {
  }

  initDisplayedColumns() {
    this.columns.forEach((column, index) => {
      this.displayedColumns.push(column['dataIndex']);
    });
  }

  setColumnsWidth(): boolean {
    let result = true;
    for (const column of this.columns) {
      let subRes = this.setColumnWidth(column);
      if (!subRes)
        result = false;
    }
    return result;
  }

  setTableResize(tableWidth: number) {
    let totWidth = 0;
    this.columns.forEach((column) => {
      totWidth += column.width;
    });
    const scale = (tableWidth - 5) / totWidth;
    this.columns.forEach((column) => {
      column.width *= scale;
      this.setColumnWidth(column);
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
    this.resizableMousemove = this.renderer.listen('document', 'mousemove', (event) => {
      if (this.pressed && event.buttons) {
        const dx = (this.isResizingRight) ? (event.pageX - this.startX) : (-event.pageX + this.startX);
        const width = this.startWidth + dx;
        if (this.currentResizeIndex === index && width > 50) {
          this.setColumnWidthChanges(index, width);
        }
      }
    });
    this.resizableMouseup = this.renderer.listen('document', 'mouseup', (event) => {
      if (this.pressed) {
        this.pressed = false;
        this.currentResizeIndex = -1;
        this.resizableMousemove();
        this.resizableMouseup();
      }
    });
  }

  setColumnWidthChanges(index: number, width: number) {
    const orgWidth = this.columns[index].width;
    const dx = width - orgWidth;
    if (dx !== 0) {
      const j = (this.isResizingRight) ? index + 1 : index - 1;
      const newWidth = this.columns[j].width - dx;
      if (newWidth > 50) {
        this.columns[index].width = width;
        this.setColumnWidth(this.columns[index]);
        this.columns[j].width = newWidth;
        this.setColumnWidth(this.columns[j]);
      }
    }
  }

  setColumnWidth(column: Column): boolean {
    const className = 'mat-column-' + column.dataIndex;
    const columnEls = Array.from(document.getElementsByClassName(className));
    // console.log('setColumnWidth',columnEls.length,'mat-column-' + column.dataIndex)
    if (columnEls.length === 0)
      return false;

    columnEls.forEach((el: Element) => {
      // console.log('width',column.width)
      // @ts-ignore
      el.style.width = column.width + 'px';
    });

    return true;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: MouseEvent) {
    this.setTableResize(this.matTableRef.nativeElement.clientWidth);
  }

  ngAfterViewChecked() {
    // console.log('ngAfterViewChecked');
    if (!this.columnWidthInited && this.setColumnsWidth())
      this.columnWidthInited = true;
  }
}
