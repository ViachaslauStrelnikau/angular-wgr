import {Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders, HttpResponse} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {BehaviorSubject, catchError, of, Subject} from "rxjs";
import {SpinnerService} from "../spinner.service";
import {Router} from "@angular/router";
import {UserProfile} from "../../model/UserProfile.model";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private isAuthenticated = false;
  isAuthSubject: BehaviorSubject<boolean> = new BehaviorSubject(false);
  user = new BehaviorSubject<UserProfile | null>(null);
  authErrorSubject: Subject<any> = new Subject();
  loginUrl = '/j_spring_security_check'
  logoutUrl='/Locale.do?logout'

  constructor(private http: HttpClient, private spinnerService: SpinnerService, private router: Router) {
  }

  logout() {
    this.http.get(environment.baseUrl+this.logoutUrl,{withCredentials:true})
      .pipe(
        // если сервер возврашает строницу для входа, которая содержит j_username, значит выход произведен успешно
        // заменяем ее на ответ, который не вызывает ошибку при обработке
        catchError(error => {
          if(error.error.text.indexOf('j_username"')!==-1)
            return of('logout');
          else
            return error;
        }),

      )
      .subscribe({
        next:value => {
          console.log(value);
          this.spinnerService.hideSpinner();
          this.isAuthenticated = false;
          localStorage.removeItem('isAuth');
          this.isAuthSubject.next(false);
          this.user.next(null);
          this.router.navigate(['/auth']);

        },
        error:error => {
          this.spinnerService.hideSpinner();
          this.authErrorSubject.next('Auth.logoutError');
          console.log('!ERROR!', error);
        }
      })
  }

  login(username: string, password: string,path?:string) {
    const headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded')

    let body = new URLSearchParams();
    body.set('j_username', username);
    body.set('j_password', password);

    // const body = {
    //   'j_username': username,
    //   'j_password': password
    // };

    this.http.post(environment.baseUrl + this.loginUrl, body.toString(), {headers, responseType: 'text',withCredentials:true})
      .subscribe(
        {
          next: response => {
            // console.log(response);
            if (response.toLowerCase().indexOf('error') !== -1) {
              // logging error
              this.authErrorSubject.next('Auth.wrongCredentials');
              this.spinnerService.hideSpinner();
            } else {
              this.getUserProfileAndNavigate(path);
            }

          },
          error: (error: HttpErrorResponse) => {
            this.spinnerService.hideSpinner();
            // this.authErrorSubject.next('Auth.wrongCredentials');
            console.log('!ERROR!', error);
          }
        }
      )
  }

  getUserProfileAndNavigate(path?:string){
    this.http.get<UserProfile>(environment.baseUrl + '/User_userProvfile.do', {withCredentials: true})
      .subscribe(
        {
          next: value => {
            console.log('SUCCESS!', value)
            this.user.next(value);
            this.isAuthenticated = true;
            this.isAuthSubject.next(true);
            localStorage.setItem('isAuth', String(this.isAuthenticated));
            this.router.navigate(path?[path]:['/main']);
          },
          error: error => {
            console.log('Error!!!!', error,path);
            // this.logout();
            this.router.navigate(['/auth'],{queryParams:{path}});
          }
        }
      )
  }

  isAuth() {
    return this.isAuthSubject;
  }

  checkSavedAuth(): void {
    if (localStorage.getItem('isAuth')) {
      this.isAuthenticated = !!localStorage.getItem('isAuth');
      this.isAuthSubject.next(this.isAuthenticated);
    }
  }
}
