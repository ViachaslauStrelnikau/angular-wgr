import {Component} from "@angular/core";
import {AbstractBaseComponent} from "../abstract-base-component/abstract-base-component";

@Component({
    selector: 'app-nsi-abstract-component',
    template:''
  }
)
export class NsiAbstractComponentComponent extends AbstractBaseComponent {
  override translatePrefix='nsi-table.'
}
