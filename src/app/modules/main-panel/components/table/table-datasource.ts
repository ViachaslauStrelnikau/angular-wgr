import {DataSource} from '@angular/cdk/collections';
import {MatPaginator} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {map, tap} from 'rxjs/operators';
import {Observable, BehaviorSubject} from 'rxjs';
import {HttpClient, HttpResponse} from "@angular/common/http";

// TODO: Replace this with your own data model type
export interface TableItem {
  name: string;
  id: number;
  date: any;
}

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
// @Injectable({providedIn: 'root'})
export class TableDataSource extends DataSource<any> {
  data: any[] = [];
  paginator: MatPaginator | undefined;
  sort: MatSort | undefined;
  private dataSubject = new BehaviorSubject<any[]>([]);
  // show loading spinner by default we load data
  loading=true;
//--------options----------
  url = 'http://localhost:3000/rows';
  currentPage = 0;
  paginatorOptions = [10, 20, 200, 500];
  pageSize = 20;
  http: HttpClient;
  totalProperty='total'
  dataProperty='rows'
  fetchMethod='';

  columns: Column[] = [
    // {name: 'Date',dataIndex: 'date', width: 30, dateFormat:'dd.MM.yyyy'}
  ];
//--------options----------

  constructor(http: HttpClient, columns: Column[], url: string, totalProperty:string|undefined,dataProperty:string|undefined,fetchMethod:string) {
    super();
    this.http = http;
    this.columns = columns;
    this.url = url;
    if(totalProperty)
      this.totalProperty=totalProperty;
    if(dataProperty)
      this.dataProperty=dataProperty;
    this.fetchMethod=fetchMethod;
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
      // Combine everything that affects the rendered data into one update
      // stream for the data-table to consume.
      // return this.load()
      //   .pipe(
      //     tap((respose)=>{
      //       console.log('header',respose);
      //     })
      //   );
      // return merge(observableOf(this.data), this.paginator.page, this.sort.sortChange)
      //   .pipe(map(() => {
      //     return this.getPagedData(this.getSortedData([...this.data]));
      //   }));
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
  //
  // /**
  //  * Paginate the data (client-side). If you're using server-side pagination,
  //  * this would be replaced by requesting the appropriate data from the server.
  //  */
  // private getPagedData(data: any[]): any[] {
  //
  //   if (this.paginator) {
  //     const startIndex = this.paginator.pageIndex * this.paginator.pageSize;
  //     return data.splice(startIndex, this.paginator.pageSize);
  //   } else {
  //     return data;
  //   }
  // }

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

        // @ts-ignore
        let colummnType: string = typeof this.data[0][this.sort.active];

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

  load() {
    let request:Observable<any>;
    if (this.paginator) {
      this.loading=true;
      const start=this.paginator.pageIndex*this.paginator.pageSize;
      const paramsObject={'page': this.paginator.pageIndex + 1, 'limit': this.paginator.pageSize,start};
      // console.log('load paginator', this.paginator.pageIndex.toString(), this.paginator.pageSize.toString());
      if(this.fetchMethod==='get') {
        request=this.http.get<any[]>(this.url, {
          observe: 'response',
          params: paramsObject
        })
      }else{
        request=this.http.post<any[]>(this.url, {},{
          observe: 'response',
          params: paramsObject
        })
      }
      request.pipe(
        tap((response: HttpResponse<any>) => {
          if (this.paginator) {
            this.paginator.length = response.headers.get('X-Total-Count');
            // console.log('paginator', this.paginator.length);
          }
        }),
        map((response: HttpResponse<any>) => response.body)
      ).subscribe(
        value => {
          this.loading=false;
          this.data = value;
          this.dataSubject.next(value);
        }
      )
    } else {
      // console.log('load without pagination');
      this.http.get<any[]>(this.url).subscribe(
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
