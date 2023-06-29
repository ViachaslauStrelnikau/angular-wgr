import {Injectable} from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {
  showMessageBox
} from "../../commons/components/components/dialogs/message-box/message-box.component";
import {MatSnackBar} from "@angular/material/snack-bar";
import {TranslateService} from "@ngx-translate/core";

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor(private dialog: MatDialog,private _snackBar: MatSnackBar,private translate:TranslateService) {}

  public showSnackMessage(message:string){
    this.translate.get(message).subscribe(
      value => {
        this._snackBar.open(value)
          ._dismissAfter(1500);
      }
    )
  }

  /**
   * Отображает ошубку импорта документов
   * @param err
   */
  showImportError(err: any) {
    showMessageBox(this.dialog,{title: 'Error!', text: ['Ooops! Error!']});
    console.log('Error!',err);
  }

  showOkMessage(title: string, text: string[]) {
    showMessageBox(this.dialog,{ title, text});
  }
}
