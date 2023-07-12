import {Component, Inject, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from "@angular/forms";
import {MatTabChangeEvent} from "@angular/material/tabs";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from "@angular/material/core";
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {CimSmgsPlatel} from "../../../../../../model/docs/cimsmgs-platel";
import {SpinnerService} from "../../../../../../service/spinner.service";
import {HttpClient, HttpParams} from "@angular/common/http";
import {
  openNsiPlatelSelectDialog
} from "../../../../../../commons/components/components/nsi/nsi-platel/nsi-platel.component";
import {NsiPlatel} from "../../../../../../commons/components/components/nsi/model/nsi-platel.model";
import {
  openNsiCarrierSelectDialog
} from "../../../../../../commons/components/components/nsi/nsi-carrier/nsi-carrier.component";
import {NsiCarrier} from "../../../../../../commons/components/components/nsi/model/nsi-carrier.model";
import {
  openNsiManagmentSelectDialog
} from "../../../../../../commons/components/components/nsi/nsi-managment/nsi-management.component";
import {NsiManagement} from "../../../../../../commons/components/components/nsi/model/nsi-management.model";
import {environment} from "../../../../../../../environments/environment";
import * as moment from "moment";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";
import {CdkDragDrop, moveItemInArray} from "@angular/cdk/drag-drop";

@Component({
  selector: 'app-g23form',
  templateUrl: './g23form.component.html',
  styleUrls: ['./g23form.component.css'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {
      provide: MAT_DATE_FORMATS, useValue: {
        parse: {
          dateInput: 'DD.MM.YYYY'
        },
        display: {
          dateInput: 'DD.MM.YYYY'
        }
      }
    }
  ]
})
export class G23formComponent implements OnInit {
  form!: FormGroup
  selectedTab = 0;
  fieldMaxLength!: FormControlMaxValuesModel

  constructor(@Inject(MAT_DIALOG_DATA) public data: CimSmgsPlatel[],
              private dialogRef: MatDialogRef<G23formComponent>,
              private dialog: MatDialog,
              private spinner: SpinnerService,
              private http: HttpClient
  ) {
    console.log('initData',this.data)
  }

  ngOnInit(): void {
    this.fieldMaxLength = new FormControlMaxValuesModel({
      "codDir": 2,
      "dorR": 5,
      "codPer": 4,
      "namePer": 80,
      "platR": 45,
      "primR": 400,
      "kplat": 50,
      "kplat1": 50,
      "kplat3": 50,
      "prim": 400,
      "nDog": 20
    });


  this.buildFormData();

  }

  private buildFormData(){
    if(this.form)
      this.form.removeControl('platels');

    this.form = new FormGroup({
      platels: new FormArray([])
    })
    // console.log(this.data);
    for (let i = 0; i < this.data.length; i++) {
      // если есть свойство select выбираем эту вкладку как текущую и удаляем свойство
      if (this.data[i].select) {
        this.selectedTab = i;
        delete this.data[i].select;
      }

      (<FormArray>this.form.get('platels')).push(this.addFormControlToModel(i))
    }
  }

  /**
   * Создает рекутивную форму для владки
   * @param idx номер вкладки
   * @private
   */
  private addFormControlToModel(idx: number) {
    return new FormGroup({
      "codDir": new FormControl(this.data[idx].codDir, [Validators.maxLength(this.fieldMaxLength['codDir'])]),
      "dorR": new FormControl(this.data[idx].dorR, [Validators.maxLength(this.fieldMaxLength['dorR'])]),
      "codPer": new FormControl(this.data[idx].codPer, [Validators.maxLength(this.fieldMaxLength['codPer'])]),
      "namePer": new FormControl(this.data[idx].namePer, [Validators.maxLength(this.fieldMaxLength['namePer'])]),
      "platR": new FormControl(this.data[idx].platR, [Validators.maxLength(this.fieldMaxLength['platR'])]),
      "primR": new FormControl(this.data[idx].primR, [Validators.maxLength(this.fieldMaxLength['primR'])]),
      "kplat": new FormControl(this.data[idx].kplat, [Validators.maxLength(this.fieldMaxLength['kplat'])]),
      "kplat1": new FormControl(this.data[idx].kplat1, [Validators.maxLength(this.fieldMaxLength['kplat1'])]),
      "kplat3": new FormControl(this.data[idx].kplat3, [Validators.maxLength(this.fieldMaxLength['kplat3'])]),
      "prim": new FormControl(this.data[idx].prim, [Validators.maxLength(this.fieldMaxLength['prim'])]),
      "nDog": new FormControl(this.data[idx].nDog, [Validators.maxLength(this.fieldMaxLength['nDog'])]),
      "datDog": new FormControl(this.data[idx].datDog),

      "hid": new FormControl(this.data[idx].hid),
      "sort": new FormControl(this.data[idx].sort)
    })
  }

  tabChanged(tabChangeEvent: MatTabChangeEvent): void {
    this.selectedTab = tabChangeEvent.index;
    // console.log(this.data[this.selectedTab])
  }

  /**
   * Выбираем Плательщика
   */
  selectPayer() {
    let currForm = (<FormArray>this.form.controls['platels']).at(this.selectedTab);
    openNsiPlatelSelectDialog(this.dialog, currForm.get('platR')?.value).subscribe(
      (value: NsiPlatel) => {
        if (value) {
          currForm.patchValue(
            {
              'dorR': value.dorR,
              'platR': value.platR,
              'primR': value.primR,
              'kplat': value.kplat,
              'kplat1': value.kplat1,
              'kplat2': value.kplat2
            }
          );
        }
      });
  }

  /**
   * Выбираем перевозчика
   */
  selectCarrier() {
    let currForm = (<FormArray>this.form.controls['platels']).at(this.selectedTab);
    openNsiCarrierSelectDialog(this.dialog, '').subscribe(
      (value: NsiCarrier) => {
        if (value) {
          // console.log('value', value)
          currForm.patchValue(
            {
              'namePer': value.carrNameShort,
              'codPer': value.carrNo
            }
          );
        }
      });
  }

  /**
   * выбираем администрацию
   */
  selectManagement() {
    let currForm = (<FormArray>this.form.controls['platels']).at(this.selectedTab);
    openNsiManagmentSelectDialog(this.dialog, currForm.get('dorR')?.value)
      .subscribe(
        (value: NsiManagement) => {
          if (value) {
            currForm.patchValue({
              'codDir': value.managNo,
              'dorR': value.mnamerus
            });

            //если есть номер администрации, ищем имя перевозчика
            if (value.managNo) {
              const url = environment.baseUrl + '/Carrier_list.do',
                httpParams = new HttpParams()
                  .append('query', '00' + value.managNo)
                  .append('limit', 1)
                  .append('start', 0);
              this.spinner.showSpinner();
              this.http.post<{ total: number, rows: NsiCarrier[] }>(url, httpParams, {withCredentials: true}).subscribe(
                {
                  next: (respons) => {
                    this.spinner.hideSpinner();
                    if (respons.rows.length > 0) {
                      currForm.patchValue({
                        'namePer': respons.rows[0].carrNameShort,
                        'codPer': respons.rows[0].carrNo
                      });
                    }
                  },
                  error: err => {
                    this.spinner.hideSpinner();
                    console.log('ERROR!', err);
                  }
                }
              )
            }
          }
        }
      )
  }

  /**
   * Устанавливаем выбранную дату заключения договора
   */
  pickerChange() {
    const currForm = (<FormArray>this.form.controls['platels']).at(this.selectedTab)
    currForm.value.datDog = moment(currForm.value.datDog).format('YYYY-MM-DD');
  }

  /**
   * Добавить запись
   */
  add() {
    this.data.push(new CimSmgsPlatel(this.data.length));
    (<FormArray>this.form.controls['platels']).push(this.addFormControlToModel(this.data.length - 1));
    this.selectedTab = this.data.length - 1;
  }

  /**
   * Удалить запись
   */
  delete() {
    this.data.splice(this.selectedTab, 1);
  }

  /**
   * Сохранить записи
   */
  save() {
    // console.log(this.data);
    this.dialogRef.close(this.form.value['platels']);
  }

  onEntered() {
    // @ts-ignore
    // console.log('onEntered', document.querySelector('.mat-tab-body-wrapper'))
    // @ts-ignore
    // document.querySelector('.mat-tab-body-wrapper').classList.add('cdk-drop-list-entered');
  }

  onExited() {
    // console.log('onExited', document.querySelector('.mat-tab-body-wrapper'))
    // @ts-ignore
    // document.querySelector('.mat-tab-body-wrapper').classList.remove('cdk-drop-list-entered');
  }

  onDrop(event: CdkDragDrop<string[]>) {
    const previousIndex = parseInt(event.previousContainer.id.replace('list-', ''), 10);
    const newIndex = parseInt(event.container.id.replace('list-', ''), 10);
    // console.log(previousIndex, newIndex, this.data[previousIndex].sort, this.data[newIndex].sort)

    if (!Number.isNaN(previousIndex) && !Number.isNaN(newIndex) &&
      previousIndex !== undefined && newIndex !== undefined && previousIndex !== newIndex) {
      this.data[previousIndex].sort = newIndex;
      this.data[newIndex].sort = previousIndex;
      // @ts-ignore
      moveItemInArray(this.form.value['platels'], previousIndex, newIndex);
      moveItemInArray(this.data, previousIndex, newIndex);
      this.data=[...this.data]
      // console.log('moved',this.data,previousIndex,newIndex);
      // this.buildFormData();
    }


  }

  getAllListSubTabConnections(index: number) {
    const connections = [];
    // @ts-ignore
    for (let i = 0; i < this.data.length; i++) {
      // if (i !== index) {
        connections.push('list-' + i);
      // }
    }
    return connections;
  }
}

export function openg23formDialog(dialog: MatDialog, data: CimSmgsPlatel[]) {
  let dialogRef = dialog.open(G23formComponent, {
    width: '600px',
    height: '93%',
    disableClose: true,
    data: data
  });
  return dialogRef.afterClosed()
}
