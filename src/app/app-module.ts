import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { SharedModule } from './shared/shared-module';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors, withXsrfConfiguration } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations';
import { providePrimeNG } from 'primeng/config';
import Lara from '@primeng/themes/lara';
import { SecurityService } from './_security/security';
import { authInterceptor } from './_interceptor/auth-interceptor';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Account } from './layout/account/account';
import { System } from './layout/system/system';
import { Header } from './layout/partials/header/header';
import { Footer } from './layout/partials/footer/footer';
import { Sidebar } from './layout/partials/sidebar/sidebar';

@NgModule({
  declarations: [
    App,
    Account,
    System,
    Header,
    Footer,
    Sidebar,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideAnimations(),
    provideHttpClient(
      withFetch(),
      withXsrfConfiguration({
        cookieName: 'XSRF-TOKEN',
        headerName: 'X-XSRF-TOKEN',
      }),
      withInterceptors([authInterceptor])
    ),
    providePrimeNG({ 
      theme: {
        preset: Lara
      }
    }),
    SecurityService,
  ],
  bootstrap: [App]
})
export class AppModule { }
