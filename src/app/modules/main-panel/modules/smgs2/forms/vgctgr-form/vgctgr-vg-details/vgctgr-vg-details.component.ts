import {Component, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from "rxjs";
import {VgctgrService} from "../vgctgr.service";
import {CimSmgsCarlist} from "../../../../../../../model/docs/cimsmgs-carlist.model";

@Component({
  selector: 'app-vgctgr-vg-details',
  templateUrl: './vgctgr-vg-details.component.html',
  styleUrls: ['./vgctgr-vg-details.component.css']
})
export class VgctgrVgDetailsComponent implements OnInit,OnDestroy {

  constructor(public ctvggrService:VgctgrService) {}

  value:CimSmgsCarlist= new CimSmgsCarlist();
  sub: Subscription | undefined;

  ngOnInit(): void {
    this.sub=this.ctvggrService.selectedItem.subscribe(
      value => {
        if(value &&value.dataCar) {
          this.value = value.dataCar;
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
}
