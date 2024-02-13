import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {AppRoutingModule} from './app-routing.module';
import {AppComponent} from './app.component';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {HTTP_INTERCEPTORS, HttpClient, HttpClientModule} from "@angular/common/http";
import {LayoutModule} from '@angular/cdk/layout';
import {AuthModule} from "./modules/auth/auth.module";
import {MaterialModule} from "./modules/material/material.module";
import {RouterModule} from "@angular/router";
import {MissingTranslationHandler, TranslateLoader, TranslateModule} from "@ngx-translate/core";
import {TranslateHttpLoader} from "@ngx-translate/http-loader";
import {MissingTranslationService} from "./service/MissingTranslation.service";
import {AllRequestsInterceptorInterceptor} from "./interceptors/all-requests-interceptor.interceptor";
import {HashLocationStrategy, LocationStrategy} from "@angular/common";
import {Smgs2Module} from "./modules/main-panel/modules/smgs2/smgs2.module";

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    AuthModule,
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    LayoutModule,
    MaterialModule,
    RouterModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
      missingTranslationHandler: {provide: MissingTranslationHandler, useClass: MissingTranslationService},
      useDefaultLang: false,
    }),
    Smgs2Module
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AllRequestsInterceptorInterceptor,
      multi: true
    },
    {provide : LocationStrategy , useClass: HashLocationStrategy}

  ],
  exports: [
  ],
  bootstrap: [AppComponent]
})
export class AppModule {
}
export function HttpLoaderFactory(http: HttpClient): TranslateLoader {
  return new TranslateHttpLoader(http, './assets/locale/', '.json');
}
