import {Component, Inject, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from "@angular/forms";
import {MatTabChangeEvent} from "@angular/material/tabs";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from "@angular/material/core";
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {CimSmgsPlatel} from "../../../../../../model/docs/cimsmgs-platel";
import {SpinnerService} from "../../../../../../service/spinner.service";
import {HttpClient, HttpParams} from "@angular/common/http";
import {NsiPlatelComponent} from "../../../../../../commons/components/components/nsi/nsi-platel/nsi-platel.component";
import {NsiPlatel} from "../../../../../../commons/components/components/nsi/model/nsi-platel.model";
import {NsiCarrierComponent} from "../../../../../../commons/components/components/nsi/nsi-carrier/nsi-carrier.component";
import {NsiCarrier} from "../../../../../../commons/components/components/nsi/model/nsi-carrier.model";
import {NsiManagementComponent} from "../../../../../../commons/components/components/nsi/nsi-managment/nsi-management.component";
import {NsiManagement} from "../../../../../../commons/components/components/nsi/model/nsi-management.model";
import {environment} from "../../../../../../../environments/environment";
import * as moment from "moment";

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

  // data: PlatelModel[] = [
  //   {
  //     hid: 1,
  //     sort: 1,
  //     codDir: '11',
  //     codPer: '11',
  //     datDog: '2022-10-13',
  //     nDog: '11',
  //     dorR: '11',
  //     kplat: '11',
  //     kplat3: '11',
  //     kplat1: '11',
  //     namePer: '11',
  //     prim: '11',
  //     primR: '11',
  //     platR: '11'
  //   },
  //   {
  //     hid: 2,
  //     sort: 2,
  //     codDir: '22',
  //     codPer: '22',
  //     datDog: '2022-10-13',
  //     nDog: '22',
  //     dorR: '22',
  //     kplat: '22',
  //     kplat3: '22',
  //     kplat1: '22',
  //     namePer: '22',
  //     prim: '22',
  //     primR: '22',
  //     platR: '22'
  //   }
  // ]

  constructor(@Inject(MAT_DIALOG_DATA) public data: CimSmgsPlatel[],
              private dialogRef: MatDialogRef<G23formComponent>,
              private dialog: MatDialog,
              private spinner: SpinnerService,
              private http: HttpClient
  ) {
    // console.log(this.data)
  }

  ngOnInit(): void {
    this.form = new FormGroup({
      platels: new FormArray([])
    })

    for (let i = 0; i < this.data.length; i++) {
      // если есть свойство select выбираем эту вкладку как текущую и удаляем свойство
      if(this.data[i].select) {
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
      "codDir": new FormControl(this.data[idx].codDir, [Validators.maxLength(2)]),
      "dorR": new FormControl(this.data[idx].dorR, [Validators.maxLength(5)]),
      "codPer": new FormControl(this.data[idx].codPer, [Validators.maxLength(4)]),
      "namePer": new FormControl(this.data[idx].namePer, [Validators.maxLength(80)]),
      "platR": new FormControl(this.data[idx].platR, [Validators.maxLength(45)]),
      "primR": new FormControl(this.data[idx].primR, [Validators.maxLength(400)]),
      "kplat": new FormControl(this.data[idx].kplat, [Validators.maxLength(50)]),
      "kplat1": new FormControl(this.data[idx].kplat1, [Validators.maxLength(50)]),
      "kplat3": new FormControl(this.data[idx].kplat3, [Validators.maxLength(50)]),
      "prim": new FormControl(this.data[idx].prim, [Validators.maxLength(400)]),
      "nDog": new FormControl(this.data[idx].nDog, [Validators.maxLength(20)]),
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
    let currForm = (<FormArray>this.form.controls['platels']).at(this.selectedTab),
      val = currForm.get('platR')?.value,
      dialogRef = this.dialog.open(NsiPlatelComponent, {
        width: '720px',
        height: '90%',
        data: val
      });
    dialogRef.afterClosed().subscribe(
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
    let currForm = (<FormArray>this.form.controls['platels']).at(this.selectedTab),
      dialogRef = this.dialog.open(NsiCarrierComponent, {
        width: '720px',
        height: '90%',
        data: ''
      });
    dialogRef.afterClosed().subscribe(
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
    let currForm = (<FormArray>this.form.controls['platels']).at(this.selectedTab),
      val = currForm.get('dorR')?.value,
      dialogRef = this.dialog.open(NsiManagementComponent, {
        width: '720px',
        height: '90%',
        data: val
      });
    dialogRef.afterClosed().subscribe(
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
    currForm.value.datDog=moment(currForm.value.datDog).format('YYYY-MM-DD');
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
}
