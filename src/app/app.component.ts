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
    const icons = new Icons();
    const langs = new Locales();
    this.iconRegistry
      .addSvgIcon(icons.FOLDER, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/folder.svg'))
      .addSvgIcon(icons.FOLDER_OPENED, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/opened_folder.svg'))
      .addSvgIcon(icons.DETAILS, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/details.svg'))
      .addSvgIcon(icons.DOWNLOAD, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/download.svg'))
      .addSvgIcon(icons.EXIT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/exit.svg'))
      .addSvgIcon(icons.EXPORT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/export.svg'))
      .addSvgIcon(icons.IMPORT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/import.svg'))
      .addSvgIcon(icons.IMAGE_FILE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/image_file.svg'))
      .addSvgIcon(icons.PREVIEW, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/print_preview.svg'))
      .addSvgIcon(icons.PLUS, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/plus.svg'))
      .addSvgIcon(icons.SEARCH, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/search.svg'))
      .addSvgIcon(icons.SETTINGS, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/settings.svg'))
      .addSvgIcon(icons.TEMPLATE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/template.svg'))
      .addSvgIcon(icons.UPLOAD, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/upload.svg'))
      .addSvgIcon(icons.DOCUMENT, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/document.svg'))
      .addSvgIcon(icons.PDF, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/pdf.svg'))

      .addSvgIcon(langs.RU, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/ru.svg'))
      .addSvgIcon(langs.EN, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/en.svg'))
      .addSvgIcon(langs.PL, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/pl.svg'))
      .addSvgIcon(langs.DE, this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/flags/de.svg'))
  }
}
