import {Component, Input} from "@angular/core";

@Component({
  selector: 'app-abstract-component',
  template:""
})
export class AbstractBaseComponent {
  // Префикс перевод. Принимает значение <Имя Объекта>.
  @Input()
  translatePrefix:string=''

  translateName(name:string){
    return this.translatePrefix+name;
  }
}
