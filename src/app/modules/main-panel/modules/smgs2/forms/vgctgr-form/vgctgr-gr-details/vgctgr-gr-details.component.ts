import {Component, OnDestroy, OnInit} from '@angular/core';
import {VgctgrService} from "../vgctgr.service";
import {Subscription} from "rxjs";
import {MatDialog} from "@angular/material/dialog";
import {CimSmgsGruz} from "../../../../../../../model/docs/cimsmgs-gruz.model";
import {
  openNsiGngSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-gng/nsi-gng.component";
import {NsiGng} from "../../../../../../../commons/components/components/nsi/model/nsi-gng.model";
import {NsiEtsng} from "../../../../../../../commons/components/components/nsi/model/nsi-etsng.model";
import {
  openNsiEtsngSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-etsng/nsi-etsng.component";
import {
  openNsiUpakSelectDialog
} from "../../../../../../../commons/components/components/nsi/nsi-upak/nsi-upak.component";
import {NsiUpak} from "../../../../../../../commons/components/components/nsi/model/nsi-upak.model";
import {
  AbstractBaseComponent
} from "../../../../../../../commons/components/components/abstract-base-component/abstract-base-component";

@Component({
  selector: 'app-vgctgr-gr-details',
  templateUrl: './vgctgr-gr-details.component.html',
  styleUrls: ['./vgctgr-gr-details.component.css']
})
export class VgctgrGrDetailsComponent extends AbstractBaseComponent implements OnInit, OnDestroy {

  constructor(public ctvggrService: VgctgrService,
              private dialog: MatDialog) {
    super();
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
    openNsiGngSelectDialog(this.dialog, this.value.kgvn)
      .subscribe(
        (value: NsiGng) => {
          if (value) {
            this.value.kgvn = value.code;
            this.value.nzgr = value.name;
            this.value.nzgrEu = value.nameEn;
            this.ctvggrService.dataSubject.next(this.ctvggrService.data);
          }
        }
      )
  }

  selectEtsng() {
    openNsiEtsngSelectDialog(this.dialog, this.value.kgvn)
      .subscribe(
        (value: NsiEtsng) => {
          if (value) {
            this.value.ekgvn = value.code;
            this.value.enzgr = value.name;
            this.ctvggrService.dataSubject.next(this.ctvggrService.data);
          }
        }
      )
  }

  selectUpak() {
    openNsiUpakSelectDialog(this.dialog, '').subscribe(
      (value: NsiUpak) => {
        if (value) {
          this.value.kypk = value.kypk;
          this.value.upak = value.nzypRu;
          this.value.upakForeign = value.nzypDe;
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
