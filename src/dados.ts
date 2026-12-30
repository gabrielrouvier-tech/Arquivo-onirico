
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
  significados: [
    'vida',
    'abundância',
    'nutrição',
    'alteridade',
    'profundidade',
    'movimento',
    'transformação'
  ],
  nota: 'O peixe vive em um ambiente que pode permanecer invisível para quem observa a partir da superfície. É alimento, animal, presença, presa e, em diferentes cosmologias, sujeito de relações com os humanos e outros seres. No Brasil, sua imagem atravessa a pesca artesanal, a alimentação cotidiana, as economias ribeirinhas e costeiras, as narrativas indígenas e as tradições religiosas. Em um sonho, importa observar a espécie, o comportamento, a água em que aparece e a relação estabelecida com ele. Um peixe capturado, oferecido, morto, nadando livremente ou que se transforma em outra criatura apresenta situações muito diferentes.',

  matrizes: [
    {
      titulo: 'Cosmologias indígenas — peixes como sujeitos',
      contexto: 'Em determinadas cosmologias indígenas amazônicas, os peixes não são compreendidos apenas como recursos naturais disponíveis ao consumo humano. Entre os Baniwa do noroeste amazônico, narrativas míticas descrevem relações entre peixes, serpentes ancestrais, seres humanos e outros agentes do mundo aquático. Os peixes possuem capacidades de ação e participam de relações sociais, conflitos, reprodução e intercâmbios. Essas concepções são específicas e não devem ser generalizadas para todos os povos indígenas.',
      leitura: 'Um peixe que fala, observa, persegue ou estabelece uma relação com o sonhador pode ser investigado como presença dotada de intenção, e não apenas como representação de um conteúdo interior. A pergunta pode ser: que tipo de relação existe entre você e esse ser? Ele oferece alimento, pede algo, ameaça, acompanha ou tenta se comunicar?',
      fonte: 'Luiza Garnelo, Cosmologia, ambiente e saúde: mitos e ritos alimentares Baniwa, História, Ciências, Saúde-Manguinhos, 2007.'
    },
    {
      titulo: 'Pesca e alimentação — sustento e reciprocidade',
      contexto: 'Em comunidades indígenas, quilombolas, ribeirinhas e costeiras, a pesca integra sistemas de alimentação, trabalho, transmissão de conhecimentos e organização comunitária. Conhecer os peixes envolve reconhecer espécies, períodos de reprodução, ambientes, comportamentos e técnicas de captura. A relação com o pescado pode incluir regras alimentares, conhecimentos tradicionais e formas de respeito aos ciclos ambientais.',
      leitura: 'O peixe pode aparecer como alimento compartilhado, sustento familiar, produto do trabalho, recompensa ou necessidade. Observe quem pesca, quem prepara, quem oferece e quem come. A presença do peixe pode estar ligada à memória de refeições, à vida comunitária ou a experiências concretas de escassez e abundância.',
      fonte: 'Anael Souza Nascimento e Flávio Bezerra Barros, Dimensões da pesca na comunidade quilombola de Mangueiras (Ilha do Marajó, Pará), Anthropológicas, 2021.'
    },
    {
      titulo: 'Imaginário popular brasileiro — o peixe extraordinário',
      contexto: 'O repertório popular brasileiro reúne histórias de peixes de dimensões extraordinárias, seres que vivem em rios profundos, animais encantados e criaturas que transitam entre o mundo aquático e o terrestre. O pirarucu, por exemplo, ocupa lugar importante na alimentação, na economia e em narrativas de diferentes regiões amazônicas. Histórias de seres aquáticos variam entre comunidades e não formam uma mitologia nacional uniforme.',
      leitura: 'Um peixe muito grande, desconhecido, luminoso ou capaz de realizar ações humanas pode carregar a atmosfera de uma narrativa popular, uma lembrança familiar ou uma experiência de estranhamento. Vale investigar se a imagem remete a alguma história ou lugar conhecido pelo sonhador.',
      fonte: 'Estudos de folclore brasileiro, etnologia amazônica e narrativas tradicionais de comunidades ribeirinhas.'
    },
    {
      titulo: 'Tradições religiosas — alimento, símbolo e presença',
      contexto: 'O peixe aparece em diferentes tradições religiosas, mas com sentidos que não devem ser confundidos. No cristianismo, tornou-se um dos sinais associados às primeiras comunidades cristãs e à representação de Cristo. Em outras tradições, peixes podem participar de narrativas de criação, oferendas, restrições alimentares ou relações com divindades e seres aquáticos. Os usos variam conforme a tradição e o contexto ritual.',
      leitura: 'Um peixe em contexto religioso pode estar relacionado à fé, à alimentação ritual, à memória de uma comunidade ou a uma imagem aprendida desde a infância. É importante identificar qual tradição aparece e como o sonhador se relaciona com ela, evitando atribuir um significado religioso genérico.',
      fonte: 'Estudos de iconografia cristã antiga e pesquisas antropológicas sobre alimentação e religiosidade.'
    },
    {
      titulo: 'Ecologia aquática — reprodução e continuidade',
      contexto: 'Os peixes participam de ecossistemas complexos, ocupando diferentes níveis das cadeias alimentares e desempenhando funções relacionadas à reprodução, à dispersão e ao equilíbrio ambiental. A piracema, a migração, a desova e as relações entre peixes e vegetação aquática variam conforme as espécies e os ambientes.',
      leitura: 'Um cardume, um peixe isolado, uma desova ou um animal fora d’água podem despertar questões sobre continuidade, reprodução, pertencimento e condições de sobrevivência. Observe se o peixe está em seu ambiente, se consegue respirar e se há outros animais ao redor.',
      fonte: 'Publicações científicas sobre ecologia de peixes neotropicais, migração e conservação da fauna aquática.'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Perspectiva ecológica e relacional',
      texto: 'O peixe pode ser investigado como um ser que habita um ambiente próprio, estabelece relações com outros organismos e depende de condições específicas para viver. A água, a espécie, o comportamento e a interação com o sonhador são elementos centrais da imagem.'
    },
    {
      abordagem: 'Perspectiva alimentar e social',
      texto: 'A imagem pode estar relacionada ao alimento, à partilha, ao trabalho, à sobrevivência e à vida comunitária. A experiência de pescar ou comer um peixe é diferente daquela de observar um animal em liberdade ou encontrar um peixe morto.'
    },
    {
      abordagem: 'Perspectiva cultural e religiosa',
      texto: 'O peixe possui histórias particulares em diferentes povos e tradições. Uma leitura responsável deve reconhecer essas diferenças e investigar as referências que fazem parte da vida do sonhador, sem transformar culturas diversas em um repertório universal.'
    },
    {
      abordagem: 'Perspectiva psicológica',
      texto: 'A vida submersa pode oferecer uma imagem para investigar aquilo que não está imediatamente visível. Entretanto, não se deve concluir que todo peixe representa conteúdos inconscientes. A espécie, o ambiente e a relação vivida no sonho podem ser mais importantes do que a associação abstrata com a profundidade.'
    }
  ],

  polaridades: [
    'Vida ↔ Morte',
    'Liberdade ↔ Captura',
    'Abundância ↔ Escassez',
    'Alimento ↔ Ameaça',
    'Superfície ↔ Profundidade',
    'Silêncio ↔ Comunicação',
    'Individualidade ↔ Cardume',
    'Pertencimento ↔ Deslocamento',
    'Sobrevivência ↔ Vulnerabilidade',
    'Presença ↔ Desaparecimento'
  ],

  anatomia: [
    {
      elemento: 'Espécie',
      descricao: 'A identificação do peixe pode trazer referências concretas. Um peixe conhecido, como sardinha, tilápia, dourado ou pirarucu, pode estar ligado a experiências alimentares, territoriais e culturais específicas.'
    },
    {
      elemento: 'Cardume',
      descricao: 'Conjunto de peixes que se desloca em grupo. Observe a coordenação, a direção, a quantidade e a possibilidade de o sonhador fazer parte desse movimento ou permanecer fora dele.'
    },
    {
      elemento: 'Peixe isolado',
      descricao: 'Um único animal pode destacar sua individualidade, sua vulnerabilidade ou a relação direta que estabelece com o sonhador.'
    },
    {
      elemento: 'Escamas',
      descricao: 'Estrutura de proteção e revestimento. Observe sua textura, cor, brilho, integridade e a sensação provocada pelo contato.'
    },
    {
      elemento: 'Olhos',
      descricao: 'Podem destacar a percepção e a sensação de ser observado. Um peixe que olha diretamente para o sonhador pode adquirir uma presença particular.'
    },
    {
      elemento: 'Boca',
      descricao: 'Relaciona-se à alimentação, à captura de presas e à entrada de água. Observe se o peixe está com a boca aberta, se tenta morder, respirar ou falar.'
    },
    {
      elemento: 'Nadadeiras',
      descricao: 'Participam do movimento e da orientação do animal. Sua ausência, ferimento ou imobilidade pode alterar a capacidade de deslocamento.'
    },
    {
      elemento: 'Água',
      descricao: 'O ambiente em que o peixe aparece modifica toda a cena. Água limpa, turva, rasa, profunda, corrente ou parada produz condições diferentes de visibilidade e movimento.'
    },
    {
      elemento: 'Captura',
      descricao: 'O peixe pode estar preso em anzol, rede, armadilha, aquário ou nas mãos de alguém. Observe quem captura, por qual motivo e o que acontece depois.'
    },
    {
      elemento: 'Morte',
      descricao: 'Um peixe morto pode estar fora d’água, boiando, sendo preparado como alimento ou em decomposição. A situação concreta importa mais do que uma associação automática com perda.'
    },
    {
      elemento: 'Reprodução',
      descricao: 'Ovos, alevinos, desova e movimentos de reprodução podem destacar continuidade, multiplicação e ciclos de vida.'
    },
    {
      elemento: 'Transformação',
      descricao: 'Um peixe que cresce, muda de espécie, ganha características humanas ou se transforma em outro ser introduz uma ruptura na identidade da imagem.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'Que peixe aparece?',
      orientacao: 'Você reconhece a espécie? É um peixe conhecido, consumido pela sua família, encontrado em uma região específica ou completamente desconhecido?'
    },
    {
      pergunta: 'Em que ambiente ele está?',
      orientacao: 'Rio, lago, mar, aquário, piscina, mercado, cozinha ou fora d’água? O ambiente modifica radicalmente a situação.'
    },
    {
      pergunta: 'O peixe está sozinho ou acompanhado?',
      orientacao: 'Há um cardume, outros animais, ovos ou criaturas desconhecidas? Como os peixes se relacionam entre si?'
    },
    {
      pergunta: 'Qual é a relação entre você e o peixe?',
      orientacao: 'Você observa, alimenta, captura, pesca, come, protege, teme ou conversa com ele?'
    },
    {
      pergunta: 'O peixe está vivo?',
      orientacao: 'Ele nada, salta, respira, está ferido, morto ou em transformação? Observe suas condições de vida.'
    },
    {
      pergunta: 'O peixe tenta se comunicar?',
      orientacao: 'Ele olha, fala, conduz você a algum lugar ou demonstra alguma intenção? Como você reage à sua presença?'
    },
    {
      pergunta: 'O peixe é alimento?',
      orientacao: 'Ele é preparado, servido, compartilhado, recusado ou procurado como fonte de sustento?'
    },
    {
      pergunta: 'Existe uma captura ou fuga?',
      orientacao: 'Há anzol, rede, pescador, aquário ou tentativa de escapar? Quem controla a situação?'
    },
    {
      pergunta: 'Qual é o tamanho e o comportamento do animal?',
      orientacao: 'É pequeno, gigantesco, agressivo, dócil, rápido, imóvel ou desconhecido? O que sua presença provoca?'
    },
    {
      pergunta: 'O peixe lembra alguma história ou lugar?',
      orientacao: 'Uma pescaria, uma refeição, um rio, uma praia, uma história de infância ou uma tradição cultural pode oferecer referências importantes.'
    }
  ],

  relacoes: [
    {
      simboloId: 'mar',
      natureza: 'Relação de habitat',
      descricao: 'O mar pode ser o ambiente em que o peixe vive, se desloca, se alimenta e se reproduz. A relação entre ambos depende da espécie e das condições das águas.'
    },
    {
      simboloId: 'cobra',
      natureza: 'Relação entre seres aquáticos',
      descricao: 'Em determinadas narrativas indígenas amazônicas, peixes e serpentes aquáticas participam de relações cosmológicas específicas. A relação não deve ser generalizada para outras tradições.'
    },
    {
      simboloId: 'barco',
      natureza: 'Relação de pesca e deslocamento',
      descricao: 'O barco pode aproximar o sonhador dos peixes por meio da pesca, da observação ou da travessia de ambientes aquáticos.'
    },
    {
      simboloId: 'chuva',
      natureza: 'Relação ecológica',
      descricao: 'A chuva altera os níveis dos rios, lagos e outros ambientes aquáticos, influenciando condições de alimentação, reprodução e deslocamento de diferentes espécies.'
    }
  ],

  referencias: [
    {
      autor: 'Luiza Garnelo',
      obra: 'Cosmologia, ambiente e saúde: mitos e ritos alimentares Baniwa',
      contexto: 'Estudo sobre as relações entre peixes, alimentação, cosmologia e saúde entre os Baniwa.',
      link: 'https://www.scielo.br/j/hcsm/a/t5VzGz867sR3y6yZWgrK9nK/'
    },
    {
      autor: 'Felipe F. Vander Velden',
      obra: 'Vocês, brancos, são peixes',
      contexto: 'Pesquisa sobre relações cosmológicas entre humanos, peixes e espíritos entre os Karitiana.',
      link: 'https://rau2.ufscar.br/index.php/rau/article/view/259'
    },
    {
      autor: 'Anael Souza Nascimento e Flávio Bezerra Barros',
      obra: 'Dimensões da pesca na comunidade quilombola de Mangueiras (Ilha do Marajó, Pará): características, conhecimentos tradicionais e cosmologias',
      contexto: 'Pesquisa sobre pesca artesanal, transmissão de conhecimentos e sociabilidade em comunidade quilombola.',
      link: 'https://doi.org/10.51359/2525-5223.2021.246856'
    }
  ]
},

