import { Injectable } from '@angular/core';
import {MatSnackBar} from "@angular/material/snack-bar";
import {TranslateService} from "@ngx-translate/core";

@Injectable({
  providedIn: 'root'
})
export class MessageHandlingService {
  constructor(private _snackBar: MatSnackBar,private translate:TranslateService,) { }
  public showSnackMessage(message:string){
    this.translate.get(message).subscribe(
      value => {
        this._snackBar.open(value)
          ._dismissAfter(1500);
      }
    )
  }
}
