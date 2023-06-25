import {Component, Inject, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from "@angular/forms";
import {MatTabChangeEvent} from "@angular/material/tabs";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {CimSmgsDocs} from "../../../../../../model/docs/cimsmgs-docs";
import {NsiStaComponent} from "../../../../../../commons/components/components/nsi/nsi-sta/nsi-sta.component";
import {NsiSta} from "../../../../../../commons/components/components/nsi/model/nsi-sta.model";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";

@Component({
  selector: 'app-g6form',
  templateUrl: './g6form.component.html',
  styleUrls: ['./g6form.component.css']
})
export class G6formComponent implements OnInit {

  form!: FormGroup;
  fieldMaxLength!: FormControlMaxValuesModel

  selectedTab = 0;

  // data: Smgs2G6Model[] = []

  constructor(@Inject(MAT_DIALOG_DATA) public data: CimSmgsDocs[],
              private dialogRef: MatDialogRef<G6formComponent>,
              private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {
    // this.data.push({text: '11', text2: '22', text3: '33', text4: '44', sort: 0, hid: 1, code: '1', fieldNum: '12'});
    // this.data.push({text: '55', text2: '66', text3: '77', text4: '88', sort: 0, hid: 1, code: '1', fieldNum: '12'});
    this.fieldMaxLength = new FormControlMaxValuesModel({'text': 500, 'text2': 240, 'text3': 240, 'text4': 3});
    this.form = new FormGroup({
      cimSmgsDocses13: new FormArray([])
    })

    for (let idx = 0; idx < this.data.length; idx++) {
      (<FormArray>this.form.controls['cimSmgsDocses13']).push(this.addFormControlToModel(idx));
    }
  }

  private addFormControlToModel(idx: number): FormGroup {
    const formGroup = new FormGroup({
      "text": new FormControl(this.data[idx].text, [Validators.maxLength(this.fieldMaxLength['text'])]),
      "text2": new FormControl(this.data[idx].text2, [Validators.maxLength(this.fieldMaxLength['text2'])]),
      "text3": new FormControl(this.data[idx].text3, [Validators.maxLength(this.fieldMaxLength['text3'])]),
      "text4": new FormControl(this.data[idx].text4, [Validators.maxLength(this.fieldMaxLength['text4'])]),
      "code": new FormControl(this.data[idx].code, []),
      "fieldNum": new FormControl(this.data[idx].fieldNum, [])
    });
    formGroup.patchValue({code: '1', fieldNum: '13'})
    return formGroup;
  }

  add() {
    this.data.push(new CimSmgsDocs());
    (<FormArray>this.form.controls['cimSmgsDocses13']).push(this.addFormControlToModel(this.data.length - 1));
    this.selectedTab = this.data.length - 1;

  }

  delete() {
    this.data.splice(this.selectedTab, 1);
  }

  tabChanged(tabChangeEvent: MatTabChangeEvent): void {
    this.selectedTab = tabChangeEvent.index;
  }


  selectSta() {
    let currForm = (<FormArray>this.form.controls['cimSmgsDocses13']).at(this.selectedTab),
      val = currForm.get('text')?.value,
      dialogRef = this.dialog.open(NsiStaComponent, {
        width: '90%',
        height: '80%',
        data: val ? val : ''
      });
    dialogRef.afterClosed().subscribe(
      (value: NsiSta) => {
        // console.log('g2change',value)
        if (value) {
          currForm.patchValue({
            text: value.staNo,
            text2: value.staName,
            text3: value.mnamerus,
            text4: value.managno,
          })
        }
      }
    )
  }

  save() {
    this.dialogRef.close(this.form.value['cimSmgsDocses13']);
  }
}
