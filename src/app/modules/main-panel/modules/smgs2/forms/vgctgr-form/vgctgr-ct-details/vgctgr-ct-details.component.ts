import {Component, OnDestroy, OnInit} from '@angular/core';
import {VgctgrService} from "../vgctgr.service";
import {Subscription} from "rxjs";
import {CimSmgsKonlist} from "../../../../../../../model/docs/cimsgs-konlist.model";
import {
  AbstractBaseComponent
} from "../../../../../../../commons/components/components/abstract-base-component/abstract-base-component";

@Component({
  selector: 'app-vgctgr-ct-details',
  templateUrl: './vgctgr-ct-details.component.html',
  styleUrls: ['./vgctgr-ct-details.component.css']
})
export class VgctgrCtDetailsComponent extends  AbstractBaseComponent implements OnInit,OnDestroy {

  constructor(public ctvggrService:VgctgrService) {
    super();
  }

  value:CimSmgsKonlist= new CimSmgsKonlist();
  sub: Subscription | undefined;

  ngOnInit(): void {
    this.sub=this.ctvggrService.selectedItem.subscribe(
      value => {
        if(value &&value.dataKont) {
          this.value = value.dataKont;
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
