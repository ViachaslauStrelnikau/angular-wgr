import {Component, Inject, Input, OnInit} from '@angular/core';
import {G24FormService} from "./g24-form.service";
import {Smgs2Service} from "../../smgs2-form/smgs2.service";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {G24FileUploadComponent} from "./g24-file-upload/g24-file-upload.component";
import { HttpClient } from "@angular/common/http";
import {CimSmgsCarlist} from "../../../../../../model/docs/cimsmgs-carlist.model";
import {SpinnerService} from "../../../../../../service/spinner.service";
import {MessageService} from "../../../../../../service/message/message.service";
import {MimeTypes} from "../../../../../../utils/mime-types";
import {CimSmgsDocs} from "../../../../../../model/docs/cimsmgs-docs";
import {FileUploadData} from "../../../../../../commons/components/components/dialogs/file-upload-dialog/file-upload-data.model";
import {Utils} from "../../../../../../utils/utils";
import {Docs9Xls} from "../../../../../../model/docs/dto/docs9-xls.model";
import {environment} from "../../../../../../../environments/environment";
import {YesNoDialogComponent} from "../../../../../../commons/components/components/dialogs/yesno-dialog/yes-no-dialog.component";

@Component({
  selector: 'app-g24form',
  templateUrl: './g24form.component.html',
  styleUrls: ['./g24form.component.css']
})
export class G24formComponent implements OnInit {

  isCont = true;
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g24form.'

  constructor(public g24Service: G24FormService,
              private smgsService: Smgs2Service,
              private dialogRef: MatDialogRef<G24formComponent>,
              @Inject(MAT_DIALOG_DATA) public carlists: CimSmgsCarlist[],
              private dialog: MatDialog,
              private http: HttpClient,
              private spinner: SpinnerService,
              private messageService: MessageService
  ) {
  }

  ngOnInit(): void {
    this.carlists = this.smgsService.transformCtVgGr(this.carlists);
    this.isCont = this.smgsService.isContOtpr();
    this.g24Service.carlists = this.carlists;
    this.g24Service.isCont = this.isCont;

    this.g24Service.initData();

    // this.smgsService.getSmgs()
    //   .subscribe(
    //     (smgs) => {
    //       this.carlists = this.smgsService.transformCtVgGr(smgs.doc.cimSmgsCarLists);
    //       this.g24Service.carlists = this.carlists;
    //       this.g24Service.isCont = this.isCont;
    //
    //       this.g24Service.initData();
    //       // if (this.isCont) {
    //       //   let conts: CimsgsKonlist[] = [];
    //       //   for (let i = 0; i < this.carlists.length; i++) {
    //       //     conts.push(...this.carlists[i].cimSmgsKonLists)
    //       //   }
    //       //   this.plombService.plombDataSubject.next(conts);
    //       // }else {
    //       //   this.plombService.plombDataSubject.next(this.carlists);
    //       // }
    //
    //     }
    //   )

  }

