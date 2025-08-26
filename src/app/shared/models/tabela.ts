import { Acao } from "./acoes";
import { Coluna } from "./coluna"

export type Tabela<T> = {
    colunas: Coluna<T>[];
    acoes: Acao<T>[];
}