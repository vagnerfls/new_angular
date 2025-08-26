import { Component, EventEmitter, Input, Output, TemplateRef, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
    selector: 'app-modal-func',
    templateUrl: './modal-func.component.html',
    styleUrls: ['./modal-func.component.css'],
    imports: []
})
export class ModalFuncComponent {
  @Input()
  buttonName: string = '';

  @Output()
  novaFunc = new EventEmitter<string>();

  private readonly modalService = inject(NgbModal);

	open(content: TemplateRef<any>) {
		this.modalService.open(content)
	}

}
