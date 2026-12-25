export type Visibilidade = 'publico' | 'privado'

export interface Emocao {
  nome: string
  tom: 'luz' | 'sombra' | 'neutro'
}


export interface MatrizSimbolica {
  titulo: string
  contexto: string
  leitura: string
  fonte: string
}

export interface PerspectivaSimbolica {
  abordagem: string
  texto: string
}

export interface Simbolo {
  id: string
  nome: string
  dominio:
    | 'celeste'
    | 'aquatico'
    | 'terrestre'
    | 'arquitetonico'
    | 'corporal'
    | 'abstrato'
  significados: string[]
  nota: string
  matrizes?: MatrizSimbolica[]
  perspectivas?: PerspectivaSimbolica[]
  polaridades?: string[]
}


export interface Personagem {
  nome: string
  papel: string
}

export interface Sonho {
  id: string
  titulo: string
  relato: string
  data: string // AAAA-MM-DD
  registradoEm: string // ISO
  autor: string // pseudônimo
  visibilidade: Visibilidade
  emocoes: string[]
  personagens: Personagem[]
  cenarios: string[]
  simbolos: string[] // ids de Simbolo
  lucido: boolean
}

export interface Comentario {
  id: string
  sonhoId: string
  autor: string
  quando: string // ISO
  texto: string
}

export interface Interpretacao {
  id: string
  sonhoId: string
  autor: string
  quando: string // ISO
  escola: string
  texto: string
}

export interface Perfil {
  pseudonimo: string
  criadoEm: string
}
