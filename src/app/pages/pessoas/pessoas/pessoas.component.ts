import { Component, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastService } from 'src/app/shared/componentes/toast/toast-service';
import { ModalPessoaComponent } from '../pessoa/pessoa.component';
import { ModalPessoa } from 'src/app/shared/models/modal-pessoa';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-pessoas',
    templateUrl: './pessoas.component.html',
    styleUrls: ['./pessoas.component.css'],
    imports: [CommonModule]
})
export class PessoasComponent {


  private readonly modalService = inject(NgbModal);

  result: any;

  constructor(
    
    private readonly toastService: ToastService,
  ) {
    
  }

  pessoaList: any[] = [];



  incluirPessoa() {
    const modalRef = this.modalService.open(ModalPessoaComponent);
    modalRef.componentInstance.buttonFormName = 'Incluir Produto';
    modalRef.componentInstance.buttonClass = "btn btn-primary btn me-3";
    modalRef.componentInstance.isInclude = true;
    modalRef.componentInstance.title = "Formulário de Cadastro de Pessoa";
    modalRef.componentInstance.buttonIcon = "fas fa-plus fa-sm"

    let pessoaParaIncluir!: ModalPessoa;

    modalRef.componentInstance.pessoaReturn.subscribe((res: ModalPessoa) => {
      pessoaParaIncluir = res;

          console.log(pessoaParaIncluir.pessoa)
          this.toastService.show("Pessoa Incluida incluida com sucesso!", { classname: 'bg-success text-light', delay: 5000 })
          modalRef.close();
        
       
      })

      
  
  }

}
