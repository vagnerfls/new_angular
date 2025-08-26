import { Route } from '@angular/router';
import { CrudFuncionalidadesComponent } from './crud-funcionalidades.component';
import { canActivateAuthRole } from 'ngx-sfz';

export default [
    {
        path: '',
        component: CrudFuncionalidadesComponent,
        canActivate: [canActivateAuthRole],
        data: { rolesPermitidas: ['manutencao-funcionalidade'] }
    }
] satisfies Route[];