export interface Perfil {
    sistema: string
    funcionalidades: string[]
    usuarios: string[]
}

export interface Cliente {
    sistema: string
    nome: string
    funcionalidades: string[]
}

export interface Sistemas {
    name: string
    isAnalista: boolean
    isGestor: boolean
}
 