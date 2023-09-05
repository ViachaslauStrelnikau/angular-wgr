import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {PlombFormService} from "../plomb-form.service";
import {Subscription} from "rxjs";
import {CimSmgsPlomb} from "../../../../../../../model/docs/cimsmgs-plomb.model";

@Component({
  selector: 'app-plomb-details',
  templateUrl: './plomb-details.component.html',
  styleUrls: ['./plomb-details.component.css']
})
export class PlombDetailsComponent implements OnInit, OnDestroy {
  @Input()
  translatePrefix:string='plombs-form.'

  constructor(public plombService: PlombFormService) {
  }

  plomb: CimSmgsPlomb = new CimSmgsPlomb();
  plombSub: Subscription | undefined;

  ngOnInit(): void {
    this.plombService.selectedItem.subscribe(
      node => {
        if (node && node.dataPlomb) {
          this.plomb = node.dataPlomb
        }
      }
    )
  }

  focusOutEvent(event: Event) {
    this.plombService.plombDataSubject.next(this.plombService.data);
  }

  ngOnDestroy(): void {
    if (this.plombSub)
      this.plombSub.unsubscribe();
  }
}
