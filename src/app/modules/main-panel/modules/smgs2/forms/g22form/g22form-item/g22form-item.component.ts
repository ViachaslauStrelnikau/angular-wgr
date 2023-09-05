import {Component, Input} from '@angular/core';
import {FormGroup} from "@angular/forms";
import {FormControlMaxValuesModel} from "../../../../../../../model/form-control/form-control-max-values.model";
import {CimSmgsPerevoz} from "../../../../../../../model/docs/cimSmgsPerevoz";
import {
  openNsiCarrierSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-carrier/nsi-carrier.component";
import {NsiCarrier} from "../../../../../../../commons/components/components/nsi/model/nsi-carrier.model";
import {openNsiStaSelectDialog} from "../../../../../../../commons/components/components/nsi/nsi-sta/nsi-sta.component";
import {NsiSta} from "../../../../../../../commons/components/components/nsi/model/nsi-sta.model";
import {MatDialog} from "@angular/material/dialog";

@Component({
  selector: 'app-g22form-item',
  templateUrl: './g22form-item.component.html',
  styleUrls: ['./g22form-item.component.css']
})
export class G22formItemComponent {
  @Input()
  form!: FormGroup

  @Input()
  data!: CimSmgsPerevoz

  @Input()
  fieldMaxLength!: FormControlMaxValuesModel

  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g22form.'


  constructor( private dialog: MatDialog) {
  }

  /**
   * Выбор перевозчика
   */
  selectCarrier() {
    openNsiCarrierSelectDialog(this.dialog, '').subscribe((carrier: NsiCarrier) => {
      if(carrier) {
        this.form.patchValue({
          'namPer': carrier.carrNameShort,
          'codePer': carrier.carrNo
        })
      }
    });
  }

  /**
   * Выбор станция отправления
   */
  selectSta1() {
    openNsiStaSelectDialog(this.dialog, this.form.get('stBeg')?.value).subscribe((station: NsiSta) => {
      if(station) {
        this.form.patchValue({
          'stBeg': station.staName
        })
      }
    });
  }

  /**
   * Выбор станции назначения
   */
  selectSta2() {
    openNsiStaSelectDialog(this.dialog, this.form.get('stEnd')?.value).subscribe((station: NsiSta) => {
      if(station) {
        this.form.patchValue({
          'stEnd': station.staName
        })
      }
    });
  }

}
