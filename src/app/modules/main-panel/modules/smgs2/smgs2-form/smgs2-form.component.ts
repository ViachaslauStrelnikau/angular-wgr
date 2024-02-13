import {Component, Inject, Input, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {Smgs2Service} from "./smgs2.service";
import {
  DateAdapter,
  ErrorStateMatcher,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  ShowOnDirtyErrorStateMatcher
} from "@angular/material/core";
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {MatDialog} from "@angular/material/dialog";
import {openG1formDialog} from "../forms/g1form/g1form.component";
import {openG4formDialog} from "../forms/g4form/g4form.component";
import {openG22formDialog} from "../forms/g22form/g22form.component";
import {openG6formDialog} from "../forms/g6form/g6form.component";
import {openg23formDialog} from "../forms/g23form/g23form.component";
import {openPlombsForm} from "../forms/plombs-form/plombs-form.component";
import {openG24formDialog} from "../forms/g24form/g24form.component";
import {openVgctgrFormDialog} from "../forms/vgctgr-form/vgctgr-form.component";
import * as moment from "moment";
import {CimSmgs} from "../../../../../model/docs/cimsmgs";
import {Button} from "../../../../../model/Button.model";
import {Smgs2G1Model} from "../../../../../model/docs/smgs2-g1.model";
import {Smgs2G4Model} from "../../../../../model/docs/smgs2-g4.model";
import {
  openNsiMassesSelectDialog
} from "../../../../../commons/components/components/nsi/nsi-masses/nsi-masses.component";
import {NsiMass} from "../../../../../commons/components/components/nsi/model/nsi-mass.model";
import {
  openNsiStaSelectDialog
} from "../../../../../commons/components/components/nsi/nsi-sta/nsi-sta.component";
import {NsiSta} from "../../../../../commons/components/components/nsi/model/nsi-sta.model";
import {CimSmgsGruz} from "../../../../../model/docs/cimsmgs-gruz.model";
import {CimSmgsCarlist} from "../../../../../model/docs/cimsmgs-carlist.model";
import {CimSmgsPlomb} from "../../../../../model/docs/cimsmgs-plomb.model";
import {CimSmgsPerevoz} from "../../../../../model/docs/cimSmgsPerevoz";
import {CimSmgsPlatel} from "../../../../../model/docs/cimsmgs-platel";
import {CimSmgsDocs} from "../../../../../model/docs/cimsmgs-docs";
import {ActivatedRoute, Params} from "@angular/router";
import {Icons} from "../../../../../commons/icons";
import {CanComponentDeactivate} from "../../../../../service/can-deactivate/can-component-deactivate";
import {Observable} from "rxjs";
import {MAT_FORM_FIELD_DEFAULT_OPTIONS} from "@angular/material/form-field";
import {TranslatePipe} from "@ngx-translate/core";


@Component({
  selector: 'app-smgs2',
  templateUrl: './smgs2-form.component.html',
  styleUrls: ['./smgs2-form.component.css'],
  providers: [
    {provide: ErrorStateMatcher, useClass: ShowOnDirtyErrorStateMatcher},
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
    },
    {provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: {appearance: 'outline', subscriptSizing: 'fixed'}}
  ]
})
export class Smgs2FormComponent implements OnInit, CanComponentDeactivate {

  form!: FormGroup;
  translatePrefix: string = 'smgs2-form.'
  @Input()
  dataObj: CimSmgs = new CimSmgs()
  buttons: Button[] = [
    {
      text: 'btnVed', iconCls: Icons.DOCUMENT, class: 'medium-button', menu: [
        {text: 'btnVag', iconCls: Icons.WAGON, class: 'medium-button'},
        {text: 'btnCont', iconCls: Icons.CONTAINER, class: 'medium-button'}
      ]
    },
    {text: 'btnSave', iconCls: Icons.SAVE, handler: this.saveSmgs.bind(this), class: 'medium-button'},
    {text: 'btnSaveExit', iconCls: Icons.SAVE, handler: this.saveExit.bind(this), class: 'medium-button'},
    {text: 'btnSavePrint', iconCls: Icons.SAVE_PDF, handler: this.saveSmgs.bind(this), class: 'medium-button'},
    {
      text: 'btnSavePrintFirst',
      iconCls: Icons.SAVE_PDF,
      handler: this.saveAndPreview.bind(this),
      class: 'medium-button'
    },
    {text: 'btnClose', iconCls: Icons.DELETE, handler: this.exit.bind(this), class: 'medium-button'}
  ]

