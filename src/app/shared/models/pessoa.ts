export interface Pessoa {
    cpf: string | null;
    cnpj: string | null;
    email: string | null;
    telefone: string | null;
    opcaoSelect: string | null;
    opcaoRadio: string | null;
    opcaoCheckbox: string[];
    nome: string | null;
    textoArea: string | null;
    salario: number | null;
    idade: number | null;
    data: Date | null;
  }
  