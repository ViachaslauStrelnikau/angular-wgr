import {Directive, EventEmitter, Input, Output, Renderer2, ViewChild, ViewContainerRef} from '@angular/core';
import {MatMenu} from "@angular/material/menu";
import {MatPaginator} from "@angular/material/paginator";
import {SelectionModel} from "@angular/cdk/collections";
import {MatLabel} from "@angular/material/form-field";
import {TranslatePipe} from "@ngx-translate/core";

@Directive({
  selector: '[appCustomPagginator]'
})
export class CustomPagginatorDirective {

  @ViewChild('columnMenu')
  settingMenu!: MatMenu

  @Output()
  settingsClick = new EventEmitter<Event>();

  @Input()
  selection?: SelectionModel<any>
  private label?: MatLabel;

  constructor(private paginator: MatPaginator,
              private viewContainerRef: ViewContainerRef,
              private renderer: Renderer2,
              private translate:TranslatePipe
              ) {
  }

  ngAfterViewInit(): void {
    // Убираем отступы
    let howManyDisplayedEl = this.viewContainerRef.element.nativeElement.querySelector('.mat-mdc-paginator-range-label');
    this.renderer.setStyle(howManyDisplayedEl,'margin','0')
    howManyDisplayedEl = this.viewContainerRef.element.nativeElement.querySelector('.mat-mdc-paginator-page-size');
    this.renderer.setStyle(howManyDisplayedEl,'margin','0')
    this.renderer.setStyle(this.viewContainerRef.element.nativeElement,'position','relative')
    let paginatorContainer = this.viewContainerRef.element.nativeElement.querySelector('.mat-mdc-paginator-container');
    this.renderer.setStyle(paginatorContainer,'padding','0')

    // создаем кнопку настроек
    this.createSettingsButton();

    // создаем/обновляем  количество выбраныых  документов
    this.createUpdateSelectionLabel();
  }

  private createSettingsButton() {
    const navButton = this.renderer.createElement('button');

    const icon = this.renderer.createElement('mat-icon');
    this.renderer.setAttribute(navButton, 'matMenuTriggerFor', 'columnMenu')
    // this.renderer.setStyle(navButton, 'margin-left', '20px');
    this.renderer.setStyle(navButton, 'backgroundColor', 'lightgrey');
    this.renderer.setStyle(navButton, 'border-radius', '3px');
    this.renderer.setAttribute(navButton, 'ref', 'tableSettings');

    this.renderer.appendChild(icon, this.renderer.createText('settings'));
    this.renderer.addClass(icon, 'material-icons');
    this.renderer.appendChild(navButton, icon);

    this.renderer.listen(navButton, 'click', (event) => {
      this.settingsClick.emit(event);
    });
    // вставляем кнопку настроек в край паейджинатора
    this.renderer.appendChild(this.viewContainerRef.element.nativeElement.childNodes[0].childNodes[0], navButton);
  }

  private createUpdateSelectionLabel() {

    if (this.label)
      this.renderer.removeChild(this.viewContainerRef.element.nativeElement, this.label);

    if (this.selection) {
      this.selection.changed.subscribe(
        value => {

          // удаляем старый лейб с количеством выбранных элементов
          if (this.label)
            this.renderer.removeChild(this.viewContainerRef.element.nativeElement, this.label);
          // если выбран хотя бы один элемент паказывает количество выбранных элементов
          if (value.source.selected.length !== 0) {
            this.label = this.renderer.createElement('mat-label');
            this.renderer.setStyle(this.label, 'margin', '0');
            // this.renderer.setStyle(this.label, 'margin-top', '33px');
            this.renderer.setStyle(this.label, 'position', 'absolute');
            this.renderer.setStyle(this.label, 'left', '50%');
            this.renderer.setStyle(this.label, 'bottom', '0');
            this.renderer.setStyle(this.label, 'font-weight', '550');
            const text =
              this.renderer.createText(this.translate.transform('table.selected') + String(value.source.selected.length) +
                ' '+this.translate.transform('table.of')+ ' '+
                this.paginator.pageSize);
            this.renderer.appendChild(this.label, text);
            const place=this.viewContainerRef.element.nativeElement.childNodes[0].childNodes.length-1;
            this.renderer.appendChild(this.viewContainerRef.element.nativeElement.childNodes[0].childNodes[place], this.label);
          }
        }
      )
    }
  }
}
