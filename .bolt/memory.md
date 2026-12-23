# Project memory

## Product intent & audience

- **ARQUIVO ONÍRICO** — aplicativo web (React + TypeScript, Vite) de arquivo coletivo de experiências oníricas; explicitamente **não** é uma rede social convencional.
- Quatro visões navegáveis: **ARQUIVO** (biblioteca de sonhos com busca e filtros), **REGISTRAR** (formulário de sonhos: título, relato, data, emoções, personagens, cenários, símbolos), **ATLAS** (catálogo de símbolos recorrentes), **DETALHE DO SONHO** (relato original + comentários e interpretações separados).
- Público: falantes de português; toda a UI e nomenclatura em português.

## Brand personality & voice

- Sofisticado, silencioso, misterioso, minimalista.
- Tom editorial/literário: seções e rótulos em português com nomes evocativos (ex.: "inventário do sonho", "escola de leitura").
- Estética de biblioteca de manuscritos, cartografia celeste, alquimia renascentista e design editorial contemporâneo.

## Visual design & UX direction

- Paleta fixa: azul profundo `#17263C`, marfim `#EAE3D5`, areia `#C6B89D`, vinho `#673B42`.
- Tipografia de manuscrito, ornamentos decorativos, layout editorial.
- Mobile-first e totalmente responsivo (prioridade: celulares).
- Cartões de sonho exibem data, pseudônimo, selo público/privado e símbolos.
- Preferir padrões editoriais calmos; evitar aparência de rede social (feeds sociais, likes, etc.).

## Decisions, constraints & rationale

- **Dados demonstrativos locais** (nove sonhos de exemplo + registros do usuário em localStorage); sem banco de dados novo e sem alterar serviços externos.
- Estrutura de dados espelha tabelas Supabase (sonhos, comentários, interpretações, símbolos) para conexão futura direta com Supabase existente do usuário (credenciais não inclusas).
- Identidade por **pseudônimo** escolhido no topo; e-mails nunca aparecem publicamente.
- Sonhos podem ser públicos ou privados (controle no registro).
- Relato original preservado sem alterações; comentários (reações) e interpretações (com escola de leitura assinada) são seções estritamente independentes.
- Atlas: doze símbolos agrupados por domínio (celeste, aquático, terrestre, arquitetônico, corporal, abstrato), com contagem de aparições.
- Registros do usuário levam à página de detalhe após salvar.
- Build de produção verificado sem erros; template Vite padrão removido.

## Open questions & assumptions

- Conexão ao Supabase ainda não feita — estrutura pronta, mas schema final (tipos exatos, RLS, autenticação) por definir.
- Autenticação real não implementada; pseudônimo é apenas identificação local por enquanto. Credenciais, quando existirem, devem ficar em armazenamento seguro, nunca no código ou no memory.
- Como lidar com sonhos privados no arquivo coletivo futuramente (visibilidade apenas para o autor?) está em aberto.
- Moderação de comentários/interpretações e edição de símbolos do Atlas ainda não definidas.