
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
  significados: [
    'ancestralidade',
    'travessia',
    'origem',
    'devoção',
    'profundidade',
    'memória'
  ],

  nota: 'O mar é uma imagem de muitas camadas. É território de trabalho e sobrevivência, caminho de chegada e partida, espaço de devoção, força da natureza e lugar de memória. No imaginário brasileiro, suas águas também guardam histórias de deslocamento, escravização, resistência e reconstrução cultural. Em diferentes tradições religiosas, o mar pode ser morada de divindades, espaço de oferenda, passagem entre mundos ou lugar de encontro com o sagrado. Em um sonho, importa investigar não apenas o que o mar representa, mas de que mar se trata, quais referências culturais o atravessam e como o sonhador se relaciona com ele.',

  matrizes: [
    {
      titulo: 'Tradição iorubá — Yemoja e as águas',
      contexto: 'Iemanjá, também conhecida como Yemoja, é uma orixá de origem iorubá, historicamente ligada ao povo Egbá e às águas do rio Ògùn, na região da atual Nigéria. O deslocamento dos Egbás para Abeokutá contribuiu para a transformação do lugar de culto associado à divindade. Na diáspora afro-atlântica, especialmente no Brasil, Iemanjá passou a ser amplamente associada ao mar. Essa transformação não deve apagar sua história africana nem ser confundida com uma característica universal de todas as tradições iorubás.',
      leitura: 'A presença de Iemanjá em um sonho pode estar relacionada a referências religiosas, familiares, comunitárias e afetivas concretas. Para pessoas que participam de tradições afro-brasileiras, a imagem pode carregar vínculos com o culto, a ancestralidade, obrigações religiosas e experiências de devoção. Não deve ser reduzida automaticamente à figura de uma mãe protetora ou a uma representação psicológica do inconsciente.',
      fonte: 'Verger, Pierre Fatumbi. Orixás; Andrade e Paula, Iemanjá, da África para o Brasil: mitologia e identidade.'
    },
    {
      titulo: 'Cosmologias bantas — Kalunga e a travessia',
      contexto: 'Kalunga é uma palavra de origem banta que possui diferentes usos e sentidos em contextos da África Centro-Ocidental e de suas diásporas. Em determinadas cosmologias, relaciona-se ao mar, à morte, à passagem e à separação entre domínios da existência. No vocabulário de setores da Umbanda brasileira, Calunga Grande é uma denominação para o mar, enquanto Calunga Pequena designa o cemitério. Esses usos possuem histórias e contextos próprios e não devem ser tratados como uma definição única compartilhada por todas as religiões afro-brasileiras.',
      leitura: 'O mar pode aparecer como espaço de travessia entre mundos, território de memória dos mortos e lugar de ligação com os antepassados. A expressão Calunga Grande também permite investigar a memória da travessia atlântica e das vidas perdidas durante o tráfico de africanos escravizados. Em sonhos, essa dimensão pode surgir por meio de águas escuras, embarcações, corpos, objetos submersos ou deslocamentos sem destino conhecido.',
      fonte: 'Robert W. Slenes, estudos sobre cosmologias centro-africanas e diáspora; Thais Rodrigues dos Santos, pesquisa sobre Kalunga e Umbanda; estudos sobre Calunga Grande e Calunga Pequena.'
    },
    {
      titulo: 'Atlântico Negro — memória, violência e reconstrução',
      contexto: 'O Oceano Atlântico foi uma das principais rotas do tráfico transatlântico de africanos escravizados. A travessia forçada separou famílias, destruiu vínculos territoriais e submeteu milhões de pessoas à violência. O oceano, entretanto, não pode ser lembrado somente como cenário de perda: foi também espaço de circulação de conhecimentos, práticas religiosas, línguas, tecnologias, músicas e formas de resistência que participaram da formação das culturas afro-americanas.',
      leitura: 'O mar pode carregar uma dimensão histórica coletiva. Uma embarcação, uma travessia, uma costa desconhecida ou algo perdido na água podem evocar deslocamento, separação, memória e pertencimento. Essa leitura não deve ser imposta ao sonhador: é importante investigar sua história, suas referências e a relação que estabelece com a imagem.',
      fonte: 'Paul Gilroy, O Atlântico Negro; estudos históricos sobre a diáspora africana e o tráfico transatlântico.'
    },
    {
      titulo: 'Devoção popular — Iemanjá e Nossa Senhora dos Navegantes',
      contexto: 'No Brasil, festas dedicadas a Iemanjá e a Nossa Senhora dos Navegantes acontecem em diferentes regiões, especialmente em comunidades costeiras e cidades ligadas à navegação e à pesca. Em alguns lugares, as celebrações se encontram, compartilham espaços ou estabelecem relações de reconhecimento entre diferentes comunidades religiosas. Esses encontros não são idênticos em todo o país e não significam que as duas figuras sejam equivalentes. A pesquisa etnográfica de Marília Floôr Kosby sobre as celebrações em Pelotas propõe observar esses encontros como encruzilhadas culturais e religiosas.',
      leitura: 'O mar pode aparecer como lugar de promessa, agradecimento, proteção, procissão, oferenda e encontro comunitário. Imagens de mulheres sagradas, barcos enfeitados, flores, velas, cantos e cortejos podem estar ligadas a experiências de fé e pertencimento. É importante perguntar qual figura religiosa aparece e qual relação o sonhador mantém com ela, sem transformar diferentes devoções em uma única tradição.',
      fonte: 'Marília Floôr Kosby, Cruzamentos, territórios e patrimônio religioso, Cadernos de Campo, USP, 2008; Ari Pedro Oro e José Carlos Gomes dos Anjos, estudos sobre a Festa de Nossa Senhora dos Navegantes em Porto Alegre.'
    },
    {
      titulo: 'Litoral brasileiro — trabalho, território e comunidade',
      contexto: 'O litoral brasileiro reúne diferentes formas de ocupação e relação com o mar: comunidades pesqueiras, territórios caiçaras, jangadeiros, marisqueiras, portos, cidades costeiras e populações tradicionais. O mar é fonte de alimento, trabalho, conhecimento ambiental, deslocamento e identidade. Sua relação com essas comunidades não se limita à paisagem ou ao lazer.',
      leitura: 'Em um sonho, o mar pode estar ligado a experiências concretas de trabalho, infância, viagens, férias, pesca, moradia, alimentação e convivência. Uma rede, uma jangada, um barco de pesca ou uma praia conhecida podem ter sentidos muito particulares, que dependem da história de quem sonha.',
      fonte: 'Estudos de antropologia marítima, cultura caiçara, comunidades pesqueiras e patrimônio cultural brasileiro.'
    },
    {
      titulo: 'Cosmologias antigas — águas primordiais',
      contexto: 'Em diferentes narrativas antigas, as águas aparecem associadas à origem do mundo. No poema babilônico Enūma Eliš, Tiamat representa as águas salgadas e Apsu as águas doces. Na cosmologia grega arcaica, Oceanus aparece como uma grande corrente que circunda a terra e está ligado à origem dos rios.',
      leitura: 'Essas narrativas oferecem uma perspectiva comparativa para investigar o mar como imagem de origem, extensão e potencialidade. Não devem ser confundidas com as cosmologias africanas ou afro-brasileiras, que possuem histórias e fundamentos próprios.',
      fonte: 'Enūma Eliš, Tábua I; Hesíodo, Teogonia; Homero, Ilíada.'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Perspectiva religiosa e devocional',
      texto: 'A imagem do mar pode estar vinculada a uma experiência religiosa específica. Iemanjá, divindades das águas, Nossa Senhora dos Navegantes, entidades e referências espirituais não são figuras intercambiáveis. A investigação deve considerar a tradição envolvida, os vínculos do sonhador com ela e o contexto em que a imagem aparece. Para alguém iniciado ou participante de uma comunidade religiosa, o sonho pode ter referências que não são acessíveis por uma interpretação simbólica genérica.'
    },
    {
      abordagem: 'Perspectiva histórica e ancestral',
      texto: 'O Atlântico também é um território de memória. Sua imagem pode ser investigada em relação à diáspora africana, às travessias forçadas, às separações familiares e às formas de resistência que participaram da formação das sociedades latino-americanas. Essa perspectiva considera a dimensão coletiva da história sem presumir que todo sonho com o mar seja uma manifestação de memória ancestral.'
    },
    {
      abordagem: 'Perspectiva cultural e territorial',
      texto: 'O mar não possui o mesmo significado para quem vive da pesca, para quem cresceu em uma cidade costeira, para quem o conhece apenas em viagens ou para quem o associa a uma experiência religiosa. A paisagem, o trabalho, a alimentação, os costumes e as lembranças pessoais participam da construção da imagem onírica.'
    },
    {
      abordagem: 'Perspectiva psicológica',
      texto: 'A profundidade marítima pode ser investigada como imagem de conteúdos que não estão imediatamente disponíveis à consciência. A superfície, a transparência, a agitação e a possibilidade de mergulhar modificam a experiência da imagem. Essa é uma hipótese de leitura, não uma tradução fixa nem um significado universal do mar.'
    }
  ],

  polaridades: [
    'Origem ↔ Desaparecimento',
    'Vida ↔ Morte',
    'Ancestralidade ↔ Esquecimento',
    'Travessia ↔ Permanência',
    'Acolhimento ↔ Ameaça',
    'Devoção ↔ Temor',
    'Superfície ↔ Profundidade',
    'Calmaria ↔ Agitação',
    'Liberdade ↔ Aprisionamento',
    'Abundância ↔ Escassez',
    'Pertencimento ↔ Deslocamento',
    'Memória ↔ Silenciamento'
  ],

  anatomia: [
    {
      elemento: 'Superfície',
      descricao: 'Região de contato entre a água e o mundo exterior. Pode aparecer como espelho, fronteira, lugar de navegação ou plano que oculta o que existe abaixo. Observe se a superfície permite ver o fundo ou se devolve apenas reflexos.'
    },
    {
      elemento: 'Profundidade',
      descricao: 'Dimensão vertical do mar. Mergulhar, afundar ou tentar alcançar o fundo introduz questões sobre distância, desconhecimento, pressão e descoberta. A profundidade também pode estar relacionada à sensação de não conseguir retornar à superfície.'
    },
    {
      elemento: 'Ondas',
      descricao: 'Movimentos que se formam e se desfazem continuamente. Podem carregar, derrubar, embalar, ameaçar ou impedir a passagem. Sua intensidade, direção e repetição modificam a experiência do mar.'
    },
    {
      elemento: 'Marés',
      descricao: 'Movimentos periódicos de avanço e recuo das águas. Podem modificar a paisagem, revelar objetos, cobrir caminhos e alterar a relação entre terra e mar.'
    },
    {
      elemento: 'Correntes',
      descricao: 'Movimentos que atravessam a água e nem sempre são visíveis na superfície. Podem conduzir, desviar, prender ou dificultar o deslocamento de quem está no mar.'
    },
    {
      elemento: 'Horizonte',
      descricao: 'Linha distante que separa visualmente céu e mar. Marca o limite do campo de visão e a presença de algo que pode ser percebido, mas ainda não alcançado.'
    },
    {
      elemento: 'Costa e praia',
      descricao: 'Região de encontro entre terra e água. Pode ser espaço de descanso, trabalho, infância, celebração, ritual, despedida ou perigo. Uma praia conhecida não possui necessariamente o mesmo sentido de uma costa desconhecida.'
    },
    {
      elemento: 'Porto',
      descricao: 'Lugar de chegada, partida, abrigo e circulação. Pode representar uma pausa entre deslocamentos, uma comunidade ligada à navegação ou a possibilidade de retornar a um território conhecido.'
    },
    {
      elemento: 'Embarcação',
      descricao: 'Barcos, canoas, jangadas, navios e outras embarcações modificam a relação entre o corpo e o mar. Observe quem conduz, quem acompanha, de onde a embarcação veio e para onde se dirige.'
    },
    {
      elemento: 'Tempestade',
      descricao: 'Condição de intensa movimentação das águas e da atmosfera. Pode alterar a possibilidade de navegar, observar e permanecer no mar. Raios, vento, chuva e ondas precisam ser considerados em conjunto.'
    },
    {
      elemento: 'Fundo marinho',
      descricao: 'Região pouco visível ou inacessível a partir da superfície. Pode conter areia, rochas, organismos, ruínas, objetos e vestígios de embarcações. Aquilo que está submerso pode ser tão importante quanto o que aparece na superfície.'
    },
    {
      elemento: 'Oferendas e objetos rituais',
      descricao: 'Flores, velas, perfumes, alimentos, imagens e outros objetos podem aparecer em contextos devocionais. Sua presença deve ser investigada a partir da tradição religiosa e da relação do sonhador com a prática, sem presumir que todos os objetos tenham o mesmo uso ou significado.'
    },
    {
      elemento: 'Animais marinhos',
      descricao: 'Peixes, tartarugas, baleias, golfinhos, tubarões, crustáceos e outros seres podem modificar a experiência do mar. A espécie, o comportamento, a proximidade e a relação estabelecida com o animal são elementos importantes.'
    },
    {
      elemento: 'Águas turvas ou transparentes',
      descricao: 'A cor e a transparência alteram o que pode ser visto e reconhecido. Águas claras, escuras, barrentas ou contaminadas podem despertar experiências diferentes, sem possuírem um significado fixo.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'Que mar aparece no sonho?',
      orientacao: 'É uma praia conhecida, o oceano aberto, uma região de pesca, um porto, uma paisagem imaginada ou um lugar que você nunca viu? A geografia pode trazer referências importantes.'
    },
    {
      pergunta: 'Qual é a sua relação com esse mar?',
      orientacao: 'Você vive perto dele, trabalha nele, costuma visitá-lo, sente medo, tem lembranças de infância ou possui alguma relação religiosa com suas águas?'
    },
    {
      pergunta: 'Existe alguma presença religiosa?',
      orientacao: 'Observe se aparecem Iemanjá, imagens de santos, entidades, símbolos, oferendas, procissões, cantos ou objetos rituais. Tente identificar a referência específica sem presumir equivalências entre tradições.'
    },
    {
      pergunta: 'O mar está relacionado à vida ou à morte?',
      orientacao: 'Há nascimento, alimento, pesca, acolhimento e celebração? Ou aparecem desaparecimentos, naufrágios, corpos, perdas e despedidas? As duas dimensões podem coexistir.'
    },
    {
      pergunta: 'Existe uma travessia?',
      orientacao: 'Você está atravessando o mar, chegando a uma costa, deixando alguém para trás ou tentando retornar? Observe se a passagem é voluntária ou imposta.'
    },
    {
      pergunta: 'O que existe abaixo da superfície?',
      orientacao: 'O fundo pode ser visto? Existem objetos, ruínas, animais, pessoas ou embarcações submersas? Algo emerge ou permanece oculto?'
    },
    {
      pergunta: 'O mar permite aproximação ou oferece resistência?',
      orientacao: 'É possível entrar, nadar, atravessar, navegar ou permanecer próximo da água? Observe como o corpo reage.'
    },
    {
      pergunta: 'Há outras pessoas na paisagem?',
      orientacao: 'Considere pescadores, familiares, desconhecidos, comunidades, passageiros e figuras religiosas. Quem acompanha você e quem permanece distante?'
    },
    {
      pergunta: 'O mar está ligado a alguma lembrança?',
      orientacao: 'Uma viagem, uma cidade, uma pessoa, uma festa, uma experiência de infância ou uma história familiar pode modificar profundamente o sentido da imagem.'
    },
    {
      pergunta: 'O mar muda durante o sonho?',
      orientacao: 'Observe a passagem de calmaria para tempestade, de águas rasas para profundas ou de mar aberto para uma enseada. A transformação pode ser central para compreender a sequência.'
    }
  ],

  relacoes: [
    {
      simboloId: 'lua',
      natureza: 'Relação celeste e cíclica',
      descricao: 'A lua participa da experiência das marés e modifica a luminosidade da paisagem marítima. Sua presença pode introduzir ciclos, orientação noturna e diferentes formas de perceber as águas.'
    },
    {
      simboloId: 'ponte',
      natureza: 'Relação de travessia',
      descricao: 'A ponte estabelece uma passagem construída entre dois pontos, enquanto o mar pode representar uma extensão a ser atravessada. Juntos, podem apresentar diferentes formas de transição e ligação entre territórios.'
    },
    {
      simboloId: 'estrela',
      natureza: 'Relação de orientação e navegação',
      descricao: 'As estrelas podem orientar deslocamentos noturnos e aparecem em diferentes tradições de navegação. Em um sonho, sua relação com o mar pode trazer questões sobre direção, destino, distância e busca por referência.'
    },
    {
      simboloId: 'encruzilhada',
      natureza: 'Relação de caminhos e destinos',
      descricao: 'A encruzilhada apresenta caminhos que se encontram ou se separam. Em relação ao mar, pode evocar escolhas de partida, chegada, deslocamento e encontro entre diferentes territórios e culturas.'
    }
  ],

  referencias: [
    {
      autor: 'Pierre Fatumbi Verger',
      obra: 'Orixás: deuses iorubás na África e no Novo Mundo',
      contexto: 'Pesquisa fundamental para compreender a história dos orixás, os contextos africanos de culto e suas transformações na diáspora.'
    },
    {
      autor: 'Flavio José de Paula e Fernando Carneiro de Andrade',
      obra: 'Iemanjá, da África para o Brasil: mitologia e identidade',
      contexto: 'Estudo sobre as origens iorubás de Iemanjá, os deslocamentos históricos do culto e suas transformações no Brasil.'
    },
    {
      autor: 'Robert W. Slenes',
      obra: 'Estudos sobre cosmologias centro-africanas e diáspora',
      contexto: 'Referência para investigar conceitos bantos, memória, ancestralidade e a circulação de concepções religiosas entre África e Brasil.'
    },
    {
      autor: 'Marília Floôr Kosby',
      obra: 'Cruzamentos, territórios e patrimônio religioso: sobre a doçura como referência cultural nas comemorações de Iemanjá e Nossa Senhora dos Navegantes nas praias do Laranjal, Pelotas/RS, em 2007',
      contexto: 'Pesquisa etnográfica sobre encontros devocionais e relações entre diferentes manifestações religiosas no sul do Brasil. Cadernos de Campo, USP, 2008.'
    },
    {
      autor: 'Paul Gilroy',
      obra: 'O Atlântico Negro: modernidade e dupla consciência',
      contexto: 'Referência para compreender o Atlântico como espaço histórico de diáspora, circulação cultural, memória e formação de identidades.'
    },
    {
      autor: 'Lourival Andrade Junior',
      obra: 'Exus, Pomba-giras e Pretos Velhos: o cemitério como espaço sagrado de pertencimento',
      contexto: 'Pesquisa sobre a relação entre religiosidades afro-brasileiras, Calunga Pequena, memória e espaços sagrados.'
    },
    {
      autor: 'Autores babilônicos',
      obra: 'Enūma Eliš',
      contexto: 'Narrativa cosmogônica que apresenta Apsu e Tiamat como águas primordiais.'
    },
    {
      autor: 'Hesíodo',
      obra: 'Teogonia',
      contexto: 'Referência à cosmologia grega arcaica e às genealogias das divindades.'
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
    id: 'peixe',
    nome: 'Peixe',
    dominio: 'aquatico',
    significados: ['vida', 'abundância', 'profundidade'],
    nota: 'O peixe habita um ambiente que nem sempre pode ser visto por quem está na superfície. Pode aparecer como alimento, presa, companheiro, ameaça ou presença misteriosa. Sua espécie, tamanho, movimento e relação com a água são fundamentais para investigar a imagem.'
  },
  {
    id: 'ilha',
    nome: 'Ilha',
    dominio: 'terrestre',
    significados: ['isolamento', 'refúgio', 'território'],
    nota: 'Porção de terra cercada por água. Pode ser um lugar de proteção, isolamento, descoberta ou permanência. Sua relação com o continente, a distância da costa e a possibilidade de chegar ou partir modificam a experiência.'
  },
  {
    id: 'barco',
    nome: 'Barco',
    dominio: 'aquatico',
    significados: ['travessia', 'direção', 'deslocamento'],
    nota: 'Embarcação que permite atravessar águas e estabelecer uma relação direta com o deslocamento. Pode representar trabalho, viagem, fuga, pesca, abrigo ou aventura. Importa observar quem conduz, quem acompanha e em que condições se navega.'
  },
  {
    id: 'arvore',
    nome: 'Árvore',
    dominio: 'terrestre',
    significados: ['ancestralidade', 'crescimento', 'enraizamento'],
    nota: 'A árvore reúne raízes, tronco, galhos, folhas, flores e frutos. Pode ser investigada em relação à vida, à passagem do tempo, à memória familiar, ao território e à continuidade. Uma árvore seca, frutífera, cortada ou muito antiga apresenta imagens distintas.'
  },
  {
    id: 'montanha',
    nome: 'Montanha',
    dominio: 'terrestre',
    significados: ['elevação', 'obstáculo', 'contemplação'],
    nota: 'Elevação natural que modifica a paisagem e a relação com o horizonte. Subir, descer, escalar ou observar uma montanha podem envolver esforço, distância, conquista, dificuldade ou recolhimento.'
  },
  {
    id: 'chuva',
    nome: 'Chuva',
    dominio: 'aquatico',
    significados: ['renovação', 'fertilidade', 'transformação'],
    nota: 'A chuva altera a paisagem, alimenta a terra, modifica os caminhos e pode interromper atividades. Pode aparecer como garoa, tempestade, inundação ou chuva passageira. Sua intensidade e seus efeitos são fundamentais para a investigação.'
  },
  {
    id: 'fogo',
    nome: 'Fogo',
    dominio: 'terrestre',
    significados: ['transformação', 'destruição', 'calor'],
    nota: 'Força que aquece, ilumina, cozinha, protege e também consome. Pode aparecer em uma vela, fogueira, incêndio, forno ou ritual. A origem, o controle e os efeitos do fogo modificam profundamente a experiência da imagem.'
  },
  {
    id: 'cobra',
    nome: 'Cobra',
    dominio: 'terrestre',
    significados: ['transformação', 'perigo', 'conhecimento'],
    nota: 'Animal associado a diferentes histórias, cosmologias e tradições religiosas. Pode despertar medo, respeito, fascínio ou familiaridade. Sua espécie, comportamento, tamanho, cor e relação com o sonhador são mais importantes do que qualquer significado universal atribuído à serpente.'
  },
  {
    id: 'cavalo',
    nome: 'Cavalo',
    dominio: 'terrestre',
    significados: ['força', 'movimento', 'liberdade'],
    nota: 'Animal ligado ao trabalho, ao transporte, à criação e a diferentes formas de convivência humana. Pode aparecer montado, solto, domesticado, selvagem ou ferido. A relação entre quem sonha e o animal modifica a experiência.'
  },
  {
    id: 'gato',
    nome: 'Gato',
    dominio: 'terrestre',
    significados: ['independência', 'mistério', 'vínculo'],
    nota: 'Animal doméstico e também figura presente em narrativas populares e religiosas. Pode aparecer como companhia, presença estranha, ameaça ou familiaridade. Sua cor, comportamento e proximidade devem ser observados sem pressupor associações fixas.'
  },
  {
    id: 'sangue',
    nome: 'Sangue',
    dominio: 'corporal',
    significados: ['vida', 'parentesco', 'ferimento'],
    nota: 'Fluido corporal ligado à vida, à circulação, ao nascimento e ao ferimento. Pode aparecer em pequenas marcas, sangramentos, transfusões ou grandes quantidades. Sua origem e as circunstâncias em que aparece são fundamentais.'
  },
  {
    id: 'dente',
    nome: 'Dente',
    dominio: 'corporal',
    significados: ['corpo', 'perda', 'força'],
    nota: 'Elemento do corpo relacionado à alimentação, à fala e à aparência. Dentes que caem, quebram, crescem ou são arrancados produzem experiências distintas. Sensações físicas, dor e lembranças pessoais devem ser consideradas.'
  },
  {
    id: 'cabelo',
    nome: 'Cabelo',
    dominio: 'corporal',
    significados: ['identidade', 'aparência', 'transformação'],
    nota: 'Parte do corpo que participa da identidade, da apresentação pessoal e de práticas culturais. Pode aparecer sendo cortado, penteado, perdido, transformado ou crescendo. Comprimento, textura, cor e relação afetiva com o cabelo importam.'
  },
  {
    id: 'cranio',
    nome: 'Crânio',
    dominio: 'corporal',
    significados: ['mortalidade', 'memória', 'finitude'],
    nota: 'Estrutura óssea que protege o cérebro e imagem recorrente em representações da morte, da memória e da condição humana. Pode surgir como objeto, vestígio, parte de um corpo ou símbolo visual. Seu contexto modifica a leitura.'
  },
  {
    id: 'bebe',
    nome: 'Bebê',
    dominio: 'corporal',
    significados: ['nascimento', 'dependência', 'cuidado'],
    nota: 'Figura humana em seus primeiros momentos de vida. Pode despertar cuidado, responsabilidade, ternura, preocupação ou estranhamento. Importa observar de quem é o bebê, quem cuida dele e quais condições de vida aparecem no sonho.'
  },
  {
    id: 'crianca',
    nome: 'Criança',
    dominio: 'corporal',
    significados: ['infância', 'aprendizado', 'vulnerabilidade'],
    nota: 'Figura humana em desenvolvimento, relacionada a experiências de infância, vínculos familiares, brincadeira e aprendizado. Pode ser conhecida ou desconhecida, estar sozinha, acompanhada, protegida ou em perigo.'
  },
  {
    id: 'relogio',
    nome: 'Relógio',
    dominio: 'abstrato',
    significados: ['tempo', 'espera', 'urgência'],
    nota: 'Objeto que mede e organiza o tempo. Pode estar funcionando, parado, atrasado, adiantado ou apresentar horários impossíveis. Sua relação com compromissos, lembranças e acontecimentos do sonho merece atenção.'
  },
  {
    id: 'dinheiro',
    nome: 'Dinheiro',
    dominio: 'abstrato',
    significados: ['valor', 'troca', 'segurança'],
    nota: 'Representação material de valor e instrumento de troca. Pode aparecer como moeda, cédula, dívida, pagamento, perda ou descoberta. A situação econômica, as relações envolvidas e o sentimento diante do dinheiro modificam sua presença no sonho.'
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
  'biblioteca',
  'estação de trem',
  'corredor',
  'terraço',
  'hospital',
  'torre',
  'casa',
  'praia',
  'escola',
]
