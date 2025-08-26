import { Observable, of } from "rxjs";
import { CrudFuncionalidadesService } from "src/app/pages/crud-funcionalidades/service/crud-funcionalidades.service";
import { Cliente, Sistemas } from "../models/sistemas";

export class SistemasMock extends CrudFuncionalidadesService {
    response: Sistemas[] = [
        {
            "name": "GTF",
            "isAnalista": true,
            "isGestor": false
        },
        {
            "name": "CMT",
            "isAnalista": true,
            "isGestor": false
        },
        {
            "name": "PRT",
            "isAnalista": true,
            "isGestor": false
        }
    ]

    clientGtf: Cliente[] = [
        {
            "sistema": "GTF",
            "nome": "gtf-front-cli",
            "funcionalidades": [
                "Cadastro Teto",
                "Origem Recurso",
                "Parametros"
            ]
        },
        {
            "sistema": "GTF",
            "nome": "gtf-front-back",
            "funcionalidades": [
                "Cadastro Teto",
                "Origem Recurso"
            ]
        }
    ]

    clientCmt: Cliente[] = [
        {
            "sistema": "CMT",
            "nome": "cmt-front-cli",
            "funcionalidades": [
                "Função 1",
                "Funcão 2"
            ]
        },
        {
            "sistema": "CMT",
            "nome": "cmt-front-back",
            "funcionalidades": [
                "Função 1",
                "Funcão 2"
            ]
        }
    ]

    clientPrt: Cliente[] = [
        {
            "sistema": "PRT",
            "nome": "prt-front-cli",
            "funcionalidades": [
                "Função 1",
                "Funcão 2"
            ]
        },
        {
            "sistema": "PRT",
            "nome": "prt-front-back",
            "funcionalidades": [
                "Função 1",
                "Funcão 2"
            ]
        }
    ]

    override getSistemas(): Observable<Sistemas[]> {
        return of(this.response);
    }

    override findClientsBySystem(sistema: string): Observable<Cliente[]> {
        if (sistema === "CMT") {
            return of(this.clientCmt);
        } else if (sistema === "PRT") {
            return of(this.clientPrt);
        } else {
            return of(this.clientGtf)
        }


    }
}