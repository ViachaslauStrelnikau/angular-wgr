import {DataSource} from '@angular/cdk/collections';
import {Observable} from 'rxjs';
import {TableService} from "./table-service/table.service";


export class TableDataSource extends DataSource<any> {

  constructor(private tableService: TableService) {
    super();
  }

  /**
   * Connect this data source to the table. The table will only update when
   * the returned stream emits new items.
   * @returns A stream of the items to be rendered.
   */
  connect(): Observable<any[]> {

    return this.tableService.dataSubject.asObservable();
  }

  /**
   *  Called when the table is being destroyed. Use this function, to clean up
   * any open connections or free any held resources that were set up during connect.
   */
  disconnect(): void {
    this.tableService.dataSubject.complete();
  }

}

