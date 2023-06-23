import {Component, OnDestroy, OnInit} from '@angular/core';
import {VgctgrService} from "../vgctgr.service";
import {Subscription} from "rxjs";
import {MatDialog} from "@angular/material/dialog";
import {CimSmgsGruz} from "../../../../../../../model/docs/cimsmgs-gruz.model";
import {NsiGngComponent} from "../../../../../../../commons/components/components/nsi/nsi-gng/nsi-gng.component";
import {NsiGng} from "../../../../../../../commons/components/components/nsi/model/nsi-gng.model";
import {NsiEtsng} from "../../../../../../../commons/components/components/nsi/model/nsi-etsng.model";
import {NsiEtsngComponent} from "../../../../../../../commons/components/components/nsi/nsi-etsng/nsi-etsng.component";
import {NsiUpakComponent} from "../../../../../../../commons/components/components/nsi/nsi-upak/nsi-upak.component";
import {NsiUpak} from "../../../../../../../commons/components/components/nsi/model/nsi-upak.model";

@Component({
  selector: 'app-vgctgr-gr-details',
  templateUrl: './vgctgr-gr-details.component.html',
  styleUrls: ['./vgctgr-gr-details.component.css']
})
export class VgctgrGrDetailsComponent implements OnInit, OnDestroy {

  constructor(public ctvggrService: VgctgrService,
              private dialog: MatDialog) {
  }

  value: CimSmgsGruz = new CimSmgsGruz();
  sub: Subscription | undefined;

  ngOnInit(): void {
    this.sub = this.ctvggrService.selectedItem.subscribe(
      value => {
        if (value && value.dataGruz) {
          this.value = value.dataGruz;
        }
      }
    )
  }

  focusOutEvent(event: Event) {
    this.ctvggrService.dataSubject.next(this.ctvggrService.data);
  }

  selectGng() {
    let dialogRef = this.dialog.open(NsiGngComponent, {
      width: '1024px',
      height: '90%',
      data: this.value.kgvn?this.value.kgvn:''
    });
    dialogRef.afterClosed().subscribe(
      (value: NsiGng) => {
        if(value) {
          this.value.kgvn = value.code;
          this.value.nzgr = value.name;
          this.value.nzgrEu = value.nameEn;
          this.ctvggrService.dataSubject.next(this.ctvggrService.data);
        }
      }
    )
  }

  selectEtsng() {
    let dialogRef = this.dialog.open(NsiEtsngComponent, {
      width: '600px',
      height: '90%',
      data: this.value.kgvn?this.value.kgvn:''
    });
    dialogRef.afterClosed().subscribe(

      (value: NsiEtsng) => {
        if(value) {
          this.value.ekgvn = value.code;
          this.value.enzgr = value.name;
          this.ctvggrService.dataSubject.next(this.ctvggrService.data);
        }
      }
    )
  }

  selectUpak() {
    let dialogRef = this.dialog.open(NsiUpakComponent, {
      width: '600px',
      height: '90%',
      data:''
    });
    dialogRef.afterClosed().subscribe(

      (value: NsiUpak) => {
        if(value) {
          this.value.kypk = value.kypk;
          this.value.upak = value.nzypRu;
          this.value.upakForeign=value.nzypDe;
          this.ctvggrService.dataSubject.next(this.ctvggrService.data);
        }
      }
    )
  }

  ngOnDestroy(): void {
    if (this.sub)
      this.sub.unsubscribe();
  }
}
