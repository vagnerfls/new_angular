import { Observable, of } from "rxjs";
import { ProdutosService } from "src/app/pages/produtos/service/produtos.service";
import { Produto } from "../models/produto";

export class ProdutosMock extends ProdutosService {
    
    response: Produto[] = [
        {
            "codigo": 1,
            "nome": "Produto 1",
            "descricao": "O primeiro produto cadastrado",
            "situacao": true
            
        },
        {
            "codigo": 2,
            "nome": "Produto 2",
            "descricao": "O segundo produto cadastrado",
            "situacao": true
            
        },
        {
            "codigo": 3,
            "nome": "Produto 3",
            "descricao": "O terceiro produto cadastrado",
            "situacao": true
            
        },
        {
            "codigo": 4,
            "nome": "Produto 4",
            "descricao": "O quarto produto cadastrado",
            "situacao": true
            
        },
        {
            "codigo": 5,
            "nome": "Produto 5",
            "descricao": "O quinto produto cadastrado",
            "situacao": true
            
        },
        {
            "codigo": 6,
            "nome": "Produto 6",
            "descricao": "O sexto produto cadastrado",
            "situacao": true
            
        },
        {
            "codigo": 7,
            "nome": "Produto 7",
            "descricao": "O sétimo produto cadastrado",
            "situacao": true
            
        },
        {
            "codigo": 8,
            "nome": "Produto 8",
            "descricao": "O oitavo produto cadastrado",
            "situacao": true
            
        },
    ]


    override listProdutos(): Observable<Produto[]> {
        return of(this.response)
    }
}