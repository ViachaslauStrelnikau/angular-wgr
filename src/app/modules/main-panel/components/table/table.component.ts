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
import {MatSort} from '@angular/material/sort';
import {MatTable} from '@angular/material/table';
import {Column, TableDataSource, TableItem} from './table-datasource';
import {HttpClient} from "@angular/common/http";
import {MatPaginator} from "@angular/material/paginator";

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent implements AfterViewInit, OnInit,AfterViewChecked {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<TableItem>;
  @ViewChild(MatTable, {read: ElementRef}) private matTableRef!: ElementRef;

  /** Columns displayed in the table. Columns IDs can be added, removed, or reordered. */

  @Input()
  columns: Column[] = [
    // {name: 'hid', dataIndex: 'hid', width: 30},
    // {name: 'un', dataIndex: 'un', width: 30},
    // {name: 'vags', dataIndex: 'vags', width: 20},
    // {name: 'konts', dataIndex: 'konts', width: 20},
    // {name: 'dattr', dataIndex: 'dattr', width: 30},
  ];
  @Input()
  url = 'http://localhost:3000/rows';
  @Input()
  currentPage=1;
  @Input()
  paginatorOptions=[10, 20, 200,500];
  @Input()
  pageSize=20;
  @Input()
  totalProperty:string|undefined
  @Input()
  dataProperty:string|undefined
  @Input()
  fetchMethod='get'


  // @ts-ignore
  dataSource:TableDataSource;

  displayedColumns: string[] = [];
  pressed = false;
  currentResizeIndex: number | undefined;
  startX: number = -1;
  startWidth: number = -1;
  isResizingRight: boolean = false;
  resizableMousemove!: (() => void);
  resizableMouseup!: (() => void);
  selectedRow=-1;
  private columnWidthInited=false;

  constructor(private renderer: Renderer2,private http:HttpClient) {
  }

  onRowClick(idx:number,event:MouseEvent){
    // console.log('onRowClick',event)
    this.selectedRow=idx;
  }

  ngAfterViewInit(): void {
    console.log('ngAfterViewInit')
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
    this.table.dataSource = this.dataSource;

    this.setTableResize(this.matTableRef.nativeElement.clientWidth);
    // console.log(value);
    // this.dataSource.data=value;
    this.initDisplayedColumns();
    this.table.renderRows();
    this.dataSource.load();
    // this.dataSource.load();
    // this.dataSource.load().subscribe(
    //   value => {this.dataSource.data=value;}
    // )
    // this.dataSource.load().subscribe(
    //   value => {
    //
    //     this.table.dataSource = this.dataSource;
    //
    //     this.setTableResize(this.matTableRef.nativeElement.clientWidth);
    //     console.log(value);
    //     this.dataSource.data=value;
    //     this.initDisplayedColumns();
    //     this.table.renderRows();
    //   }
    // )
    // this.setColumnsWidth();
  }

  onHeaderClick(event:MouseEvent) {
    // console.log('onHeaderClick',event);
  }

  ngOnInit(): void {
    this.dataSource=new TableDataSource(this.http,this.columns,this.url,this.totalProperty,this.dataProperty,this.fetchMethod);
    this.columns=this.dataSource.columns;
  }

  initDisplayedColumns() {
    this.columns.forEach((column, index) => {
      this.displayedColumns.push(column['dataIndex']);
    });
  }
  setColumnsWidth():boolean{
    let result=true;
    for (const column of this.columns) {
      let subRes =this.setColumnWidth(column);
      if(!subRes)
        result =false;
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

  setColumnWidth(column: Column):boolean {
    const className='mat-column-' + column.dataIndex;
    const columnEls = Array.from(document.getElementsByClassName(className));
    // console.log('setColumnWidth',columnEls.length,'mat-column-' + column.dataIndex)
    if(columnEls.length===0)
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
  ngAfterViewChecked(){
    // console.log('ngAfterViewChecked');
      if(!this.columnWidthInited&&this.setColumnsWidth())
        this.columnWidthInited=true;
  }
}
