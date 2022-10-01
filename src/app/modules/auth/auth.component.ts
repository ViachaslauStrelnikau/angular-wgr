import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../service/auth/auth.service";
import {SpinnerService} from "../../service/spinner.service";
import {Subscription} from "rxjs";
import {MatSnackBar} from "@angular/material/snack-bar";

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

  constructor(private authService: AuthService, private spinnerService: SpinnerService,private _snackBar: MatSnackBar) {
  }

  ngOnInit(): void {
    this.authErrorSubscription = this.authService.authErrorSubject.subscribe(
      value => {
        this._snackBar.open(value,'close');
      }
    )
    this.form = new FormGroup({
      username: new FormControl(null, [Validators.required]),
      password: new FormControl(null, [Validators.required])
    });
  }

  onSubmit() {
    this.spinnerService.showSpinner();
    this.authService.login(this.form.value.username, this.form.value.password);
  }

  ngOnDestroy(): void {
    if(this.authErrorSubscription)
      this.authErrorSubscription.unsubscribe();
  }
}
