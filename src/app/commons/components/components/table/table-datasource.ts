import {DataSource} from '@angular/cdk/collections';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {Observable} from 'rxjs';
import {HttpErrorResponse, HttpParams, HttpResponse} from "@angular/common/http";
import {TableComponent} from "./table.component";
import {openAuthDialog} from "../dialogs/auth-dialog/auth-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {TableService} from "./table-service/table.service";

export interface TableItem {
  name: string;
  id: number;
  date: any;
}

/**
 * Data source for the Table view. This class should
 * encapsulate all logic for fetching and manipulating the displayed data
 * (including sorting, pagination, and filtering).
 */
export class TableDataSource extends DataSource<any> {
  // объект для навигации постраницам таблицы
  paginator: MatPaginator | undefined;
  //объект для сортировки колонок
  sort: MatSort | undefined;

  // флаг того что компонент не отправляет запросы, а оперирует только имеющимися данными
  offline = false;
  // таблица владелец источника данных
  ownerTable: TableComponent

  constructor(table: TableComponent,
              private dialog: MatDialog,
              private tableService: TableService
  ) {
    super();
    this.ownerTable = table;
  }

  /**
   * Connect this data source to the table. The table will only update when
   * the returned stream emits new items.
   * @returns A stream of the items to be rendered.
   */
  connect(): Observable<any[]> {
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

    return this.tableService.dataSubject.asObservable();
  }

  /**
   *  Called when the table is being destroyed. Use this function, to clean up
   * any open connections or free any held resources that were set up during connect.
   */
  disconnect(): void {
    this.tableService.dataSubject.complete();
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

        for (let column of this.ownerTable.columns) {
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
            return compare(a[sortDataIndex], b[sortDataIndex], isAsc);
          case 'number':
            return compare(+a[sortDataIndex], +b[sortDataIndex], isAsc);
          case 'date':
            return compare(a[sortDataIndex], b[sortDataIndex], isAsc, true);
          default:
            return 0;
        }
      });
      // console.log(sortedData.map(data => data[sortDataIndex]));
      this.tableService.dataSubject.next(sortedData);
    }
  }

  /**
   * Load data from backed server
   */
  load() {
    // console.log('datasource load',this.offline)
    let paramsObject: {};
    if (this.paginator) {
      const start = this.paginator.pageIndex * this.paginator.pageSize;
      paramsObject = {
        ...this.ownerTable.params,
        'page': this.paginator.pageIndex + 1,
        'limit': this.paginator.pageSize,
        start
      };
    } else
      paramsObject = {...this.ownerTable.params};

    if (!this.offline) {
      // если онлайн режим загружаем данные из сервера
      this.tableService.loadDataFromServer(paramsObject);
    } else {
      // если офлайн режим освежаем имеющиеся данные
      this.tableService.dataSubject.next(this.tableService.data);
    }
  }

  /**
   * Проверяет и обрабатывает ошибку авторизации запроса
   * @param errorResponse ответ с сервера с ошибкой
   * @param unauthFn выпорлняемые действия при ошибки авторизации
   */
  processUnauthorizedIssue(errorResponse: HttpErrorResponse, unauthFn: () => void) {
    if (errorResponse?.url?.indexOf('Locale.do') !== -1) {
      console.log('Unauthorized');
      openAuthDialog(this.dialog, '').subscribe(
        value => {
          if (value === true)
            unauthFn();
        }
      )
      return true;
    }
    return false;
  }
}


/** Simple sort comparator for example ID/Name columns (for client-side sorting). */
function compare(a: string | number, b: string | number, isAsc: boolean, isDate: boolean = false): number {
  // console.log(a, b)
  if (!isDate)
    return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
  return (new Date(a).getTime() < new Date(b).getTime() ? -1 : 1) * (isAsc ? 1 : -1);
}
