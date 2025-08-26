import { Route } from '@angular/router';
import { ProdutosComponent } from './produtos.component';
import { canActivateAuthRole } from 'ngx-sfz';

export default [
    {
        path: '',
        component: ProdutosComponent,
        canActivate: [canActivateAuthRole],
        data: { rolesPermitidas: ['manutencao-produto'] }
    }
] satisfies Route[];