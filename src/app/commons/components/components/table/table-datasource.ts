import {DataSource} from '@angular/cdk/collections';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {map, tap} from 'rxjs/operators';
import {Observable, BehaviorSubject} from 'rxjs';
import {HttpParams, HttpResponse} from "@angular/common/http";
import {TableComponent} from "./table.component";
import {environment} from "../../../../../environments/environment";
import {MessageBoxComponent} from "../dialogs/message-box/message-box.component";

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
  //Текущие данные для отображения на экране
  data: any[] = [];
  // объект для навигации постраницам таблицы
  paginator: MatPaginator | undefined;
  //объект для сортировки колонок
  sort: MatSort | undefined;
  //объект данных
  private dataSubject = new BehaviorSubject<any[]>([]);
  // show loading spinner by default we load data
  loading = true;
  // флаг того что компонент не отправляет запросы, а оперирует только имеющимися данными
  offline=false;
  // таблица владелец источника данных
  ownerTable: TableComponent

  constructor(table: TableComponent) {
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
        () => this.getSortedData([...this.data]
        ));

    if (this.paginator) {
      this.paginator.page.subscribe(
        () => this.load()
      )
    } else {
      this.load()
    }

    return this.dataSubject.asObservable();
    // else {
    //   throw Error('Please set the paginator and sort on the data source before connecting.');
    // }
  }

  /**
   *  Called when the table is being destroyed. Use this function, to clean up
   * any open connections or free any held resources that were set up during connect.
   */
  disconnect(): void {
    this.dataSubject.complete();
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
        if (!this.sort || !this.sort.active || this.data.length === 0) {
          return 0;
        }

        let colummnType: string = typeof this.data[0][this.sort.active];

        if(this.ownerTable.columns)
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
      this.dataSubject.next(sortedData);
    }
  }

  /**
   * Load data from backed server
   */
  load() {
    // console.log('datasource load',this.offline)
    if(!this.offline) {
      let request: Observable<any>,
        paramsObject: {};

      this.loading = true;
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

      // console.log('load paginator', this.paginator.pageIndex.toString(), this.paginator.pageSize.toString());
      if (this.ownerTable.fetchMethod === 'get') {
        request = this.ownerTable.http.get<any[]>(environment.baseUrl + this.ownerTable.url, {
          observe: 'response',
          withCredentials: true,
          params: paramsObject
        })
      } else {
        let httpParams = new HttpParams();
        for (const paramsObjectKey in paramsObject) {
          // @ts-ignore
          httpParams = httpParams.append(paramsObjectKey, paramsObject[paramsObjectKey])
        }

        request = this.ownerTable.http.post<any[]>(environment.baseUrl + this.ownerTable.url, httpParams, {
          observe: 'response',
          withCredentials: true
        })
      }
      request.pipe(
        tap((response: HttpResponse<any>) => {
          console.log(response.headers);
          console.log(response.headers.get('Location'));
        }),
        map((response: HttpResponse<any>) => response.body)
      ).subscribe(
        {
          next: value => {
            console.log(value)
            this.loading = false;
            if (this.paginator && this.data) {
              this.paginator.length = value[this.ownerTable.totalProperty];
              // console.log('SUCCESS',value,this.paginator.length);
            }
            this.data = value[this.ownerTable.dataProperty];
            this.dataSubject.next(this.data);
          },
          error: errorResponse => {
            this.loading = false;
            console.log('errorResponse', errorResponse)
            if (errorResponse.url.indexOf('Locale.do') !== -1)
              console.log('Unauthorized');
            const error = errorResponse.message ? errorResponse.message : errorResponse.error.message;
            if (error.indexOf('NoSuchMethodException') !== -1)
              console.log('Wrong URL');

            this.ownerTable.dialog.open(MessageBoxComponent, {
              width: "50%",
              data: {
                title: 'Error!',
                text: [error]
              }
            });
          }
        }
      )
    }else {
      this.dataSubject.next(this.data);
      // console.log(this.data)
    }

    // else {
    //   // console.log('load without pagination');
    //   this.ownerTable.http.get<any[]>(this.ownerTable.url).subscribe(
    //     value => {
    //       this.data = value;
    //       this.dataSubject.next(value);
    //     })
    // }
  }
}

/** Simple sort comparator for example ID/Name columns (for client-side sorting). */
function compare(a: string | number, b: string | number, isAsc: boolean, isDate: boolean = false): number {
  // console.log(a, b)
  if (!isDate)
    return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
  return (new Date(a).getTime() < new Date(b).getTime() ? -1 : 1) * (isAsc ? 1 : -1);
}
