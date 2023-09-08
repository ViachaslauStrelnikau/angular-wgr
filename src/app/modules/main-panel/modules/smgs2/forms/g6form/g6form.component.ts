import {Component, Inject, Input, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from "@angular/forms";
import {MatTabChangeEvent} from "@angular/material/tabs";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {CimSmgsDocs} from "../../../../../../model/docs/cimsmgs-docs";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";
import {CdkDragDrop, moveItemInArray} from "@angular/cdk/drag-drop";

@Component({
  selector: 'app-g6form',
  templateUrl: './g6form.component.html',
  styleUrls: ['./g6form.component.css']
})
export class G6formComponent implements OnInit {

  form!: FormGroup;
  fieldMaxLength = new FormControlMaxValuesModel(
    {'text': 500, 'text2': 240, 'text3': 240, 'text4': 3}
  );
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g6form.'

  selectedTab = 0;

  constructor(@Inject(MAT_DIALOG_DATA) public data: CimSmgsDocs[],
              private dialogRef: MatDialogRef<G6formComponent>
  ) {
  }

  ngOnInit(): void {
    this.buildFormData();
  }

  private buildFormData() {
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
      "fieldNum": new FormControl(this.data[idx].fieldNum, []),

      "hid": new FormControl(this.data[idx].hid),
      "sort": new FormControl(this.data[idx].sort, [])
    });
    formGroup.patchValue({code: '1', fieldNum: '13'})
    return formGroup;
  }

  add() {
    const doc=new CimSmgsDocs();

    doc.sort=this.data.length;
    doc.fieldNum='13';
    console.log('doc6 add',doc);
    this.data.push(doc);
    (<FormArray>this.form.controls['cimSmgsDocses13']).push(this.addFormControlToModel(this.data.length - 1));
    this.selectedTab = this.data.length - 1;

  }

  delete() {
    this.data.splice(this.selectedTab, 1);
  }

  tabChanged(tabChangeEvent: MatTabChangeEvent): void {
    this.selectedTab = tabChangeEvent.index;
  }

  save() {
    this.dialogRef.close(this.form.value['cimSmgsDocses13']);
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
    return <FormGroup>(<FormArray>this.form?.get('cimSmgsDocses13'))?.at(idx);
  }
}

export function openG6formDialog(dialog: MatDialog, data: CimSmgsDocs[]) {
  let dialogRef = dialog.open(G6formComponent, {
    width: '600px',
    height: '70%',
    disableClose: true,
    panelClass: 'modal-panel',
    data: data
  });
  return dialogRef.afterClosed();
}
