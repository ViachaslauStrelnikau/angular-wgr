import { Injectable } from '@angular/core';
import {Subject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {
  spinner= new Subject<boolean>();

  showSpinner(){
    this.spinner.next(true);
  }
  hideSpinner(){
    this.spinner.next(false);
  }
  constructor() { }
}
