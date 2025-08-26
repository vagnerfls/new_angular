import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Page } from 'src/app/shared/mocks/page-model';
import { Produto } from 'src/app/shared/models/produto';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProdutosService {

  private readonly URL = environment.apiUrl + "produtos"

  constructor(private readonly http: HttpClient) { }

  listProdutos(page: number): Observable<Page<Produto>> {
    let pageQuery: string = "?page=";
    if (page) {
      pageQuery = pageQuery + page;
    }
    
    return this.http.get<Page<Produto>>(this.URL + pageQuery);
  }

  inserirProduto(produto: Produto) {
    return this.http.post(this.URL, produto);
  }

  atualizarProduto(produto: Produto) {
    return this.http.put(this.URL, produto);
  }

  deletarProduto(codigo: number) {
    return this.http.delete(this.URL + "/" + codigo);
  }

  atualizarSituacaoProduto(codigo: number | null | undefined, situacao: boolean) {
    return this.http.patch(this.URL + "/"+ codigo + "/" + situacao, null); 
  }
}
