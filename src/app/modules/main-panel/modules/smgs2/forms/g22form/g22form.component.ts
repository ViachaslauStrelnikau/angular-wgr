import {Component, Inject, Input, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from "@angular/forms";
import {MatTabChangeEvent} from "@angular/material/tabs";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {CimSmgsPerevoz} from "../../../../../../model/docs/cimSmgsPerevoz";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";
import {CdkDragDrop, moveItemInArray} from "@angular/cdk/drag-drop";

@Component({
  selector: 'app-g22form',
  templateUrl: './g22form.component.html',
  styleUrls: ['./g22form.component.css']
})
export class G22formComponent implements OnInit {

  form!: FormGroup
  fieldMaxLength = new FormControlMaxValuesModel({
    'admStBeg': 2,
    'admStEnd': 2,
    'codStBeg': 6,
    'codStEnd': 6,
    'codePer': 4,
    'namPer': 80,
    'stBeg': 48,
    'stEnd': 48
  });
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g22form.'

  selectedTab = 0;

  constructor(@Inject(MAT_DIALOG_DATA) public data: CimSmgsPerevoz[],
              private dialogRef: MatDialogRef<G22formComponent>
  ) {
  }

  ngOnInit(): void {
    this.buildFormData();
  }

  private buildFormData() {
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

  onDrop(event: CdkDragDrop<string[]>) {

    const previousIndex = parseInt(event.previousContainer.id.replace('list-', ''), 10);
    const newIndex = parseInt(event.container.id.replace('list-', ''), 10);
    this.data[previousIndex].sort = newIndex;
    this.data[newIndex].sort = previousIndex;
    moveItemInArray(this.data, previousIndex, newIndex);
    this.buildFormData()
  }

  getTabsList() {
    const tabs = [];
    for (let i = 0; i < this.data.length; i++) {
      tabs.push('list-' + i);
    }
    return tabs;
  }

  trackByIndexFn(index: any, item: any) {
    // console.log(index)
    return index
  }

  getFormControl(idx: number): FormGroup {
    return <FormGroup>(<FormArray>this.form?.get('perevozs'))?.at(idx);
  }
}


export function openG22formDialog(dialog: MatDialog, data: CimSmgsPerevoz[]) {
  let dialogRef = dialog.open(G22formComponent, {
    width: '600px',
    minHeight: '500px',
    height: '70%',
    disableClose: true,
    panelClass:'modal-panel',
    data: data
  });
  return dialogRef.afterClosed()
}
