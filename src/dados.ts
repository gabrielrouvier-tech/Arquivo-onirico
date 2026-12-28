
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
