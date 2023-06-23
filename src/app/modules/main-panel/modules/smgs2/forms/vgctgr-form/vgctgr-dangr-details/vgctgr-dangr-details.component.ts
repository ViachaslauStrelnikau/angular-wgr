import {Component, OnDestroy, OnInit} from '@angular/core';
import {VgctgrService} from "../vgctgr.service";
import {Subscription} from "rxjs";
import {MatDialog} from "@angular/material/dialog";
import {CimSmgsDanGruz} from "../../../../../../../model/docs/cimsmgs-dangruz.model";
import {NsiCargoDanComponent} from "../../../../../../../commons/components/components/nsi/nsi-cargo-dan/nsi-cargo-dan.component";
import {NsiCargoDan} from "../../../../../../../commons/components/components/nsi/model/nsi-cargo-dan.model";


@Component({
  selector: 'app-vgctgr-dangr-details',
  templateUrl: './vgctgr-dangr-details.component.html',
  styleUrls: ['./vgctgr-dangr-details.component.css']
})
export class VgctgrDangrDetailsComponent implements OnInit,OnDestroy {

  constructor(public ctvggrService:VgctgrService,private dialog:MatDialog) {}

  value:CimSmgsDanGruz= new CimSmgsDanGruz();
  sub: Subscription | undefined;

  ngOnInit(): void {
    this.sub=this.ctvggrService.selectedItem.subscribe(
      value => {
        if(value &&value.dataDanGruz) {
          this.value = value.dataDanGruz;
        }
      }
    )
  }

  focusOutEvent(event:Event){
    this.ctvggrService.dataSubject.next(this.ctvggrService.data);
  }

  ngOnDestroy(): void {
    if(this.sub)
      this.sub.unsubscribe();
  }

  selectDangGr(){
    let dialogRef = this.dialog.open(NsiCargoDanComponent, {
      width: '1024px',
      height: '90%',
      data: this.value.numOon?this.value.numOon:''
    });
    dialogRef.afterClosed().subscribe(
      (value: NsiCargoDan) => {
        if(value) {
          this.value.carDName = value.carDName;
          this.value.carDNameDe = value.carDNameDe;
          this.value.codDanger = value.codDanger;
          this.value.numOon = value.numOon;
          this.value.clazz = value.clazz;
          this.value.dangSign = value.dangSign;
          this.value.groupPack = value.groupPack;
          this.value.emergenC = value.emergenCard;
          this.value.stampDName = value.stamps;
          this.ctvggrService.dataSubject.next(this.ctvggrService.data);
        }
      }
    )
  }

}
