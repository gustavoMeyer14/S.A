# Shadow Realm Store — relatório da revisão final

## Escopo

Revisão do projeto front-end contido em `Codigo/`, preservando HTML, CSS, JavaScript, JSON e imagens. Não foi introduzido back-end, banco de dados ou servidor de aplicação.

## Correções e melhorias aplicadas

### Carrinho, checkout e preços

- Consolidado o cálculo de subtotal, descontos, frete e total no fluxo principal do site, evitando scripts concorrentes exibirem valores diferentes.
- Corrigida a duplicação de campos de CEP e controles de retirada; o checkout usa um único campo de CEP e uma única opção de retirada.
- Unificado o limite de frete grátis em R$ 700,00 de subtotal bruto dos produtos e o frete simulado padrão em R$ 25,00. A condição foi alinhada no carrinho, checkout, barra de progresso e textos promocionais.
- Carrinhos com 15 unidades ou mais recebem 10% de desconto sobre o subtotal bruto, discriminado no resumo financeiro.
- O carrinho vazio agora oferece navegação para a vitrine, em vez de exibir uma ação de compra sem itens.
- Corrigida a aplicação de cupom, vale-presente, Shadow Points e Shadow Coins para que os descontos sejam refletidos no resumo central.
- O vale-presente e as moedas só são consumidos depois que o pedido é salvo; saldo parcial de vale-presente é preservado.
- SHADOW26 foi alinhado para 15% na comunicação e no cálculo. SHADOW50 foi restringido ao Clube VIP.
- As ofertas de combo agora utilizam produtos existentes no catálogo, com seus IDs e imagens válidos; o desconto fica separado do nome do produto para preservar consultas de estoque.
- Corrigida a validação de quantidade para impedir a conclusão de pedido acima do estoque disponível.

### Pedidos e estoque

- Incluído marcador para impedir que o estoque seja devolvido mais de uma vez ao cancelar o mesmo pedido.
- A reativação de pedido cancelado tenta reservar o estoque novamente; se não houver unidades disponíveis, a mudança é impedida.
- O cliente não recebe opção de cancelar pedido já em trânsito, em rota de entrega ou entregue.

### Cadastros e cartões

- A validação de cadastro considera também os registros iniciais de `clientes.json`, evitando e-mail duplicado.
- A validação de e-mail foi ampliada para aceitar domínios com sufixos mais longos.
- Os cartões salvos passaram a ser vinculados à conta conectada, em vez de ficarem disponíveis em uma lista global para visitantes.
- Visitantes sem login não conseguem cadastrar cartão.
- Os dados do cartão exibidos na confirmação são mascarados; o projeto não armazena número completo nem CVV.
- Adicionado aviso visível de que o formulário de cartão é somente para dados fictícios e não processa pagamentos reais.

### Layout e navegação

- Corrigidas referências a arquivos inexistentes detectadas na revisão anterior.
- Ajustadas as larguras fixas do formulário de login e do carrinho para telas menores.
- O checkout móvel usa rolagem interna e fica acima dos atalhos flutuantes.
- A página de contato agora apresenta as perguntas frequentes em uma coluna legível no celular, em vez de cinco colunas estreitas.
- Ajustadas as áreas de formulário e navegação para telas de 390 px. A página `admin.html` também passou a carregar as folhas `melhorias.css` e `ajustes-seguros.css`, eliminando o overflow horizontal do cabeçalho nessa rota.
- Removidas etiquetas de desconto, avaliações, quantidade vendida e percentual de estoque que eram geradas sem respaldo nos dados do catálogo; os cartões mantêm o estilo visual sem anunciar informações fictícias.
- Conferida a vitrine: os 10 produtos do catálogo aparecem; a busca por “Levi” retorna o produto correspondente.

## Verificações executadas

