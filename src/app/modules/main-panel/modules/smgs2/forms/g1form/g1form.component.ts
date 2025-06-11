import {Component, Inject, Input, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";

import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {Smgs2G1Model} from "../../../../../../model/docs/smgs2-g1.model";
import { HttpClient, HttpParams } from "@angular/common/http";
import {SpinnerService} from "../../../../../../service/spinner.service";
import {translitString2ru} from "../../../../../../utils/translit";
import {environment} from "../../../../../../../environments/environment";
import {
  openNsiOtprSelectDialof
} from "../../../../../../commons/components/components/nsi/nsi-otpr/nsi-otpr.component";
import {NsiOtpr} from "../../../../../../commons/components/components/nsi/model/nsi-otpr.model";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";

@Component({
  selector: 'app-g1form',
  templateUrl: './g1form.component.html',
  styleUrls: ['./g1form.component.css']
})
export class G1formComponent implements OnInit {

  form!: FormGroup
  fieldMaxLength!:FormControlMaxValuesModel

  // Префикс перевод. Принимает значение <Имя Объекта>.
  translatePrefix:string='smgs2-g14form.'

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: Smgs2G1Model,
              private dialogRef: MatDialogRef<G1formComponent>,
              private http: HttpClient,
              private spinnerService: SpinnerService,
              public dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.fieldMaxLength= new FormControlMaxValuesModel(
      {"g1r": 512, "g2_": 10, "g15_1": 3, "g16r": 550, "g18r_1": 32, "g19r": 250, "g17_1": 10, "g1_dop_info": 512, "g2": 32, "g_2inn": 32});

    this.form = new FormGroup({
      "g1r": new FormControl(this.data.g1r, [Validators.maxLength( this.fieldMaxLength['g1r'])]),
      "g2_": new FormControl(this.data.g2_, [Validators.maxLength(this.fieldMaxLength['g2_'])]),
      "g15_1": new FormControl(this.data.g15_1, [Validators.maxLength(this.fieldMaxLength['g15_1'])]),
      "g16r": new FormControl(this.data.g16r, [Validators.maxLength(this.fieldMaxLength['g16r'])]),
      "g18r_1": new FormControl(this.data.g18r_1, [Validators.maxLength(this.fieldMaxLength['g18r_1'])]),
      "g19r": new FormControl(this.data.g19r, [Validators.maxLength(this.fieldMaxLength['g19r'])]),
      "g17_1": new FormControl(this.data.g17_1, [Validators.maxLength(this.fieldMaxLength['g17_1'])]),
      "g1_dop_info": new FormControl(this.data.g1_dop_info, [Validators.maxLength(this.fieldMaxLength['g1_dop_info'])]),
      "g2": new FormControl(this.data.g2, [Validators.maxLength(this.fieldMaxLength['g2'])]),
      "g_2inn": new FormControl(this.data.g_2inn, [Validators.maxLength(this.fieldMaxLength['g_2inn'])])
    })
  }

  translitG1() {
    if (this.form) {
      let str: string[] = [],
        g1r = translitString2ru(this.form.get('g1r')?.value),
        g2_ = translitString2ru(this.form.get('g2_')?.value),
        g16r = this.form.get('g16r')?.value,
        g18r_1 = translitString2ru(this.form.get('g18r_1')?.value),
        g19r = translitString2ru(this.form.get('g19r')?.value),
        g17_1 = translitString2ru(this.form.get('g17_1')?.value),
        g1_dop_info = this.form.get('g1_dop_info')?.value;
      this.form.patchValue({g1r, g2_, g18r_1, g19r, g17_1});
      // ищем названеи страны в справочнике
      if (g16r && g16r.length > 0) {
        let httpParams = new HttpParams()
          .append('query', g16r)
          .append('page', 1)
          .append('start', 0)
          .append('limit', 10);
        this.spinnerService.showSpinner();
        this.http.post<{ total: number, rows: { anaim: string, krnaim: string }[] }>(environment.baseUrl + '/Nsi_countries_view.do', httpParams,
          {withCredentials: true})
          .subscribe({
              next: result => {
                this.spinnerService.hideSpinner();
                let found = false;
                for (const country of result.rows) {
                  if (g16r.toLowerCase() === country['krnaim'].toLowerCase()) {
                    found = true;
                    this.form.patchValue({g16r: country['krnaim']});
                    // если есть латинское название берем
                    if (country['anaim'] && country['anaim'].length > 0)
                      g16r = country['anaim'];
                    else// если нет транслитерируем кирилицу
                      g16r = translitString2ru(country['krnaim']);
                    break;
                  }
                }
                if (!found) {
                  g16r = translitString2ru(g16r);
                  this.form.patchValue({g16r});
                }
                // собираем g1_dop_info
                if (g1r)
                  str.push(g1r);
                if (g2_)
                  str.push(g2_);
                if (g19r)
                  str.push(g19r);
                if (g18r_1)
                  str.push(g18r_1);
                if (g16r)
                  str.push(g16r);
                if (g17_1)
                  str.push(g17_1);
                g1_dop_info = (str.length > 0 ? (str.join(', ') + '\n') : '') + (g1_dop_info ? g1_dop_info.trim() : '');
                this.form.patchValue({g1_dop_info});
              },
              error: err => {
                this.spinnerService.hideSpinner();
                console.log(err);
              }
            }
          );
      }
    }
  }

  save() {
    this.dialogRef.close(this.form.value);
  }

  clearForm() {
    this.form.reset();
  }

  selectOtpr() {
    openNsiOtprSelectDialof(this.dialog,this.form.get('g1r')?.value).subscribe(
      (value:NsiOtpr) => {
        // console.log('selectOtpr',value)
        this.form.patchValue({
          ...value
        })
      }
    )
  }
}
export function openG1formDialog(dialog: MatDialog, model:Smgs2G1Model){
  let dialogRef = dialog.open(G1formComponent, {
    width: '600px',
    height: '90%',
    panelClass:'modal-panel',
    disableClose: true,
    data: model
  });
  return dialogRef.afterClosed();
}
