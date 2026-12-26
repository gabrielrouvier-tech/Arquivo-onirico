import type {
  Comentario,
  Interpretacao,
  Simbolo,
  Sonho,
} from './tipos'

export const SIMBOLOS: Simbolo[] = [
  {
    id: 'mar',
    nome: 'Mar',
    dominio: 'aquatico',
    significados: ['inconsciente', 'origem', 'passagem'],
    nota: 'O mar aparece quando o sonhador se aproxima de material antigo e ainda não-formulado. Sua calmaria ou fúria indica a atitude do sonhador diante do que emerge.',

    matrizes: [
      {
        titulo: 'Mesopotâmia — As águas primordiais',
        contexto: 'No poema babilônico Enūma Eliš, Tiamat representa as águas salgadas e Apsu as águas doces. Antes da organização do mundo, suas águas se misturam e delas surgem as primeiras gerações divinas.',
        leitura: 'O mar pode ser investigado como imagem de uma origem anterior às formas conhecidas: um estado de potencialidade, onde ainda não há separação nítida entre as coisas.',
        fonte: 'Enūma Eliš, Tábua I; ORACC — Ancient Mesopotamian Gods and Goddesses, verbete Tiamat.'
      },
      {
        titulo: 'Grécia antiga — Oceanus',
        contexto: 'Na cosmologia grega arcaica, Oceanus era concebido como um grande rio que circundava a terra. Na tradição homérica, dele provinham os rios e outras águas do mundo.',
        leitura: 'Essa imagem permite explorar o mar como limite e continuidade ao mesmo tempo: aquilo que circunda o mundo conhecido e também alimenta suas correntes.',
        fonte: 'Homero, Ilíada; Hesíodo, Teogonia; Oxford Classical Dictionary, verbete Oceanus.'
      }
    ],

    perspectivas: [
      {
        abordagem: 'Perspectiva psicológica',
        texto: 'A profundidade marítima pode ser tomada como imagem de conteúdos que não estão imediatamente disponíveis à consciência. A superfície, a profundidade, a transparência e a agitação modificam a experiência dessa imagem. Essa é uma possibilidade de investigação, não uma tradução fixa do símbolo.'
      }
    ],

    polaridades: [
      'Origem ↔ Desaparecimento',
      'Acolhimento ↔ Ameaça',
      'Superfície ↔ Profundidade',
      'Calmaria ↔ Agitação',
      'Travessia ↔ Imobilidade',
      'Continuidade ↔ Ruptura'
    ]
  },

  {
    id: 'lua',
    nome: 'Lua',
    dominio: 'celeste',
    significados: ['ciclo', 'reflexo', 'mistério'],
    nota: 'Corpo celeste das vigílias. Em fases, marca temporalidade interna; eclipsada, aponta para o que é conhecido mas não admitido.',
  },
  {
    id: 'escada',
    nome: 'Escada',
    dominio: 'arquitetonico',
    significados: ['ascensão', 'descida', 'transição'],
    nota: 'Conecta planos do edifício onírico. Subir sugere aspiração; descer, retorno ao subterrâneo da memória.',
  },
  {
    id: 'corvo',
    nome: 'Corvo',
    dominio: 'terrestre',
    significados: ['mensageiro', 'presságio', 'sombra'],
    nota: 'Ave que fala pouco e observa muito. Quase sempre traz recado de alguém ausente.',
  },
  {
    id: 'chave',
    nome: 'Chave',
    dominio: 'abstrato',
    significados: ['acesso', 'segredo', 'decisão'],
    nota: 'Objeto menor de grandes consequências. A porta que abre nem sempre é a esperada.',
  },
  {
    id: 'espelho',
    nome: 'Espelho',
    dominio: 'abstrato',
    significados: ['identidade', 'verificação', 'duplicidade'],
    nota: 'Nem sempre devolve a imagem esperada. O desvio entre o rosto e o reflexo costuma ser o centro do sonho.',
  },
  {
    id: 'nevada',
    nome: 'Nevada',
    dominio: 'terrestre',
    significados: ['silêncio', 'pausa', 'apagamento'],
    nota: 'Cobrir, não destruir. A neve suspende as coisas em vez de terminá-las.',
  },
  {
    id: 'porta',
    nome: 'Porta',
    dominio: 'arquitetonico',
    significados: ['limiar', 'escolha', 'hospitalidade'],
    nota: 'Todo limiar pergunta: do lado de dentro ou de fora? Portas trancadas em sonhos raramente pedem força; pedem outra chave.',
  },
  {
    id: 'relogio',
    nome: 'Relógio',
    dominio: 'abstrato',
    significados: ['prazo', 'repetição', 'ansiedade'],
    nota: 'Nas vigílias, o tempo não corre: adensa. Ponteiros lentos indicam escrutínio, não pressa.',
  },
  {
    id: 'mao',
    nome: 'Mão',
    dominio: 'corporal',
    significados: ['contato', 'agência', 'traço'],
    nota: 'A mão que escreve, a que toca, a que falta. Cada variante desloca o sentido do sonho inteiro.',
  },
  {
    id: 'ponte',
    nome: 'Ponte',
    dominio: 'arquitetonico',
    significados: ['conexão', 'risco', 'travessia'],
    nota: 'Exige que haja dois lados, e que o sonhador queira chegar ao outro.',
  },
  {
    id: 'estrela',
    nome: 'Estrela',
    dominio: 'celeste',
    significados: ['orientação', 'distância', 'promessa'],
    nota: 'Mapa de navegação noturna. Estrelas que mudam de lugar durante o sonho indicam convicção em revisão.',
  },
]

export const SONHOS: Sonho[] = []

export const COMENTARIOS: Comentario[] = []

export const INTERPRETACOES: Interpretacao[] = []

export const EMOCAO_SUGESTOES = [
  'serenidade',
  'saudade',
  'curiosidade',
  'melancolia',
  'espanto',
  'medo',
  'angústia',
  'paz',
  'nostalgia',
  'solidão',
  'fascínio',
  'leveza',
  'encanto',
  'desespero',
  'determinação',
  'alívio',
  'vergonha',
  'desejo',
]

export const CENARIO_SUGESTOES = [
  'casa de infância',
  'biblioteca',
  'estação de trem',
  'floresta',
  'cidade submersa',
  'corredor',
  'terraço',
  'hospital',
  'escola',
  'praia à noite',
  'torre',
  'jardim de inverno',
]