- **13 páginas HTML** carregadas em Chromium por uma rotina de teste que injeta os scripts locais e dispara `DOMContentLoaded`.
- **JavaScript:** verificação de sintaxe com `node --check` para todos os arquivos `.js` da pasta do projeto.
- **JSON:** os três arquivos JSON foram analisados com `JSON.parse`/`json.loads` sem erro.
- **Referências locais:** nenhum caminho estático referenciado em HTML ou imagem referenciada nos JSONs ficou sem arquivo correspondente.
- **HTML:** nenhum ID duplicado encontrado nas 13 páginas.
- **Arquivos locais:** 55 arquivos de projeto verificados; nenhuma referência local de script, folha de estilo, imagem ou imagem de catálogo sem arquivo correspondente.
- **CSS:** as três folhas de estilo passaram pela análise sintática sem erros.
- **JavaScript em execução:** nenhuma exceção não tratada ou erro de console nos cenários automatizados descritos abaixo.
- **Responsividade:** verificação das 13 páginas em viewport de 390 px; nenhuma apresentou rolagem horizontal do documento. O modal de checkout também foi conferido em 390 px: largura dentro da viewport, rolagem interna e apenas um CEP/uma opção de retirada. As telas de início, cadastro, login, carrinho, checkout, contato, estoque e painel também foram inspecionadas visualmente.
- **Vitrine:** 10 cartões de produto renderizados, 10 visíveis no estado inicial e busca por “Levi” retornando somente Levi Ackerman; nenhuma exceção de JavaScript ou erro de console no teste.
- **Checkout:** confirmado que há apenas um campo de CEP e uma opção de retirada; o pedido de teste foi salvo uma única vez.
- **Compra com descontos combinados:** cenário simulado de produto de R$ 350,00 com cupom de 15%, vale-presente de R$ 100,00, resgate de pontos de R$ 30,00 e 40 Shadow Coins (R$ 4,00); total calculado de R$ 163,50. Estoque e saldos foram atualizados após salvar o pedido.
- **Frete e cupom VIP:** SHADOW50 foi recusado sem VIP e aceito após a condição de VIP; a entrega padrão calculou R$ 25,00 abaixo do limite de frete grátis.
- **Estoque insuficiente:** tentativa de comprar quantidade superior ao estoque não criou pedido, não baixou estoque e manteve o carrinho.
- **Combo:** oferta adicionou Levi Ackerman como produto existente, com imagem válida, ID original e preço promocional calculado.
- **Cadastro:** e-mail já existente foi recusado; endereço de e-mail novo com TLD longo passou pela validação de formato.
- **Vale-presente parcial:** saldo remanescente permaneceu disponível após a compra.
- **Cancelamento:** cancelamento, reativação e segundo cancelamento devolveram/reservaram estoque corretamente, sem duplicação.
- **Administração:** login válido foi aceito e credenciais inválidas foram recusadas.
- **Cartões:** visitante sem login teve campos bloqueados; cartão de teste foi salvo com os quatro últimos dígitos, sem número completo ou CVV e sem chave global compartilhada.

## Limitações que precisam ser conhecidas antes da apresentação

1. O ambiente de revisão bloqueou a navegação direta do Chromium para `file://` e para endereços locais HTTP. Por isso, os testes executaram os documentos no Chromium com um harness que injeta os scripts e simula o armazenamento/fetch local; não foi possível abrir o projeto por um servidor Live Server real neste ambiente.
2. A consulta ViaCEP foi simulada nos testes automatizados. A disponibilidade da API externa depende de conexão à internet durante a apresentação e não foi certificada aqui.
3. A retirada por CEP é uma regra demonstrativa simplificada, não uma medição real de raio geográfico.
4. Como não há back-end, dados e autenticação ficam no navegador/arquivos acessíveis ao cliente. Não existe segurança adequada para produção, sincronização entre usuários/dispositivos nem processamento de pagamentos reais.
5. Nenhuma revisão pode garantir ausência absoluta de defeitos em todos os navegadores, dispositivos e situações. Recomenda-se abrir o ZIP no computador da apresentação e executar o roteiro de `LEIA-ME-APRESENTACAO.md` antes da aula.

## Resultado

O projeto foi corrigido e passou nas verificações automatizadas descritas neste relatório. Ele está preparado como **demonstração acadêmica front-end**, não como loja comercial pronta para receber dados reais ou pagamentos.


## Revisão complementar — correções solicitadas após os testes do usuário

### Ofertas, avaliações e catálogo

- Removido o bloco duplicado de avaliações do módulo de marketplace, mantendo uma única seção de avaliações por modal de produto.
- As avaliações demonstrativas antigas são filtradas; o formulário só aparece para conta autenticada com pedido não cancelado contendo aquele produto. Após enviar, o usuário não consegue avaliar novamente o mesmo produto.
- Removido o segundo banner/contador de oferta relâmpago gerado pelo módulo de marketplace; permanece a barra principal da loja e o hero promocional, que tem finalidade distinta.
- Corrigidos os links de categorias da página inicial para enviar o filtro `categoria` em vez de texto de busca. Corrigido também o filtro secundário que ocultava os cards ao carregar uma categoria por URL.
- O botão de favoritos usa estrela; o ícone de coração restante é apenas um emblema de conquista, não um controle de favoritos.

### Regras comerciais e benefícios

