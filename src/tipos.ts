
export type Visibilidade = 'publico' | 'privado'

export type PeriodoSonho = 'dia' | 'noite' | 'indefinido'

export type ParalisiaSono = 'sim' | 'nao' | 'nao_sei'

export type QualidadeSonho =
  | 'comum'
  | 'lucido'
  | 'projecao_astral'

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

export interface AnatomiaSimbolica {
  elemento: string
  descricao: string
}

export interface InvestigacaoSimbolica {
  pergunta: string
  orientacao?: string
}

export interface RelacaoSimbolica {
  simboloId: string
  natureza: string
  descricao: string
}

export interface ReferenciaSimbolica {
  autor: string
  obra: string
  contexto?: string
  link?: string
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
  anatomia?: AnatomiaSimbolica[]
  investigacoes?: InvestigacaoSimbolica[]
  relacoes?: RelacaoSimbolica[]
  referencias?: ReferenciaSimbolica[]
}

export interface Personagem {
  nome: string
  papel: string
}

export interface Sonho {
  id: string
  titulo: string
  relato: string
  data: string
  registradoEm: string
  autor: string
  visibilidade: Visibilidade
  emocoes: string[]
  personagens: Personagem[]
  cenarios: string[]
  simbolos: string[]

  // Novo campo de classificação
  qualidade?: QualidadeSonho

  // Compatibilidade temporária durante a migração
  lucido: boolean

  periodo: PeriodoSonho
  paralisiaSono: ParalisiaSono
}

export interface Comentario {
  id: string
  sonhoId: string
  autor: string
  quando: string
  texto: string
}

export interface Interpretacao {
  id: string
  sonhoId: string
  autor: string
  quando: string
  escola: string
  texto: string
}

export interface Perfil {
  pseudonimo: string
  criadoEm: string
}
