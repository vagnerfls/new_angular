import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Sistemas } from 'src/app/shared/models/sistemas';

@Component({
    selector: 'app-button-group',
    templateUrl: './button-group.component.html',
    styleUrls: ['./button-group.component.css'],
    imports: [CommonModule]
})
export class ButtonGroupComponent {
  @Input()
  sistemas: Sistemas[] = [];

  @Output()
  sistemaSelecionado = new EventEmitter<string>();

  onItemChange(value: string) {
    this.sistemaSelecionado.emit(value);
  }

}
