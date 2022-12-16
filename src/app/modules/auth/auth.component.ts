import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../service/auth/auth.service";
import {SpinnerService} from "../../service/spinner.service";
import {Subscription} from "rxjs";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Icons} from "../../commons/icons"
import {MessageHandlingService} from "../../commons/services/message handling/message-handling.service";
@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent implements OnInit, OnDestroy {

  authErrorSubscription: Subscription | undefined;
  error: string | undefined;
  form!: FormGroup;
  hide = true;
  userName='damned_dementor'
  pass='admin_unlock'
  iconsList:string[]=Object.values(Icons)

  constructor(private authService: AuthService, private spinnerService: SpinnerService,private _snackBar: MatSnackBar,private snakMessage:MessageHandlingService) {
  }

  ngOnInit(): void {
    this.authErrorSubscription = this.authService.authErrorSubject.subscribe(
      value => {
        // this._snackBar.open(value,'close');
        console.log(value)
        this.snakMessage.showSnackMessage(value);
      }
    )
    this.form = new FormGroup({
      username: new FormControl(this.userName, [Validators.required]),
      password: new FormControl(this.pass, [Validators.required])
    });
    // для тестирования
    // this.login();
  }

  login() {
    this.spinnerService.showSpinner();
    this.authService.login(this.form.value.username, this.form.value.password);
  }

  ngOnDestroy(): void {
    if(this.authErrorSubscription)
      this.authErrorSubscription.unsubscribe();
  }
}
