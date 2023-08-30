import {Component, Inject, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from "@angular/forms";
import {MatTabChangeEvent} from "@angular/material/tabs";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {CimSmgsPerevoz} from "../../../../../../model/docs/cimSmgsPerevoz";
import {
  openNsiCarrierSelectDialog
} from "../../../../../../commons/components/components/nsi/nsi-carrier/nsi-carrier.component";
import {NsiCarrier} from "../../../../../../commons/components/components/nsi/model/nsi-carrier.model";
import {
  openNsiStaSelectDialog
} from "../../../../../../commons/components/components/nsi/nsi-sta/nsi-sta.component";
import {NsiSta} from "../../../../../../commons/components/components/nsi/model/nsi-sta.model";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";

@Component({
  selector: 'app-g22form',
  templateUrl: './g22form.component.html',
  styleUrls: ['./g22form.component.css']
})
export class G22formComponent implements OnInit {

  form!: FormGroup
  fieldMaxLength!: FormControlMaxValuesModel

  selectedTab = 0;

  constructor(@Inject(MAT_DIALOG_DATA) public data: CimSmgsPerevoz[],
              private dialogRef: MatDialogRef<G22formComponent>,
              private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {
    this.fieldMaxLength = new FormControlMaxValuesModel({
      'admStBeg': 2,
      'admStEnd': 2,
      'codStBeg': 6,
      'codStEnd': 6,
      'codePer': 4,
      'namPer': 80,
      'stBeg': 48,
      'stEnd': 48
    });

    this.form = new FormGroup({
      perevozs: new FormArray([])
    })

    for (let idx = 0; idx < this.data.length; idx++) {
      // если есть свойство select выбираем эту вкладку как текущую и удаляем свойство
      if (this.data[idx].select) {
        this.selectedTab = idx;
        delete this.data[idx].select;
      }
      (<FormArray>this.form.controls['perevozs']).push(this.addFormControlToModel(idx));
    }
  }

  private addFormControlToModel(idx: number) {
    return new FormGroup({
      "admStBeg": new FormControl(this.data[idx].admStBeg, [Validators.maxLength(this.fieldMaxLength['admStBeg'])]),
      "admStEnd": new FormControl(this.data[idx].admStEnd, [Validators.maxLength(this.fieldMaxLength['admStEnd'])]),
      "codStBeg": new FormControl(this.data[idx].codStBeg, [Validators.maxLength(this.fieldMaxLength['codStBeg'])]),
      "codStEnd": new FormControl(this.data[idx].codStEnd, [Validators.maxLength(this.fieldMaxLength['codStEnd'])]),
      "codePer": new FormControl(this.data[idx].codePer, [Validators.maxLength(this.fieldMaxLength['codePer'])]),
      "namPer": new FormControl(this.data[idx].namPer, [Validators.maxLength(this.fieldMaxLength['namPer'])]),
      "stBeg": new FormControl(this.data[idx].stBeg, [Validators.maxLength(this.fieldMaxLength['stBeg'])]),
      "stEnd": new FormControl(this.data[idx].stEnd, [Validators.maxLength(this.fieldMaxLength['stEnd'])]),

      "hid": new FormControl(this.data[idx].hid),
      "sort": new FormControl(this.data[idx].sort)
    })
  }

  /**
   * Выбор перевозчика
   */
  selectCarrier() {
    let currForm = (<FormArray>this.form.controls['perevozs']).at(this.selectedTab);
    openNsiCarrierSelectDialog(this.dialog, '').subscribe((carrier: NsiCarrier) => {
      if(carrier) {
        currForm.patchValue({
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
    let currForm = (<FormArray>this.form.controls['perevozs']).at(this.selectedTab);
    openNsiStaSelectDialog(this.dialog, currForm.get('stBeg')?.value).subscribe((station: NsiSta) => {
      if(station) {
        currForm.patchValue({
          'stBeg': station.staName
        })
      }
    });
  }

  /**
   * Выбор станции назначения
   */
  selectSta2() {
    let currForm = (<FormArray>this.form.controls['perevozs']).at(this.selectedTab);
    openNsiStaSelectDialog(this.dialog, currForm.get('stEnd')?.value).subscribe((station: NsiSta) => {
      if(station) {
        currForm.patchValue({
          'stEnd': station.staName
        })
      }
    });
  }

  tabChanged(tabChangeEvent: MatTabChangeEvent): void {
    this.selectedTab = tabChangeEvent.index;
  }

  add() {
    this.data.push(new CimSmgsPerevoz(this.data.length));
    (<FormArray>this.form.controls['perevozs']).push(this.addFormControlToModel(this.data.length - 1));
    this.selectedTab = this.data.length - 1;
  }

  delete() {
    this.data.splice(this.selectedTab, 1);
  }

  save() {
    // console.log('save', this.form.value);
    // console.log(this.data);
    this.dialogRef.close(this.form.value['perevozs']);
  }
}


export function openG22formDialog(dialog: MatDialog, data: CimSmgsPerevoz[]) {
  let dialogRef = dialog.open(G22formComponent, {
    width: '600px',
    minHeight: '500px',
    height: '60%',
    disableClose: true,
    panelClass:'modal-panel',
    data: data
  });
  return dialogRef.afterClosed()
}