{
  id: 'ilha',
  nome: 'Ilha',
  dominio: 'terrestre',
  significados: [
    'isolamento',
    'refúgio',
    'território',
    'fronteira',
    'pertencimento',
    'autonomia',
    'separação'
  ],
  nota: 'A ilha é uma porção de terra cercada por água, mas sua experiência não se resume ao isolamento. Pode ser território habitado, lugar de trabalho, comunidade, refúgio, prisão, destino ou ponto de passagem. No Brasil, as ilhas abrigam histórias muito diferentes: territórios quilombolas, comunidades pesqueiras, populações ribeirinhas, cidades, reservas ambientais e espaços de devoção. Em um sonho, importa observar se a ilha está habitada, se é possível chegar ou partir, qual é sua relação com o continente e se a água funciona como proteção, limite ou impedimento.',

  matrizes: [
    {
      titulo: 'Territórios insulares brasileiros — moradia e pertencimento',
      contexto: 'O Brasil possui numerosos territórios insulares com configurações sociais e ambientais distintas. A Ilha do Marajó, no Pará, por exemplo, reúne campos, florestas, rios, comunidades quilombolas, populações ribeirinhas e diferentes formas de organização territorial. A vida insular não significa necessariamente isolamento: pode envolver circulação constante, relações entre comunidades e vínculos com outras regiões.',
      leitura: 'Uma ilha habitada pode aparecer como representação de uma comunidade, uma história familiar ou um território ao qual se pertence. Investigue se ela é conhecida, se possui moradores, caminhos, casas, atividades e relações com outras terras.',
      fonte: 'Petrônio Medeiros Lima Filho, Luis Fernando Cardoso e Cardoso e Edna Alencar, Festas de santo, território e alianças políticas entre comunidades quilombolas de Salvaterra, Marajó, Pará, Brasil, Boletim do Museu Paraense Emílio Goeldi, 2018.'
    },
    {
      titulo: 'Territorialidade quilombola — terra, memória e continuidade',
      contexto: 'Em comunidades quilombolas, o território não é apenas uma superfície delimitada. Está relacionado às histórias de ocupação, parentesco, trabalho, memória, práticas culturais e formas de organização coletiva. Pesquisas realizadas na Ilha do Marajó mostram como terra, mata, rios e casas participam da construção de pertencimento e da continuidade comunitária.',
      leitura: 'Uma ilha pode ser investigada como território de pertencimento e memória. Observe se o sonhador está protegendo, ocupando, perdendo, descobrindo ou tentando retornar à ilha. A imagem pode envolver disputas por espaço, relações familiares e a possibilidade de permanecer em um lugar.',
      fonte: 'Luis Fernando Cardoso e Cardoso, O suor marca a terra: trabalho, direito e território quilombola na Ilha do Marajó, Pará, Ambiente & Sociedade, 2015.'
    },
    {
      titulo: 'Ilhas e comunidades tradicionais — circulação e cotidiano',
      contexto: 'Em diferentes regiões amazônicas, as ilhas são habitadas por comunidades cuja vida cotidiana depende de rios, canais e embarcações. Deslocamentos para estudar, trabalhar, comercializar produtos, visitar familiares ou acessar serviços fazem parte da experiência territorial. A água pode separar áreas de moradia, mas também conectar lugares.',
      leitura: 'Uma ilha pode ser um lugar de convivência e movimento, não apenas de solidão. Observe se existem barcos, portos, vizinhos, caminhos e atividades cotidianas. A distância da cidade pode significar dificuldade, tranquilidade, autonomia ou uma forma própria de organização da vida.',
      fonte: 'Estudos etnográficos sobre comunidades ribeirinhas e insulares da Amazônia.'
    },
    {
      titulo: 'Ilha como motivo literário — utopia, exílio e desconhecido',
      contexto: 'Na literatura, ilhas aparecem como espaços de isolamento, aventura, exílio, descoberta e experimentação social. A ilha deserta, a ilha paradisíaca e a ilha-prisão são imagens recorrentes, mas pertencem a tradições narrativas distintas. A literatura de viagem e a ficção também ajudaram a construir a ilha como lugar afastado das regras habituais da sociedade.',
      leitura: 'Uma ilha desconhecida pode despertar curiosidade, liberdade, medo ou sensação de abandono. É importante observar se o sonhador deseja permanecer, fugir, explorar ou ser resgatado. A ilha pode ser tanto um mundo próprio quanto um lugar do qual não se consegue sair.',
      fonte: 'Daniel Defoe, Robinson Crusoé; William Shakespeare, A tempestade; José Saramago, O conto da ilha desconhecida.'
    },
    {
      titulo: 'Geografia e ecologia — fronteiras móveis',
      contexto: 'As ilhas possuem origens geológicas e ecológicas variadas. Algumas são fluviais, outras costeiras, oceânicas, sedimentares ou formadas por processos vulcânicos. Seus contornos podem mudar por erosão, sedimentação, marés e variações do nível da água. A ideia de uma fronteira fixa nem sempre corresponde à dinâmica desses territórios.',
      leitura: 'Observe se a ilha permanece estável, desaparece, aumenta, se divide ou é coberta pela água. A transformação da paisagem pode ser mais importante do que a própria ideia de isolamento.',
      fonte: 'Estudos de geomorfologia costeira, geografia insular e ecologia de ambientes aquáticos.'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Perspectiva territorial e comunitária',
      texto: 'A ilha pode ser investigada como lugar de vida coletiva, com moradores, relações de parentesco, trabalho e memória. Sua condição insular não determina necessariamente solidão ou isolamento.'
    },
    {
      abordagem: 'Perspectiva psicológica',
      texto: 'A imagem pode oferecer uma forma de investigar separação, autonomia, recolhimento ou necessidade de proteção. Entretanto, uma ilha também pode representar um espaço de liberdade e descoberta. O sentimento vivido pelo sonhador é fundamental.'
    },
    {
      abordagem: 'Perspectiva histórica e política',
      texto: 'Ilhas brasileiras possuem histórias de ocupação indígena, escravização, resistência, formação de comunidades tradicionais, exploração econômica e disputas territoriais. Quando a imagem remete a um território conhecido, essas referências podem ser relevantes.'
    },
    {
      abordagem: 'Perspectiva geográfica e ambiental',
      texto: 'A ilha pode ser investigada por sua relação com a água, o continente, as marés, a vegetação e os meios de deslocamento. Observe se a água protege, ameaça, alimenta ou impede a circulação.'
    }
  ],

  polaridades: [
    'Isolamento ↔ Comunidade',
    'Refúgio ↔ Prisão',
    'Autonomia ↔ Dependência',
    'Pertencimento ↔ Exílio',
    'Proteção ↔ Vulnerabilidade',
    'Chegada ↔ Partida',
    'Terra ↔ Água',
    'Permanência ↔ Desaparecimento',
    'Conhecido ↔ Desconhecido',
    'Liberdade ↔ Limite'
  ],

  anatomia: [
    {
      elemento: 'Praia e margem',
      descricao: 'Faixa de contato entre a ilha e a água. Pode ser lugar de chegada, partida, encontro, contemplação ou perigo.'
    },
    {
      elemento: 'Interior da ilha',
      descricao: 'Região que pode conter casas, florestas, campos, montanhas, construções ou espaços desconhecidos. Observe o quanto é possível explorar.'
    },
    {
      elemento: 'Continente',
      descricao: 'Terra que permanece além da água. Sua proximidade ou distância pode modificar a sensação de conexão, separação e possibilidade de retorno.'
    },
    {
      elemento: 'Água ao redor',
      descricao: 'Pode ser rio, lago, mar ou oceano. Sua profundidade, correnteza, transparência e extensão interferem na possibilidade de atravessar.'
    },
    {
      elemento: 'Ponte ou ligação',
      descricao: 'Uma estrutura que conecta a ilha a outro território pode modificar sua condição de isolamento. Observe se a passagem é segura, instável, longa ou impossível.'
    },
    {
      elemento: 'Moradias',
      descricao: 'Casas, aldeias, vilas e construções indicam a presença de uma vida organizada no território. Observe se estão habitadas, abandonadas ou em ruínas.'
    },
    {
      elemento: 'Vegetação',
      descricao: 'Floresta, mangue, campos, árvores e plantas modificam a paisagem e as possibilidades de circulação. Observe se a ilha é fértil, árida, fechada ou aberta.'
    },
    {
      elemento: 'Animais',
      descricao: 'A presença de aves, peixes, répteis e mamíferos pode destacar a dimensão ecológica do território. Observe se os animais convivem com os humanos ou aparecem como ameaça.'
    },
    {
      elemento: 'Porto e desembarque',
      descricao: 'Lugar de chegada e partida. Pode indicar circulação, contato com outras comunidades e possibilidade de estabelecer relações com o exterior.'
    },
    {
      elemento: 'Limites e falésias',
      descricao: 'Costões, penhascos, paredões e margens abruptas podem dificultar a aproximação ou oferecer pontos de observação.'
    },
    {
      elemento: 'Ilha deserta',
      descricao: 'Ausência de habitantes pode destacar solidão, liberdade, abandono ou descoberta. É importante investigar se essa ausência é desejada ou sofrida.'
    },
    {
      elemento: 'Ilha que desaparece',
      descricao: 'Uma ilha que afunda, é inundada ou se desfaz pode introduzir questões sobre perda de território, instabilidade e transformação.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'A ilha é conhecida ou desconhecida?',
      orientacao: 'Ela lembra algum lugar real, uma viagem, uma paisagem de infância ou existe apenas dentro do sonho?'
    },
    {
      pergunta: 'A ilha está habitada?',
      orientacao: 'Existem moradores, famílias, comunidades, casas, animais ou você está completamente sozinho?'
    },
    {
      pergunta: 'Você deseja permanecer na ilha?',
      orientacao: 'A ilha oferece abrigo e liberdade ou provoca angústia e sensação de aprisionamento?'
    },
    {
      pergunta: 'É possível chegar e partir?',
      orientacao: 'Há barcos, pontes, caminhos ou meios de atravessar a água? Você consegue ir embora quando deseja?'
    },
    {
      pergunta: 'Como é a água ao redor?',
      orientacao: 'É mar, rio ou lago? Está calma, agitada, profunda, rasa, limpa ou turva?'
    },
    {
      pergunta: 'O que existe no interior da ilha?',
      orientacao: 'Casas, florestas, praias, construções, ruínas, campos, montanhas ou lugares desconhecidos?'
    },
    {
      pergunta: 'Existe uma fronteira entre você e outras pessoas?',
      orientacao: 'A ilha separa você de alguém? Alguém está tentando chegar até você ou você procura alcançar outra pessoa?'
    },
    {
      pergunta: 'A ilha está mudando?',
      orientacao: 'Ela cresce, diminui, afunda, se aproxima do continente ou se transforma durante o sonho?'
    },
    {
      pergunta: 'Qual é a sensação de estar nesse território?',
      orientacao: 'Liberdade, segurança, solidão, curiosidade, medo, pertencimento ou estranhamento?'
    },
    {
      pergunta: 'A ilha tem uma história?',
      orientacao: 'Há ruínas, vestígios, habitantes antigos, histórias familiares ou acontecimentos que parecem ter ocorrido antes de sua chegada?'
    }
  ],

  relacoes: [
    {
      simboloId: 'mar',
      natureza: 'Relação territorial',
      descricao: 'O mar pode cercar a ilha, dificultar o acesso ou funcionar como meio de conexão com outros territórios. A relação entre terra e água define a experiência insular.'
    },
    {
      simboloId: 'barco',
      natureza: 'Relação de acesso e deslocamento',
      descricao: 'O barco permite chegar à ilha, partir dela e estabelecer circulação entre diferentes comunidades e territórios.'
    },
    {
      simboloId: 'floresta',
      natureza: 'Relação de ambiente e abrigo',
      descricao: 'A floresta pode constituir o interior da ilha, oferecendo abrigo, recursos, caminhos e espaços desconhecidos.'
    },
    {
      simboloId: 'estrela',
      natureza: 'Relação de orientação',
      descricao: 'As estrelas podem orientar a navegação e a localização de uma ilha, especialmente quando o território é alcançado por travessias noturnas.'
    },
    {
      simboloId: 'encruzilhada',
      natureza: 'Relação de escolha e destino',
      descricao: 'A ilha pode aparecer como um território de chegada, permanência ou partida, enquanto a encruzilhada apresenta a multiplicidade de caminhos possíveis.'
    }
  ],

  referencias: [
    {
      autor: 'Petrônio Medeiros Lima Filho, Luis Fernando Cardoso e Cardoso e Edna Alencar',
      obra: 'Festas de santo, território e alianças políticas entre comunidades quilombolas de Salvaterra, Marajó, Pará, Brasil',
      contexto: 'Pesquisa sobre território, devoção e alianças entre comunidades quilombolas da Ilha do Marajó.',
      link: 'https://www.scielo.br/j/bgoeldi/a/KSty9pwJDFWrHq7BRpdVqFc/'
    },
    {
      autor: 'Luis Fernando Cardoso e Cardoso',
      obra: 'O suor marca a terra: trabalho, direito e território quilombola na Ilha do Marajó, Pará',
      contexto: 'Estudo sobre território, trabalho, memória e formas de pertencimento quilombola.',
      link: 'https://www.scielo.br/j/asoc/a/K34NFQVcgK7TscdJfJnCZHP/abstract/?lang=pt'
    },
    {
      autor: 'Daniel Defoe',
      obra: 'Robinson Crusoé',
      contexto: 'Romance que consolidou uma das imagens literárias mais conhecidas da ilha deserta.'
    },
    {
      autor: 'William Shakespeare',
      obra: 'A tempestade',
      contexto: 'Peça teatral em que a ilha é cenário de exílio, poder, magia e transformação.'
    },
    {
      autor: 'José Saramago',
      obra: 'O conto da ilha desconhecida',
      contexto: 'Narrativa sobre desejo, descoberta, viagem e busca por um território ainda não conhecido.'
    }
  ]
},

