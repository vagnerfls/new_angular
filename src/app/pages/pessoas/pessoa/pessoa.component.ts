import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormBuilder,  FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { OptionInterface, CommonInputs, SfzInputTextComponent } from 'ngx-sfz';
import { ModalPessoa } from 'src/app/shared/models/modal-pessoa';
import { Pessoa } from 'src/app/shared/models/pessoa';

@Component({
    selector: 'app-modal-pessoa',
    templateUrl: './pessoa.component.html',
    styleUrls: ['./pessoa.component.css'],
    imports: [CommonModule, ReactiveFormsModule, CommonInputs, SfzInputTextComponent],
})
export class ModalPessoaComponent {

  activeModal = inject(NgbActiveModal);

  @Input() pessoaRecida!: Pessoa;
  @Input() isInclude!: boolean;
  @Input() title!: string;
  @Input() buttonClass!: string;
  @Input() buttonFormName!: string;
  @Input() buttonName!: string;
  @Input() buttonIcon!: string;
  @Output() pessoaReturn = new EventEmitter<ModalPessoa>();

  private readonly modalService = inject(NgbModal);

  form: FormGroup;

  
  options: OptionInterface[] = [
    { label: 'Opção 1', value: '1' },
    { label: 'Opção 2', value: '2' },
    { label: 'Opção 3', value: '3' }
  ];

  pessoa = this.createPessoa()
  
  constructor(private readonly fb: FormBuilder) {
   let pessoa = this.createPessoa()
    this.form = this.fb.group({
      cpf: [pessoa.cpf],
      cnpj: [pessoa.cnpj],
      email: [pessoa.email],
      telefone: [pessoa.telefone],
      opcaoSelect: [pessoa.opcaoSelect],
      opcaoRadio: [pessoa.opcaoRadio],
      opcaoCheckbox: [pessoa.opcaoCheckbox, Validators.required],
      nome: [pessoa.nome, [Validators.minLength(10), Validators.maxLength(20)]],
      textoArea: [pessoa.textoArea],
      salario: [pessoa.salario, [Validators.required, Validators.max(5000)]],
      idade: [pessoa.idade, Validators.required],
      data: [pessoa.data, Validators.required]
    });
  }
  
  
  result: any;

  createPessoa(): Pessoa {
    const novaPessoa: Pessoa = {
      cpf: null,
      cnpj: null,
      email: null,
      telefone: null,
      opcaoSelect: null,
      opcaoRadio: null,
      opcaoCheckbox: [],
      nome: null,
      textoArea: null,
      salario: null,
      idade: null,
      data: null
    };
    return novaPessoa;
  }

  

  modalResponse: ModalPessoa = {
    pessoa: this.pessoa,
    service: this.modalService,
    isInclude: true
  }



  onSubmit() {

    this.pessoa.cpf = this.form.value.cpf;
    this.pessoa.cnpj = this.form.value.cnpj;
    this.pessoa.email = this.form.value.email;
    this.pessoa.telefone = this.form.value.telefone;
    this.pessoa.opcaoSelect = this.form.value.opcaoSelect;
    this.pessoa.opcaoRadio = this.form.value.opcaoRadio;
    this.pessoa.opcaoCheckbox = this.form.value.opcaoCheckbox;
    this.pessoa.nome = this.form.value.nome;
    this.pessoa.textoArea = this.form.value.textoArea;
    this.pessoa.salario = this.form.value.salario;
    this.pessoa.idade = this.form.value.idade;
    this.pessoa.data = this.form.value.data;
    
    this.modalResponse.isInclude = this.isInclude;

    this.pessoaReturn.emit(this.modalResponse);
  }

}
