import {Injectable} from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Router} from "@angular/router";
import {tap} from "rxjs/operators";
import {MessageService} from "../service/message/message.service";

@Injectable()
export class AllRequestsInterceptorInterceptor implements HttpInterceptor {

  constructor(private router: Router, private messageService: MessageService) {
  }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      tap(
        {
          next: value => {
          },
          // обработка ошибок запроса
          error: error => {
            switch (error.status) {
              case 401: {
                this.router.navigate(['auth']);
              }
                break;
              case 0: {
                this.messageService.showSnackMessage('Unknown error');
              }
            }
          }
        }
      )
    )
  }
}
