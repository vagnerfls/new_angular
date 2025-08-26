import { Component, OnInit } from '@angular/core';
import { CrudFuncionalidadesService } from './service/crud-funcionalidades.service';
import { SistemasMock } from 'src/app/shared/mocks/sistemas-mock';
import { Cliente, Sistemas } from 'src/app/shared/models/sistemas';
import { CommonModule } from '@angular/common';
import { ButtonGroupComponent } from './componentes/button-group-sistema/button-group.component';
import { RadioButtonsComponent } from './componentes/radio-buttons/radio-buttons.component';
import { ModalFuncComponent } from './componentes/modal-func/modal-func.component';

@Component({
    selector: 'app-crud-funcionalidades',
    templateUrl: './crud-funcionalidades.component.html',
    styleUrls: ['./crud-funcionalidades.component.css'],
    providers: [
        {
            provide: CrudFuncionalidadesService,
            useClass: SistemasMock
        }
    ],
    imports: [CommonModule, ButtonGroupComponent, RadioButtonsComponent, ModalFuncComponent]
})
export class CrudFuncionalidadesComponent implements OnInit {

  sistemas: Sistemas[] = [];
  clientes: Cliente[] = [];
  funcionalidades: string[] = [];

  constructor(
    private readonly service: CrudFuncionalidadesService,
  ) { }

  ngOnInit(): void {
    this.service.getSistemas().subscribe(res => {
      this.sistemas = res;
    })
  }

  onItemChange(value: string) {
    this.funcionalidades = [];
    this.service.findClientsBySystem(value).subscribe(res => {
      this.clientes = res;
    })
  }

  onClientChange(value: string) {
    this.funcionalidades = [];

    this.clientes.forEach(cliente => {
      if (cliente.nome === value) {
        cliente.funcionalidades.forEach(x => {
          this.funcionalidades.push(x);
        })
      }

    })
  }

}
