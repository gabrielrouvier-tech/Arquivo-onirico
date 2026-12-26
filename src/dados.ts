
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
    ],

    anatomia: [
      {
        elemento: 'Superfície',
        descricao: 'É a região de contato entre a água e o mundo exterior. Pode aparecer como espelho, fronteira, lugar de navegação ou plano que oculta o que existe abaixo.'
      },
      {
        elemento: 'Profundidade',
        descricao: 'A dimensão vertical do mar. A experiência de mergulhar, afundar ou tentar alcançar o fundo introduz questões sobre distância, desconhecimento, pressão e descoberta.'
      },
      {
        elemento: 'Ondas',
        descricao: 'Movimentos que se formam e se desfazem continuamente. Sua intensidade, direção e repetição podem transformar o mar em uma imagem de movimento, instabilidade ou ritmo.'
      },
      {
        elemento: 'Marés',
        descricao: 'Movimentos periódicos de avanço e recuo das águas. Introduzem a dimensão dos ciclos, das variações e das forças que atuam mesmo sem serem diretamente percebidas.'
      },
      {
        elemento: 'Correntes',
        descricao: 'Movimentos que atravessam a água e nem sempre são visíveis na superfície. Podem ser investigadas como forças que conduzem, desviam ou dificultam o deslocamento.'
      },
      {
        elemento: 'Horizonte',
        descricao: 'Linha distante que separa visualmente céu e mar. Marca o limite do campo de visão e a presença de algo que pode ser percebido, mas ainda não alcançado.'
      },
      {
        elemento: 'Costa',
        descricao: 'Região de encontro entre terra e água. Praias, falésias, portos e rochedos apresentam diferentes formas de aproximação, separação e permanência.'
      },
      {
        elemento: 'Tempestade',
        descricao: 'Condição de intensa movimentação das águas e da atmosfera. Altera a possibilidade de navegar, observar e permanecer no mar.'
      },
      {
        elemento: 'Fundo marinho',
        descricao: 'Região pouco visível ou inacessível a partir da superfície. Pode conter areia, rochas, ruínas, organismos e objetos que modificam a imagem do mar.'
      }
    ],

    investigacoes: [
      {
        pergunta: 'Em que posição você se encontra diante do mar?',
        orientacao: 'Observe se está dentro da água, na margem, em uma embarcação, olhando de longe ou tentando chegar até ela.'
      },
      {
        pergunta: 'Como a água se apresenta?',
        orientacao: 'Considere temperatura, cor, transparência, profundidade, movimento e condições de visibilidade.'
      },
      {
        pergunta: 'O mar permite aproximação ou oferece resistência?',
        orientacao: 'Investigue se é possível entrar, nadar, atravessar, navegar ou permanecer próximo da água.'
      },
      {
        pergunta: 'O que existe abaixo da superfície?',
        orientacao: 'Observe se o fundo pode ser visto, se está oculto ou se alguma coisa emerge das profundezas.'
      },
      {
        pergunta: 'O mar está em relação com quais outros elementos?',
        orientacao: 'Barcos, ilhas, animais, construções, pessoas, lua, chuva e tempestades podem modificar a experiência da imagem.'
      },
      {
        pergunta: 'O que acontece na relação entre você e o mar?',
        orientacao: 'Observe se existe contemplação, medo, atração, pertencimento, confronto, deslocamento ou indiferença.'
      },
      {
        pergunta: 'O mar muda durante o sonho?',
        orientacao: 'A passagem de calmaria para tempestade, de águas rasas para profundas ou de mar aberto para uma enseada pode ser importante.'
      }
    ],

    relacoes: [
      {
        simboloId: 'lua',
        natureza: 'Relação celeste e cíclica',
        descricao: 'A lua pode aparecer em relação com as marés, a noite, a luminosidade e a percepção das águas. A associação permite investigar como os ciclos celestes modificam a imagem marítima.'
      },
      {
        simboloId: 'ponte',
        natureza: 'Relação de travessia',
        descricao: 'A ponte estabelece uma passagem construída entre dois pontos, enquanto o mar pode representar uma extensão a ser atravessada. Juntos, podem introduzir diferentes formas de transição.'
      }
    ],

    referencias: [
      {
        autor: 'Homero',
        obra: 'Ilíada',
        contexto: 'Referência à cosmologia arcaica grega e à figura de Oceanus.'
      },
      {
        autor: 'Hesíodo',
        obra: 'Teogonia',
        contexto: 'Genealogia das divindades e organização das forças primordiais.'
      },
      {
        autor: 'Autores babilônicos',
        obra: 'Enūma Eliš',
        contexto: 'Narrativa cosmogônica que apresenta Apsu e Tiamat.'
      }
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
    id: 'passaros',
    nome: 'Pássaros',
    dominio: 'terrestre',
    significados: ['liberdade', 'movimento', 'comunicação'],
    nota: 'Pássaros podem aparecer em voo, pousados, em bandos, presos ou cantando. A espécie, o comportamento e a relação com o sonhador importam tanto quanto a imagem do voo.',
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
    id: 'floresta',
    nome: 'Floresta',
    dominio: 'terrestre',
    significados: ['vida', 'mistério', 'orientação'],
    nota: 'Um ambiente de muitas formas de vida, caminhos e zonas de visibilidade. A floresta pode ser acolhedora, ameaçadora, conhecida ou desconhecida. Sua vegetação e seus habitantes modificam a experiência do lugar.',
  },
  {
    id: 'porta',
    nome: 'Porta',
    dominio: 'arquitetonico',
    significados: ['limiar', 'escolha', 'hospitalidade'],
    nota: 'Todo limiar pergunta: do lado de dentro ou de fora? Portas trancadas em sonhos raramente pedem força; pedem outra chave.',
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
  {
    id: 'carro',
    nome: 'Carro',
    dominio: 'terrestre',
    significados: ['deslocamento', 'autonomia', 'direção'],
    nota: 'O carro pode ser conduzido, ocupado, perdido, desejado ou estar fora de controle. Quem dirige, quem acompanha e para onde se vai são elementos importantes da experiência.',
  },
  {
    id: 'escola',
    nome: 'Escola',
    dominio: 'arquitetonico',
    significados: ['aprendizado', 'avaliação', 'convivência'],
    nota: 'Lugar de aprendizagem, regras, encontros e lembranças. A escola do sonho pode se relacionar com experiências reais, antigas ou atuais, e não apenas com o ato de aprender.',
  },
  {
    id: 'onibus',
    nome: 'Ônibus',
    dominio: 'terrestre',
    significados: ['trajeto', 'coletividade', 'espera'],
    nota: 'Um transporte compartilhado, com percurso e destino que nem sempre dependem de quem sonha. Embarcar, perder, esperar ou descer podem transformar a experiência do deslocamento.',
  },
  {
    id: 'celular',
    nome: 'Celular',
    dominio: 'abstrato',
    significados: ['comunicação', 'conexão', 'exposição'],
    nota: 'Dispositivo presente nas relações cotidianas. Pode aproximar pessoas, registrar acontecimentos, revelar informações ou interromper encontros. Sua presença no sonho depende do que acontece com ele.',
  },
  {
    id: 'casa',
    nome: 'Casa',
    dominio: 'arquitetonico',
    significados: ['intimidade', 'pertencimento', 'memória'],
    nota: 'Espaço de moradia e convivência. Casas conhecidas, desconhecidas, antigas, em construção ou transformadas podem trazer diferentes relações com intimidade, família e pertencimento.',
  },
  {
    id: 'estrada',
    nome: 'Estrada',
    dominio: 'terrestre',
    significados: ['percurso', 'mudança', 'destino'],
    nota: 'Caminho que conecta lugares e permite deslocamentos. Sua condição, direção, extensão e companhia podem modificar a experiência de seguir, parar ou retornar.',
  },
  {
    id: 'encruzilhada',
    nome: 'Encruzilhada',
    dominio: 'terrestre',
    significados: ['escolha', 'cruzamento', 'possibilidade'],
    nota: 'Ponto onde caminhos se encontram ou se separam. Pode ser uma situação concreta do sonho ou um espaço de circulação, encontro e decisão. Seus sentidos também variam conforme as tradições culturais envolvidas.',
  },
  {
    id: 'cachorro',
    nome: 'Cachorro',
    dominio: 'terrestre',
    significados: ['companhia', 'proteção', 'vínculo'],
    nota: 'Animal que pode aparecer como companheiro, guardião, ameaça ou lembrança. A relação com o cachorro, seu comportamento e sua familiaridade são fundamentais para investigar a imagem.',
  },
  {
    id: 'favela',
    nome: 'Favela',
    dominio: 'arquitetonico',
    significados: ['território', 'comunidade', 'pertencimento'],
    nota: 'Espaço urbano marcado por histórias, redes de convivência, criação cultural, desigualdades e formas próprias de organização. A experiência de quem sonha e a favela específica imaginada não devem ser reduzidas a um único significado.',
  },
  {
    id: 'praia',
    nome: 'Praia',
    dominio: 'aquatico',
    significados: ['encontro', 'limite', 'exposição'],
    nota: 'Lugar de contato entre terra e água, descanso, trabalho, circulação e convivência. Praia vazia, movimentada, conhecida ou desconhecida produz experiências muito diferentes.',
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