  importDocsFromXls() {
    const
      url = '/Doc2Doc_uploadDoc9.do',
      uploadDialog = this.dialog.open(G24FileUploadComponent, {
        width: '720px',
        data: {
          title: '!Загрузка XLS приложенных отправителем',
          acceptedTypes: MimeTypes.excelMimeTypes,
          multifile: false,
          object: new CimSmgsDocs(),
          templateUrl: '/Doc2Doc_downloadExcel.do?&groupBy=13&search.docType=DOCS9_TEMPLATE.xlsx'
        }
      });
    uploadDialog.afterClosed().subscribe((data: FileUploadData) => {
      const filename = data.selectedFiles[0].name,
        fileData = data.selectedFiles[0],
        avisoDoc = (<CimSmgsDocs>data.object),
        formData = Utils.objectToFormDataSimple({fileData, filename});
      this.spinner.showSpinner();
      this.http.post<{ rows: Docs9Xls[][] }>(environment.baseUrl + url, formData, {withCredentials: true}).subscribe(
        {
          next: response => {
            // console.log('docs9Import', response.rows);
            this.spinner.hideSpinner();
            const notFoundKontsVags: string[] = [],
              foundKontsVags: string[] = [];

            for (const xlsDoc of response.rows[0]) {
              let docFound = false;
              for (const carList of this.g24Service.carlists) {
                if (this.isCont) {
                  for (const konList of carList.cimSmgsKonLists) {
                    if (konList.utiN && konList.utiN.length > 0 && xlsDoc.contVag && konList.utiN.toLowerCase() === xlsDoc.contVag.toLowerCase()) {
                      this.updateOrCreateDocFromXls(xlsDoc, konList.cimSmgsDocses9, avisoDoc);
                      docFound = true;
                      break;
                    }
                  }
                } else {
                  if (carList.nvag && carList.nvag.length > 0 && xlsDoc.contVag && carList.nvag.toLowerCase() === xlsDoc.contVag.toLowerCase()) {
                    this.updateOrCreateDocFromXls(xlsDoc, carList.cimSmgsDocses9, avisoDoc);
                    docFound = true;
                    break;
                  }
                }
              }
              // если не был найден вагон/контейнер, к которому документ относится, добавляем его в список для отображения пользователю
              if (!docFound)
                notFoundKontsVags.push(xlsDoc.contVag);
              else
                foundKontsVags.push(xlsDoc.contVag);
            }
            this.g24Service.refreshTree();
            this.messageService.showOkMessage('Ok', [
              '!Были найдены записи из XLS файла со следующими номерами вагона/контейнера:',foundKontsVags.join(', '),
              '!Не были найдены записи из XLS файла со следующими номерами вагона/контейнера:', notFoundKontsVags.join(', ')]);
          },
          error: err => {
            this.spinner.hideSpinner();
            this.messageService.showImportError(err);
          }
        }
      )
    })
  }

  /**
   * Ищет документ с таким же номером среди массива документов, если не находим, то создаем его, если находим увеличиваем количество документов на 1
   * @param importedDoc запись из XLS
   * @param docs9 массив документов для поиска
   * @param avisoDoc документ шаблон заполненный пользователем в окне загрузки файла
   * @private
   */
  private updateOrCreateDocFromXls(importedDoc: Docs9Xls, docs9: CimSmgsDocs[], avisoDoc: CimSmgsDocs) {
    for (const ndoc of importedDoc.text) {
      let found = false;
      for (const doc of docs9) {
        if (ndoc && ndoc.length > 0 && doc.ndoc.toLowerCase() === ndoc.toLowerCase()) {
          if (!doc.ncopy)
            doc.ncopy = 2;
          else
            doc.ncopy++;

          found = true;
          break;
        }
      }
      if (!found) {
        const newDoc = new CimSmgsDocs();
        newDoc.fieldNum = '9'
        newDoc.dat = importedDoc.dat;
        newDoc.ndoc = ndoc;
        newDoc.ncopy = 1;
        newDoc.text = avisoDoc.text;
        newDoc.ncas = avisoDoc.ncas;
        newDoc.text2 = avisoDoc.text2;

        docs9.push(newDoc);
      }
    }
  }

  deleteDoc() {
    this.g24Service.deleteDoc();
  }

  addDoc() {
    this.g24Service.addDoc();
  }

  /**
   * Сохраняет документы в основной документ
   */
  save() {
    // получаем массив документов, номера документов, в которых можно разделить на отдельные документы
    const res: string[] = this.checkDocs4separation();

    // если среди пломб есть больше одной пломбы которую можно разделить предлагаем пользователю
    if (res.length > 0) {
      const sepDialog = this.dialog.open(YesNoDialogComponent, {
        width: '600px',
        data: {
          title: '!Внимание',
          text: '!Данные записи содержат разделители: , ;<br/>' +
            '!Разделить на отдельные записи:' + res.join(', ')
        }
      });
      sepDialog.afterClosed().subscribe((result: string) => {
        if (result && result.toLowerCase() === 'ok') {
          // разделяем пломбы
          this.separateDocs();
        } else {
          this.dialogRef.close(this.g24Service.carlists);
        }
      })
    } else {
      this.dialogRef.close(this.g24Service.carlists);
    }
  }