{
  id: 'barco',
  nome: 'Barco',
  dominio: 'aquatico',
  significados: [
    'travessia',
    'direção',
    'deslocamento',
    'trabalho',
    'cooperação',
    'risco',
    'passagem'
  ],
  nota: 'O barco é uma estrutura construída para permitir que corpos e objetos atravessem as águas. Pode ser instrumento de trabalho, transporte, pesca, comércio, fuga, lazer ou exploração. No Brasil, canoas amazônicas, jangadas nordestinas, barcos de pesca, embarcações caiçaras e navios de grande porte fazem parte de histórias e territórios muito diferentes. Em um sonho, importa observar o tipo de embarcação, quem a conduz, quem está a bordo, para onde se dirige e em que condições realiza a travessia. Um barco também pode ser lugar de convivência, abrigo e dependência de outras pessoas.',

  matrizes: [
    {
      titulo: 'Povos indígenas amazônicos — a canoa como caminho',
      contexto: 'A canoa possui papel fundamental na circulação de diversos povos indígenas e comunidades ribeirinhas da Amazônia. Em muitos territórios, rios e igarapés funcionam como caminhos que conectam moradias, áreas de pesca, roças, escolas, locais de trabalho e outras comunidades. Embarcações tradicionais, como canoas escavadas em troncos, resultam de conhecimentos técnicos transmitidos entre gerações.',
      leitura: 'Um barco pode representar uma forma de acessar lugares e estabelecer relações. Observe se a embarcação é conduzida por alguém experiente, se o sonhador conhece o caminho e se o deslocamento depende de cooperação. A canoa pode estar relacionada à autonomia, mas também à dependência dos conhecimentos de quem navega.',
      fonte: 'Estudos sobre embarcações tradicionais amazônicas e povos indígenas, incluindo pesquisas publicadas na revista Tellus, 2021.'
    },
    {
      titulo: 'Jangadas nordestinas — trabalho e conhecimento marítimo',
      contexto: 'A jangada é uma embarcação tradicional associada especialmente ao litoral nordestino, com destaque para o Ceará. Sua construção e utilização envolvem conhecimentos de carpintaria, navegação, vento, marés e pesca. Mestres artesãos transmitem técnicas que articulam saberes indígenas, influências históricas e adaptações locais.',
      leitura: 'Uma jangada pode evocar trabalho, sobrevivência, coragem, conhecimento prático e relação cotidiana com o mar. Importa observar se o barco está sendo usado para pescar, navegar, transportar pessoas ou permanecer à deriva.',
      fonte: 'Centro Virtual de Cultura Marítima da Escola Politécnica da USP, Embarcações Tradicionais: Jangadas.'
    },
    {
      titulo: 'Comunidades ribeirinhas — mobilidade e vida cotidiana',
      contexto: 'Em comunidades ribeirinhas da Amazônia, embarcações são essenciais para acessar serviços de saúde, educação, áreas de trabalho, mercados e outras localidades. A canoa pode transportar pessoas, alimentos, materiais e produtos. Sua função ultrapassa o deslocamento individual e participa da organização da vida coletiva.',
      leitura: 'Um barco pode aparecer como extensão da casa, instrumento de trabalho ou meio necessário para manter vínculos. Observe quem está sendo transportado, o que está sendo levado e qual é a importância do destino.',
      fonte: 'Instituto Socioambiental, materiais sobre populações tradicionais e comunidades beiradeiras da Terra do Meio.'
    },
    {
      titulo: 'Navegação histórica — comércio, colonização e deslocamento',
      contexto: 'As embarcações participaram da ocupação e transformação de territórios brasileiros. Canoas indígenas foram incorporadas a rotas de exploração, comércio e deslocamento durante o período colonial. A navegação fluvial também esteve relacionada à circulação de mercadorias, expedições, missões religiosas e violência colonial. É importante distinguir os conhecimentos indígenas anteriores à colonização dos usos impostos posteriormente.',
      leitura: 'Um barco pode estar ligado a uma viagem desejada, mas também a uma partida forçada, uma expedição, uma migração ou uma situação de exploração. Investigue quem controla a embarcação, quem decide o destino e quem tem liberdade para desembarcar.',
      fonte: 'Estudos de história da navegação fluvial na América portuguesa e pesquisas sobre embarcações indígenas.'
    },
    {
      titulo: 'Imaginário marítimo — viagem, aventura e desconhecido',
      contexto: 'Em narrativas literárias e populares, barcos e navios aparecem como espaços de viagem, descoberta, perigo, aventura e encontro com o desconhecido. O navio pode reunir pessoas que não se conhecem, estabelecer hierarquias entre tripulação e passageiros e funcionar como um mundo temporário cercado pela água.',
      leitura: 'Um barco desconhecido pode introduzir uma experiência de passagem ou deslocamento para uma situação ainda não conhecida. Observe se o sonhador escolheu embarcar, se foi conduzido por outra pessoa e se existe a possibilidade de retornar.',
      fonte: 'Herman Melville, Moby Dick; Joseph Conrad, O coração das trevas; narrativas marítimas e tradições de viagem.'
    },
    {
      titulo: 'Construção naval — técnica e transformação da matéria',
      contexto: 'A construção de embarcações depende de conhecimentos sobre madeira, materiais, flutuação, equilíbrio, resistência, vento e água. Em diferentes regiões brasileiras, carpinteiros navais desenvolveram técnicas adaptadas a rios, estuários, manguezais e mares. O barco é resultado de uma relação entre trabalho humano, matéria e ambiente.',
      leitura: 'Um barco em construção, quebrado ou sendo reparado pode destacar processos de preparação, manutenção e capacidade de atravessar. Observe quais partes estão prontas, o que falta e quem participa da construção.',
      fonte: 'Pesquisas sobre carpintaria naval tradicional no Nordeste do Pará e embarcações artesanais brasileiras.'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Perspectiva de travessia',
      texto: 'O barco pode ser investigado como meio de passagem entre territórios, situações ou experiências. A direção, o destino, a duração e as condições da viagem são elementos fundamentais.'
    },
    {
      abordagem: 'Perspectiva social e coletiva',
      texto: 'Uma embarcação pode transportar várias pessoas e exigir cooperação. Observe quem conduz, quem obedece, quem trabalha, quem acompanha e quem possui autoridade para decidir o percurso.'
    },
    {
      abordagem: 'Perspectiva histórica e territorial',
      texto: 'O tipo de embarcação pode remeter a uma região, uma comunidade, uma atividade econômica ou uma história de deslocamento. Uma canoa amazônica e um navio transatlântico não carregam as mesmas referências.'
    },
    {
      abordagem: 'Perspectiva psicológica',
      texto: 'O barco pode oferecer uma imagem para investigar como o sonhador atravessa situações de instabilidade e se relaciona com o desconhecido. Entretanto, não representa necessariamente o ego ou a personalidade. É importante observar sua função concreta na narrativa.'
    }
  ],

  polaridades: [
    'Travessia ↔ Permanência',
    'Direção ↔ Deriva',
    'Controle ↔ Perda de controle',
    'Segurança ↔ Naufrágio',
    'Autonomia ↔ Dependência',
    'Cooperação ↔ Conflito',
    'Partida ↔ Retorno',
    'Conhecido ↔ Desconhecido',
    'Trabalho ↔ Descanso',
    'Abrigo ↔ Exposição'
  ],

  anatomia: [
    {
      elemento: 'Casco',
      descricao: 'Estrutura que mantém a embarcação na água e sustenta pessoas e objetos. Observe se está íntegro, danificado, aberto, furado ou em construção.'
    },
    {
      elemento: 'Proa',
      descricao: 'Parte dianteira da embarcação. Sua orientação pode indicar a direção do deslocamento e a relação com o destino.'
    },
    {
      elemento: 'Popa',
      descricao: 'Parte traseira do barco. Pode destacar o que fica para trás, o rastro deixado na água e a posição de quem conduz.'
    },
    {
      elemento: 'Leme',
      descricao: 'Dispositivo de orientação da embarcação. Observe quem o controla e se o barco responde aos movimentos de direção.'
    },
    {
      elemento: 'Remo',
      descricao: 'Instrumento de propulsão que exige esforço corporal e coordenação. Pode destacar trabalho individual ou cooperação entre pessoas.'
    },
    {
      elemento: 'Vela',
      descricao: 'Superfície que utiliza a força do vento para impulsionar a embarcação. Sua presença introduz a relação entre técnica, vento e condições ambientais.'
    },
    {
      elemento: 'Motor',
      descricao: 'Fonte de propulsão mecânica. Pode funcionar, falhar, parar ou ser incapaz de vencer a correnteza.'
    },
    {
      elemento: 'Âncora',
      descricao: 'Dispositivo que permite manter a embarcação em determinada posição. Observe se está lançada, presa, sendo recolhida ou impedindo o deslocamento.'
    },
    {
      elemento: 'Convés',
      descricao: 'Espaço de circulação e trabalho. Pode ser lugar de encontro, exposição, observação ou conflito entre passageiros e tripulação.'
    },
    {
      elemento: 'Cabine',
      descricao: 'Espaço interno de abrigo, descanso e proteção. Sua relação com o exterior pode destacar segurança ou confinamento.'
    },
    {
      elemento: 'Passageiros e tripulação',
      descricao: 'As pessoas a bordo podem ter funções diferentes. Observe quem trabalha, quem conduz, quem acompanha e quem depende da embarcação.'
    },
    {
      elemento: 'Carga',
      descricao: 'Objetos, alimentos, ferramentas ou mercadorias transportadas. Seu peso, volume e destino podem modificar o equilíbrio e a finalidade da viagem.'
    },
    {
      elemento: 'Rota',
      descricao: 'Caminho percorrido ou planejado. Pode ser conhecido, desconhecido, interrompido, circular ou desviado.'
    },
    {
      elemento: 'Naufrágio',
      descricao: 'Situação em que a embarcação afunda ou perde sua capacidade de navegar. Observe se há possibilidade de resgate, abandono ou sobrevivência.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'Que tipo de embarcação aparece?',
      orientacao: 'É uma canoa, jangada, barco de pesca, navio, balsa, veleiro, lancha ou uma embarcação desconhecida?'
    },
    {
      pergunta: 'Quem está conduzindo?',
      orientacao: 'Você está no comando, outra pessoa conduz ou ninguém parece controlar o barco?'
    },
    {
      pergunta: 'Qual é o destino?',
      orientacao: 'O barco segue para uma margem, uma ilha, o mar aberto, um porto ou um lugar desconhecido?'
    },
    {
      pergunta: 'Você escolheu embarcar?',
      orientacao: 'A viagem é voluntária, necessária, imposta ou acontece sem que você saiba como chegou ao barco?'
    },
    {
      pergunta: 'Quem está a bordo?',
      orientacao: 'Familiares, desconhecidos, trabalhadores, amigos, crianças ou pessoas que parecem pertencer a outra época?'
    },
    {
      pergunta: 'Como está a embarcação?',
      orientacao: 'É segura, frágil, antiga, moderna, danificada, superlotada ou está sendo construída?'
    },
    {
      pergunta: 'Como está a água?',
      orientacao: 'O barco navega em um rio, lago, mar calmo ou oceano agitado? Existem correntezas, ondas ou tempestades?'
    },
    {
      pergunta: 'O barco está em movimento?',
      orientacao: 'Navega, permanece ancorado, está à deriva, encalhado ou não consegue sair do lugar?'
    },
    {
      pergunta: 'Existe uma carga?',
      orientacao: 'O que está sendo transportado? Há algo pesado, precioso, perigoso ou que precisa chegar a algum lugar?'
    },
    {
      pergunta: 'Como termina a viagem?',
      orientacao: 'Você chega, retorna, desembarca, abandona a embarcação, naufraga ou continua navegando sem destino definido?'
    }
  ],

  relacoes: [
    {
      simboloId: 'mar',
      natureza: 'Relação de navegação',
      descricao: 'O mar é um dos ambientes em que o barco pode se deslocar. Ondas, correntes, marés e tempestades modificam as condições da travessia.'
    },
    {
      simboloId: 'estrela',
      natureza: 'Relação de orientação',
      descricao: 'As estrelas foram utilizadas historicamente como referências de orientação em diferentes práticas de navegação. Em sonhos, podem aparecer relacionadas à busca por direção.'
    },
    {
      simboloId: 'peixe',
      natureza: 'Relação de pesca e alimentação',
      descricao: 'O barco pode aproximar o sonhador dos peixes por meio do trabalho pesqueiro, da observação ou da circulação em ambientes aquáticos.'
    },
    {
      simboloId: 'ponte',
      natureza: 'Relação de passagem',
      descricao: 'O barco e a ponte permitem atravessar espaços separados pela água, mas oferecem formas diferentes de deslocamento e contato com o território.'
    },
    {
      simboloId: 'ilha',
      natureza: 'Relação de chegada e partida',
      descricao: 'O barco pode ser o meio pelo qual se alcança uma ilha, se deixa um território ou se mantém a circulação entre comunidades insulares.'
    },
    {
      simboloId: 'estrada',
      natureza: 'Relação de percurso',
      descricao: 'Estrada e barco são meios de deslocamento em ambientes diferentes. Sua associação pode apresentar uma viagem que combina trajetos terrestres e aquáticos.'
    }
  ],

  referencias: [
    {
      autor: 'Dante Carbognin Pizani',
      obra: 'Embarcações Tradicionais: Jangadas',
      contexto: 'Material do Centro Virtual de Cultura Marítima da Escola Politécnica da USP sobre a jangada e a cultura marítima nordestina.',
      link: 'https://www.poli.usp.br/navegar/embarcacoestradicionais_navegar/jangadas/'
    },
    {
      autor: 'Pesquisadores da revista Tellus',
      obra: 'Povos indígenas da Amazônia: do caminho da canoa à ressignificação das culturas e línguas',
      contexto: 'Estudo sobre a canoa amazônica, o transporte fluvial e a continuidade de conhecimentos técnicos e culturais.',
      link: 'https://www.tellus.ucdb.br/tellus/article/view/726'
    },
    {
      autor: 'Instituto Socioambiental',
      obra: 'Populações tradicionais: canoa e outras embarcações',
      contexto: 'Material sobre a importância das canoas na mobilidade e no cotidiano de comunidades beiradeiras.',
      link: 'https://uc.socioambiental.org/territorios-de-ocupacao-tradicional/quem-sao-as-populacoes-tradicionais'
    },
    {
      autor: 'Pesquisadores da revista Amazônica',
      obra: 'Carpintaria naval tradicional em Bragança, Pará, Brasil',
      contexto: 'Pesquisa sobre construção naval artesanal e embarcações nas comunidades amazônicas.',
      link: 'https://periodicos.ufpa.br/index.php/amazonica/article/download/16595/13169'
    },
    {
      autor: 'Herman Melville',
      obra: 'Moby Dick',
      contexto: 'Romance marítimo que explora a pesca da baleia, o trabalho a bordo, a obsessão e o desconhecido.'
    },
    {
      autor: 'Joseph Conrad',
      obra: 'O coração das trevas',
      contexto: 'Narrativa de viagem fluvial que permite investigar deslocamento, exploração colonial e relações de poder.'
    }
  ]
},


