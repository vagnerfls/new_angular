import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Produto } from 'src/app/shared/models/produto';
import { ProdutosService } from './service/produtos.service';
import { CommonModule } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ExcludeModalComponent } from 'src/app/shared/componentes/exclude-modal/exclude-modal.component';
import { ModalProduto } from 'src/app/shared/models/modalProduto';
import { ModalProdutoComponent } from './produto/modal-produto.component';
import { SfzPaginationComponent, SfzTableComponent, Tabela, Acao, Coluna, TipoCampo, TiposColuna, ColunaEstilizadaComAcao, SfzAlertComponent, SfzAlertService, TypeAlert } from 'ngx-sfz';
import { SituacaoSwitchComponent } from 'src/app/shared/componentes/situacao-switch/situacao-switch.component';
import { Page } from 'src/app/shared/mocks/page-model';

@Component({
    selector: 'app-produtos',
    templateUrl: './produtos.component.html',
    styleUrls: ['./produtos.component.css'],
    imports: [
        ReactiveFormsModule,
        CommonModule,
        SfzPaginationComponent,
        SfzTableComponent,
        SfzAlertComponent
    ]
})
export class ProdutosComponent implements OnInit {

  private readonly modalService = inject(NgbModal);

  page = 1;

  result: any;

  constructor(
    private readonly service: ProdutosService,
    private readonly alertService: SfzAlertService
  ) {
  }

  produtoPage: Page<Produto> = {
    content: [],
    page: {
      size: 0,
      number: 0,
      totalElements: 0,
      totalPages: 0
    }
  }

  produto: Produto = {
    codigo: null,
    nome: null,
    descricao: null,
    situacao: null
  };

  produtosForm = new FormGroup({
    codigoProduto: new FormControl<number | null>(null),
    produtoName: new FormControl<string>(''),
    descricao: new FormControl<string>(''),
    situacao: new FormControl<boolean>(true),
  })

  ngOnInit(): void {
    this.listarProdutos()
  }

  listarProdutos() {
    this.service.listProdutos(this.page - 1).subscribe(res => {
      this.produtoPage = res;
    });

  }

  paginationEmitter(page: number) {
    this.page = page;
    this.listarProdutos();
  }



  colunaEstilizadaComAcao: ColunaEstilizadaComAcao<Produto> = {
    colunaEstilizada: SituacaoSwitchComponent,
    acao: this.alterarSituacao.bind(this),
  }

  colunas: Coluna<Produto>[] = [
    {
      nome: "codigo",
      titulo: "Codigo",
      tipoColuna: TiposColuna.CAMPO,
      tipoCampo: TipoCampo.TEXTO,
      colunaEstilizada: null
    },
    {
      nome: "nome",
      titulo: "Nome",
      tipoColuna: TiposColuna.CAMPO,
      tipoCampo: TipoCampo.TEXTO,
      colunaEstilizada: null
    },
    {
      nome: "descricao",
      titulo: "Descrição",
      tipoColuna: TiposColuna.CAMPO,
      tipoCampo: TipoCampo.TEXTO,
      colunaEstilizada: null
    },
    {
      nome: "situacao",
      titulo: "Situação",
      tipoColuna: TiposColuna.COMPONENTE_ACAO,
      tipoCampo: TipoCampo.TEXTO,
      colunaEstilizada: this.colunaEstilizadaComAcao
    },
    {
      nome: "",
      titulo: "",
      tipoColuna: TiposColuna.ACAO,
      tipoCampo: TipoCampo.TEXTO,
      colunaEstilizada: null
    }
  ]

  acoes: Acao<Produto>[] = [
    {
      titulo: "Editar",
      icone: "fa fa-pen fa-sm",
      acao: this.editar.bind(this)
    },
    {
      titulo: "Excluir",
      icone: "fa fa-trash fa-sm",
      acao: this.excluir.bind(this)
    },
  ]

  tabela: Tabela<Produto> =
    {
      colunas: this.colunas,
      acoes: this.acoes
    };

  incluirProduto() {
    const modalRef = this.modalService.open(ModalProdutoComponent);
    modalRef.componentInstance.buttonFormName = 'Incluir Produto';
    modalRef.componentInstance.buttonClass = "btn btn-primary btn me-3";
    modalRef.componentInstance.isInclude = true;
    modalRef.componentInstance.title = "Produto";
    modalRef.componentInstance.buttonIcon = "fas fa-plus fa-sm"

    let produtoParaIncluir!: ModalProduto;

    modalRef.componentInstance.produtoReturn.subscribe((res: ModalProduto) => {
      produtoParaIncluir = res;

      this.service.inserirProduto(produtoParaIncluir.produto).subscribe({
        next: _data => {
          this.alertService.triggerAlert("produtoAlert", TypeAlert.SUCESSO, "Produto incluido com sucesso!");
          modalRef.close();
          this.listarProdutos();
        },
        error: error => {
          this.result = error;
          console.log(error)
          modalRef.componentInstance.callAlertError(error.message)
        }
      })
    })

  }

  public editar(produto: Produto): void {
    const modalRef = this.modalService.open(ModalProdutoComponent);
    modalRef.componentInstance.buttonFormName = 'Atualizar Produto';
    modalRef.componentInstance.buttonClass = "btn btn-outline-primary btn-sm me-3";
    modalRef.componentInstance.isInclude = false;
    modalRef.componentInstance.produtoRecebido = produto;
    modalRef.componentInstance.title = "Editar Produto";
    modalRef.componentInstance.buttonIcon = "fa fa-pen fa-sm"

    let produtoParaEditar!: ModalProduto;

    modalRef.componentInstance.produtoReturn.subscribe((value: ModalProduto) => {
      produtoParaEditar = value;

      this.service.atualizarProduto(produtoParaEditar.produto).subscribe({
        next: _data => {
          this.alertService.triggerAlert("produtoAlert", TypeAlert.SUCESSO, "Produto atualizado com sucesso!");
          modalRef.close();
          this.listarProdutos();
        },
        error: error => {
          this.result = error;
          modalRef.componentInstance.callAlertError(error.message)
        }
      })
    })
  }

  public excluir(produto: Produto): void {
    const modalRef = this.modalService.open(ExcludeModalComponent);
    modalRef.componentInstance.message = "Deseja Excluir o Produto: " + produto.nome + ", de código: " + produto.codigo;

    modalRef.componentInstance.codeToExclude.subscribe((_res: boolean) => {

      this.service.deletarProduto(produto.codigo!).subscribe({
        next: _data => {
          this.alertService.triggerAlert("produtoAlert", TypeAlert.SUCESSO, "Produto excluido com sucesso!");
          this.listarProdutos();
          modalRef.close();
        },
        error: error => {
          this.result = error;
          modalRef.componentInstance.callAlertError(error.message)
        }
      })
    })
  }

  alterarSituacao(produto: Produto) {
    this.service.atualizarSituacaoProduto(produto.codigo, !produto.situacao).subscribe({
      next: _data => {
        this.alertService.triggerAlert("produtoAlert", TypeAlert.SUCESSO, "Situação alterada com sucesso!");
        this.listarProdutos();
      },
      error: error => {
        this.result = error;
        this.alertService.triggerAlert("produtoAlert", TypeAlert.ERRO, error.message);
      }
    })
  }

}
