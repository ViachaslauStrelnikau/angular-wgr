import { Injectable } from '@angular/core';
import {HttpErrorResponse} from "@angular/common/http";
import {openAuthDialog} from "../commons/components/components/dialogs/auth-dialog/auth-dialog.component";
import {MatDialog} from "@angular/material/dialog";

@Injectable({
  providedIn: 'root'
})
export class NetworkAbstractService {

  constructor(protected  dialog:MatDialog) { }


  processUnauthorizedIssue(errorResponse: HttpErrorResponse, unauthFn: () => void) {
    if (errorResponse?.url?.indexOf('Locale.do') !== -1) {
      console.log('Unauthorized');
      openAuthDialog(this.dialog, '').subscribe(
        value => {
          if (value === true)
            unauthFn();
        }
      )
      return true;
    }
    return false;
  }
}
