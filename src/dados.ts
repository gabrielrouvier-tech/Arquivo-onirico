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

export const SONHOS: Sonho[] = [
  {
    id: 's-001',
    titulo: 'A casa com portas para dentro',
    relato:
      'Sonhei que voltava à casa da minha avó, mas todas as portas davam para o mesmo quarto. Entrava por uma e saía na mesma sala, sempre com uma pitada diferente de luz. Havia uma escada que subia até um porão. No fim, encontrei uma chave pendurada no pescoço de um casaco que não era meu, e senti uma calma absoluta — a certeza de que aquilo tudo já tinha acontecido, só esperando que eu voltasse.',
    data: '2026-11-03',
    registradoEm: '2026-11-03T09:12:00.000Z',
    autor: 'Agathe V.',
    visibilidade: 'publico',
    emocoes: ['saudade', 'serenidade', 'estranhamento'],
    personagens: [
      { nome: 'A avó', papel: 'presença ausente' },
      { nome: 'O porteiro', papel: 'guardião do limiar' },
    ],
    cenarios: ['casa de infância', 'escadaria sem fim'],
    simbolos: ['escada', 'chave', 'porta'],
    lucido: false,
  },
  {
    id: 's-002',
    titulo: 'Cartografia do mar sob a mesa',
    relato:
      'Estava numa biblioteca onde as estantes continham apenas mapas do fundo do mar. Levantei a mesa e debaixo dela havia uma repetição em miniatura da mesma biblioteca, com a mesma pessoa catalogando. Ela levantou a mesa dela e também me viu. Trocamos um aceno e continuei procurando um mapa que não sabia descrever.',
    data: '2026-11-11',
    registradoEm: '2026-11-11T08:41:00.000Z',
    autor: 'Íris M.',
    visibilidade: 'publico',
    emocoes: ['curiosidade', 'melancolia'],
    personagens: [{ nome: 'A catalogadora', papel: 'duplicata do sonhador' }],
    cenarios: ['biblioteca infinita'],
    simbolos: ['mar', 'ponte'],
    lucido: false,
  },
  {
    id: 's-003',
    titulo: 'Nevando dentro da estação',
    relato:
      'Sonhei com uma estação de trem desativada em que nevava por dentro. Os trilhos estavam cobertos mas nenhum trem passava havia anos, todo mundo sabia. Uma senhora muito velha vendia bilhetes para qualquer lugar, e o bilhete era sempre o mesmo pedaço de papel em branco. Acordei com a mão fechada, como se tivesse guardado o meu.',
    data: '2026-11-17',
    registradoEm: '2026-11-17T07:03:00.000Z',
    autor: 'Agathe V.',
    visibilidade: 'publico',
    emocoes: ['paz', 'nostalgia'],
    personagens: [{ nome: 'A bilheteira', papel: 'ofiícia da espera' }],
    cenarios: ['estação desativada'],
    simbolos: ['nevada', 'relogio', 'mao'],
    lucido: false,
  },
  {
    id: 's-004',
    titulo: 'A lua saiu de órbita e ninguém olhou',
    relato:
      'Estávamos todos num terraço, uma festa que ninguém tinha organizado. A lua se desprendeu do céu e passou bem devagar sobre os telhados, do tamanho de um balão. Ninguém parou de conversar. Eu gritei e nenhum som saiu. Só uma criança me olhou, encolheu os ombros, e continuou brincando com a estrela dela, que era de metal.',
    data: '2026-11-24',
    registradoEm: '2026-11-24T06:55:00.000Z',
    autor: 'T. Camargo',
    visibilidade: 'publico',
    emocoes: ['desespero', 'solidão', 'espanto'],
    personagens: [{ nome: 'A criança', papel: 'testemunha única' }],
    cenarios: ['terraço coletivo'],
    simbolos: ['lua', 'estrela'],
    lucido: true,
  },
  {
    id: 's-005',
    titulo: 'O espelho que devolvia o passado',
    relato:
      'No banheiro da minha antiga escola havia um espelho novo. Nele, eu via o corredor como era em 2009, com gente passando. Quando alguém do passado olhava para o espelho, me via a mim, no presente, e a gente acenava. Na terceira rodada, a minha versão de lá tinha os olhos fechados. Não voltei mais ao banheiro.',
    data: '2026-12-02',
    registradoEm: '2026-12-02T10:22:00.000Z',
    autor: 'Íris M.',
    visibilidade: 'publico',
    emocoes: ['medo', 'fascínio'],
    personagens: [{ nome: 'Eu de 2009', papel: 'contraparte' }],
    cenarios: ['escola antiga'],
    simbolos: ['espelho'],
    lucido: false,
  },
  {
    id: 's-006',
    titulo: 'Corvos faziam a ronda do hospital',
    relato:
      'Visitei alguém num hospital em obras. Nas janelas sem vidro, corvos entravam e saíam em turno, como enfermeiros. Um deles pousou na maca ao lado e ficou me olhando com paciência profissional. Quando é que eu ia acordar, ele parecia perguntar. Ao sair, percebi que era eu na maca, e ninguém tinha visitado ninguém.',
    data: '2026-12-08',
    registradoEm: '2026-12-08T05:30:00.000Z',
    autor: 'T. Camargo',
    visibilidade: 'publico',
    emocoes: ['angústia', 'compaixão'],
    personagens: [],
    cenarios: ['hospital em obras'],
    simbolos: ['corvo', 'mao'],
    lucido: false,
  },
  {
    id: 's-007',
    titulo: 'Ponte para um bairro que não existe',
    relato:
      'Atravessei uma ponte de madeira, pouco confiável, até um bairro onde tudo tinha nomes de meses. Moleiro era quem me deu direções, sem parar de remar. Comprei pão num lugar chamado Fevereiro e paguei com uma lembrança. Na volta, a ponte era de pedra, e o rio, de vidro.',
    data: '2026-12-15',
    registradoEm: '2026-12-15T09:44:00.000Z',
    autor: 'Agathe V.',
    visibilidade: 'publico',
    emocoes: ['leveza', 'encanto'],
    personagens: [{ nome: 'O barqueiro', papel: 'condutor' }],
    cenarios: ['bairro dos meses'],
    simbolos: ['ponte', 'mar'],
    lucido: false,
  },
  {
    id: 's-008',
    titulo: 'O relógio da torre dava horas em voz alta',
    relato:
      'Sonhei que morava debaixo de um relógio de torre. A cada hora, o sino soava e tudo na casa se reorganizava um pouco: os livros trocavam de lugar, as plantas mudavam de vaso. Eu passei o sonho inteiro tentando adiantar o relógio para ver o que mudava antes de mim. Quando consegui, acordei.',
    data: '2026-12-20',
    registradoEm: '2026-12-20T08:15:00.000Z',
    autor: 'Íris M.',
    visibilidade: 'publico',
    emocoes: ['ansiedade', 'determinação'],
    personagens: [],
    cenarios: ['casa sob a torre'],
    simbolos: ['relogio', 'escada'],
    lucido: false,
  },
  {
    id: 's-009',
    titulo: 'Caderno particular — corredor dos espelhos',
    relato:
      'Registo aqui só para mim: corredor comprido, espelhos dos dois lados, cada um me mostrando um pouco mais velho. No fim do corredor, a minha própria mão saía de um deles e segurava a minha. Anotar isso depois de tanto tempo me aliviou.',
    data: '2026-10-29',
    registradoEm: '2026-10-29T23:02:00.000Z',
    autor: 'T. Camargo',
    visibilidade: 'privado',
    emocoes: ['alívio'],
    personagens: [],
    cenarios: ['corredor de espelhos'],
    simbolos: ['espelho', 'mao'],
    lucido: false,
  },
]