{
  id: 'arvore',
  nome: 'Árvore',
  dominio: 'terrestre',
  significados: [
    'crescimento',
    'ancestralidade',
    'enraizamento',
    'continuidade',
    'abrigo',
    'transformação',
    'pertencimento'
  ],
  nota: 'A árvore reúne diferentes tempos em um mesmo corpo: raízes que se aprofundam, um tronco que sustenta e galhos que continuam crescendo. É também alimento, abrigo, matéria de construção, remédio, referência territorial e presença viva nos espaços humanos. No imaginário brasileiro, árvores específicas possuem histórias próprias. A samaúma amazônica, o pindó na cosmologia Mbya-Guarani, a jurema em tradições religiosas do Nordeste e os grandes jequitibás da Mata Atlântica não são imagens intercambiáveis. Em um sonho, observe a espécie, o estado da árvore, sua localização e a relação estabelecida com ela. Uma árvore pode ser abrigo, obstáculo, alimento, lembrança, território ou uma presença que atravessa gerações.',

  matrizes: [
    {
      titulo: 'Cosmologia Mbya-Guarani — o pindó e a territorialidade',
      contexto: 'Na cosmologia Mbya-Guarani, a palmeira pindó possui importância que ultrapassa sua dimensão vegetal. Pesquisas realizadas na Tekoá Ka’aguy Porã registram sua relação com narrativas de criação, com a memória da presença indígena no território e com a construção da Opy, a casa de reza. A árvore participa de uma concepção de território em que elementos naturais, relações espirituais e história coletiva não estão separados.',
      leitura: 'Uma palmeira ou árvore associada a um lugar específico pode ser investigada como marca de pertencimento, continuidade e memória territorial. A pergunta não é apenas o que a árvore representa, mas que relações ela mantém com as pessoas e com o espaço em que está plantada.',
      fonte: 'A Tekoá Ka’aguy Porã: Espaço Ancestral e Produção de Subjetividade Mbya-Guarani, Psicologia: Ciência e Profissão, 2019.'
    },
    {
      titulo: 'Samaúma amazônica — presença e dimensão da floresta',
      contexto: 'A samaúma (Ceiba pentandra) é uma árvore de grande porte presente na Amazônia. Suas dimensões, raízes tabulares e posição na paisagem favorecem sua presença em narrativas e conhecimentos locais. Em determinados contextos culturais, ela recebe significados de grandeza, ligação entre planos e proteção da floresta. Essas atribuições variam e não devem ser apresentadas como crença uniforme de todos os povos amazônicos.',
      leitura: 'Uma árvore gigantesca pode provocar uma experiência de pequenez, proteção, reverência ou contato com algo muito antigo. Observe se ela oferece abrigo, permite subir, bloqueia o caminho ou parece guardar alguma passagem.',
      fonte: 'Aníbal Silva Cantalice, Marcela Mafort e Jean Carlos Miranda, A árvore sagrada da Amazônia, Ciência Hoje das Crianças, 2020.'
    },
    {
      titulo: 'Jurema — planta, bebida e tradição religiosa',
      contexto: 'A jurema está ligada a tradições religiosas do Nordeste brasileiro, especialmente à Jurema Sagrada. O nome designa diferentes espécies vegetais, e a preparação ritual da bebida utiliza partes específicas da planta. A tradição possui relações com ancestralidade indígena, mestres, mestras, caboclos, caboclas e cidades encantadas. Não se trata apenas de uma árvore como metáfora de crescimento, mas de uma planta inserida em práticas religiosas e conhecimentos próprios.',
      leitura: 'Se a árvore do sonho for identificada como jurema, investigue as referências religiosas, familiares e territoriais que o sonhador possui. A planta pode evocar uma tradição, uma experiência ritual, uma memória ou uma relação com determinados lugares e entidades.',
      fonte: 'Estudos antropológicos e históricos sobre a Jurema Sagrada e as religiões de matriz indígena no Nordeste brasileiro.'
    },
    {
      titulo: 'Árvores e comunidades tradicionais — alimento e conhecimento',
      contexto: 'Árvores participam de sistemas de alimentação, medicina tradicional, construção, coleta e organização territorial. Castanheiras, mangueiras, cajueiros, babaçus, umbuzeiros e outras espécies possuem funções diferentes conforme a região e as comunidades que convivem com elas. O conhecimento sobre seus ciclos, frutos, sementes e propriedades é transmitido entre gerações.',
      leitura: 'Uma árvore frutífera pode estar relacionada à alimentação, à partilha, à infância, ao trabalho ou à memória familiar. Observe se seus frutos estão maduros, se alguém os recolhe, se são compartilhados ou se permanecem inacessíveis.',
      fonte: 'Embrapa, publicações sobre sistemas agroflorestais, espécies nativas e conhecimentos tradicionais.'
    },
    {
      titulo: 'Árvore e ancestralidade — gerações e memória',
      contexto: 'Árvores de grande idade podem funcionar como referências de memória coletiva. Em diferentes localidades brasileiras, árvores antigas estão associadas a antigas moradias, locais de encontro, caminhos, festas, histórias familiares e marcos de ocupação. A relação com essas árvores depende da história particular de cada comunidade.',
      leitura: 'Uma árvore antiga pode provocar a investigação de vínculos entre gerações. Quem a plantou? Quem viveu sob sua sombra? Ela permanece no mesmo lugar? O sonho pode trazer uma lembrança concreta de pessoas e acontecimentos associados a determinado território.',
      fonte: 'Estudos de memória social, paisagem cultural e patrimônio natural.'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Perspectiva territorial e ancestral',
      texto: 'A árvore pode estar relacionada à memória de um lugar, à continuidade de uma comunidade e às gerações que passaram por determinado território. Espécies específicas podem carregar referências culturais que precisam ser identificadas antes de qualquer interpretação.'
    },
    {
      abordagem: 'Perspectiva ecológica',
      texto: 'A árvore é um organismo que participa de relações com solo, água, luz, animais, fungos e outros vegetais. Sua condição pode revelar aspectos de um ambiente: uma árvore saudável, queimada, cortada, seca ou em regeneração apresenta situações distintas.'
    },
    {
      abordagem: 'Perspectiva psicológica',
      texto: 'A imagem pode ajudar a investigar crescimento, estabilidade, pertencimento e relação com a própria história. Contudo, não existe uma equivalência universal entre raízes e passado, galhos e futuro ou frutos e realizações. Essas associações dependem da experiência do sonhador.'
    },
    {
      abordagem: 'Perspectiva religiosa e cultural',
      texto: 'Determinadas árvores participam de tradições religiosas e cosmologias específicas. A jurema, o pindó e a samaúma possuem contextos distintos. É importante identificar a espécie e a tradição antes de atribuir qualquer significado.'
    }
  ],

  polaridades: [
    'Raiz ↔ Desenraizamento',
    'Crescimento ↔ Estagnação',
    'Abrigo ↔ Exposição',
    'Frutificação ↔ Esterilidade',
    'Permanência ↔ Corte',
    'Vida ↔ Decomposição',
    'Memória ↔ Esquecimento',
    'Proteção ↔ Vulnerabilidade',
    'Expansão ↔ Limite',
    'Individualidade ↔ Ecossistema'
  ],

  anatomia: [
    {
      elemento: 'Raízes',
      descricao: 'Estruturas que fixam a árvore e absorvem água e nutrientes. Podem estar visíveis, profundas, expostas, cortadas ou entrelaçadas com outras raízes.'
    },
    {
      elemento: 'Tronco',
      descricao: 'Estrutura que sustenta a copa e conduz água e nutrientes. Observe sua espessura, idade aparente, textura, ferimentos e estabilidade.'
    },
    {
      elemento: 'Casca',
      descricao: 'Camada externa de proteção. Pode estar íntegra, descascando, rachada, queimada ou coberta por musgos e outros organismos.'
    },
    {
      elemento: 'Galhos',
      descricao: 'Estruturas que sustentam folhas, flores e frutos. Observe sua direção, quantidade, distribuição e estado de conservação.'
    },
    {
      elemento: 'Copa',
      descricao: 'Conjunto de galhos e folhas que forma a parte superior da árvore. Pode ser ampla, fechada, rarefeita, iluminada ou escura.'
    },
    {
      elemento: 'Folhas',
      descricao: 'Podem estar verdes, secas, caindo, brotando ou ausentes. Sua aparência pode destacar os ciclos de crescimento e renovação.'
    },
    {
      elemento: 'Flores',
      descricao: 'Estruturas relacionadas à reprodução da planta. Observe sua cor, perfume, quantidade e o momento em que aparecem.'
    },
    {
      elemento: 'Frutos',
      descricao: 'Podem estar maduros, verdes, apodrecidos, abundantes ou inacessíveis. Observe quem os colhe e o que acontece com eles.'
    },
    {
      elemento: 'Sementes',
      descricao: 'Participam da reprodução e dispersão da espécie. Podem aparecer como elementos separados da árvore ou em processos de plantio.'
    },
    {
      elemento: 'Oco',
      descricao: 'Uma árvore oca pode servir de abrigo para animais ou apresentar sinais de decomposição e envelhecimento. Observe o que existe dentro dela.'
    },
    {
      elemento: 'Sombra',
      descricao: 'Espaço produzido pela copa, que pode oferecer descanso, proteção do sol, abrigo e encontro.'
    },
    {
      elemento: 'Corte ou derrubada',
      descricao: 'Uma árvore cortada, derrubada ou em processo de remoção introduz questões sobre perda, exploração, transformação do território e uso da madeira.'
    },
    {
      elemento: 'Queimada',
      descricao: 'Uma árvore atingida pelo fogo pode estar parcialmente danificada, morta ou em processo de recuperação. Observe se existem brotos e sinais de regeneração.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'Que espécie de árvore aparece?',
      orientacao: 'Você reconhece a árvore? É uma mangueira, jaqueira, palmeira, samaúma, jurema, árvore frutífera ou uma espécie desconhecida?'
    },
    {
      pergunta: 'Onde ela está plantada?',
      orientacao: 'Floresta, quintal, rua, praça, terreno abandonado, beira de rio ou um lugar que não existe na vida cotidiana?'
    },
    {
      pergunta: 'Como está sua condição?',
      orientacao: 'Está viva, seca, florida, frutificando, queimada, cortada ou em crescimento?'
    },
    {
      pergunta: 'Qual é o tamanho da árvore?',
      orientacao: 'É pequena, jovem, muito antiga, gigantesca ou parece crescer durante o sonho?'
    },
    {
      pergunta: 'Você consegue se aproximar?',
      orientacao: 'Pode tocar o tronco, subir, colher frutos, descansar à sombra ou existe algum impedimento?'
    },
    {
      pergunta: 'O que existe em suas raízes?',
      orientacao: 'As raízes estão expostas, enterradas, cortadas ou conectadas a outras plantas? Há algo escondido entre elas?'
    },
    {
      pergunta: 'A árvore oferece alguma coisa?',
      orientacao: 'Frutos, flores, sombra, abrigo, madeira, alimento ou algum objeto desconhecido?'
    },
    {
      pergunta: 'Existem outras árvores ao redor?',
      orientacao: 'Ela está isolada, em um pomar, em uma floresta ou faz parte de um conjunto organizado?'
    },
    {
      pergunta: 'Existe alguma relação afetiva ou cultural?',
      orientacao: 'A árvore lembra uma pessoa, um lugar de infância, uma tradição religiosa, uma história familiar ou uma paisagem conhecida?'
    },
    {
      pergunta: 'O que acontece com a árvore durante o sonho?',
      orientacao: 'Ela cresce, cai, floresce, é cortada, queima, desaparece ou permanece imóvel?'
    }
  ],

  relacoes: [
    {
      simboloId: 'floresta',
      natureza: 'Relação ecológica',
      descricao: 'A árvore pode fazer parte de uma floresta, mas também pode aparecer isolada em ambientes urbanos, rurais ou domésticos. A relação com outras espécies modifica sua presença.'
    },
    {
      simboloId: 'chuva',
      natureza: 'Relação de crescimento',
      descricao: 'A chuva participa dos ciclos de água necessários à vida vegetal. Observe se a árvore recebe água, sofre com excesso ou permanece em período de estiagem.'
    },
    {
      simboloId: 'fogo',
      natureza: 'Relação de transformação',
      descricao: 'O fogo pode destruir árvores, modificar ecossistemas e, em determinados ambientes, participar de processos de manejo e regeneração. A relação depende da intensidade e do contexto.'
    },
    {
      simboloId: 'montanha',
      natureza: 'Relação de paisagem',
      descricao: 'A árvore pode ocupar encostas, cumes, vales e diferentes altitudes, compondo a paisagem de uma montanha.'
    },
    {
      simboloId: 'raiz',
      natureza: 'Relação de sustentação',
      descricao: 'A imagem da raiz pode aparecer de forma independente ou destacar aquilo que mantém a árvore ligada ao solo.'
    }
  ],

  referencias: [
    {
      autor: 'Autores de A Tekoá Ka’aguy Porã',
      obra: 'A Tekoá Ka’aguy Porã: Espaço Ancestral e Produção de Subjetividade Mbya-Guarani',
      contexto: 'Pesquisa sobre território, ancestralidade, a palmeira pindó e a cosmologia Mbya-Guarani.',
      link: 'https://www.scielo.br/j/pcp/a/9F8Tsz8WySsjP7nXwLzZzxP/'
    },
    {
      autor: 'Aníbal Silva Cantalice, Marcela Mafort e Jean Carlos Miranda',
      obra: 'A árvore sagrada da Amazônia',
      contexto: 'Texto de divulgação científica sobre a samaúma e suas referências culturais.',
      link: 'https://www.chc.org.br/artigo/a-arvore-sagrada-da-amazonia/'
    },
    {
      autor: 'Sergio Baptista da Silva',
      obra: 'Cosmo-ontológica Mbyá-guarani: discutindo o estatuto de objetos e recursos naturais',
      contexto: 'Discussão antropológica sobre território, natureza e cosmologia Guarani.',
      link: 'https://doi.org/10.24885/sab.v26i1.367'
    }
  ]
},

