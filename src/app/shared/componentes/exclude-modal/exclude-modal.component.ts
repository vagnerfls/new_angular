import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ModalExclude } from '../../models/modalExclude';

@Component({
  selector: 'app-exclude-modal',
  templateUrl: './exclude-modal.component.html',
  styleUrls: ['./exclude-modal.component.css'],
  standalone: true
})
export class ExcludeModalComponent {
  @Input() message!: string;
  @Output() codeToExclude = new EventEmitter<ModalExclude>();

  activeModal = inject(NgbActiveModal);

  private readonly modalService = inject(NgbModal);

  emit: ModalExclude = {
    canExclude: false,
    service: this.modalService
  } 

  onClick() {
    this.emit.canExclude = true;
    this.codeToExclude.emit(this.emit);
  }
}