export const COMENTARIOS: Comentario[] = [
  {
    id: 'c-001',
    sonhoId: 's-001',
    autor: 'Íris M.',
    quando: '2026-11-04T14:10:00.000Z',
    texto:
      'A escada que sobe até um porão me pegou: subir para descer. Talvez a chave no casaco alheio seja o ponto exato do sonho.',
  },
  {
    id: 'c-002',
    sonhoId: 's-001',
    autor: 'T. Camargo',
    quando: '2026-11-05T21:37:00.000Z',
    texto:
      'A casa da avó como um labirinto de uma sala só me lembrou os sonhos que tenho com a cozinha da minha infância: sempre a mesma, sempre ao contrário.',
  },
  {
    id: 'c-003',
    sonhoId: 's-002',
    autor: 'Agathe V.',
    quando: '2026-11-12T09:02:00.000Z',
    texto:
      'A biblioteca dentro da biblioteca é a parte mais bonita. E o aceno — como se o trabalho de catalogar a si mesmo fosse sempre em dupla.',
  },
  {
    id: 'c-004',
    sonhoId: 's-004',
    autor: 'Íris M.',
    quando: '2026-11-25T12:48:00.000Z',
    texto:
      'O grito sem som é o que mais me assombra aqui. E a criança com a estrela de metal: talvez cada um tenha a sua para brincar.',
  },
  {
    id: 'c-005',
    sonhoId: 's-006',
    autor: 'Agathe V.',
    quando: '2026-12-09T18:21:00.000Z',
    texto:
      'Corvos em turno como enfermeiros é uma imagem que não vou esquecer. A paciência profissional do corvo diz tudo.',
  },
]

export const INTERPRETACOES: Interpretacao[] = [
  {
    id: 'i-001',
    sonhoId: 's-001',
    autor: 'T. Camargo',
    quando: '2026-11-06T20:05:00.000Z',
    escola: 'junguiana',
    texto:
      'A casa como símbolo do próprio psique: todas as portas dando no mesmo quarto sugere que o sonhador está revisitando um único conteúdo central por vias diferentes. A escada invertida (sobe até o porão) indica que o caminho de integração passa pelo rebaixamento — voltar ao nível do fundo antes de qualquer ascensão.',
  },
  {
    id: 'i-002',
    sonhoId: 's-001',
    autor: 'Íris M.',
    quando: '2026-11-07T11:55:00.000Z',
    escola: 'fenomenológica',
    texto:
      'Fico com a qualidade de certeza do sonho: "já aconteceu, só esperando que eu voltasse". A experiência de déjà-visite transforma a memória em lugar habitável. O sonho não decifra: oferece permanência.',
  },
  {
    id: 'i-003',
    sonhoId: 's-002',
    autor: 'T. Camargo',
    quando: '2026-11-13T19:40:00.000Z',
    escola: 'topológica',
    texto:
      'A recursão biblioteca-dentro-da-biblioteca sugere que o ato de buscar já é o objeto buscado. O mapa do fundo do mar como único acervo aponta para um desejo de cartografar o que resiste à superfície.',
  },
  {
    id: 'i-004',
    sonhoId: 's-004',
    autor: 'Agathe V.',
    quando: '2026-11-26T10:12:00.000Z',
    escola: 'mitopoiética',
    texto:
      'A lua que se solta sem que ninguém veja é imagem de revelação sem testemunha — o sonhador como único olhar num mundo que continua indiferente. A estrela de metal da criança pode indicar: o céu das vigílias se tornou brinquedo, e só se redescobre quando se grita — mesmo sem som.',
  },
]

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
