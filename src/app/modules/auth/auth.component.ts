import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../service/auth/auth.service";
import {SpinnerService} from "../../service/spinner.service";
import {Subscription} from "rxjs";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Icons} from "../../commons/icons"
import {MessageService} from "../../service/message/message.service";
import {ActivatedRoute, Params} from "@angular/router";
import {MatDialog} from "@angular/material/dialog";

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
  userName = 'damned_dementor'
  pass = 'admin_unlock'
  iconsList: string[] = Object.values(Icons)
  navigateTo?: string

  constructor(private authService: AuthService,
              private spinnerService: SpinnerService,
              private _snackBar: MatSnackBar,
              private snakMessage: MessageService,
              private route: ActivatedRoute,
              private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {
    this.authErrorSubscription = this.authService.authErrorSubject.subscribe(
      value => {
        // this._snackBar.open(value,'close');
        console.log(value)
        this.snakMessage.showSnackMessage(value);
      }
    )
    this.route.queryParams.subscribe((params: Params) => this.navigateTo = params['path']);
    this.form = new FormGroup({
      username: new FormControl(this.userName, [Validators.required]),
      password: new FormControl(this.pass, [Validators.required])
    });
    // для тестирования
    // this.login();
  }

  login() {
    this.spinnerService.showSpinner();
    this.authService.login(this.form.value.username, this.form.value.password, this.navigateTo);
  }

  ngOnDestroy(): void {
    this.authErrorSubscription?.unsubscribe();
  }
}