  constructor(
    private smgs2Service: Smgs2Service,
    public dialog: MatDialog,
    private route: ActivatedRoute,
    @Inject(MAT_DATE_LOCALE) private _locale: string,
    private translate:TranslatePipe
    ) {
  }

  ngOnInit(): void {

    this.route.params.subscribe(
      (params: Params) => {
        console.log('smgs2 init',params);
        if(this.route.snapshot.url.join('').indexOf('newVag')!==-1){
          const smgs=this.smgs2Service.createContVag(params['route'],false);
          this.smgs2Service.currentDoc.next(smgs);
          return;
        }

        if(this.route.snapshot.url.join('').indexOf('newCont')!==-1){
          const smgs= this.smgs2Service.createContVag(params['route'],true);
          this.smgs2Service.currentDoc.next(smgs);
          return;
        }

        this.smgs2Service.params["smgs.hid"] = params['smgsHid'];
        this.smgs2Service.params["smgs.packDoc.hid"] = params['packHid'];
        this.smgs2Service.getSmgs().subscribe(
          {
            next: value => {
              // console.log(value['doc'])
              this.dataObj = value.doc;
              this.dataObj.type = 12;
              this.dataObj.docType1 = 7;
            },
            error: error => {
              //Todo error handling
              console.log(error);
            }
          }
        )
      }
    )

    // console.log('init',this.dataObj.g22)
    this.form = new FormGroup({
      g2_: new FormControl(this.dataObj.g2_, [Validators.maxLength(32)]),
      g5_: new FormControl(this.dataObj.g5_, [Validators.maxLength(32)]),
      g12: new FormControl(this.dataObj.g12, [Validators.maxLength(2)]),
      g14: new FormControl(this.dataObj.g14, [Validators.maxLength(64)]),
      g102r: new FormControl(this.dataObj.g102r, [Validators.maxLength(80)]),
      g101r: new FormControl(this.dataObj.g101r, [Validators.maxLength(80)]),
      g121: new FormControl(this.dataObj.g121, [Validators.maxLength(74)]),
      g2017: new FormControl(this.dataObj.g2017, [Validators.maxLength(250)]),
      g162r: new FormControl(this.dataObj.g162r, [Validators.maxLength(80)]),
      g163r: new FormControl(this.dataObj.g163r, [Validators.maxLength(6)]),
      g171: new FormControl(this.dataObj.g171, [Validators.maxLength(2)]),
      g17: new FormControl(this.dataObj.g17, [Validators.maxLength(6)]),
      g16_dop_info: new FormControl(this.dataObj.g16_dop_info, [Validators.maxLength(80)]),
      zayav_otpr: new FormControl(this.dataObj.zayav_otpr, [Validators.maxLength(2048)]),
      g24T: new FormControl(this.dataObj.g24T, [Validators.min(0)]),
      g24B: new FormControl(this.dataObj.g24B, [Validators.min(0)]),
      g2012: new FormControl(this.dataObj.g2012, []),
      g11_prim: new FormControl(this.dataObj.g11_prim, [Validators.maxLength(2048)]),
      g22: new FormControl(this.dataObj.g22, []),
      gs_48: new FormControl(this.dataObj.gs_48, [Validators.maxLength(50)]),
      g15r: new FormControl(this.dataObj.g15r, [Validators.maxLength(1024)]),
      g281: new FormControl(this.dataObj.g281),
      g26: new FormControl(this.dataObj.g26, [Validators.maxLength(4096)]),
      g694: new FormControl(this.dataObj.g694, [Validators.maxLength(50)]),
      kind: new FormControl(this.dataObj.kind, [Validators.maxLength(50)]),
      sort: new FormControl(this.dataObj.sort, [Validators.min(0)]),
      perevozchik: new FormControl(this.dataObj.perevozchik),
      npoezd: new FormControl(this.dataObj.npoezd, [Validators.maxLength(32)]),
      g1c: new FormControl(this.dataObj.g1c),
      g4c: new FormControl(this.dataObj.g4c),
      g7c: new FormControl(this.dataObj.g7c),
      g9c: new FormControl(this.dataObj.g9c),
      g15c: new FormControl(this.dataObj.g15c),
      g19c: new FormControl(this.dataObj.g19c),
      "disp.g1": new FormControl(),
      "disp.g4": new FormControl(),
      "disp.g6": new FormControl(),
      "disp.g24": new FormControl()
    });

    this.smgs2Service.currentDoc.subscribe(
      {
        next: (value: CimSmgs | undefined) => {
          if (value) {
            // console.log(value)
            this.dataObj = value;
            this.dataObj.type = 12;
            this.dataObj.docType1 = 7;
            this.form.patchValue(this.dataObj);
            this.form.patchValue(this.smgs2Service.reCalculateTaraBruttoKont(this.dataObj))
            this.initDisp();
          }
          // console.log(this.form)
        },
        error: error => {
          //Todo error handling
          console.log(error);
        }
      }
    )
  }

