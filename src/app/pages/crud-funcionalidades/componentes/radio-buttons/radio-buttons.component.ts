import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Cliente } from 'src/app/shared/models/sistemas';


@Component({
    selector: 'app-radio-buttons',
    templateUrl: './radio-buttons.component.html',
    styleUrls: ['./radio-buttons.component.css'],
    imports: [CommonModule]
})
export class RadioButtonsComponent {
  @Input()
  clientes: Cliente[] = [];

  @Output()
  clienteSelecionado = new EventEmitter<string>();

  onClientChange(value: string) {
    this.clienteSelecionado.emit(value);
  }

}