  /**
   * Ищет среди приложенных документов документы номера в которых можно разделить на отдельные документы
   * @private
   */
  private checkDocs4separation(): string[] {
    const res: string[] = [];
    // проверяем есть ли в именах документов разделительные знаки , и ;
    for (const carlist of this.carlists) {
      for (const konlist of carlist.cimSmgsKonLists) {
        for (const doc of konlist.cimSmgsDocses9) {
          if (this.checkDoc(doc)) {
            res.push(doc.ndoc);
          }
        }
      }

      for (const doc of carlist.cimSmgsDocses9) {
        if (this.checkDoc(doc)) {
          res.push(doc.ndoc);
        }
      }
    }
    return res;
  }

  private checkDoc(doc: CimSmgsDocs): boolean {
    return !!(doc.ndoc && ((doc.ndoc.split(',').length > 1) || doc.ndoc.split(';').length > 1));
  }

  private findSeparator(doc: CimSmgsDocs) {
    if (doc.ndoc.split(',').length > doc.ndoc.split(';').length)
      return ','
    return ';'
  }

  /**
   * Разделяет документы с , или ; на отдельные пломбы
   * @private
   */
  private separateDocs() {
    for (const carlist of this.carlists) {
      for (const konlist of carlist.cimSmgsKonLists) {
        const newDocs9: CimSmgsDocs[] = [];
        for (const doc of konlist.cimSmgsDocses9) {
          if (this.checkDoc(doc)) {
            const separator = this.findSeparator(doc);
            const ndocArray = doc.ndoc.split(separator);
            newDocs9.push(...this.createDocsFromStringArray(ndocArray, doc));

          } else {
            newDocs9.push(doc);
          }
        }
        konlist.cimSmgsDocses9 = newDocs9;
      }
      const newDocs9: CimSmgsDocs[] = [];
      for (const doc of carlist.cimSmgsDocses9) {
        if (this.checkDoc(doc)) {
          const separator = this.findSeparator(doc);
          const ndocArray = doc.ndoc.split(separator);
          newDocs9.push(...this.createDocsFromStringArray(ndocArray, doc));

        } else {
          newDocs9.push(doc);
        }
      }
      carlist.cimSmgsDocses9 = newDocs9;
    }
    this.g24Service.refreshTree();
    this.g24Service.clearSelection();
  }

  /**
   * Создает документ из списка номеров документов и документа шаблона
   * @param ndocArray массив номеров документов
   * @param parent документ шаблон
   */
  createDocsFromStringArray(ndocArray: string[], parent: CimSmgsDocs): CimSmgsDocs[] {
    const newDocs: CimSmgsDocs[] = [];
    for (const ndoc of ndocArray) {
      const newDoc = new CimSmgsDocs();
      newDoc.ndoc = ndoc;
      newDoc.text = parent.text;
      newDoc.text2 = parent.text2;
      newDoc.text3 = parent.text3;
      newDoc.text4 = parent.text4;
      newDoc.dat = parent.dat;
      newDoc.ncopy = parent.ncopy;
      newDocs.push(newDoc);
    }

    return newDocs;
  }
}

export function openG24formDialog(dialog:MatDialog, data:CimSmgsCarlist[]){

  let dialogRef = dialog.open(G24formComponent, {
    width: '1200px',
    height: '80%',
    disableClose: true,
    panelClass:'modal-panel',
    data: data
  });
  return dialogRef.afterClosed()

}
