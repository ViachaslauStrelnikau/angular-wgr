import {Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse, HttpHeaders} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {BehaviorSubject, Subject} from "rxjs";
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

  constructor(private http: HttpClient, private spinnerService: SpinnerService, private router: Router) {
  }

  logout() {
    this.spinnerService.hideSpinner();
    this.isAuthenticated = false;
    localStorage.removeItem('isAuth');
    this.isAuthSubject.next(false);
    this.user.next(null);
    this.router.navigate(['/auth']);
  }

  login(username: string, password: string) {
    const headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded')

    let body2 = new URLSearchParams();
    body2.set('j_username', username);
    body2.set('j_password', password);

    const body = {
      'j_username': username,
      'j_password': password
    };

    this.http.post(environment.baseUrl + this.loginUrl, body2.toString(), {headers, withCredentials: true})
      .subscribe(
        {
          next: response => {
            this.spinnerService.hideSpinner();
            console.log(response);
          },
          error: (error: HttpErrorResponse) => {
            console.log('!ERROR!', error);
            if (error.message.toLowerCase().indexOf('login_error') !== -1) {
              // logging error
              this.authErrorSubject.next('Wrong user name or password');
              this.spinnerService.hideSpinner();
            } else {
              this.http.get<UserProfile>(environment.baseUrl + '/User_userProvfile.do', {withCredentials: true})
                .subscribe(
                  {
                    next: value => {
                      console.log('SUCCESS!', value)
                      this.user.next(value);
                      this.isAuthenticated = true;
                      this.isAuthSubject.next(true);
                      localStorage.setItem('isAuth', String(this.isAuthenticated));
                      this.router.navigate(['/main']);
                    },
                    error: error => {
                      console.log('Error!!!!', error);
                      this.logout();
                    }
                  }
                )
            }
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
