import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Coluna, TableOutputService } from 'ngx-sfz';


@Component({
    selector: 'situacao-switch',
    templateUrl: './situacao-switch.component.html',
    styleUrls: ['./situacao-switch.component.css'],
    imports: [CommonModule]
})
export class SituacaoSwitchComponent {
  
  @Input() item!: any;
  @Input() coluna!: Coluna<any>;

  constructor(private readonly output: TableOutputService) {}

  sendData() {
    let test = {
      item: this.item,
      coluna: this.coluna
    }
    this.output.outputFromComponent(test);
  }

}
