import { Injectable } from '@angular/core';
import {BehaviorSubject} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class LangService {
  currentLangSubject= new BehaviorSubject<string>('ru');
  constructor() { }
}
