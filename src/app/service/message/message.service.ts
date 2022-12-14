import {Injectable} from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {MessageBoxComponent} from "../../commons/components/components/dialogs/message-box/message-box.component";

@Injectable({
  providedIn: 'root'
})
export class MessageService {

  constructor(
    private dialog: MatDialog
  ) {
  }

  /**
   * Отображает ошубку импорта документов
   * @param err
   */
  showImportError(err: any) {
    this.dialog.open(MessageBoxComponent, {
      width: "50%",
      data: {
        title: 'Error!',
        text: ['Ooops! Error!']
      }
    });
    console.log('Error!',err);
  }

  showOkMessage(title: string, text: string[]) {
    this.dialog.open(MessageBoxComponent, {
      data: {
        title: title,
        text: text
      }
    });
  }
}
