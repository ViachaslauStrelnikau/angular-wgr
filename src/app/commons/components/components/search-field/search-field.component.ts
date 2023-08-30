import {Component, EventEmitter, Input, Output} from '@angular/core';

@Component({
  selector: 'app-search-field',
  templateUrl: './search-field.component.html',
  styleUrls: ['./search-field.component.css']
})
export class SearchFieldComponent{

  @Output()
  search: EventEmitter<string> = new EventEmitter<string>();
  @Input()
  searchString = '';
  @Input()
  width=300;

  constructor() {
  }

  onSearch() {
    this.search.next(this.searchString);
  }

  onClear() {
    this.searchString = '';
    this.search.next(this.searchString);
  }
}
