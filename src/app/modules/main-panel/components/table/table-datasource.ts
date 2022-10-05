import {DataSource} from '@angular/cdk/collections';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {map, tap} from 'rxjs/operators';
import {Observable, BehaviorSubject} from 'rxjs';
import {HttpResponse} from "@angular/common/http";
import {TableComponent} from "./table.component";
import {environment} from "../../../../../environments/environment";


export interface TableItem {
  name: string;
  id: number;
  date: any;
}

/**
 * Table column
 */
export interface Column {
  name: string,
  dataIndex: string,
  width: number,
  dateFormat?: string,
  dataType?: string
}

/**
 * Data source for the Table view. This class should
 * encapsulate all logic for fetching and manipulating the displayed data
 * (including sorting, pagination, and filtering).
 */
export class TableDataSource extends DataSource<any> {
  data: any[] = [];
  paginator: MatPaginator | undefined;
  sort: MatSort | undefined;
  private dataSubject = new BehaviorSubject<any[]>([]);
  // show loading spinner by default we load data
  loading = true;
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
    if (this.paginator && this.sort) {

      this.sort.sortChange.subscribe(
        () => this.getSortedData([...this.data]
        ));

      this.paginator.page.subscribe(
        () => this.load()
      )
      return this.dataSubject.asObservable();
    } else {
      throw Error('Please set the paginator and sort on the data source before connecting.');
    }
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
    let request: Observable<any>;
    if (this.paginator) {
      this.loading = true;
      const start = this.paginator.pageIndex * this.paginator.pageSize;
      const paramsObject = {
        ...this.ownerTable.params,
        'page': this.paginator.pageIndex + 1,
        'limit': this.paginator.pageSize,
        start
      };
      // console.log('load paginator', this.paginator.pageIndex.toString(), this.paginator.pageSize.toString());
      if (this.ownerTable.fetchMethod === 'get') {
        request = this.ownerTable.http.get<any[]>(environment.baseUrl+this.ownerTable.url, {
          observe: 'response',
          withCredentials: true,
          params: paramsObject
        })
      } else {
        request = this.ownerTable.http.post<any[]>(environment.baseUrl+this.ownerTable.url, {}, {
          observe: 'response',
          withCredentials: true,
          params: paramsObject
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
            console.log('errorResponse', errorResponse)
            if (errorResponse.url.indexOf('Locale.do') !== -1)
              console.log('Unauthorized');
            if (errorResponse.error.indexOf('NoSuchMethodException') !== -1)
              console.log('Wrong URL');
          }
        }
      )
    } else {
      // console.log('load without pagination');
      this.ownerTable.http.get<any[]>(this.ownerTable.url).subscribe(
        value => {
          this.data = value;
          this.dataSubject.next(value);
        })
    }
  }
}

/** Simple sort comparator for example ID/Name columns (for client-side sorting). */
function compare(a: string | number, b: string | number, isAsc: boolean, isDate: boolean = false): number {
  // console.log(a, b)
  if (!isDate)
    return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
  return (new Date(a).getTime() < new Date(b).getTime() ? -1 : 1) * (isAsc ? 1 : -1);
}
