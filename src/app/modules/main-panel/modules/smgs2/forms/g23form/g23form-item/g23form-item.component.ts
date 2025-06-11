import {Component, Input} from '@angular/core';
import {FormArray, FormGroup} from "@angular/forms";
import {CimSmgsPlatel} from "../../../../../../../model/docs/cimsmgs-platel";
import {FormControlMaxValuesModel} from "../../../../../../../model/form-control/form-control-max-values.model";
import * as moment from "moment/moment";
import {
  openNsiManagmentSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-managment/nsi-management.component";
import {NsiManagement} from "../../../../../../../commons/components/components/nsi/model/nsi-management.model";
import {environment} from "../../../../../../../../environments/environment";
import { HttpClient, HttpParams } from "@angular/common/http";
import {NsiCarrier} from "../../../../../../../commons/components/components/nsi/model/nsi-carrier.model";
import {MatDialog} from "@angular/material/dialog";
import {SpinnerService} from "../../../../../../../service/spinner.service";
import {
  openNsiCarrierSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-carrier/nsi-carrier.component";
import {
  openNsiPlatelSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-platel/nsi-platel.component";
import {NsiPlatel} from "../../../../../../../commons/components/components/nsi/model/nsi-platel.model";

@Component({
  selector: 'app-g23form-item',
  templateUrl: './g23form-item.component.html',
  styleUrls: ['./g23form-item.component.css']
})
export class G23formItemComponent {
  @Input()
  form!: FormGroup

  @Input()
  data!: CimSmgsPlatel

  @Input()
  fieldMaxLength!: FormControlMaxValuesModel

  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g23form.'


  constructor(private dialog: MatDialog,
              private spinner: SpinnerService,
              private http: HttpClient) {
  }

  /**
   * Устанавливаем выбранную дату заключения договора
   */
  pickerChange() {
    this.form.value.datDog = moment(this.form.value.datDog).format('YYYY-MM-DD');
  }

  /**
   * выбираем администрацию
   */
  selectManagement() {

    openNsiManagmentSelectDialog(this.dialog, this.form.get('dorR')?.value)
      .subscribe(
        (value: NsiManagement) => {
          if (value) {
            this.form.patchValue({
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
                      this.form.patchValue({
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
   * Выбираем перевозчика
   */
  selectCarrier() {

    openNsiCarrierSelectDialog(this.dialog, '').subscribe(
      (value: NsiCarrier) => {
        if (value) {
          // console.log('value', value)
          this.form.patchValue(
            {
              'namePer': value.carrNameShort,
              'codPer': value.carrNo
            }
          );
        }
      });
  }

  /**
   * Выбираем Плательщика
   */
  selectPayer() {
    openNsiPlatelSelectDialog(this.dialog, this.form.get('platR')?.value).subscribe(
      (value: NsiPlatel) => {
        if (value) {
          this.form.patchValue(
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

}
