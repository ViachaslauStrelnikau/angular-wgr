import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Column} from "../model/column.model";
import {CdkDragDrop, moveItemInArray} from "@angular/cdk/drag-drop";

/**
 * Меня скрывает/показывает колонки таблицы
 */
@Component({
  selector: 'app-column-sorter',
  templateUrl: './column-sorter.component.html',
  styleUrls: ['./column-sorter.component.css']
})
export class ColumnSorterComponent implements OnInit {

  @Output()
  columnsHideShowSort: EventEmitter<Column[]> = new EventEmitter();
  @Input()
  columns: Column[] = [];

  constructor() {
  }

  ngOnInit(): void {
  }

  onHideShowColumn(column: Column, event: Event) {
    event.stopPropagation();
    event.preventDefault();
    column.hidden = !column.hidden;
    this.columnsHideShowSort.emit(this.columns);
  }

  drop(event: CdkDragDrop<Column|any>) {
    console.log('drop',event)
    moveItemInArray(this.columns, event.previousIndex, event.currentIndex);
    this.columnsHideShowSort.emit(this.columns);
  }

}