{
  id: 'montanha',
  nome: 'Montanha',
  dominio: 'terrestre',
  significados: [
    'elevação',
    'obstáculo',
    'esforço',
    'perspectiva',
    'território',
    'isolamento',
    'permanência'
  ],
  nota: 'A montanha modifica a relação entre o corpo e a paisagem. Exige esforço para ser alcançada, oferece pontos de observação e pode dificultar ou impedir a passagem. No Brasil, serras, chapadas, morros e picos participam de diferentes histórias: territórios indígenas, quilombolas, áreas de mineração, caminhos de tropeiros, espaços de devoção e paisagens urbanas. A montanha não é apenas um símbolo de superação. Pode ser morada, território sagrado, ameaça, lugar de trabalho, esconderijo ou obstáculo. Em um sonho, observe se o sonhador está subindo, descendo, atravessando, contemplando ou tentando encontrar uma passagem.',

  matrizes: [
    {
      titulo: 'Chapada dos Veadeiros — território e paisagem do Cerrado',
      contexto: 'A Chapada dos Veadeiros, em Goiás, reúne formações rochosas, campos, matas, nascentes e comunidades tradicionais. A região é atravessada por histórias de ocupação, agricultura, garimpo, conservação ambiental e presença de comunidades quilombolas Kalunga. Sua paisagem não pode ser separada das relações históricas e sociais que constituíram o território.',
      leitura: 'Uma montanha ou chapada pode aparecer como território habitado e disputado, não apenas como desafio individual. Observe se há caminhos, moradias, áreas de cultivo, água, pessoas e sinais de atividade humana.',
      fonte: 'Instituto Chico Mendes de Conservação da Biodiversidade, materiais sobre o Parque Nacional da Chapada dos Veadeiros e a região do Cerrado.'
    },
    {
      titulo: 'Território Kalunga — serra, memória e permanência',
      contexto: 'O território quilombola Kalunga está localizado na região da Chapada dos Veadeiros e em áreas vizinhas do nordeste goiano. A paisagem de serras, vales, rios e caminhos integra a história de formação e continuidade das comunidades. O território envolve relações de parentesco, trabalho, memória, circulação e resistência.',
      leitura: 'Uma serra pode evocar a experiência de viver em um território, proteger uma comunidade ou preservar caminhos de circulação. Investigue se a montanha é um lugar de origem, refúgio, moradia ou uma barreira que separa pessoas.',
      fonte: 'Instituto Socioambiental, Povos Indígenas no Brasil e materiais sobre o território quilombola Kalunga.'
    },
    {
      titulo: 'Montanhas e mineração — extração e transformação',
      contexto: 'Em diferentes regiões brasileiras, especialmente em Minas Gerais, a história das montanhas está ligada à mineração. A extração de ouro, ferro e outros minerais transformou paisagens, economias e relações de trabalho. Também produziu conflitos ambientais e sociais, além de episódios de destruição de territórios e comunidades.',
      leitura: 'Uma montanha escavada, perfurada, desmoronando ou sendo explorada pode trazer questões sobre extração, trabalho, perda e transformação da paisagem. Observe quem realiza a atividade e quem sofre suas consequências.',
      fonte: 'Estudos históricos e socioambientais sobre mineração em Minas Gerais e impactos da atividade mineradora.'
    },
    {
      titulo: 'Montanha como lugar de devoção e recolhimento',
      contexto: 'Montanhas, morros e serras são utilizados como espaços de peregrinação, contemplação, devoção e recolhimento em diferentes tradições religiosas. No Brasil, santuários, capelas, cruzeiros e caminhos de romaria ocupam elevações em diversas regiões. A presença religiosa depende da história de cada lugar e não deve ser generalizada.',
      leitura: 'Uma montanha com capela, cruz, santuário ou local de oração pode estar relacionada à devoção, à busca de silêncio ou a uma experiência espiritual específica. Investigue se o lugar é reconhecido pelo sonhador e qual relação ele mantém com a tradição presente.',
      fonte: 'Estudos sobre peregrinação, santuários e práticas devocionais em paisagens de montanha no Brasil.'
    },
    {
      titulo: 'Geologia e formação da paisagem',
      contexto: 'Montanhas podem surgir por processos tectônicos, vulcânicos, erosivos e outros movimentos geológicos. No Brasil, serras e maciços apresentam histórias geológicas diversas. A aparência de uma montanha não revela necessariamente sua origem, e nem toda elevação possui a mesma estrutura.',
      leitura: 'Uma montanha que se move, cresce, desmorona ou se abre pode destacar a instabilidade de algo que parecia permanente. Observe a textura, a composição e as mudanças da paisagem durante o sonho.',
      fonte: 'Serviço Geológico do Brasil, materiais de geologia e geomorfologia das serras e planaltos brasileiros.'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Perspectiva territorial',
      texto: 'A montanha pode ser um território de moradia, circulação, trabalho, devoção ou disputa. A presença de caminhos, construções, moradores e atividades humanas modifica sua interpretação.'
    },
    {
      abordagem: 'Perspectiva corporal',
      texto: 'Subir uma montanha exige esforço, equilíbrio e resistência. A experiência corporal da subida, da descida ou da permanência em uma encosta pode ser mais significativa do que a imagem da elevação em si.'
    },
    {
      abordagem: 'Perspectiva psicológica',
      texto: 'A montanha pode oferecer uma imagem para investigar desafios, distância, perspectiva e obstáculos. Entretanto, nem toda montanha representa uma meta a ser alcançada. Ela também pode ser lugar de descanso, proteção ou isolamento.'
    },
    {
      abordagem: 'Perspectiva histórica e ambiental',
      texto: 'Serras e montanhas brasileiras estão relacionadas a processos de ocupação, mineração, conservação, conflitos territoriais e formação de comunidades. Uma paisagem conhecida pode carregar referências históricas específicas.'
    }
  ],

  polaridades: [
    'Elevação ↔ Profundidade',
    'Conquista ↔ Impedimento',
    'Esforço ↔ Repouso',
    'Visão ampla ↔ Isolamento',
    'Permanência ↔ Desmoronamento',
    'Abrigo ↔ Exposição',
    'Acesso ↔ Inacessibilidade',
    'Silêncio ↔ Movimento',
    'Território ↔ Fronteira',
    'Ascensão ↔ Queda'
  ],

  anatomia: [
    {
      elemento: 'Base',
      descricao: 'Parte inferior da montanha, onde ela se encontra com a paisagem ao redor. Pode ser ampla, estreita, habitada ou de difícil acesso.'
    },
    {
      elemento: 'Encosta',
      descricao: 'Superfície inclinada que conduz ao cume ou ao vale. Observe sua inclinação, estabilidade e possibilidade de atravessá-la.'
    },
    {
      elemento: 'Cume',
      descricao: 'Ponto mais elevado da montanha. Pode oferecer visão panorâmica, sensação de conquista, exposição ou isolamento.'
    },
    {
      elemento: 'Pico',
      descricao: 'Ponto elevado e geralmente estreito. Observe se é possível alcançá-lo, permanecer nele ou observar a paisagem ao redor.'
    },
    {
      elemento: 'Vale',
      descricao: 'Área mais baixa entre elevações. Pode conter rios, vegetação, caminhos e moradias.'
    },
    {
      elemento: 'Rochedos',
      descricao: 'Formações de pedra que podem funcionar como obstáculos, abrigos, pontos de apoio ou elementos de contemplação.'
    },
    {
      elemento: 'Caverna',
      descricao: 'Abertura na montanha que pode oferecer abrigo, passagem ou esconderijo. Observe se é iluminada, habitada ou desconhecida.'
    },
    {
      elemento: 'Trilha',
      descricao: 'Caminho que permite subir, descer ou atravessar a montanha. Pode ser conhecido, estreito, perigoso, interrompido ou compartilhado.'
    },
    {
      elemento: 'Vegetação',
      descricao: 'A presença de floresta, campos, arbustos ou vegetação rasteira modifica a paisagem e as condições de circulação.'
    },
    {
      elemento: 'Nascente',
      descricao: 'Ponto em que a água emerge e pode dar origem a um curso d’água. Observe se está preservada, seca, escondida ou acessível.'
    },
    {
      elemento: 'Desfiladeiro',
      descricao: 'Passagem estreita entre grandes elevações. Pode destacar dificuldade de circulação, profundidade e sensação de exposição.'
    },
    {
      elemento: 'Desmoronamento',
      descricao: 'Queda de pedras ou de partes da encosta. Introduz instabilidade, transformação e possíveis riscos para quem está próximo.'
    },
    {
      elemento: 'Neve ou neblina',
      descricao: 'Elementos que podem reduzir a visibilidade e modificar a sensação de temperatura, orientação e distância.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'Que tipo de elevação aparece?',
      orientacao: 'É uma serra, morro, chapada, pico, montanha rochosa ou uma paisagem desconhecida?'
    },
    {
      pergunta: 'Você está subindo, descendo ou atravessando?',
      orientacao: 'O movimento acontece com facilidade, exige esforço ou parece impossível?'
    },
    {
      pergunta: 'O que existe no alto?',
      orientacao: 'Há uma construção, uma cruz, uma floresta, uma nascente, uma pessoa ou apenas uma paisagem aberta?'
    },
    {
      pergunta: 'A montanha é habitada?',
      orientacao: 'Existem casas, comunidades, caminhos, trabalhadores, animais ou sinais de ocupação humana?'
    },
    {
      pergunta: 'Você consegue enxergar o horizonte?',
      orientacao: 'A altura oferece uma visão ampla ou a neblina e a vegetação impedem a observação?'
    },
    {
      pergunta: 'A montanha representa segurança ou perigo?',
      orientacao: 'Você sente proteção, liberdade, medo de cair, vertigem ou dificuldade para continuar?'
    },
    {
      pergunta: 'Existe água na montanha?',
      orientacao: 'Há rios, cachoeiras, nascentes, lagos ou áreas secas?'
    },
    {
      pergunta: 'A paisagem está preservada ou modificada?',
      orientacao: 'Existem cortes, minas, estradas, construções, queimadas ou sinais de desmoronamento?'
    },
    {
      pergunta: 'Alguém acompanha você?',
      orientacao: 'Você está sozinho, acompanhado ou depende de alguém para encontrar o caminho?'
    },
    {
      pergunta: 'A montanha é familiar?',
      orientacao: 'Ela lembra uma região conhecida, uma viagem, um lugar religioso ou uma paisagem que você já viu?'
    }
  ],

  relacoes: [
    {
      simboloId: 'escada',
      natureza: 'Relação de ascensão',
      descricao: 'A escada pode oferecer uma estrutura artificial de subida, enquanto a montanha apresenta uma elevação natural. Observe se a passagem depende de esforço físico ou de um caminho construído.'
    },
    {
      simboloId: 'floresta',
      natureza: 'Relação de paisagem',
      descricao: 'A floresta pode cobrir encostas e vales, oferecendo abrigo, alimento e caminhos dentro da montanha.'
    },
    {
      simboloId: 'chuva',
      natureza: 'Relação climática',
      descricao: 'A chuva pode modificar a visibilidade, a estabilidade das encostas, os cursos d’água e as condições de deslocamento na montanha.'
    },
    {
      simboloId: 'fogo',
      natureza: 'Relação de transformação',
      descricao: 'O fogo pode atingir a vegetação das encostas, alterar a paisagem e produzir riscos ou processos ecológicos específicos.'
    },
    {
      simboloId: 'ilha',
      natureza: 'Relação de isolamento territorial',
      descricao: 'A montanha e a ilha podem surgir como territórios delimitados, de acesso particular e com paisagens próprias. Uma pode ser cercada por água; a outra, por vales e planícies.'
    }
  ],

  referencias: [
    {
      autor: 'Instituto Socioambiental',
      obra: 'Povos Indígenas no Brasil — Território Kalunga',
      contexto: 'Materiais sobre história, território e continuidade das comunidades quilombolas Kalunga.',
      link: 'https://pib.socioambiental.org/'
    },
    {
      autor: 'Instituto Chico Mendes de Conservação da Biodiversidade',
      obra: 'Parque Nacional da Chapada dos Veadeiros',
      contexto: 'Informações sobre paisagem, conservação e características ambientais da Chapada dos Veadeiros.',
      link: 'https://www.gov.br/icmbio/'
    },
    {
      autor: 'Serviço Geológico do Brasil',
      obra: 'Geologia e geomorfologia do território brasileiro',
      contexto: 'Referência para compreender a formação das serras, chapadas, maciços e outras formas de relevo.',
      link: 'https://www.sgb.gov.br/'
    }
  ]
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
  significados: [
    'transformação',
    'energia',
    'destruição',
    'calor',
    'proteção',
    'trabalho',
    'renovação'
  ],
  nota: 'O fogo transforma a matéria e modifica o ambiente. Pode aquecer, iluminar, cozinhar, proteger, produzir ferramentas e participar de práticas agrícolas. Também pode destruir moradias, florestas e territórios. No Brasil, a relação com o fogo envolve conhecimentos indígenas e quilombolas, técnicas de manejo, práticas domésticas, festas populares e incêndios de grandes proporções. No Cerrado, por exemplo, o fogo participa de processos ecológicos e pode ser utilizado de forma controlada por comunidades que conhecem os ciclos da vegetação. Isso não significa que qualquer queimada seja benéfica: intensidade, época, condições ambientais e finalidade são decisivas. Em um sonho, observe se o fogo aquece, ilumina, cozinha, ameaça, consome ou permanece sob controle.',

  matrizes: [
    {
      titulo: 'Povos indígenas do Cerrado — fogo como manejo',
      contexto: 'Pesquisas sobre povos indígenas do Cerrado, incluindo os Xavante e os Kayapó, documentam o uso tradicional do fogo em atividades de caça, abertura de áreas de cultivo, manejo da vegetação, estímulo à rebrota e organização do território. Essas práticas envolvem conhecimento das condições ambientais, dos períodos de queima e dos efeitos sobre plantas e animais.',
      leitura: 'Um fogo controlado pode estar relacionado ao trabalho, ao conhecimento, à preparação de um espaço ou à convivência com os ciclos naturais. É importante observar quem acende o fogo, com qual finalidade e em que ambiente. Não se deve interpretar toda presença de fogo como destruição.',
      fonte: 'Ludivine Eloy et al., Manejo do fogo por povos indígenas e comunidades tradicionais no Brasil, Biodiversidade Brasileira, 2019.'
    },
    {
      titulo: 'Comunidades quilombolas — práticas tradicionais e Cerrado',
      contexto: 'Comunidades tradicionais possuem conhecimentos específicos sobre a vegetação, o clima e os ciclos de uso da terra. Estudos sobre o manejo tradicional do fogo mostram que técnicas locais podem contribuir para a agricultura e para a prevenção de incêndios de grandes proporções, desde que aplicadas de acordo com as condições ambientais e com conhecimento do território.',
      leitura: 'O fogo pode aparecer como ferramenta de trabalho, experiência coletiva e prática transmitida entre gerações. Observe se há preparação, cuidado e intenção ou se o fogo se espalha sem controle.',
      fonte: 'Rodrigo de Moraes Falleiro et al., Avaliação do manejo tradicional do fogo no Cerrado brasileiro, Biodiversidade Brasileira, 2019.'
    },
    {
      titulo: 'Fogo doméstico — alimento, abrigo e convivência',
      contexto: 'O fogo doméstico participou historicamente da preparação de alimentos, do aquecimento de ambientes, da fabricação de utensílios e da organização de espaços de convivência. Fogões a lenha, fornos, fogueiras e braseiros possuem histórias regionais distintas. Em muitas comunidades, o preparo da comida no fogo também está relacionado à partilha e à transmissão de conhecimentos.',
      leitura: 'Uma fogueira ou um fogão a lenha pode evocar convivência, alimentação, memória familiar e proteção. Observe quem prepara o alimento, quem se reúne ao redor e se o fogo está sendo cuidado.',
      fonte: 'Estudos de antropologia e história da alimentação no Brasil, com atenção ao papel do fogo, do fogão e da cozinha na organização da vida doméstica e comunitária.'
    },
    {
      titulo: 'Fogo e religiosidade — vela, chama e oferenda',
      contexto: 'O fogo participa de diferentes tradições religiosas, mas seus usos e sentidos não são iguais. Velas, lamparinas, fogueiras, incensos e outros elementos podem estar relacionados à oração, à devoção, à memória, à proteção e a práticas rituais. Em tradições afro-brasileiras, por exemplo, o uso de fogo e velas depende da casa, da entidade, do orixá e da orientação ritual. Não existe uma correspondência única entre chama e divindade.',
      leitura: 'Se o fogo aparece em um contexto religioso, investigue qual tradição está presente e o que está sendo realizado. Uma vela acesa, uma fogueira de festa e um incêndio são situações muito diferentes.',
      fonte: 'Estudos de antropologia da religião e da história das religiões afro-brasileiras, com atenção ao uso ritual do fogo, das velas e das oferendas em diferentes tradições.'
    },
    {
      titulo: 'Fogo e transformação ambiental — Cerrado e regeneração',
      contexto: 'O fogo é um componente ecológico importante em diferentes ecossistemas, especialmente em savanas como o Cerrado. Algumas espécies vegetais apresentam adaptações relacionadas à ocorrência do fogo, enquanto determinadas práticas de manejo podem favorecer mosaicos de vegetação e reduzir o acúmulo de material combustível. Incêndios severos e fora das condições ecológicas adequadas podem causar danos graves.',
      leitura: 'Uma paisagem queimada pode apresentar destruição, mas também sinais de regeneração. Observe se a vegetação está morta, se surgem brotos, se há animais retornando e se o fogo foi controlado ou desastroso.',
      fonte: 'Mônica Martins Melo e Carlos Hiroo Saito, Regime de queima das caçadas com uso do fogo realizadas pelos Xavante no Cerrado, Biodiversidade Brasileira, 2011.'
    },
    {
      titulo: 'Incêndios urbanos e florestais — perda e vulnerabilidade',
      contexto: 'Incêndios podem atingir florestas, áreas rurais, casas, edifícios e locais de trabalho. Seus efeitos envolvem perdas materiais, danos ambientais, deslocamento de populações e riscos à vida. As consequências dependem das condições de prevenção, infraestrutura, clima e acesso a meios de proteção.',
      leitura: 'Um incêndio fora de controle pode estar relacionado a situações concretas de insegurança, perda ou impotência. Observe o que está sendo consumido, quem está em risco e se existe alguma possibilidade de proteção ou resgate.',
      fonte: 'Estudos de história urbana, geografia dos riscos e defesa civil no Brasil, com atenção aos incêndios em áreas densamente povoadas, à vulnerabilidade habitacional e aos processos de reconstrução.'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Perspectiva ecológica',
      texto: 'O fogo pode fazer parte da dinâmica de determinados ecossistemas e participar de processos de renovação da vegetação. Seus efeitos dependem do tipo de ambiente, da intensidade, da frequência e da época em que ocorre.'
    },
    {
      abordagem: 'Perspectiva técnica e cultural',
      texto: 'O fogo é uma tecnologia antiga utilizada na alimentação, na agricultura, na fabricação de materiais e na organização do território. Conhecimentos tradicionais de manejo não devem ser confundidos com incêndios descontrolados.'
    },
    {
      abordagem: 'Perspectiva psicológica',
      texto: 'O fogo pode ajudar a investigar intensidade, desejo, irritação, transformação, energia e situações que parecem consumir recursos emocionais. Mas não representa necessariamente raiva ou paixão: seu uso e seus efeitos na narrativa precisam ser observados.'
    },
    {
      abordagem: 'Perspectiva religiosa',
      texto: 'A chama pode participar de práticas devocionais, rituais e celebrações em diferentes tradições. É importante identificar a prática específica, sem atribuir um significado espiritual universal ao fogo.'
    }
  ],

  polaridades: [
    'Calor ↔ Frio',
    'Proteção ↔ Ameaça',
    'Transformação ↔ Destruição',
    'Controle ↔ Descontrole',
    'Luz ↔ Escuridão',
    'Alimento ↔ Consumo',
    'Renovação ↔ Perda',
    'Energia ↔ Exaustão',
    'Convivência ↔ Isolamento',
    'Preservação ↔ Devastação'
  ],

  anatomia: [
    {
      elemento: 'Chama',
      descricao: 'Parte visível da combustão. Observe sua altura, cor, intensidade, movimento e proximidade do sonhador.'
    },
    {
      elemento: 'Brasa',
      descricao: 'Material incandescente que permanece após a redução das chamas. Pode conservar calor e voltar a produzir fogo.'
    },
    {
      elemento: 'Cinzas',
      descricao: 'Resíduo da combustão. Podem cobrir o chão, permanecer em uma fogueira ou ser espalhadas pelo vento.'
    },
    {
      elemento: 'Fumaça',
      descricao: 'Produto da combustão que pode subir, se espalhar, encobrir a visão ou dificultar a respiração. Observe sua cor, densidade e direção.'
    },
    {
      elemento: 'Faísca',
      descricao: 'Pequena partícula incandescente que pode iniciar uma combustão ou se desprender de um fogo já existente.'
    },
    {
      elemento: 'Lenha',
      descricao: 'Material utilizado como combustível em fogueiras, fogões e fornos. Observe sua quantidade, estado e origem.'
    },
    {
      elemento: 'Fogueira',
      descricao: 'Fogo mantido em um espaço delimitado, frequentemente associado à reunião, ao aquecimento e à preparação de alimentos.'
    },
    {
      elemento: 'Vela',
      descricao: 'Pequena fonte de luz e calor que pode aparecer em ambientes domésticos, religiosos ou cerimoniais.'
    },
    {
      elemento: 'Fogão e forno',
      descricao: 'Estruturas que utilizam o calor para preparar alimentos ou transformar materiais. Observe o que está sendo produzido.'
    },
    {
      elemento: 'Incêndio',
      descricao: 'Fogo que se espalha sem controle e ameaça pessoas, construções ou ecossistemas. Observe a extensão, a velocidade e as possibilidades de proteção.'
    },
    {
      elemento: 'Fogo subterrâneo',
      descricao: 'Combustão que pode atingir matéria orgânica acumulada no solo e permanecer escondida. Em sonhos, pode surgir como calor ou fumaça sem uma chama visível.'
    },
    {
      elemento: 'Árvore queimada',
      descricao: 'Pode apresentar tronco carbonizado, galhos secos ou sinais de recuperação. Observe se a árvore permanece viva ou foi destruída.'
    },
    {
      elemento: 'Extinção',
      descricao: 'O fogo pode ser apagado por água, terra, areia, ausência de combustível ou outros meios. Observe quem realiza a ação e o que permanece depois.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'Onde o fogo aparece?',
      orientacao: 'Em uma fogueira, cozinha, floresta, casa, templo, terreno aberto ou lugar desconhecido?'
    },
    {
      pergunta: 'Qual é a intensidade das chamas?',
      orientacao: 'É uma pequena chama, uma fogueira, um incêndio ou um fogo que parece não ter limites?'
    },
    {
      pergunta: 'O fogo está sob controle?',
      orientacao: 'Alguém o acende e cuida dele ou ele se espalha sem que ninguém consiga interromper?'
    },
    {
      pergunta: 'O que está sendo queimado?',
      orientacao: 'Lenha, alimento, objetos, vegetação, uma construção ou algo que não deveria estar pegando fogo?'
    },
    {
      pergunta: 'O fogo oferece proteção?',
      orientacao: 'Ele aquece, ilumina, permite cozinhar, afasta animais ou oferece um espaço de convivência?'
    },
    {
      pergunta: 'Você sente calor ou dor?',
      orientacao: 'O fogo está próximo, distante, agradável, insuportável ou não produz nenhuma sensação física?'
    },
    {
      pergunta: 'Existe alguém cuidando da chama?',
      orientacao: 'Você acende o fogo, outra pessoa o alimenta ou todos dependem de alguém para mantê-lo aceso?'
    },
    {
      pergunta: 'O fogo está ligado a alguma prática cultural ou religiosa?',
      orientacao: 'Há velas, fogueira de festa, preparo de alimentos, oferendas, celebrações ou rituais?'
    },
    {
      pergunta: 'O que acontece com a paisagem?',
      orientacao: 'A vegetação é consumida, surgem brotos, animais fogem, uma construção desaba ou o ambiente permanece preservado?'
    },
    {
      pergunta: 'Como o fogo termina?',
      orientacao: 'Ele se apaga, é controlado, continua queimando, se espalha ou deixa apenas cinzas?'
    }
  ],

  relacoes: [
    {
      simboloId: 'chuva',
      natureza: 'Relação de oposição e equilíbrio',
      descricao: 'A chuva pode apagar chamas e modificar as condições de propagação do fogo. A relação entre ambos pode apresentar conflito, contenção ou transformação ambiental.'
    },
    {
      simboloId: 'arvore',
      natureza: 'Relação ecológica',
      descricao: 'Árvores podem fornecer combustível para o fogo e também sofrer seus efeitos. Em determinados ecossistemas, algumas espécies apresentam adaptações relacionadas à ocorrência de queimadas.'
    },
    {
      simboloId: 'floresta',
      natureza: 'Relação ambiental',
      descricao: 'O fogo pode modificar a composição de uma floresta, destruir áreas de vegetação ou participar de processos ecológicos específicos. O contexto ambiental é decisivo.'
    },
    {
      simboloId: 'sol',
      natureza: 'Relação de calor e energia',
      descricao: 'O Sol e o fogo produzem luz e calor, mas são fenômenos distintos. Sua associação pode destacar luminosidade, energia e transformação.'
    },
    {
      simboloId: 'casa',
      natureza: 'Relação de abrigo e risco',
      descricao: 'O fogo pode estar relacionado à preparação de alimentos e ao aquecimento da casa, mas também à possibilidade de incêndio e perda do espaço doméstico.'
    }
  ],

  referencias: [
    {
      autor: 'Ludivine Eloy, Rossano Marchetti Ramos, Marcus Schmidt, Katia Y. Ono, Angela Steward e Joice Ferreira',
      obra: 'Manejo do fogo por povos indígenas e comunidades tradicionais no Brasil',
      contexto: 'Artigo sobre conhecimentos tradicionais, manejo integrado do fogo e conservação da biodiversidade.',
      link: 'https://doi.org/10.37002/biodiversidadebrasileira.v9i1.1328'
    },
    {
      autor: 'Rodrigo de Moraes Falleiro, Marcelo Trindade Santana, Pedro Paulo Xerente e José Adilson dos Santos',
      obra: 'Avaliação do manejo tradicional do fogo no Cerrado brasileiro',
      contexto: 'Pesquisa sobre manejo tradicional, conhecimento indígena e uso do fogo em ecossistemas do Cerrado.',
      link: 'https://doi.org/10.37002/biodiversidadebrasileira.v9i1.926'
    },
    {
      autor: 'Mônica Martins Melo e Carlos Hiroo Saito',
      obra: 'Regime de queima das caçadas com uso do fogo realizadas pelos Xavante no Cerrado',
      contexto: 'Estudo sobre práticas de manejo do fogo nas atividades de caça Xavante.',
      link: 'https://doi.org/10.37002/biodiversidadebrasileira.v1i2.110'
    },
    {
      autor: 'Antonio Carlos Diegues',
      obra: 'O mito moderno da natureza intocada',
      contexto: 'Referência para compreender as relações entre populações tradicionais, conservação ambiental e conhecimentos sobre a natureza.'
    }
  ]
},