- O frete grátis agora exige subtotal bruto de R$ 700,00; as mensagens do site foram alinhadas a esse valor. O frete padrão abaixo do limite segue simulado em R$ 25,00.
- A partir de 15 unidades, o carrinho recebe 10% de desconto sobre o subtotal bruto, inclusive quando há mais de um produto.
- Um pedido permite somente um cupom ativo. Cupons já resgatados pela conta são recusados; a checagem considera tanto o histórico de resgates quanto pedidos antigos com cupom salvo.
- A roleta não oferece códigos já utilizados nem SHADOW26 a quem já realizou compra. Caso um prêmio de cupom salvo em sessão já tenha sido resgatado, ele é convertido uma única vez em 150 Shadow Points.
- O resgate de 300 Shadow Points (R$ 30,00) aparece em mensagem explicativa e como linha própria no resumo do carrinho.
- O Clube VIP vincula o benefício ao mesmo e-mail da conta autenticada; o e-mail é apresentado como somente leitura e não pode ser substituído no formulário.
- As aparições-surpresa de +5 Shadow Coins usam posições variáveis da tela, em vez de ficarem fixas em um único canto.

### Checkout, rastreamento e estoque

- O resumo do checkout não tem altura máxima fixa; o conteúdo pode crescer e o modal faz a rolagem interna quando necessário.
- Pix abre um modal de demonstração com QR visual deliberadamente fictício/não escaneável, chave inválida `shadowrealm-demo@pix.local`, valor do pedido e botão de confirmação simulada. Não há transação real.
- O resumo exibe de forma separada os descontos por cupom, volume, vale-presente, Shadow Points e Shadow Coins.
- O cliente não pode avançar etapas de rastreamento; a janela de rastreamento é somente leitura. A função de avanço exige conta autenticada com perfil administrativo. Pedidos comuns começam na etapa 0 (“Pagamento Aprovado”); pedidos de retirada começam na etapa coerente com a retirada.
- Pedidos de entrega normal iniciam na etapa 0 (“Pagamento Aprovado”); pedidos configurados para retirada começam na etapa compatível com “Pronto para Retirada”. O painel administrativo sincroniza etapa e status.
- Os controles `+`/`-` de estoque usam botões sem submit e atualizam o armazenamento sem recarregar a página.

## Testes complementares executados nesta revisão

- **Categorias:** links da página inicial checados; filtro por URL de Bleach apresenta 5 dos 10 produtos, ocultando corretamente as demais categorias. O link da categoria Diário de uma Apotecária também foi conferido e envia o parâmetro `categoria` corretamente.
- **Avaliações:** os modais de produto na página inicial e na página de produtos contêm uma única seção de avaliações. O modal de Greninja contém um único cabeçalho e formulário; uma conta com pedido do produto consegue enviar uma avaliação e, depois do primeiro envio, o formulário fica oculto e o total salvo permanece em uma avaliação.
- **Cupons:** tentativa de aplicar um segundo código com o primeiro ativo é recusada; cupom listado como resgatado é recusado; a verificação também consulta pedidos antigos.
- **Roleta:** prêmio de cupom previamente usado foi substituído por 150 pontos; reabrir a roleta na mesma sessão não creditou os pontos novamente.
- **VIP:** com e-mail VIP diferente do e-mail conectado, o formulário apresenta o endereço da conta autenticada como somente leitura; ao vincular, salva o e-mail conectado.
- **Pix:** modal demonstrativo abriu, apresentou chave fictícia e gerou exatamente um pedido depois da confirmação simulada.
- **Volume e moedas:** carrinho de 15 unidades com subtotal de R$ 5.100,00 mostrou desconto de volume de R$ 510,00 e 170 Shadow Coins equivalentes a R$ 17,00; ambos apareceram no resumo, com total calculado de R$ 4.573,00 e frete grátis pelo limite de R$ 700,00.
- **Estoque:** botão `+` alterou o armazenamento e manteve a URL da página, sem navegação/recarregamento.
- **Rastreamento:** pedido novo iniciou na etapa 0; perfil cliente recebeu bloqueio e não alterou o JSON; perfil administrador avançou para etapa 1. A modal de cliente não contém botão de avanço.
- **Frete:** subtotal de R$ 680,00 manteve o frete simulado de R$ 25,00; subtotal de R$ 700,00 liberou frete grátis.
- **Checkout móvel:** viewport de 390 px permaneceu sem overflow horizontal, com um único campo de CEP, uma opção de retirada, resumo sem max-height e rolagem no modal.
- **13 páginas responsivas:** todas as páginas HTML foram abertas no Chromium de teste em 390 px; nenhuma teve rolagem horizontal ou exceção de JavaScript. A página administrativa foi testada com sessão administrativa válida.

## Observação sobre o método de teste

As interações foram executadas em Chromium headless com as páginas HTML, CSS e JavaScript do projeto carregadas em DOM de teste, com `localStorage` e respostas JSON/CEP controladas para repetibilidade. A navegação direta do Chromium para `file://` e para um servidor local HTTP continuou bloqueada pelo ambiente de execução (`ERR_BLOCKED_BY_ADMINISTRATOR`); portanto, não foi possível certificar uma sessão real pelo Live Server dentro deste ambiente. A equipe deve abrir o pacote no computador da apresentação usando Live Server e repetir o roteiro deste guia, especialmente a consulta externa de CEP.