  dateG281Change() {
    this.form.value.g281 = moment(this.form.value.g281).format("YYYY-MM-DD")
  }

  /**
   * Выводим окно изменения г.1
   */
  g1change() {
    let dat = Object.assign(new Smgs2G1Model(), this.dataObj);
    openG1formDialog(this.dialog, dat).subscribe(
      value => {
        if (value) {
          // @ts-ignore
          Object.keys(value).map(key => this.dataObj[key] = value[key]);
          this.form.patchValue(this.dataObj);
          this.setDisplayedFieldG1();
        }
      }
    )
  }

  /**
   * Выводим окно изменения г.4
   */
  g4change() {
    let dat = Object.assign(new Smgs2G4Model(), this.dataObj);
    openG4formDialog(this.dialog, dat).subscribe(
      value => {
        if (value) {
          // @ts-ignore
          Object.keys(value).map(key => this.dataObj[key] = value[key]);
          this.form.patchValue(this.dataObj);
          this.setDisplayedFieldG4();
        }
      }
    )
  }

  /**
   * Выводим окно изменения г.6
   */
  g6change() {
    openG6formDialog(this.dialog, [...this.dataObj.cimSmgsDocses13]).subscribe(
      value => {
        if (value) {
          console.log(value)
          this.dataObj.cimSmgsDocses13 = [...value];
          this.setDisplayedFieldG6();
        }
      }
    )
  }

  /**
   * Выводим окно изменения г.15
   */
  g15change() {
    openVgctgrFormDialog(this.dialog, this.dataObj.cimSmgsCarLists).subscribe(
      value => {
        if (value)
          this.dataObj.cimSmgsCarLists = value;

        // удаляем отметки для предвыбора вагонов/конетйнеров
        for (const cimSmgsCarList of this.dataObj.cimSmgsCarLists) {
          delete cimSmgsCarList.select
          for (const cimSmgsGruz of cimSmgsCarList.cimSmgsGruzs) {
            delete cimSmgsGruz.select;
          }

          for (const konlist of cimSmgsCarList.cimSmgsKonLists) {
            delete konlist.select;
            for (const cimSmgsGruz of konlist.cimSmgsGruzs) {
              delete cimSmgsGruz.select;
            }
          }
        }
        this.form.patchValue(
          this.smgs2Service.reCalculateTaraBruttoKont(this.dataObj)
        )
      }
    )
  }

  /**
   * Выводим окно изменения г.21
   */
  g21change() {
    openNsiMassesSelectDialog(this.dialog, this.form.get('gs_48')?.value)
      .subscribe(
        (value: NsiMass) => {
          if (value)
            this.form.patchValue({'gs_48': value.massName})
        }
      )
  }

  /**
   * Выводим окно изменения г.19
   */
  plombsChange() {
    openPlombsForm(this.dialog, this.dataObj.cimSmgsCarLists)
      .subscribe(
        value => {
          if (value)
            this.dataObj.cimSmgsCarLists = value;
        }
      )
  }

  /**
   * Выводим окно изменения г.22 Перевозчики
   */
  g22change() {
    openG22formDialog(this.dialog, [...this.dataObj.cimSmgsPerevoz])
      .subscribe(
        value => {
          if (value)
            this.dataObj.cimSmgsPerevoz = [...value];
        }
      )
  }

  /**
   * Выводим окно изменения г.22 Уплата провозных пошлин
   */
  g23change() {
    openg23formDialog(this.dialog, [...this.dataObj.cimSmgsPlatels]).subscribe(
      value => {
        if (value)
          this.dataObj.cimSmgsPlatels = [...value];
      }
    )
  }

