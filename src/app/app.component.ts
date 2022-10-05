import {Component, OnDestroy, OnInit} from '@angular/core';
import {AuthService} from "./service/auth/auth.service";
import {Subscription} from "rxjs";
import {SpinnerService} from "./service/spinner.service";
import {DomSanitizer, Meta, Title} from "@angular/platform-browser";
import {MatIconRegistry} from "@angular/material/icon";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'wgr-angular';
  authChangeSubscription: Subscription | undefined;
  spinnerSubscription: Subscription | undefined;
  isAuthintificated = false;
  showSpinner = false;

  constructor(
    private authService: AuthService,
    private spinnerService: SpinnerService,
    title:Title,
    meta:Meta,
    private iconRegistry: MatIconRegistry,
    private domSanitizer: DomSanitizer
    ) {
    title.setTitle('GreenRail');
    meta.addTag({name:'author',content:'GreenRail service'});
  }

  ngOnInit(): void {

    this.authChangeSubscription = this.authService.isAuth().subscribe(
      value => this.isAuthintificated = value
    )
    this.spinnerSubscription=this.spinnerService.spinner.subscribe(
      value => this.showSpinner = value
    )
    this.authService.checkSavedAuth();
    this.initIcons();
  }

  ngOnDestroy(): void {
    if (this.authChangeSubscription)
      this.authChangeSubscription.unsubscribe();

    if(this.spinnerSubscription)
      this.spinnerSubscription.unsubscribe();
  }
  initIcons(){
    this.iconRegistry
      .addSvgIcon('folderNew', this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/folderNew.svg'))
      .addSvgIcon('document', this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/document.svg'))
      .addSvgIcon('exit', this.domSanitizer.bypassSecurityTrustResourceUrl('assets/images/svg/exit.svg'))
  }
}
