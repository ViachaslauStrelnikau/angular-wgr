import {Component, Input} from '@angular/core';
import {MatDialog} from "@angular/material/dialog";
import {FormGroup} from "@angular/forms";
import {FormControlMaxValuesModel} from "../../../../../../../model/form-control/form-control-max-values.model";
import {CimSmgsDocs} from "../../../../../../../model/docs/cimsmgs-docs";
import {openNsiStaSelectDialog} from "../../../../../../../commons/components/components/nsi/nsi-sta/nsi-sta.component";
import {NsiSta} from "../../../../../../../commons/components/components/nsi/model/nsi-sta.model";

@Component({
  selector: 'app-g6form-item',
  templateUrl: './g6form-item.component.html',
  styleUrls: ['./g6form-item.component.css']
})
export class G6formItemComponent {


  @Input()
  form!: FormGroup

  @Input()
  data!: CimSmgsDocs

  @Input()
  fieldMaxLength!: FormControlMaxValuesModel

  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g6form.'

  constructor(     private dialog: MatDialog) {
  }


  selectSta() {
    openNsiStaSelectDialog(this.dialog, this.form.get('text')?.value).subscribe(
      (value: NsiSta) => {
        // console.log('g2change',value)
        if (value) {
          this.form.patchValue({
            text: value.staNo,
            text2: value.staName,
            text3: value.mnamerus,
            text4: value.managno,
          })
        }
      }
    )
  }
}