  /**
   * Выводим окно изменения г.22 Документы
   */
  g24change() {
    openG24formDialog(this.dialog, this.dataObj.cimSmgsCarLists)
      .subscribe(
        value => {
          console.log('save', value)
          if (value) {
            this.dataObj.cimSmgsCarLists = value;
            this.setDisplayedFieldG24();
          }
        }
      )
  }

  /**
   * Выводим окно изменения г.2 Выбор станции отправления
   */
  g2change() {
    openNsiStaSelectDialog(this.dialog, this.form.get('g162r')?.value)
      .subscribe(
        (value: NsiSta) => {
          if (value) {
            this.form.patchValue({
              g162r: value.staName,
              g163r: value.mnamerus,
              g16_dop_info: (value.staNameEn + ' ' + value.staNameCh),
              g171: value.managno,
              g17: value.staNo
            })
          }
        }
      )
  }

  /**
   * Выводим окно изменения г.5 Выбор станции отправления
   */
  g5change() {
    openNsiStaSelectDialog(this.dialog, this.form.get('g101r')?.value).subscribe(
      (value: NsiSta) => {
        // console.log('g5change',value);
        if (value) {
          this.form.patchValue({
            g101r: value.staName,
            g102r: value.mnamerus,
            g2017: (value.staNameEn + ' ' + value.staNameCh),
            g121: value.managno,
            g12: value.staNo
          })
        }
      }
    )
  }

  /**
   * Инициализирует служебные поля отображения информации
   */
  initDisp() {
    this.setDisplayedFieldG1();
    this.setDisplayedFieldG4();
    this.setDisplayedFieldG6();
    this.setDisplayedFieldG24();
  }

  /**
   * Инициализирует служебное поле графы 1
   */
  setDisplayedFieldG1() {
    var res = [],
      row = [],
      obj = this.dataObj;

    // 1 row
    if (obj.g1r)
      res.push(obj.g1r);

    // 2 row
    // адресс
    if (obj.g19r)
      row.push(obj.g19r);
    // город
    if (obj.g18r_1)
      row.push(obj.g18r_1);
    // страна
    if (obj.g16r)
      row.push(obj.g16r);
    // индекс
    if (obj.g17_1)
      row.push(obj.g17_1);
    //ОКПО
    if (obj.g2_)
      row.push('ОКПО ' + obj.g2_);
    // ИНН
    if (obj.g_2inn)
      row.push('ИИН ' + obj.g_2inn);
    if (row.length > 0) {
      res.push(row.join(', '));
      row = [];
    }
    // 3 row
    // доп. инфо
    if (obj.g1_dop_info)
      res.push('ИИН ' + obj.g1_dop_info);

    this.form.patchValue({"disp.g1": res.join("\n")});
  }

  /**
   * Инициализирует служебное поле графы 4
   */
  setDisplayedFieldG4() {
    var res = [],
      row = [],
      obj = this.dataObj;

    // 1 row
    if (obj.g4r)
      res.push(obj.g4r);

    // 2 row
    // адресс
    if (obj.g49r)
      row.push(obj.g49r);
    // город
    if (obj.g48r)
      row.push(obj.g48r);
    // страна
    if (obj.g46r)
      row.push(obj.g46r);
    // индекс
    if (obj.g47_1)
      row.push(obj.g47_1);
    //ОКПО
    if (obj.g5)
      row.push('ОКПО ' + obj.g5);
    // ИНН
    if (obj.g_5inn)
      row.push('ИИН ' + obj.g_5inn);
    if (row.length > 0) {
      res.push(row.join(', '));
      row = [];
    }

    // 3 row
    // доп. инфо
    if (obj.g4_dop_info)
      res.push('ИИН ' + obj.g4_dop_info);

    this.form.patchValue({"disp.g4": res.join("\n")});
  }

  /**
   * Инициализирует служебное поле графы 6
   */
  setDisplayedFieldG6() {
    let res = [],
      row = [];
    for (const doc of this.dataObj.cimSmgsDocses13) {
      if (doc.text3)
        row.push(doc.text3);
      if (doc.text2)
        row.push(doc.text2);
      if (doc.text)
        row.push(doc.text);
      res.push(row.join('-'));
      row = [];
    }
    this.form.patchValue({"disp.g6": res.join("\n")});
  }

