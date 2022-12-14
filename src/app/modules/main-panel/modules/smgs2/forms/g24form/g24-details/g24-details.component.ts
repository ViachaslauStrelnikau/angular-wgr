import {Component, OnDestroy, OnInit} from '@angular/core';
import {G24FormService} from "../g24-form.service";
import {Subscription} from "rxjs";
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from "@angular/material/core";
import {MomentDateAdapter} from "@angular/material-moment-adapter";
import {MatDialog} from "@angular/material/dialog";
import * as moment from "moment";
import {Moment} from "moment";
import {CimSmgsDocs} from "../../../../../../../model/docs/cimsmgs-docs";
import {NsiFieldsOptComponent} from "../../../../../../../commons/components/components/nsi/nsi-fields-opt/nsi-fields-opt.component";
import {NsiFieldOpts} from "../../../../../../../commons/components/components/nsi/model/nsi-field-opts.model";

@Component({
  selector: 'app-g24-details',
  templateUrl: './g24-details.component.html',
  styleUrls: ['./g24-details.component.css'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: {
        parse: {
          dateInput: 'DD.MM.YY',
        },
        display: {
          dateInput: 'DD.MM.YY',
        },
      }
    }
  ]
})
export class G24DetailsComponent implements OnInit, OnDestroy {
  doc: CimSmgsDocs = new CimSmgsDocs();
  docSub: Subscription | undefined;
  date:Moment|undefined

  constructor(public g24FormService: G24FormService,
              private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {

    this.docSub = this.g24FormService.selectedItem.subscribe(
      node => {
        if (node && node.dataDocs) {
          this.doc = node.dataDocs;
          // формируем дату в проксиобъект, так как в основном объекте дата текст
          if(this.doc.dat)
            this.date=moment(this.doc.dat,'DD.MM.YY');
        }
      }
    )
  }

  selectFieldOpt() {
    let dialogRef = this.dialog.open(NsiFieldsOptComponent, {
      width: '80%',
      height: '90%',
      data: ''
    });
    dialogRef.afterClosed().subscribe(
      (value: NsiFieldOpts) => {
        if (value) {
          // console.log('value', value)
          this.doc.ncas = value.nsiFNcas;
          this.doc.text = value.nsiFDesc;
        }
      });
  }

  focusOutEvent(event: Event) {
    this.g24FormService.docsDataSubject.next(this.g24FormService.data);
  }

  ngOnDestroy(): void {
    if (this.docSub)
      this.docSub.unsubscribe();
  }

  /**
   * Устанавливаем дату в обхект модели
   */
  pickerChange() {
    // console.log(this.doc.dat)
    this.doc.dat = moment(this.date).format('DD.MM.YY');
    console.log(this.doc.dat)
  }
}
