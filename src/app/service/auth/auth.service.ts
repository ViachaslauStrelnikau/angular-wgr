import {Injectable} from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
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
  logoutUrl = '/Locale.do?logout'

  constructor(private http: HttpClient, private spinnerService: SpinnerService, private router: Router) {
  }

  /**
   * Производит выход из системы
   */
  logout() {
    this.http.get(environment.baseUrl + this.logoutUrl, {withCredentials: true})
      .pipe(
        // если сервер возврашает строницу для входа, которая содержит j_username, значит выход произведен успешно
        // заменяем ее на ответ, который не вызывает ошибку при обработке
        catchError(error => {
          if (error.error.text.indexOf('j_username"') !== -1)
            return of('logout');
          else
            return error;
        }),
      )
      .subscribe({
        next: value => {
          console.log(value);
          this.spinnerService.hideSpinner();
          this.isAuthenticated = false;
          localStorage.removeItem('isAuth');
          this.isAuthSubject.next(false);
          this.user.next(null);
          this.router.navigate(['/auth']);

        },
        error: error => {
          this.spinnerService.hideSpinner();
          this.authErrorSubject.next('Auth.logoutError');
          console.log('!ERROR!', error);
        }
      })
  }


  /**
   * Готовиит запрос на аутентификацию
   * @param username логин
   * @param password пароль
   * @private
   */
   prepareLogin(username: string, password: string) {
    const headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded')

    let body = new URLSearchParams();
    body.set('j_username', username);
    body.set('j_password', password);

    return this.http.post(environment.baseUrl + this.loginUrl, body.toString(), {
      headers,
      responseType: 'text',
      withCredentials: true
    })
  }

  /**
   * ПРоивзодит вход в систему и переходит по введенному пути
   * @param username логин
   * @param password пароль
   * @param path путь переходи
   * @param noRediracrion флаг, при установик которого переход не происходит
   */
  login(username: string, password: string, path?: string, noRediracrion?: boolean) {
    this.prepareLogin(username, password)
      .subscribe(
        {
          next: response => {
            // console.log(response);
            if (response.toLowerCase().indexOf('error') !== -1) {
              // logging error
              this.authErrorSubject.next('Auth.wrongCredentials');
              this.spinnerService.hideSpinner();
            } else {
              this.getUserProfileAndNavigate(path, noRediracrion);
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

  /**
   * Получает профиль пользователя и переходим по ввеженному пути
   * @param path путь
   * @param noRediracrion флаг, при установик которого переход не происходит
   */
  getUserProfileAndNavigate(path?: string, noRediracrion?: boolean) {
    console.log('getUserProfileAndNavigate', noRediracrion)
    this.http.get<UserProfile>(environment.baseUrl + '/User_userProvfile.do', {withCredentials: true})
      .subscribe(
        {
          next: value => {
            console.log('SUCCESS!', value)
            this.user.next(value);
            this.isAuthenticated = true;
            this.isAuthSubject.next(true);
            localStorage.setItem('isAuth', String(this.isAuthenticated));
            if (!noRediracrion)
              this.router.navigate(path ? path.split('/') : ['/main']);
          },
          error: error => {
            console.log('Error!!!!', error, path);
            // this.logout();
            if (!noRediracrion)
              this.router.navigate(['/auth'], {queryParams: {path}});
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
