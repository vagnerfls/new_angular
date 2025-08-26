import { Component, ElementRef, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-loading',
  standalone: true,
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.css']
})
export class LoadingComponent implements OnChanges {
  @ViewChild('content') content!: ElementRef;
  @Input() isLoading: boolean = false;
  modalRef: NgbModalRef | undefined;

  constructor(private readonly modalService: NgbModal) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isLoading']) {
      this.isLoading ? this.abrir() : this.fechar();
    }
  }

  abrir() {
    this.modalRef = this.modalService.open(this.content, { backdrop: 'static', keyboard: false });
  }

  fechar() {
    if (this.modalRef) {
      this.modalRef.close();
    }
  }
}
