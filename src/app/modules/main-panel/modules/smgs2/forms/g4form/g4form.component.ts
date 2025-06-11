import {Component, Inject, Input, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import { HttpClient, HttpParams } from "@angular/common/http";
import {Smgs2G4Model} from "../../../../../../model/docs/smgs2-g4.model";
import {SpinnerService} from "../../../../../../service/spinner.service";
import {
  openNsiOtprSelectDialof
} from "../../../../../../commons/components/components/nsi/nsi-otpr/nsi-otpr.component";
import {NsiOtpr} from "../../../../../../commons/components/components/nsi/model/nsi-otpr.model";
import {translitString2ru} from "../../../../../../utils/translit";
import {environment} from "../../../../../../../environments/environment";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";

@Component({
  selector: 'app-g4form',
  templateUrl: './g4form.component.html',
  styleUrls: ['./g4form.component.css']
})
export class G4formComponent implements OnInit {

  form!: FormGroup
  fieldMaxLength = new FormControlMaxValuesModel({
    "g4r": 512,
    "g5_": 10,
    "g45_1": 3,
    "g46r": 550,
    "g48r": 32,
    "g49r": 250,
    "g47_1": 10,
    "g4_dop_info": 512,
    "g5": 32,
    "g_5inn": 32
  });
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g14form.'

  constructor(@Inject(MAT_DIALOG_DATA) public data: Smgs2G4Model,
              private dialogRef: MatDialogRef<G4formComponent>,
              public dialog: MatDialog,
              private spinnerService: SpinnerService,
              private http: HttpClient
  ) {
  }

  ngOnInit(): void {

    this.form = new FormGroup({
      "g4r": new FormControl(this.data.g4r, [Validators.maxLength(this.fieldMaxLength['g4r'])]),
      "g5_": new FormControl(this.data.g5_, [Validators.maxLength(this.fieldMaxLength['g5_'])]),
      "g45_1": new FormControl(this.data.g45_1, [Validators.maxLength(this.fieldMaxLength['g45_1'])]),
      "g46r": new FormControl(this.data.g46r, [Validators.maxLength(this.fieldMaxLength['g46r'])]),
      "g48r": new FormControl(this.data.g48r, [Validators.maxLength(this.fieldMaxLength['g48r'])]),
      "g49r": new FormControl(this.data.g49r, [Validators.maxLength(this.fieldMaxLength['g49r'])]),
      "g47_1": new FormControl(this.data.g47_1, [Validators.maxLength(this.fieldMaxLength['g47_1'])]),
      "g4_dop_info": new FormControl(this.data.g4_dop_info, [Validators.maxLength(this.fieldMaxLength['g4_dop_info'])]),
      "g5": new FormControl(this.data.g5, [Validators.maxLength(this.fieldMaxLength['g5'])]),
      "g_5inn": new FormControl(this.data.g_5inn, [Validators.maxLength(this.fieldMaxLength['g_5inn'])])
    })
  }

  save() {
    this.dialogRef.close(this.form.value);
  }

  clearForm() {
    this.form.reset();
  }

  selectPoluch() {
    openNsiOtprSelectDialof(this.dialog, this.form.get('g4r')?.value).subscribe(
      (value: NsiOtpr) => {
        // console.log('selectPoluch',value)
        // если есть значение, то устанавливаем
        if (value) {
          this.form.patchValue({
            "g4r": value.g1r,
            "g5_": value.g2,
            "g45_1": value.g15_1,
            "g46r": value.g16r,
            "g48r": value.g18r,
            "g49r": value.g19r,
            "g47_1": value.g17_1,
            "g4_dop_info": value.dop_info,
            "g5": value.g3,
            "g_5inn": value,
          })
        }
      }
    )
  }

  translitG4() {
    if (this.form) {
      let str: string[] = [],
        g4r = translitString2ru(this.form.get('g4r')?.value),
        g5_ = translitString2ru(this.form.get('g5_')?.value),
        g46r = this.form.get('g46r')?.value,
        g48r = translitString2ru(this.form.get('g48r')?.value),
        g49r = translitString2ru(this.form.get('g49r')?.value),
        g47_1 = translitString2ru(this.form.get('g47_1')?.value),
        g4_dop_info = this.form.get('g4_dop_info')?.value;
      this.form.patchValue({g4r, g5_, g48r, g49r, g47_1});
      // ищем названеи страны в справочнике
      if (g46r && g46r.length > 0) {
        let httpParams = new HttpParams()
          .append('query', g46r)
          .append('page', 1)
          .append('start', 0)
          .append('limit', 10);
        this.spinnerService.showSpinner();
        this.http.post<{
          total: number,
          rows: { anaim: string, krnaim: string }[]
        }>(environment.baseUrl + '/Nsi_countries_view.do', httpParams,
          {withCredentials: true})
          .subscribe({
              next: result => {
                this.spinnerService.hideSpinner();
                let found = false;
                for (const country of result.rows) {
                  if (g46r.toLowerCase() === country['krnaim'].toLowerCase()) {
                    found = true;
                    this.form.patchValue({g16r: country['krnaim']});
                    // если есть латинское название берем
                    if (country['anaim'] && country['anaim'].length > 0)
                      g46r = country['anaim'];
                    else// если нет транслитерируем кирилицу
                      g46r = translitString2ru(country['krnaim']);
                    break;
                  }
                }
                if (!found) {
                  g46r = translitString2ru(g46r);
                  this.form.patchValue({g46r});
                }
                // собираем g4_dop_info
                if (g4r)
                  str.push(g4r);
                if (g5_)
                  str.push(g5_);
                if (g49r)
                  str.push(g49r);
                if (g48r)
                  str.push(g48r);
                if (g46r)
                  str.push(g46r);
                if (g47_1)
                  str.push(g47_1);
                g4_dop_info = (str.length > 0 ? (str.join(', ') + '\n') : '') + (g4_dop_info ? g4_dop_info.trim() : '');
                this.form.patchValue({g4_dop_info});
              },
              error: err => {
                this.spinnerService.hideSpinner();
                console.log(err)
              }
            }
          );
      }
    }
  }
}

export function openG4formDialog(dialog: MatDialog, data: Smgs2G4Model) {
  let dialogRef = dialog.open(G4formComponent, {
    width: '600px',
    height: '90%',
    disableClose: true,
    panelClass:'modal-panel',
    data: data
  });
  return dialogRef.afterClosed();
}
