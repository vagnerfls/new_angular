import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import localePt from '@angular/common/locales/pt';
import { registerLocaleData } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AppRoutingModule } from './app-routing.module';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptors } from '@angular/common/http';
import { BrowserModule } from '@angular/platform-browser';
import { HeaderEfiscoComponent, HeaderPortalComponent, provideKeycloakAngular, SfzLoadingInterceptor, SfzLoadingInterceptorComponent, TableOutputService } from 'ngx-sfz';
import { environment } from 'src/environments/environment';
import { TimeoutInterceptor } from './core/auth/timeout-interceptor';
import { MenuItems } from './core/menu/menu-items';
import { ToastsContainer } from './shared/componentes/toast/toasts-container.component';
import { ButtonGroupComponent } from './pages/crud-funcionalidades/componentes/button-group-sistema/button-group.component';
import { RadioButtonsComponent } from './pages/crud-funcionalidades/componentes/radio-buttons/radio-buttons.component';
import { ModalFuncComponent } from './pages/crud-funcionalidades/componentes/modal-func/modal-func.component';
import { ProdutosComponent } from './pages/produtos/produtos.component';
import { CrudFuncionalidadesComponent } from './pages/crud-funcionalidades/crud-funcionalidades.component';
import { customBearerTokenInterceptor } from 'keycloak-angular';

/**
 * Seta o locale global para o angular
 */
registerLocaleData(localePt);


@NgModule({ declarations: [
        AppComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        AppRoutingModule,
        NgbModule,
        HeaderEfiscoComponent,
        HeaderPortalComponent,
        CrudFuncionalidadesComponent,
        ToastsContainer,
        ButtonGroupComponent,
        RadioButtonsComponent,
        ModalFuncComponent,
        ProdutosComponent,
        SfzLoadingInterceptorComponent], providers: [
        { provide: HTTP_INTERCEPTORS, useClass: TimeoutInterceptor, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: SfzLoadingInterceptor, multi: true },
      provideKeycloakAngular(environment.ssoUrl, environment.ssoRealm, environment.ssoClient),
        MenuItems,
        TableOutputService,
        provideHttpClient(withInterceptors([customBearerTokenInterceptor])),
    ] })
export class AppModule { }