  /**
   * Инициализирует служебное поле графы 24
   */
  setDisplayedFieldG24() {
    // console.log('setDisplayedFieldG24');
    let docs9 = this.getDocs9(),
      res: string[] = [];
    for (const doc of docs9) {
      let rowString = [];
      if (doc.text)
        rowString.push(doc.text + ':');
      if (doc.ndoc)
        rowString.push(doc.ndoc);
      if (doc.dat)
        rowString.push('от ' + doc.dat);
      res.push(rowString.join(' '));
    }
    this.form.patchValue({"disp.g24": res.join("\n")});
  }

  /**
   * Подготавливает документ для сохранения
   */
  prepareDocForSave() {
    Object.assign(this.dataObj, this.form.value)
  }

  saveAndPreview() {
    this.prepareDocForSave();
    this.smgs2Service.saveAndPreview(this.dataObj);
  }

  /**
   * СОхраняет документ
   */
  saveSmgs() {
    this.prepareDocForSave();
    this.smgs2Service.saveAndDoNothing(this.dataObj);
  }

  saveExit() {
    this.smgs2Service.saveExit(this.dataObj);
  }

  exit() {
    this.smgs2Service.exit();
  }

  /**
   * выполняется при двойном счелчке по таблицк графы 15
   * @param row выбранная строка
   */
  onG15dblClick(row: CimSmgsGruz) {
    row.select = true;
    console.log('onG15dblClick', row)
    this.g15change();
  }

  /**
   * выполняется при двойном счелчке по таблицк графы 7
   * @param row выбранная строка
   */
  onG7dblClick(row: CimSmgsCarlist) {
    row.select = true;
    console.log('onG7dblClick', row)
    this.g15change();
  }

  /**
   * выполняется при двойном счелчке по таблицк графы 19
   * @param row выбранная строка
   */
  onPlombDblClick(row: CimSmgsPlomb) {
    row.select = true;
    console.log('onPlombDblClick', row)
    this.plombsChange();
  }

  /**
   * выполняется при двойном счелчке по таблицк графы 22
   * @param row выбранная строка
   */
  onG22dblClick(row: CimSmgsPerevoz) {
    row.select = true;
    this.g22change();
  }

  /**
   * выполняется при двойном счелчке по таблицк графы 23
   * @param row выбранная строка
   */
  onG23dblClick(row: CimSmgsPlatel) {
    row.select = true;
    this.g23change();
  }

  /**
   * Проверить документ на соответствие электронной перевозке
   */
  checkSmgsEcarriege() {
    Object.assign(this.dataObj, this.form.value)
    this.smgs2Service.checkSmgsEcarriege(this.dataObj)
  }

  /**
   * Возвращает все грузы в документе
   */
  getGruzs(): CimSmgsGruz[] {
    let gruzs = [];
    for (const cimSmgsCarList of this.dataObj.cimSmgsCarLists) {
      gruzs.push(...cimSmgsCarList.cimSmgsGruzs);
      for (const cimSmgsKonList of cimSmgsCarList.cimSmgsKonLists) {
        gruzs.push(...cimSmgsKonList.cimSmgsGruzs);
      }
    }
    return gruzs;
  }

  /**
   * Возвращает все пломбы в документе
   */
  getPlombs(): CimSmgsPlomb[] {
    let plombs = [];

    for (const cimSmgsCarList of this.dataObj.cimSmgsCarLists) {
      plombs.push(...cimSmgsCarList.cimSmgsPlombs);
      for (const cimSmgsKonList of cimSmgsCarList.cimSmgsKonLists) {
        plombs.push(...cimSmgsKonList.cimSmgsPlombs);
      }
    }
    return plombs;
  }

  /**
   * Возвращает все документы приложенные отправителем в документе
   */
  getDocs9(): CimSmgsDocs[] {
    let docs = [];
    for (const cimSmgsCarList of this.dataObj.cimSmgsCarLists) {
      docs.push(...cimSmgsCarList.cimSmgsDocses9);
      for (const cimSmgsKonList of cimSmgsCarList.cimSmgsKonLists) {
        docs.push(...cimSmgsKonList.cimSmgsDocses9);
      }
    }
    return docs;
  }

  /**
   * Копия из шаблона или документа
   */
  templateCopy() {

  }

  g22auto() {
    this.smgs2Service.smgsPerevozAuto(this.dataObj);

  }

  canDeactivate(): Observable<boolean> | Promise<boolean> | boolean {
    return confirm('Do you want to discard the changes?');
  }

  getTranslation(name: string) {
    return this.translate.transform(this.translatePrefix+name)
  }
}
