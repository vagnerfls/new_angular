import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AcessoNegadoComponent } from 'ngx-sfz';


const routes: Routes = [
  {
    path: 'funcionalidades',
    loadChildren: () => import('./pages/crud-funcionalidades/crud-funcionalidades.routing')
  },
  {
    path: '',
    loadChildren: () => import('./pages/produtos/produtos.routing')
  },
  {
    path: 'pessoas',
    loadChildren: () => import('./pages/pessoas/pessoas-routing')
  },
  {
    path: 'acesso-negado',
    component: AcessoNegadoComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
