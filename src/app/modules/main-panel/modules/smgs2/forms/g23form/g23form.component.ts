import {Component, Inject, Input, OnInit} from '@angular/core';
import {FormArray, FormControl, FormGroup, Validators} from "@angular/forms";
import {MatTabChangeEvent} from "@angular/material/tabs";
import {MAT_DIALOG_DATA, MatDialog, MatDialogRef} from "@angular/material/dialog";
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from "@angular/material/core";
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {CimSmgsPlatel} from "../../../../../../model/docs/cimsmgs-platel";
import {SpinnerService} from "../../../../../../service/spinner.service";
import {HttpClient, HttpParams} from "@angular/common/http";
import {FormControlMaxValuesModel} from "../../../../../../model/form-control/form-control-max-values.model";
import {CdkDragDrop, moveItemInArray} from "@angular/cdk/drag-drop";

@Component({
  selector: 'app-g23form',
  templateUrl: './g23form.component.html',
  styleUrls: ['./g23form.component.css'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: []},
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
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string='smgs2-g23form.'
  form!: FormGroup
  selectedTab = 0;
  fieldMaxLength = new FormControlMaxValuesModel({
    "codDir": 2,
    "dorR": 5,
    "codPer": 4,
    "namePer": 80,
    "platR": 45,
    "primR": 400,
    "kplat": 50,
    "kplat1": 50,
    "kplat3": 50,
    "prim": 400,
    "nDog": 20
  });

  constructor(@Inject(MAT_DIALOG_DATA) public data: CimSmgsPlatel[],
              private dialogRef: MatDialogRef<G23formComponent>
  ) {
    console.log('initData', this.data)
  }

  ngOnInit(): void {


    this.buildFormData();
  }

  private buildFormData() {

    this.form = new FormGroup({
      platels: new FormArray([])
    })
    // console.log(this.data);
    for (let i = 0; i < this.data.length; i++) {
      // если есть свойство select выбираем эту вкладку как текущую и удаляем свойство
      if (this.data[i].select) {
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
      "codDir": new FormControl(this.data[idx].codDir, [Validators.maxLength(this.fieldMaxLength['codDir'])]),
      "dorR": new FormControl(this.data[idx].dorR, [Validators.maxLength(this.fieldMaxLength['dorR'])]),
      "codPer": new FormControl(this.data[idx].codPer, [Validators.maxLength(this.fieldMaxLength['codPer'])]),
      "namePer": new FormControl(this.data[idx].namePer, [Validators.maxLength(this.fieldMaxLength['namePer'])]),
      "platR": new FormControl(this.data[idx].platR, [Validators.maxLength(this.fieldMaxLength['platR'])]),
      "primR": new FormControl(this.data[idx].primR, [Validators.maxLength(this.fieldMaxLength['primR'])]),
      "kplat": new FormControl(this.data[idx].kplat, [Validators.maxLength(this.fieldMaxLength['kplat'])]),
      "kplat1": new FormControl(this.data[idx].kplat1, [Validators.maxLength(this.fieldMaxLength['kplat1'])]),
      "kplat3": new FormControl(this.data[idx].kplat3, [Validators.maxLength(this.fieldMaxLength['kplat3'])]),
      "prim": new FormControl(this.data[idx].prim, [Validators.maxLength(this.fieldMaxLength['prim'])]),
      "nDog": new FormControl(this.data[idx].nDog, [Validators.maxLength(this.fieldMaxLength['nDog'])]),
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
    return <FormGroup>(<FormArray>this.form?.get('platels'))?.at(idx);
  }
}

export function openg23formDialog(dialog: MatDialog, data: CimSmgsPlatel[]) {
  let dialogRef = dialog.open(G23formComponent, {
    width: '600px',
    height: '93%',
    disableClose: true,
    data: data
  });
  return dialogRef.afterClosed()
}
