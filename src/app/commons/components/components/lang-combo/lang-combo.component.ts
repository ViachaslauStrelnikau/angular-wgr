import {Component, Input, OnInit} from "@angular/core";
import {LangService} from "./lang.service";
import {environment} from "../../../../../environments/environment";
import {MatSelectChange} from "@angular/material/select";

@Component({
  selector: 'app-lang-combo',
  templateUrl: './lang-combo.component.html',
  styleUrls: ['./lang-combo.component.css']
})
export class LangComboComponent implements OnInit {
  @Input()
  langs:string[]=[];

  currentLang:string;
  constructor(public langService:LangService) {
    this.currentLang=langService.currentLangSubject.getValue();
    langService.currentLangSubject.subscribe(value => this.currentLang=value);
  }

  ngOnInit(): void {

    if(this.langs.length===0)
      this.langs=environment?.locales;
  }
  onSelect(event:MatSelectChange){
    this.langService.currentLangSubject.next(event.value);
  }

}
