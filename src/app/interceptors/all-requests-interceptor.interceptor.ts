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
import {AuthService} from "../service/auth/auth.service";

@Injectable()
export class AllRequestsInterceptorInterceptor implements HttpInterceptor {

  constructor(private router: Router, private messageService: MessageService, private authService:AuthService) {
  }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      tap(
        {
          next: value => {
            // console.log('AllRequestsInterceptorInterceptor',value);
          },
          // обработка ошибок запроса
          error: error => {
            console.log('error',error )
            switch (error.status) {
              case 401: {
                console.log('AllRequestsInterceptorInterceptor unauth',error )
                this.router.navigate(['auth']);
                return;
              }
              case 0: {
                console.log('Unknown error',error )
                this.messageService.showSnackMessage('Unknown error');
                return;
              }
            }
            if(error.url.indexOf('Locale.do')!==-1){
              console.log('AllRequestsInterceptorInterceptor unauth',error );
              this.authService.isAuthSubject.next(false);
              this.authService.user.next(null);
              // this.router.navigate(['/auth'],{queryParams:{path}});
            }
          }
        }
      )
    )
  }
}
