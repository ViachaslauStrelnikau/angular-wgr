import {Injectable} from '@angular/core';
import {NetworkAbstractService} from "../../../../../service/network-abstract.service";
import {MatDialog} from "@angular/material/dialog";
import {BehaviorSubject, Observable} from "rxjs";
import {environment} from "../../../../../../environments/environment";
import { HttpClient, HttpErrorResponse, HttpParams, HttpResponse } from "@angular/common/http";
import {map, tap} from "rxjs/operators";
import {showMessageBox} from "../../dialogs/message-box/message-box.component";

@Injectable({
  providedIn: 'root'
})
export class TableService  extends NetworkAbstractService{
  private _fetchMethod = 'post'
  private _url = 'http://localhost:3000/rows';
  private _dataProperty = 'rows'
  private _totalProperty = 'total'
  private _total=0;
  //Текущие данные для отображения на экране
  data: any[] = [];

  //объект данных
  dataSubject = new BehaviorSubject<any[]>([]);

  loadingSubject= new BehaviorSubject<boolean>(false);


  constructor(protected override  dialog:MatDialog,
              private http: HttpClient
  ) {
    super(dialog);
  }

  /**
   * Отправляем запрос на получение данных с удаленного сервера
   */
  loadDataFromServer(paramsObject:{}) {
    let request: Observable<any>;

    this.loadingSubject.next(true);


    // console.log('load paginator', this.paginator.pageIndex.toString(), this.paginator.pageSize.toString());
    if (this._fetchMethod === 'get') {
      request = this.http.get<any[]>(environment.baseUrl + this.url, {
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

      request = this.http.post<any[]>(environment.baseUrl + this.url, httpParams, {
        observe: 'response',
        withCredentials: true
      })
    }
    request.pipe(
      tap((response: HttpResponse<any>) => {
        // console.log(response.headers);
        // console.log(response.headers.get('Location'));
      }),
      map((response: HttpResponse<any>) => response.body)
    ).subscribe(
      {
        next: value => {
          console.log(value)
          this._total=value[this.totalProperty];
          this.loadingSubject.next(false);
          this.data = value[this._dataProperty];
          this.dataSubject.next(this.data);
        },
        error: (errorResponse: HttpErrorResponse) => {
          this.loadingSubject.next(false);
          console.log('errorResponse', errorResponse)
          // если ошибка авторизации выводим окно авторизации
          const unauthorizedError = this.processUnauthorizedIssue(errorResponse, () => this.loadDataFromServer(paramsObject));
          if (!unauthorizedError) {
            const error = errorResponse.message ? errorResponse.message : errorResponse.error.message;
            if (error.indexOf('NoSuchMethodException') !== -1)
              console.log('Wrong URL');
            showMessageBox(this.dialog, {title: 'Error!', text: [error]});
          }
        }
      }
    )
  }


  set fetchMethod(value: string) {
    this._fetchMethod = value;
  }

  set url(value: string) {
    this._url = value;
  }

  set dataProperty(value: string) {
    this._dataProperty = value;
  }

  set totalProperty(value: string) {
    this._totalProperty = value;
  }


  get fetchMethod(): string {
    return this._fetchMethod;
  }

  get url(): string {
    return this._url;
  }

  get dataProperty(): string {
    return this._dataProperty;
  }

  get totalProperty(): string {
    return this._totalProperty;
  }


  get total(): number {
    return this._total;
  }
}
