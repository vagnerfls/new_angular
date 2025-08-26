import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SfzAlertComponent, SfzAlertService, TypeAlert } from 'ngx-sfz';
import { ModalProduto } from 'src/app/shared/models/modalProduto';
import { Produto } from 'src/app/shared/models/produto';


@Component({
    selector: 'app-modal-produto2',
    templateUrl: './modal-produto.component.html',
    styleUrls: ['./modal-produto.component.css'],
    imports: [ReactiveFormsModule, CommonModule, SfzAlertComponent]
})
export class ModalProdutoComponent implements OnInit {
  activeModal = inject(NgbActiveModal);

  submitted = false;

  @Input() produtoRecebido!: Produto;
  @Input() isInclude!: boolean;
  @Input() title!: string;
  @Input() buttonClass!: string;
  @Input() buttonFormName!: string;
  @Input() buttonName!: string;
  @Input() buttonIcon!: string;
  @Output() produtoReturn = new EventEmitter<ModalProduto>();

  private readonly modalService = inject(NgbModal);

  constructor(private readonly formBuilder: FormBuilder, private readonly alertService: SfzAlertService) { }

  produtosForm = this.formBuilder.group({
    codigoProduto: new FormControl<number | null | undefined>(null, [Validators.required]),
    produtoName: new FormControl<string | null | undefined>('', Validators.compose([Validators.required, Validators.maxLength(20)])),
    descricao: new FormControl<string | null | undefined>('', Validators.compose([Validators.required, Validators.maxLength(100)])),
    situacao: new FormControl<string | null | undefined>('', [Validators.required])
  })

  fillForm(produto: Produto) {
    this.produtosForm.get('codigoProduto')?.setValue(produto.codigo);
    this.produtosForm.get('produtoName')?.setValue(produto.nome);
    this.produtosForm.get('descricao')?.setValue(produto.descricao);
    this.produtosForm.get('situacao')?.setValue(produto.situacao ? "true" : "false");
  }

  result: any;

  produto: Produto = {
    codigo: null,
    nome: null,
    descricao: null,
    situacao: null
  };

  modalResponse: ModalProduto = {
    produto: this.produto,
    service: this.modalService,
    isInclude: true
  }

  ngOnInit(): void {
    if (this.produtoRecebido) {
      this.fillForm(this.produtoRecebido);
    }
  }

  callAlertError(message: string) {
    this.alertService.triggerAlert("modalProdutoAlert", TypeAlert.ERRO, message);
  }

  onSubmit() {
    this.submitted = true;
    
    if (this.produtosForm.valid) {
      this.produto.codigo = this.produtosForm.value.codigoProduto;
      this.produto.nome = this.produtosForm.value.produtoName;
      this.produto.descricao = this.produtosForm.value.descricao;

      this.produto.situacao = this.produtosForm.value.situacao == "true";

      this.modalResponse.isInclude = this.isInclude;


      this.produtoReturn.emit(this.modalResponse);
    }
  }

}
