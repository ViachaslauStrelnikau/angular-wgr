import {Component, Inject, OnDestroy, OnInit} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {G1formComponent} from "../../../../../modules/main-panel/modules/smgs2/forms/g1form/g1form.component";
import { HttpClient } from "@angular/common/http";
import {SpinnerService} from "../../../../../service/spinner.service";
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../../../../service/auth/auth.service";
import {MessageService} from "../../../../../service/message/message.service";
import {Subscription} from "rxjs";

@Component({
  selector: 'app-auth-dialog',
  templateUrl: './auth-dialog.component.html',
  styleUrls: ['./auth-dialog.component.css']
})
export class AuthDialogComponent implements OnInit, OnDestroy{
  form!: FormGroup;
  error: string | undefined;
  userName='damned_dementor'
  pass='admin_unlock'
  hide = true;
  // подписки
  authErrorSubscription: Subscription | undefined;
  authChangeSubscription:Subscription|undefined;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: string,
    private dialogRef: MatDialogRef<G1formComponent>,
    private http: HttpClient,
    private spinnerService: SpinnerService,
    public dialog: MatDialog,
    private authService: AuthService,
    private snakMessage:MessageService
  ) {
  }

  ngOnInit(): void {
    this.authErrorSubscription = this.authService.authErrorSubject.subscribe(
      value => {
        console.log(value)
        this.spinnerService.hideSpinner();
        this.snakMessage.showSnackMessage(value);
      }
    )
    this.authChangeSubscription=this.authService.isAuthSubject.subscribe(
      value => {
        this.spinnerService.hideSpinner();
        if(value)
          this.dialogRef.close(true);
      }
    )

    this.form = new FormGroup({
      username: new FormControl(this.userName, [Validators.required]),
      password: new FormControl(this.pass, [Validators.required])
    });
  }
  login(event:Event) {
    event.stopPropagation();
    event.preventDefault();
    this.spinnerService.showSpinner();
    this.authService.login(this.form.value.username, this.form.value.password,'',true);
  }

  ngOnDestroy(): void {
    this.authErrorSubscription?.unsubscribe();
    this.authChangeSubscription?.unsubscribe();
  }
}


export function openAuthDialog(dialog: MatDialog, path: string) {
  let dialogRef = dialog.open(AuthDialogComponent, {
    minWidth: '550px',
    minHeight: '450px',
    panelClass: 'modal-panel',
    disableClose: true,
    data: path
  });
  return dialogRef.afterClosed();
}
