// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
    production: false,
    homolog: false,
    apiUrl: 'https://int.api.efisco.sefaz.pe.gov.br/com-tpl-bff-web/', /**'http://localhost:8080/'**/ /** https://http://efisco-dev.sefaz.pe.gov.br// /**/
    ssoUrl: 'https://sso-staging.sefaz.pe.gov.br/auth/', /*/'http://10.8.27.140:8180/', /**/
    apiUrlEfisco: /*'http://localhost:8080',*/'https://efisco1.sefaz.pe.gov.br/',
    ssoRealm: 'sefazpe',
    ssoClient: 'com-tpl-front-web',
    ssoAtivo: true,
    ambiente: 'dev'
};
  