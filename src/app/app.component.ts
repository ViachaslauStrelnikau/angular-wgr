import {Component, OnDestroy, OnInit} from '@angular/core';
import {AuthService} from "./service/auth/auth.service";
import {Subscription} from "rxjs";
import {SpinnerService} from "./service/spinner.service";
import {DomSanitizer, Meta, Title} from "@angular/platform-browser";
import {MatIconRegistry} from "@angular/material/icon";
import {Icons} from "./commons/icons";
import {TranslateService} from "@ngx-translate/core";
import {environment} from "../environments/environment";
import {Locales} from "./commons/locales";
import {LangService} from "./commons/components/components/lang-combo/lang.service";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'wgr-angular';
  authChangeSubscription: Subscription | undefined;
  spinnerSubscription: Subscription | undefined;
  langSubscription:Subscription|undefined;
  isAuthintificated = false;
  showSpinner = false;

  constructor(
    private authService: AuthService,
    private spinnerService: SpinnerService,
    title: Title,
    meta: Meta,
    private iconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer,
    private translate:TranslateService,
    private langService:LangService
  ) {
    title.setTitle('GreenRail');
    meta.addTag({name: 'author', content: 'GreenRail service'});
  }

  ngOnInit(): void {
    this. langSubscription=this.langService.currentLangSubject.subscribe(
      newLang => this.translate.use(newLang)
    )
    this.authChangeSubscription = this.authService.isAuth().subscribe(
      value => this.isAuthintificated = value
    )
    this.spinnerSubscription = this.spinnerService.spinner.subscribe(
      value => this.showSpinner = value
    )

    this.authService.checkSavedAuth();
    this.translate.setDefaultLang(environment.defaultLocale)
    this.initIcons();
    this.initTranslation()
  }

  ngOnDestroy(): void {
    if (this.authChangeSubscription)
      this.authChangeSubscription.unsubscribe();

    if (this.spinnerSubscription)
      this.spinnerSubscription.unsubscribe();

    if(this. langSubscription)
      this. langSubscription.unsubscribe();
  }
  initTranslation(){
    if(this.translate.getBrowserLang())
      this.translate.use(<string>this.translate.getBrowserLang())
    else
      this.translate.use(this.translate.getDefaultLang());
  }

  // ICONS---------------------------------------------------------------------------------
  initIcons() {
    this.iconRegistry
      .addSvgIcon(Icons.FOLDER, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/folder.svg'))
      .addSvgIcon(Icons.FOLDER_OPENED, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/opened_folder.svg'))
      .addSvgIcon(Icons.DETAILS, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/details.svg'))
      .addSvgIcon(Icons.DOWNLOAD, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/download.svg'))
      .addSvgIcon(Icons.EXIT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/exit.svg'))
      .addSvgIcon(Icons.EXPORT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/export.svg'))
      .addSvgIcon(Icons.IMPORT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/import.svg'))
      .addSvgIcon(Icons.IMAGE_FILE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/image_file.svg'))
      .addSvgIcon(Icons.PREVIEW, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/print_preview.svg'))
      .addSvgIcon(Icons.PLUS, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/plus.svg'))
      .addSvgIcon(Icons.SEARCH, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/search.svg'))
      .addSvgIcon(Icons.SETTINGS, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/settings.svg'))
      .addSvgIcon(Icons.TEMPLATE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/template.svg'))
      .addSvgIcon(Icons.UPLOAD, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/upload.svg'))
      .addSvgIcon(Icons.DOCUMENT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/document.svg'))
      .addSvgIcon(Icons.PDF, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/pdf.svg'))
      .addSvgIcon(Icons.EXCEL, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/excel.svg'))
      .addSvgIcon(Icons.DESCRIPTION, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/description.svg'))

      .addSvgIcon(Locales.RU, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/ru.svg'))
      .addSvgIcon(Locales.EN, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/en.svg'))
      .addSvgIcon(Locales.PL, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/pl.svg'))
      .addSvgIcon(Locales.DE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/de.svg'))

      .addSvgIcon(Icons.CimSmgsDanGruz, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/vgctgr/dangerous-cargo.svg'))
      .addSvgIcon(Icons.CimSmgsGruz, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/vgctgr/cargo.svg'))
      .addSvgIcon(Icons.CimSmgsKonlist, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/vgctgr/container.svg'))
      .addSvgIcon(Icons.CimSmgsCarlist, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/vgctgr/wagon.svg'))

      .addSvgIcon(Icons.ADD, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/add.svg'))
      .addSvgIcon(Icons.DELETE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/delete.svg'))
      .addSvgIcon(Icons.SAVE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/save.svg'))
      .addSvgIcon(Icons.SAVE_PDF, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/save&pdf.svg'))
      .addSvgIcon(Icons.SELECT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/select.svg'))
      .addSvgIcon(Icons.ERASE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/erase.svg'))


  }
}