{
  id: 'cobra',
  nome: 'Cobra',
  dominio: 'terrestre',

  significados: [
    'transformação',
    'perigo',
    'conhecimento',
    'cura',
    'proteção',
    'mistério',
    'força vital',
    'renovação'
  ],

  nota: 'A cobra ocupa um lugar complexo no imaginário brasileiro. É um animal que desperta medo, respeito, fascínio e curiosidade, mas também aparece em narrativas míticas, cosmologias indígenas, tradições populares e religiões. A serpente pode ser ameaça, guardiã, força subterrânea, presença das águas ou agente de transformação. Sua espécie, comportamento, tamanho, cor, ambiente e relação com o sonhador são fundamentais para a investigação. Não existe um significado único para todas as cobras.',

  matrizes: [
    {
      titulo: 'A serpente nas cosmologias indígenas',
      contexto: 'Em diferentes povos indígenas das Américas, serpentes participam de narrativas sobre a origem do mundo, a organização das águas, a criação de paisagens e as relações entre humanos e seres não humanos. Essas narrativas não constituem uma mitologia única: cada povo possui seus próprios conhecimentos, personagens e modos de compreender esses seres.',
      leitura: 'Uma cobra em um sonho pode convidar à investigação das relações entre território, natureza, ancestralidade e conhecimento. É importante observar se ela aparece como ameaça, protetora, criatura conhecida ou presença extraordinária. A interpretação deve respeitar a tradição específica quando houver uma referência cultural identificável.',
      fonte: 'Claude Lévi-Strauss, Mitológicas: O cru e o cozido (1964), estudo comparativo de mitos indígenas das Américas.'
    },
    {
      titulo: 'A Cobra Grande e os seres das águas',
      contexto: 'No folclore amazônico, a Cobra Grande, também conhecida em narrativas regionais como Boiúna, aparece associada às profundezas dos rios, aos lagos, às noites e a acontecimentos extraordinários. Suas versões variam entre comunidades e regiões.',
      leitura: 'Quando a cobra aparece ligada à água, pode ser interessante investigar a relação entre o animal e o ambiente aquático. Ela pode representar uma presença desconhecida nas profundezas, uma força que ultrapassa o controle humano ou um encontro com algo que habita os limites entre o visível e o invisível.',
      fonte: 'Luís da Câmara Cascudo, Dicionário do Folclore Brasileiro (1954), verbetes sobre Cobra Grande e Boiúna.'
    },
    {
      titulo: 'A troca de pele e a renovação',
      contexto: 'A muda de pele é uma característica biológica das serpentes. Por ser um processo visível de renovação da cobertura corporal, tornou-se também uma imagem recorrente em diferentes sistemas simbólicos e interpretações culturais.',
      leitura: 'Uma cobra trocando de pele pode suscitar questões sobre mudanças de identidade, encerramento de ciclos, amadurecimento e abandono de antigas formas de viver. A imagem não determina que uma transformação esteja acontecendo: é importante relacioná-la ao momento de vida e às emoções do sonhador.',
      fonte: 'Estudos de zoologia e história comparada das representações simbólicas da serpente.'
    },
    {
      titulo: 'Veneno, cura e conhecimento',
      contexto: 'O veneno de algumas serpentes é uma substância biologicamente perigosa, mas também constitui objeto de pesquisa científica. Componentes de venenos são estudados por suas propriedades e aplicações biomédicas. Essa ambivalência entre perigo e conhecimento atravessa a relação humana com esses animais.',
      leitura: 'Uma cobra venenosa pode despertar questões sobre vulnerabilidade, limites, confiança e percepção de risco. Em outra situação, pode representar fascínio por conhecimentos difíceis ou por aquilo que exige cuidado. A presença do veneno não deve ser interpretada automaticamente como maldade, traição ou doença.',
      fonte: 'Instituto Butantan, materiais científicos e educativos sobre serpentes, venenos e produção de soros antiofídicos.'
    },
    {
      titulo: 'A serpente nas tradições religiosas e populares',
      contexto: 'A serpente possui sentidos diferentes em tradições religiosas e narrativas populares. Pode aparecer como criatura associada ao perigo, à sabedoria, à tentação, à proteção ou à força espiritual. Essas associações dependem dos contextos históricos e religiosos e não devem ser misturadas como se fossem uma única tradição.',
      leitura: 'É importante perguntar ao sonhador quais referências culturais e religiosas fazem parte de sua vida. Uma cobra pode evocar uma história de infância, uma experiência religiosa, um ensinamento familiar ou uma memória concreta. O significado pessoal não precisa coincidir com interpretações tradicionais.',
      fonte: 'Luís da Câmara Cascudo, Dicionário do Folclore Brasileiro (1954); Claude Lévi-Strauss, Mitológicas (1964–1971).'
    }
  ],

  perspectivas: [
    {
      abordagem: 'Biológica e ecológica',
      texto: 'A cobra é um animal com características e comportamentos específicos. Identificar a espécie, o ambiente e a ação observada pode ser mais esclarecedor do que partir de uma interpretação simbólica pronta. A serpente pode estar relacionada a uma experiência real com a natureza.'
    },
    {
      abordagem: 'Cultural e antropológica',
      texto: 'As serpentes aparecem em narrativas de diferentes povos e comunidades. É necessário reconhecer a diversidade dessas tradições, evitando atribuir a todos os povos indígenas, afro-brasileiros ou populações rurais uma mesma interpretação.'
    },
    {
      abordagem: 'Pessoal e autobiográfica',
      texto: 'A experiência individual com cobras é decisiva. Para alguém que trabalha com esses animais, a cobra pode despertar familiaridade; para alguém que sofreu uma picada ou possui medo intenso, pode trazer lembranças de perigo e vulnerabilidade.'
    },
    {
      abordagem: 'Onírica e experiencial',
      texto: 'A cobra pode ser observada como personagem do sonho, com intenção, movimento e comportamento próprios. Vale investigar se ela persegue, observa, protege, foge, ataca, conversa ou simplesmente atravessa a cena.'
    }
  ],

  polaridades: [
    'ameaça e proteção',
    'medo e fascínio',
    'veneno e conhecimento',
    'ocultamento e revelação',
    'imobilidade e movimento',
    'renovação e permanência',
    'instinto e consciência'
  ],

  anatomia: [
    {
      elemento: 'Pele',
      descricao: 'A pele e sua troca periódica podem despertar associações com renovação, mudança de aparência, desprendimento e transformação.'
    },
    {
      elemento: 'Olhos',
      descricao: 'O olhar da serpente pode marcar a experiência do encontro. Observe se existe contato visual, sensação de vigilância, hipnose, reconhecimento ou indiferença.'
    },
    {
      elemento: 'Língua',
      descricao: 'A língua bifurcada participa da percepção química do ambiente. Na imagem onírica, pode chamar atenção para a percepção, a investigação e o reconhecimento de sinais.'
    },
    {
      elemento: 'Veneno',
      descricao: 'Quando presente, o veneno pode representar perigo concreto ou percebido, vulnerabilidade e consequências de um contato. Nem todas as serpentes são peçonhentas.'
    },
    {
      elemento: 'Movimento',
      descricao: 'O rastejar, o bote, o enrolar-se e o deslocamento silencioso são movimentos distintos. Cada um produz uma relação diferente entre a serpente, o ambiente e o sonhador.'
    }
  ],

  investigacoes: [
    {
      pergunta: 'Que sensação a cobra despertava em você?',
      orientacao: 'Observe se havia medo, respeito, curiosidade, repulsa, tranquilidade, fascínio ou reconhecimento.'
    },
    {
      pergunta: 'Você reconhecia a espécie, a cor ou o tamanho?',
      orientacao: 'Detalhes visuais podem ajudar a relacionar a imagem a uma experiência concreta, lembrança ou referência cultural.'
    },
    {
      pergunta: 'O que a cobra estava fazendo?',
      orientacao: 'Diferencie uma cobra que atacava de uma que apenas passava, observava, dormia, fugia ou permanecia imóvel.'
    },
    {
      pergunta: 'Onde ela apareceu?',
      orientacao: 'Observe se estava na mata, na água, dentro de casa, no quintal, na estrada, em uma árvore ou em outro ambiente.'
    },
    {
      pergunta: 'Qual era sua relação com ela?',
      orientacao: 'Você tentava fugir, capturá-la, alimentá-la, protegê-la ou apenas observava sua presença?'
    },
    {
      pergunta: 'A cobra lembrava alguma história, pessoa ou tradição?',
      orientacao: 'Investigue referências familiares, religiosas, culturais e experiências pessoais sem presumir que uma delas seja a resposta.'
    }
  ],

  relacoes: [
    {
      simboloId: 'mar',
      natureza: 'serpente e profundidade',
      descricao: 'A relação entre a serpente e as águas pode evocar narrativas sobre criaturas aquáticas, forças desconhecidas e seres que habitam as profundezas.'
    },
    {
      simboloId: 'rio',
      natureza: 'serpente e correnteza',
      descricao: 'Rios e serpentes aparecem juntos em diversas narrativas populares e míticas. A relação pode envolver território, movimento das águas e mistério.'
    },
    {
      simboloId: 'floresta',
      natureza: 'serpente e território',
      descricao: 'A floresta é ambiente de vida para muitas serpentes. A associação pode trazer questões sobre natureza, sobrevivência, camuflagem e convivência entre espécies.'
    },
    {
      simboloId: 'arvore',
      natureza: 'serpente e altura',
      descricao: 'A presença da cobra em uma árvore modifica sua relação com o espaço: ela pode estar escondida, em repouso, em deslocamento ou à espreita.'
    },
    {
      simboloId: 'fogo',
      natureza: 'serpente e transformação',
      descricao: 'O encontro entre cobra e fogo pode reunir imagens de ameaça, calor, destruição, mudança e sobrevivência. A relação depende do que acontece na cena.'
    }
  ],

  referencias: [
    {
      autor: 'Luís da Câmara Cascudo',
      obra: 'Dicionário do Folclore Brasileiro',
      contexto: 'Referência para o estudo de narrativas populares brasileiras, incluindo a Cobra Grande e a Boiúna.'
    },
    {
      autor: 'Claude Lévi-Strauss',
      obra: 'Mitológicas: O cru e o cozido',
      contexto: 'Estudo comparativo de mitos indígenas das Américas e de suas relações com natureza, cultura e transformações.'
    },
    {
      autor: 'Claude Lévi-Strauss',
      obra: 'Mitológicas: Do mel às cinzas',
      contexto: 'Continuação da investigação das relações entre narrativas míticas e elementos do mundo natural.'
    },
    {
      autor: 'Instituto Butantan',
      obra: 'Materiais científicos e educativos sobre serpentes',
      contexto: 'Referência para informações biológicas sobre espécies, comportamento, venenos e conservação.'
    }
  ]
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
