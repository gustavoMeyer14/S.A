/* site.js */
// =========================================================
// BASE GLOBAL TURBINADA - SHADOW REALM STORE (site.js)
// =========================================================

// Objeto central de configurações globais da loja (chaves do localStorage, cupons, regras de frete, descontos e dados de fallback)
const CONFIG_SITE_SR = {
    // Nomes padronizados das chaves utilizadas para persistência no localStorage
    chaves: {
        usuarioLogado: 'usuarioLogado',
        usuarioAtual: 'usuarioAtual',
        usuarioNome: 'usuarioNome',
        tipoUsuario: 'tipoUsuario',
        clienteLogado: 'clienteLogado',
        admins: 'administradoresShadowRealm',
        usuarios: 'usuariosShadowRealm',
        carrinho: 'carrinhoShadowRealm',
        estoque: 'estoqueShadowRealm',
        pedidos: 'pedidosShadowRealm',
        cartoesBase: 'cartoesShadowRealm',
        produtosCustom: 'produtosCustomShadowRealm',
        catalogoEdicoes: 'produtosCatalogoEdicoesShadowRealm',
        produtosOcultos: 'produtosOcultosShadowRealm',
        historicoPesquisas: 'historicoPesquisasShadowRealm',
        notificacoes: 'notificacoesShadowRealm',
        reclamacoes: 'reclamacoesShadowRealm',
        cuponsUsados: 'cuponsUsadosShadowRealm'
    },
    // Regras dos cupons promocionais disponíveis (percentual de desconto e restrições)
    cupons: {
        'SHADOW26': { desconto: 0.15, apenasPrimeiraCompra: true },
        'GEEK15': { desconto: 0.15, apenasPrimeiraCompra: false },
        'SHADOW50': { desconto: 0.50, apenasPrimeiraCompra: false, exclusivoVip: true }
    },
    // Regras de frete e desconto por volume de itens no carrinho
    limiteFreteGratis: 700,
    valorFretePadrao: 25,
    minItensDescontoVolume: 15,
    descontoVolumePercentual: 0.10,
    // Administrador padrão de fallback caso não haja admins carregados externamente
    adminFallback: [
        {
            id: '1',
            nome: 'Pedro Carvalho',
            cpf: '',
            email: 'pedro_carvalho@gmail.com',
            senha: 'Pedro@1983',
            admin: true,
            tipo: 'admin'
        }
    ],
    // Catálogo de produtos de fallback usado caso o fetch de produtos.json falhe (ex: abertura local sem servidor)
    catalogoFallback: [
        {
            id: '1',
            nome: 'Ichigo Kurosaki',
            preco: 340.00,
            estoque: 5,
            categoria: 'Bleach',
            pagina: 'produtos.html',
            descricao: 'Escala: 1/6 (~32 cm), em resina de alto padrão. Pose e Expressão: Avançando em meio a ondas de energia espiritual com olhar determinado e máscara Hollow parcial opcional. Vestes e Armas: Shihakusho preto rasgado em movimento dinâmico, empunhando a Tensa Zangetsu com efeito translúcido de Getsuga Tensho negro e vermelho. Base Diorama: Solo rachado da Soul Society com destroços flutuantes.',
            destaque: true,
            imagem: 'imagens/bleach.png'
        },
        {
            id: '2',
            nome: 'Kisuke Urahara',
            preco: 460.00,
            estoque: 3,
            categoria: 'Bleach',
            pagina: 'produtos.html',
            descricao: 'Escala: 1/6 (~30 cm), em resina de alto padrão. Pose e Expressão: Pousando em um pé só sobre um telhado japonês, com sorriso enigmático sob a sombra do chapéu listrado (inclui cabeça extra com expressão séria). Vestes e Armas: Haori verde esvoaçante com texturas desgastadas e sandálias geta, acompanhado da bengala no ombro ou braço extra empunhando a Benihime com efeito translúcido de Reiatsu vermelha. Base Diorama: Telhas de Karakura com lanterna apagada, Yoruichi em forma de gato preto na ponta e um frasco de Mod-Soul escondido.',
            destaque: true,
            imagem: 'imagens/kisuke.png'
        },
        {
            id: '3',
            nome: 'Renji Abarai',
            preco: 400.00,
            estoque: 4,
            categoria: 'Bleach',
            pagina: 'produtos.html',
            descricao: 'Escala: 1/6 (~31 cm), em resina de alto padrão. Pose e Expressão: Em postura de ataque intenso com expressão feroz e sobrancelhas tatuadas em destaque. Vestes e Armas: Uniforme de Tenente da 6ª Divisão com faixa branca na testa e a Zabimaru em sua forma Shikai segmentada estendendo-se ao redor da figure. Base Diorama: Rocha esculpida com marcas de impacto e poeira levantada.',
            destaque: true,
            imagem: 'imagens/renje.png'
        },
        {
            id: '4',
            nome: 'Rukia Kuchiki',
            preco: 430.00,
            estoque: 6,
            categoria: 'Bleach',
            pagina: 'produtos.html',
            descricao: 'Escala: 1/6 (~28 cm), em resina de alto padrão. Pose e Expressão: Postura elegante e serena executando uma dança de gelo. Vestes e Armas: Shihakusho tradicional e a Sode no Shirayuki totalmente branca com fita esvoaçante e cristais de gelo translúcidos em espiral. Base Diorama: Lago congelado com flores de gelo esculpidas e névoa fria ao redor.',
            destaque: true,
            imagem: 'imagens/rukia.png'
        },
        {
            id: '5',
            nome: 'Toshiro Hitsugaya',
            preco: 200.00,
            estoque: 2,
            categoria: 'Bleach',
            pagina: 'produtos.html',
            descricao: 'Escala: 1/6 (~26 cm), em resina de alto padrão. Pose e Expressão: Flutuando em combate com olhar frio e focado de Capitão da 10ª Divisão. Vestes e Armas: Haori branco de Capitão esvoaçante, empunhando a Hyorinmaru envolta por um dragão de gelo translúcido com detalhes em azul cristalino. Base Diorama: Pilar de gelo pontiagudo emergindo do chão.',
            destaque: true,
            imagem: 'imagens/toshiro.png'
        },
        {
            id: '6',
            nome: 'Levi Ackerman',
            preco: 250.00,
            estoque: 5,
            categoria: 'Attack on Titan',
            pagina: 'index.html',
            descricao: 'Escala: 1/6 (~29 cm), em resina de alto padrão. Pose e Expressão: No ar em pleno giro de ataque com expressão fria e olhar cortante de Capitão da Tropa de Exploração. Vestes e Armas: Capa verde com o brasão das Asas da Liberdade em movimento, equipamento DMT detalhado com cabos metálicos e lâminas duplas empunhadas em pegada invertida. Base Diorama: Telhado europeu quebrado com fumaça de propulsão translúcida.',
            destaque: false,
            imagem: 'imagens/Levi.png'
        },
        {
            id: '7',
            nome: 'Maomao',
            preco: 300.00,
            estoque: 4,
            categoria: 'Diário de uma Apotecária',
            pagina: 'index.html',
            descricao: 'Escala: 1/6 (~25 cm), em resina de alto padrão. Pose e Expressão: Examinando atentamente um frasco de ervas com sorriso curioso e sardas delicadas (inclui rosto extra empolgado ao encontrar veneno). Vestes e Acessórios: Traje tradicional do Palácio Interno em tons de verde e rosa com acabamento texturizado, acompanhada de pilão, almofariz e caderno de anotações. Base Diorama: Mesa de boticário em madeira esculpida com potes de ervas e flores medicinais.',
            destaque: false,
            imagem: 'imagens/Maomao.png'
        },
        {
            id: '8',
            nome: 'Satoru Gojo',
            preco: 350.00,
            estoque: 3,
            categoria: 'Jujutsu Kaisen',
            pagina: 'index.html',
            descricao: 'Escala: 1/6 (~33 cm), em resina de alto padrão. Pose e Expressão: Flutuando de forma relaxada e confiante, puxando a venda preta para revelar o brilho intenso dos Seis Olhos azuis. Vestes e Poderes: Uniforme escuro da Escola Jujutsu com textura fosca e esfera translúcida de Energia Amaldiçoada Vazio Roxo flutuando na ponta dos dedos. Base Diorama: Escombros urbanos suspensos no ar por distorção espacial.',
            destaque: false,
            imagem: 'imagens/Canva - download.png'
        },
        {
            id: '9',
            nome: 'Greninja',
            preco: 400.00,
            estoque: 2,
            categoria: 'Pokémon',
            pagina: 'index.html',
            descricao: 'Escala: 1/6 (~27 cm), em resina de alto padrão. Pose e Expressão: Agachado sobre a superfície da água em postura ágil de ninja, pronto para o bote com olhar focado. Vestes e Poderes: Cachecol longo e fluido esculpido com movimento dinâmico e duas Water Shurikens gigantes em resina azul translúcida com efeito de respingos. Base Diorama: Onda cristalina quebrando sobre rochas submersas.',
            destaque: false,
            imagem: 'imagens/Canva - download (1).png'
        },
        {
            id: '10',
            nome: 'Snorlax',
            preco: 450.00,
            estoque: 1,
            categoria: 'Pokémon',
            pagina: 'index.html',
            descricao: 'Escala: 1/6 (~28 cm de altura e largura), em resina maciça de alto padrão. Pose e Expressão: Tirando um cochilo profundo de barriga para cima após um banquete, com expressão tranquila e feliz. Detalhes e Acessórios: Pintura fosca com sombreamento suave na pelagem azul-petróleo e creme, acompanhado de uma Poké Flauta dourada e várias Berries espalhadas ao redor. Base Diorama: Gramado florido da Rota 12 com placa de madeira.',
            destaque: false,
            imagem: 'imagens/Snorlax.png'
        }
    ]
};


// Este arquivo é a única fonte de cálculo e confirmação do checkout.
window.__SR_CHECKOUT_PRINCIPAL__ = true;

// Identidade da conta usada para validar benefícios individuais (simulação front-end).
// Retorna e-mail normalizado e CPF (apenas dígitos) do cliente logado
function srIdentidadeAtualCupom() {
    const email = String(localStorage.getItem('usuarioAtual') || '').trim().toLowerCase();
    let cpf = '';
    try { cpf = String(JSON.parse(localStorage.getItem('clienteLogado') || '{}')?.cpf || '').replace(/\D/g, ''); } catch {}
    return { email, cpf };
}

// Verifica se um determinado cupom já foi utilizado pela conta atual (por e-mail ou CPF)
function srCupomJaUtilizadoPelaConta(codigo) {
    const identidade = srIdentidadeAtualCupom();
    const codigoNormalizado = String(codigo || '').trim().toUpperCase();
    let registros = [];
    let pedidos = [];
    try { registros = JSON.parse(localStorage.getItem('cuponsUsadosShadowRealm') || '[]'); } catch {}
    try { pedidos = JSON.parse(localStorage.getItem('pedidosShadowRealm') || '[]'); } catch {}
    // Checa na lista dedicada de cupons usados
    const registroUsado = Array.isArray(registros) && registros.some((r) => {
        const mesmoEmail = identidade.email && String(r.email || '').trim().toLowerCase() === identidade.email;
        const mesmoCpf = identidade.cpf && String(r.cpf || '').replace(/\D/g, '') === identidade.cpf;
        return String(r.cupom || '').trim().toUpperCase() === codigoNormalizado && (mesmoEmail || mesmoCpf);
    });
    // Compatibilidade com pedidos antigos criados antes da lista de cupons usados existir.
    const pedidoComCupom = Array.isArray(pedidos) && pedidos.some((p) => {
        const mesmoEmail = identidade.email && String(p.clienteEmail || '').trim().toLowerCase() === identidade.email;
        const mesmoCpf = identidade.cpf && String(p.clienteCpf || '').replace(/\D/g, '') === identidade.cpf;
        const cancelado = /cancelad/i.test(String(p.status || ''));
        return !cancelado && String(p.cupom || '').trim().toUpperCase() === codigoNormalizado && (mesmoEmail || mesmoCpf);
    });
    return Boolean(registroUsado || pedidoComCupom);
}

// Verifica globalmente se o usuário logado possui status VIP ativo vinculado ao seu e-mail
window.srUsuarioVipAtual = function () {
    if (localStorage.getItem('usuarioLogado') !== 'true') // Se nenhuma regra de invalidação foi encontrada, o CPF passa na validação matemática.
return false;
    const atual = String(localStorage.getItem('usuarioAtual') || '').trim().toLowerCase();
    const vip = String(localStorage.getItem('vipEmailShadowRealm') || '').trim().toLowerCase();
    return Boolean(atual && vip && atual === vip && localStorage.getItem('vipShadowRealm') === 'true');
};

// Lê e faz parse seguro de uma chave JSON do localStorage, retornando fallback em caso de erro ou ausência
function lerJsonSeguroSR(chave, fallback = null) {
    try {
        const bruto = localStorage.getItem(chave);
        if (bruto === null || bruto === '') return fallback;
        return JSON.parse(bruto);
    } catch {
        return fallback;
    }
}

// Formata um valor numérico para o padrão monetário brasileiro (ex: 1.250,00)
function formatarBRLSiteSR(valor) {
    return (Number(valor) || 0).toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Escapa caracteres especiais HTML para prevenir injeção de código (XSS) ao renderizar strings no DOM
function escaparTextoSiteSR(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// =========================================================
// HISTÓRICO DE PESQUISAS, NOTIFICAÇÕES E RECLAMAÇÕES
// =========================================================

// Registra uma pesquisa ou filtro aplicado pelo usuário no localStorage (mantém os últimos 100 registros)
window.registrarPesquisaSR = function (termo, filtros = {}) {
    const limpo = String(termo || '').trim();
    const usuarioEmail = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || 'visitante').trim().toLowerCase();
    if (!limpo && !filtros.categoria && !filtros.preco) // Interrompe esta execução do evento após encaminhar o usuário conectado.
return;

    const lista = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.historicoPesquisas, []);
    const arr = Array.isArray(lista) ? lista : [];
    arr.push({
        id: `pesq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        usuarioEmail,
        termo: limpo || '(Filtro aplicado)',
        categoria: filtros.categoria || 'Todos',
        preco: filtros.preco || 'todos',
        timestamp: Date.now(),
        dataHora: new Date().toLocaleString('pt-BR')
    });
    localStorage.setItem(CONFIG_SITE_SR.chaves.historicoPesquisas, JSON.stringify(arr.slice(-100)));
};

// Retorna o histórico de pesquisas do usuário atual (ou visitante), ordenado por mais recentes ou antigas
window.obterHistoricoPesquisasSR = function (ordem = 'recentes') {
    const usuarioEmail = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim().toLowerCase();
    const lista = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.historicoPesquisas, []);
    const filtrada = (Array.isArray(lista) ? lista : []).filter((item) => {
        if (!usuarioEmail) return true;
        return item.usuarioEmail === usuarioEmail || item.usuarioEmail === 'visitante';
    });

    return filtrada.sort((a, b) => ordem === 'antigas'
        ? (Number(a.timestamp) || 0) - (Number(b.timestamp) || 0)
        : (Number(b.timestamp) || 0) - (Number(a.timestamp) || 0));
};

// Retorna o histórico de pedidos filtrados pelo e-mail do usuário atual, ordenados cronologicamente
window.obterHistoricoPedidosSR = function (ordem = 'recentes') {
    const usuarioEmail = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim().toLowerCase();
    const pedidos = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.pedidos, []);
    const lista = (Array.isArray(pedidos) ? pedidos : []).filter((p) => {
        if (!usuarioEmail) return true;
        return !p.clienteEmail || String(p.clienteEmail).toLowerCase() === usuarioEmail;
    });

    return lista.map((p, idx) => ({
        ...p,
        _ordemTs: Number(p.timestamp) || (Number(p.numeroPedido) || (idx + 1)) * 1000
    })).sort((a, b) => ordem === 'antigas'
        ? a._ordemTs - b._ordemTs
        : b._ordemTs - a._ordemTs);
};

// Adiciona uma nova notificação no início da lista do localStorage (mantém até 50 notificações)
window.adicionarNotificacaoSR = function (titulo, mensagem, tipo = 'promo') {
    const usuarioEmail = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || 'geral').trim().toLowerCase();
    const lista = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.notificacoes, []);
    const arr = Array.isArray(lista) ? lista : [];
    arr.unshift({
        id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        usuarioEmail,
        titulo,
        mensagem,
        tipo,
        lida: false,
        dataHora: new Date().toLocaleString('pt-BR')
    });
    localStorage.setItem(CONFIG_SITE_SR.chaves.notificacoes, JSON.stringify(arr.slice(0, 50)));
};

// Encaminha o registro de reclamações para o módulo seguro srCriarReclamacao
window.registrarReclamacaoSR = function (dados = {}) {
    if (typeof window.srCriarReclamacao !== 'function') {
        throw new Error('O módulo seguro de reclamações ainda não foi carregado. Atualize a página e tente novamente.');
    }
    // Todas as entradas de reclamação passam pela mesma validação de sessão e de propriedade do pedido.
    return window.srCriarReclamacao(dados);
};

// =========================================================
// CATÁLOGO DE PRODUTOS
// =========================================================

// Normaliza nomes/chaves de produtos removendo acentos, espaços extras e convertendo para minúsculas
function normalizarChaveProdutoSR(valor) {
    return String(valor || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Converte valores de preço (string formatada em BRL ou número) para número com 2 casas decimais
function converterPrecoProdutoSR(valor) {
    if (typeof valor === 'number') return Number.isFinite(valor) && valor >= 0 ? Number(valor.toFixed(2)) : NaN;
    const bruto = String(valor ?? '').trim().replace(/R\$|\s/g, '');
    if (!bruto) return NaN;
    const normalizado = bruto.includes(',')
        ? bruto.replace(/\./g, '').replace(',', '.')
        : bruto;
    const numero = Number(normalizado);
    return Number.isFinite(numero) && numero >= 0 ? Number(numero.toFixed(2)) : NaN;
}

// Lê uma lista do catálogo do localStorage garantindo que o retorno seja sempre um Array
function lerListaCatalogoSR(chave) {
    const valor = lerJsonSeguroSR(chave, []);
    return Array.isArray(valor) ? valor : [];
}

// Salva uma lista ou objeto do catálogo/estoque no localStorage com tratamento de erro
function salvarListaCatalogoSR(chave, valor) {
    try {
        // Esta função também persiste o mapa de estoque, além das listas do catálogo.
        localStorage.setItem(chave, JSON.stringify(valor ?? []));
        return true;
    } catch (erro) {
        console.error(`Não foi possível salvar ${chave}:`, erro);
        return false;
    }
}

// Dispara um evento customizado informando que o catálogo sofreu alterações
function notificarCatalogoAtualizadoSR() {
    window.dispatchEvent(new CustomEvent('sr:catalogo-atualizado'));
}

// Carrega o catálogo completo mesclando: produtos.json (ou fallback) + produtos customizados + edições do admin - ocultos
async function carregarProdutosSR() {
    let baseProdutos = CONFIG_SITE_SR.catalogoFallback.slice();

    try {
        const resp = await fetch('produtos.json', { cache: 'no-store' });
        if (resp.ok) {
            const listaJson = await resp.json();
            if (Array.isArray(listaJson) && listaJson.length > 0) baseProdutos = listaJson;
        }
    } catch {
        // A cópia de fallback mantém o catálogo funcional quando o projeto é aberto sem servidor.
    }

    const custom = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosCustom);
    const edicoes = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.catalogoEdicoes);
    const ocultos = new Set(lerListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosOcultos).map(String));
    const estoqueSalvo = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.estoque, {});
    const estoque = estoqueSalvo && typeof estoqueSalvo === 'object' ? estoqueSalvo : {};
    const produtos = [];

    // Função auxiliar que insere ou sobrescreve um produto na lista final mantendo integridade dos campos
    function mesclarProduto(item, origem = 'base') {
        if (!item || !item.nome) return;
        const nome = String(item.nome).trim();
        if (!nome) return;
        const id = String(item.id || '').trim();
        const idx = produtos.findIndex((produto) =>
            (id && String(produto.id) === id) || normalizarChaveProdutoSR(produto.nome) === normalizarChaveProdutoSR(nome)
        );
        const anterior = idx >= 0 ? produtos[idx] : {};
        const precoRecebido = converterPrecoProdutoSR(item.preco);
        const produto = {
            ...anterior,
            ...item,
            id: id || anterior.id || `produto_${produtos.length + 1}`,
            nome,
            preco: Number.isFinite(precoRecebido) ? precoRecebido : (Number(anterior.preco) || 0),
            estoque: Number.isFinite(Number(estoque[nome])) ? Math.max(0, Number(estoque[nome])) :
                (Number(item.estoque ?? anterior.estoque) >= 0 ? Number(item.estoque ?? anterior.estoque) : 5),
            categoria: String(item.categoria || anterior.categoria || 'Colecionável').trim(),
            pagina: item.pagina || anterior.pagina || 'produtos.html',
            descricao: String(item.descricao ?? anterior.descricao ?? '').trim(),
            destaque: Boolean(item.destaque ?? anterior.destaque),
            imagem: String(item.imagem || anterior.imagem || 'imagens/produto.png').trim(),
            custom: origem === 'custom' ? true : Boolean(item.custom ?? anterior.custom)
        };
        if (idx >= 0) produtos[idx] = produto;
        else produtos.push(produto);
    }

    baseProdutos.forEach((item) => mesclarProduto(item, 'base'));
    custom.forEach((item) => mesclarProduto(item, 'custom'));
    // Edições do administrador sempre são aplicadas por último e prevalecem sobre produtos.json.
    edicoes.forEach((item) => mesclarProduto(item, 'edicao'));

    // Remove produtos que foram ocultados/excluídos pelo administrador
    return produtos.filter((produto) =>
        !ocultos.has(String(produto.id)) && !ocultos.has(normalizarChaveProdutoSR(produto.nome))
    );
}

// Expõe o carregador de produtos globalmente
window.carregarProdutosSR = carregarProdutosSR;

// Atualiza os dados de um produto existente no catálogo (nome, preço, categoria, descrição, imagem, destaque)
window.atualizarProdutoSR = async function (id, dados = {}) {
    const produtos = await carregarProdutosSR();
    const atual = produtos.find((produto) => String(produto.id) === String(id));
    if (!atual) throw new Error('Produto não encontrado no catálogo. Atualize a página e tente novamente.');

    const nomeNovo = String(dados.nome ?? atual.nome).trim();
    if (!nomeNovo) throw new Error('Informe o nome do produto.');
    const duplicado = produtos.find((produto) =>
        String(produto.id) !== String(id) && normalizarChaveProdutoSR(produto.nome) === normalizarChaveProdutoSR(nomeNovo)
    );
    if (duplicado) throw new Error('Já existe outro produto com esse nome.');

    const preco = converterPrecoProdutoSR(dados.preco ?? atual.preco);
    if (!Number.isFinite(preco) || preco <= 0) throw new Error('Informe um preço válido maior que zero.');

    const produtoAtualizado = {
        ...atual,
        id: String(atual.id),
        nome: nomeNovo,
        preco,
        categoria: String(dados.categoria ?? atual.categoria ?? 'Colecionável').trim(),
        descricao: String(dados.descricao ?? atual.descricao ?? '').trim(),
        imagem: String(dados.imagem ?? atual.imagem ?? 'imagens/produto.png').trim(),
        destaque: Boolean(dados.destaque ?? atual.destaque),
        // A quantidade é controlada no módulo de estoque, não pelo formulário de dados do produto.
        estoque: atual.estoque
    };

    // Salva a alteração na lista de edições do catálogo
    const edicoes = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.catalogoEdicoes);
    const edicaoIndex = edicoes.findIndex((item) =>
        String(item.id) === String(id) || normalizarChaveProdutoSR(item.nome) === normalizarChaveProdutoSR(atual.nome)
    );
    if (edicaoIndex >= 0) edicoes[edicaoIndex] = produtoAtualizado;
    else edicoes.push(produtoAtualizado);
    if (!salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.catalogoEdicoes, edicoes)) {
        throw new Error('Não foi possível salvar as alterações neste navegador. Verifique o espaço disponível.');
    }

    // Mantém os produtos adicionados pelo administrador compatíveis com as versões anteriores do projeto.
    const custom = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosCustom);
    const customIndex = custom.findIndex((item) => String(item.id) === String(id));
    if (customIndex >= 0) {
        custom[customIndex] = { ...custom[customIndex], ...produtoAtualizado };
        if (!salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosCustom, custom)) {
            throw new Error('O produto foi atualizado, mas não foi possível sincronizar a lista de produtos personalizados.');
        }
    }

    // Se o nome do produto mudou, migra a chave correspondente no mapa de estoque
    if (normalizarChaveProdutoSR(atual.nome) !== normalizarChaveProdutoSR(nomeNovo)) {
        const mapaEstoque = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.estoque, {}) || {};
        if (Object.prototype.hasOwnProperty.call(mapaEstoque, atual.nome)) {
            mapaEstoque[nomeNovo] = mapaEstoque[atual.nome];
            delete mapaEstoque[atual.nome];
            salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.estoque, mapaEstoque);
        }
    }

    notificarCatalogoAtualizadoSR();
    return produtoAtualizado;
};

// Cadastra um novo produto personalizado no catálogo e inicializa seu estoque
window.adicionarProdutoSR = async function (dados = {}) {
    const nome = String(dados.nome || '').trim();
    const preco = converterPrecoProdutoSR(dados.preco);
    if (!nome) throw new Error('Informe o nome do produto.');
    if (!Number.isFinite(preco) || preco <= 0) throw new Error('Informe um preço válido maior que zero.');

    const produtos = await carregarProdutosSR();
    if (produtos.some((produto) => normalizarChaveProdutoSR(produto.nome) === normalizarChaveProdutoSR(nome))) {
        throw new Error('Já existe um produto com esse nome no catálogo.');
    }

    const produto = {
        id: `custom_${Date.now()}`,
        nome,
        preco,
        estoque: Math.max(0, parseInt(dados.estoque, 10) || 0),
        categoria: String(dados.categoria || 'Colecionável').trim(),
        pagina: 'produtos.html',
        descricao: String(dados.descricao || '').trim(),
        destaque: Boolean(dados.destaque),
        imagem: String(dados.imagem || 'imagens/produto.png').trim(),
        custom: true
    };

    const custom = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosCustom);
    custom.push(produto);
    if (!salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosCustom, custom)) {
        throw new Error('Não foi possível cadastrar o produto neste navegador.');
    }
    const mapaEstoque = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.estoque, {}) || {};
    mapaEstoque[nome] = produto.estoque;
    salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.estoque, mapaEstoque);
    notificarCatalogoAtualizadoSR();
    return produto;
};

// Remove um produto das listas customizadas/edições e o marca como oculto para não reaparecer do JSON base
window.removerProdutoSR = async function (id) {
    const produtos = await carregarProdutosSR();
    const alvo = produtos.find((produto) => String(produto.id) === String(id));
    if (!alvo) return false;

    const custom = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosCustom);
    const customFiltrado = custom.filter((item) => String(item.id) !== String(id));
    salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosCustom, customFiltrado);

    const edicoes = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.catalogoEdicoes)
        .filter((item) => String(item.id) !== String(id));
    salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.catalogoEdicoes, edicoes);

    const ocultos = lerListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosOcultos).map(String);
    if (!ocultos.includes(String(id))) ocultos.push(String(id));
    salvarListaCatalogoSR(CONFIG_SITE_SR.chaves.produtosOcultos, ocultos);

    notificarCatalogoAtualizadoSR();
    return true;
};

// Formata valores de preço especificamente para os cards da página inicial
function formatarPrecoHomeSR(valor) {
    return (Number(valor) || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Sincroniza os preços e imagens exibidos nos cards de destaque e modais da página inicial com o catálogo atualizado
window.atualizarPrecosDestaquesSR = async function () {
    const secao = document.querySelector('.destaques');
    if (!secao) return false;
    const catalogo = await carregarProdutosSR();
    const porNome = new Map(catalogo.map((produto) => [normalizarChaveProdutoSR(produto.nome), produto]));

    const cards = Array.from(secao.children).filter((elemento) =>
        elemento.tagName === 'DIV' && elemento.querySelector('p') && elemento.querySelector('h3')
    );
    cards.forEach((card) => {
        const nome = card.querySelector('p')?.textContent?.trim();
        const produto = porNome.get(normalizarChaveProdutoSR(nome));
        if (!produto) return;
        const precoTexto = `R$ ${formatarPrecoHomeSR(produto.preco)}`;
        const h3 = card.querySelector('h3');
        if (h3) {
            const strong = h3.querySelector('strong');
            if (strong) strong.textContent = precoTexto;
            else h3.textContent = precoTexto;
        }
        // Atualiza atributos data-preco e data-imagem nos botões do card
        card.querySelectorAll('[data-nome]').forEach((botao) => {
            botao.dataset.preco = String(produto.preco);
            if (produto.imagem) botao.dataset.imagem = produto.imagem;
        });
        // Atualiza também os botões dentro do modal correspondente ao card
        const idCard = card.querySelector('button[id^="card"]')?.id;
        const modal = idCard ? document.getElementById(`modal-${idCard}`) : null;
        modal?.querySelectorAll('[data-nome]').forEach((botao) => {
            botao.dataset.preco = String(produto.preco);
            if (produto.imagem) botao.dataset.imagem = produto.imagem;
        });
    });

    return true;
};

// Atualiza os itens do carrinho com os preços e imagens mais recentes do catálogo (respeitando descontos de combo)
window.srSincronizarCarrinhoComCatalogoSR = async function () {
    const catalogo = await carregarProdutosSR();
    const porNome = new Map(catalogo.map((produto) => [normalizarChaveProdutoSR(produto.nome), produto]));
    const carrinho = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.carrinho, []);
    if (!Array.isArray(carrinho) || carrinho.length === 0) return carrinho || [];

    let alterou = false;
    const atualizado = carrinho.map((item) => {
        const produto = porNome.get(normalizarChaveProdutoSR(item.nome));
        if (!produto) return item;
        const base = Number(produto.preco) || 0;
        const descontoCombo = Math.max(0, Math.min(0.99, Number(item.descontoCombo) || 0));
        const precoAtual = Number((base * (1 - descontoCombo)).toFixed(2));
        if (Number(item.preco) !== precoAtual || (produto.imagem && item.imagem !== produto.imagem)) alterou = true;
        return {
            ...item,
            nome: produto.nome,
            preco: precoAtual,
            ...(descontoCombo > 0 ? { precoOriginal: base } : {}),
            imagem: produto.imagem || item.imagem
        };
    });

    if (alterou) localStorage.setItem(CONFIG_SITE_SR.chaves.carrinho, JSON.stringify(atualizado));
    return atualizado;
};

// A edição feita em estoque.html é refletida nas outras abas abertas do mesmo navegador.
window.addEventListener('storage', (evento) => {
    const chavesCatalogo = [
        CONFIG_SITE_SR.chaves.catalogoEdicoes,
        CONFIG_SITE_SR.chaves.produtosCustom,
        CONFIG_SITE_SR.chaves.produtosOcultos
    ];
    if (!chavesCatalogo.includes(evento.key)) return;

    const pagina = window.location.pathname.toLowerCase();
    if (pagina.endsWith('/index.html') || pagina.endsWith('/produtos.html') || pagina.endsWith('/carrinho.html')) {
        window.location.reload();
    }
});

// Ao carregar a página inicial, atualiza os preços dos produtos em destaque
document.addEventListener('DOMContentLoaded', () => {
    const pagina = window.location.pathname.toLowerCase();
    if (pagina.endsWith('/index.html') || pagina === '/' || pagina.endsWith('/')) {
        window.atualizarPrecosDestaquesSR().catch((erro) => console.warn('Não foi possível atualizar os preços da página inicial:', erro));
    }
});

// Abre o menu do usuário ao adicionar a classe que o CSS utiliza para exibi-lo.
function abreModalCliente() {
    // Busca a caixa do menu pelo id declarado no HTML.
const modal = document.getElementById('modalCliente');
    // A verificação evita tentar alterar uma referência inexistente; a classe aberto torna o menu visível.
// Adiciona a classe usada pelo CSS para mostrar o modal.
// Torna a janela de conferência visível.
if (modal) modal.classList.add('aberto');
}

// Fecha o menu retirando a classe que o deixa visível.
function fechaModalCliente() {
    const modal = document.getElementById('modalCliente');
    // Remove apenas a classe visual, sem apagar dados da conta.
// Retira a classe que mantém a janela visível.
// Remove a classe que mantém o modal aberto.
if (modal) modal.classList.remove('aberto');
}

// Controla o botão de olho usado tanto no cadastro quanto no login.
function toggleSenha(inputId, btnElement) {
    // Recebe o identificador do campo que deve ter a visibilidade alterada.
const input = document.getElementById(inputId);
    // Encerra a função caso o campo informado não exista nesta página.
if (!input) return;

    // Quando a senha está oculta, o próximo clique deve exibi-la.
if (input.type === 'password') {
        // Trocar o tipo para text permite visualizar os caracteres digitados.
input.type = 'text';
        // Atualiza o ícone para indicar que a senha está visível.
if (btnElement) btnElement.textContent = '🙈';
    } else {
        // Retorna ao tipo password para esconder novamente a senha.
input.type = 'password';
        // Restaura o ícone de olho, indicando que a senha pode ser exibida.
if (btnElement) btnElement.textContent = '👁️';
    }
}

// Exibe um modal de alerta padronizado usando window.srModal (aguardando o carregamento do DOM se necessário)
function exibirAvisoSite(mensagem, titulo = '- Shadow Realm Store -', aoFechar = null, isHTML = false) {
    if (window.srModal && typeof window.srModal.alerta === 'function') {
        window.srModal.alerta(mensagem, titulo, isHTML, aoFechar);
        return;
    }

    const tentar = () => {
        if (window.srModal && typeof window.srModal.alerta === 'function') {
            window.srModal.alerta(mensagem, titulo, isHTML, aoFechar);
        } else if (typeof aoFechar === 'function') {
            aoFechar();
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tentar, { once: true });
    } else {
        setTimeout(tentar, 50);
    }
}

// Exibe um modal de confirmação padronizado usando window.srModal
function exibirConfirmacaoSite(mensagem, aoConfirmar, titulo = '- Confirmação -', isHTML = false) {
    if (window.srModal && typeof window.srModal.confirmar === 'function') {
        window.srModal.confirmar(mensagem, aoConfirmar, titulo, isHTML);
        return;
    }

    const tentar = () => {
        if (window.srModal && typeof window.srModal.confirmar === 'function') {
            window.srModal.confirmar(mensagem, aoConfirmar, titulo, isHTML);
        } else if (typeof aoConfirmar === 'function') {
            aoConfirmar();
        }
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tentar, { once: true });
    } else {
        setTimeout(tentar, 50);
    }
}

// Encerra a sessão do cliente e limpa os dados que identificam a conta ativa.
function sairConta() {
    // Remove o indicador principal que informa se existe um usuário conectado.
localStorage.removeItem(CONFIG_SITE_SR.chaves.usuarioLogado);
    // Apaga o e-mail usado para identificar a conta da sessão atual.
localStorage.removeItem(CONFIG_SITE_SR.chaves.usuarioAtual);
    // Apaga o nome salvo para personalizar o menu do usuário.
localStorage.removeItem(CONFIG_SITE_SR.chaves.usuarioNome);
    // Remove o tipo de perfil associado à sessão encerrada.
localStorage.removeItem(CONFIG_SITE_SR.chaves.tipoUsuario);
    // Remove a cópia dos dados do cliente que estava marcada como conectada.
localStorage.removeItem(CONFIG_SITE_SR.chaves.clienteLogado);

    exibirAvisoSite('Você saiu da sua conta.', '- Até logo! -', () => {
        // Depois que o aviso for fechado, direciona o visitante de volta à página inicial.
// Após o aviso de sucesso, abre a página inicial já com a sessão registrada.
window.location.href = 'index.html';
    });
}

// Cria uma chave de armazenamento própria para os cartões da conta atual.
function obterChaveCartoesUsuario() {
    // Lê o e-mail da sessão, remove espaços e padroniza letras minúsculas.
const usuarioAtual = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim().toLowerCase();
    // Com e-mail, separa os cartões por cliente; sem e-mail, utiliza a chave-base configurada.
return usuarioAtual ? `${CONFIG_SITE_SR.chaves.cartoesBase}_${usuarioAtual}` : CONFIG_SITE_SR.chaves.cartoesBase;
}

// Recupera os cartões vinculados ao usuário que está conectado.
function lerCartoesUsuario() {
    // Obtém o e-mail da conta ativa para confirmar que há uma identificação de usuário.
const email = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim();
    // Converte o valor salvo em uma verificação booleana de sessão ativa.
const logado = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioLogado) === 'true';
    // Sem sessão ou sem e-mail, devolve uma lista vazia em vez de mostrar cartões de outra conta.
if (!logado || !email) return [];

    // Calcula a chave individual onde os cartões deste cliente estão guardados.
// Recupera a mesma chave individual utilizada na leitura dos cartões.
const chave = obterChaveCartoesUsuario();
    // Lê o conteúdo em JSON e usa uma lista vazia caso a chave não exista ou esteja inválida.
const dados = lerJsonSeguroSR(chave, []);
    // Garante que o retorno seja sempre uma lista, evitando erros nas funções que percorrem cartões.
return Array.isArray(dados) ? dados : [];
}

// Salva a versão atualizada da lista de cartões do usuário.
function salvarCartoesUsuario(lista) {
    const chave = obterChaveCartoesUsuario();
    // Converte a lista em texto JSON e grava no navegador; se não for lista, grava uma lista vazia.
localStorage.setItem(chave, JSON.stringify(Array.isArray(lista) ? lista : []));
}

// Inicialização global do DOM: controle de acesso à página de login, menu do usuário, máscara de CPF e tooltips
window.addEventListener('DOMContentLoaded', () => {
    // Descobre o nome do arquivo atual para aplicar regras específicas da página.
const paginaAtual = window.location.pathname.split('/').pop().toLowerCase();
    // Verifica se a sessão do usuário está marcada como ativa no armazenamento local.
const estaLogado = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioLogado) === 'true';

    // Evita que alguém já conectado permaneça na página de login como se fosse entrar novamente.
if (estaLogado && paginaAtual === 'cliente.html') {
        exibirAvisoSite('Você já está logado em uma conta!', '- Conta Ativa -', () => {
            window.location.href = 'index.html';
        });
        return;
    }

    // Localiza o conteúdo interno do menu da conta.
const modalConteudo = document.querySelector('.modalCliente-conteudo');
    // Localiza a área de links que será adaptada conforme o estado de login.
const navUsuario = document.querySelector('.nav-usuario');

    // Adapta o menu do usuário quando logado (saudação com primeiro nome, oculta login/cadastro e adiciona botão Sair)
    if (navUsuario && estaLogado) {
        // Recupera o nome salvo ou utiliza Cliente como texto alternativo.
const nomeSalvo = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioNome) || 'Cliente';
        // Separa o nome pelos espaços e utiliza apenas a primeira parte para a saudação.
const primeiroNome = nomeSalvo.split(' ')[0];

        if (modalConteudo) {
            // Busca o título dentro do menu para personalizar a saudação.
const tituloModal = modalConteudo.querySelector('h2');
            if (tituloModal) {
                // Atualiza o título do menu com o primeiro nome da pessoa conectada.
tituloModal.textContent = `Olá, ${primeiroNome}!`;
            }
        }

        // Localiza o atalho de cadastro para ocultá-lo quando o usuário já possui uma conta ativa.
const linkCadastro = navUsuario.querySelector('a[href="cadastro.html"]');
        // Localiza o atalho de login, que não é necessário enquanto a sessão está ativa.
const linkLogin = navUsuario.querySelector('a[href="cliente.html"]');
        // Esconde o link de cadastro para evitar oferecer uma nova conta durante a sessão.
if (linkCadastro) linkCadastro.style.display = 'none';
        // Esconde o link de login enquanto a pessoa já está autenticada.
if (linkLogin) linkLogin.style.display = 'none';

        // Só cria o link Sair se ele ainda não estiver no menu, evitando duplicação.
if (!document.getElementById('link-sair-conta')) {
            // Cria dinamicamente um novo link para encerrar a sessão.
const linkSair = document.createElement('a');
            // Usa uma âncora neutra porque a ação será executada pelo JavaScript.
linkSair.href = '#';
            // Define um id único para reconhecer o link em futuras verificações.
linkSair.id = 'link-sair-conta';
            // Define o texto que será exibido ao usuário.
linkSair.textContent = 'Sair';
            // Registra o evento que será executado quando o usuário clicar em Sair.
linkSair.addEventListener('click', (e) => {
                // Impede que o navegador siga o href # e pule para o topo da página.
e.preventDefault();
                // Chama a função responsável por remover os dados da sessão.
sairConta();
            });
            // Insere o link de saída dentro do menu do usuário.
navUsuario.appendChild(linkSair);
        }
    }

    // Localiza o campo de CPF para aplicar a máscara enquanto o usuário digita.
const inputCpf = document.getElementById('cpf');
    if (inputCpf) {
        // O evento input ocorre a cada alteração feita no campo.
inputCpf.addEventListener('input', (e) => {
            // Remove tudo que não for número e limita a entrada aos onze dígitos do CPF.
let v = e.target.value.replace(/\D/g, '').slice(0, 11);
            // Insere o primeiro ponto depois dos três primeiros dígitos.
// Insere o segundo ponto após o próximo grupo de três dígitos.
v = v.replace(/(\d{3})(\d)/, '$1.$2');
            v = v.replace(/(\d{3})(\d)/, '$1.$2');
            // Insere o hífen antes dos dois dígitos verificadores finais.
v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
            // Devolve ao campo o CPF já formatado para facilitar a leitura.
e.target.value = v;
        });
    }

    // Fecha o modal do cliente ao clicar no fundo escuro (backdrop)
    const modalCliente = document.getElementById('modalCliente');
    if (modalCliente) {
        // Observa cliques no fundo do menu para permitir o fechamento sem botão.
modalCliente.addEventListener('click', (e) => {
            // Fecha somente quando o alvo do clique é o fundo, não quando é o conteúdo interno.
if (e.target === modalCliente) fechaModalCliente();
        });
    }

    // Registra um atalho de teclado para fechar o menu.
document.addEventListener('keydown', (e) => {
        // Verifica se a tecla pressionada foi Escape e se o menu está aberto.
if (e.key === 'Escape' && modalCliente && modalCliente.classList.contains('aberto')) {
            fechaModalCliente();
        }
    });

    // Percorre os atalhos de navegação para padronizar os textos usados como dicas/tooltip.
document.querySelectorAll('.nav .link, .nav .botaoUsuario').forEach((el) => {
        // Procura uma imagem dentro do link para aproveitar seu texto alternativo.
const img = el.querySelector('img');
        // Prioriza um tooltip existente; se não houver, tenta usar o alt da imagem ou outros rótulos.
const textoTooltip = el.getAttribute('data-tooltip') ||
            (img && img.getAttribute('alt')) ||
            el.getAttribute('aria-label') ||
            el.getAttribute('title');

        if (textoTooltip) {
            // Define o texto da dica que será utilizado pelo estilo visual.
el.setAttribute('data-tooltip', textoTooltip);
            // Remove o title nativo para evitar que duas dicas apareçam ao mesmo tempo.
el.removeAttribute('title');
        }
    });
});

// Valida o CPF matematicamente usando os dois dígitos verificadores.
function cpfInvalido(rawCpf) {
    // Transforma a entrada em texto e remove pontos, hífen e demais caracteres não numéricos.
const cpf = String(rawCpf || '').replace(/\D/g, '');
    // Rejeita CPFs com quantidade incorreta de dígitos ou compostos pelo mesmo número repetido.
if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return true;

    // Acumulador utilizado para calcular o primeiro dígito verificador.
let // Zera o acumulador antes de calcular o segundo dígito verificador.
soma = 0;
    // Percorre os nove primeiros números do CPF para aplicar os pesos do cálculo.
for (let i = 0; i < 9; i++) {
        // Converte o caractere em número, multiplica pelo peso e soma ao total.
soma += parseInt(cpf.charAt(i), 10) * (10 - i);
    }
    // Calcula o resto da divisão por onze e transforma no candidato a dígito verificador.
let resto = 11 - (soma % 11);
    // Quando o resultado é dez ou onze, o dígito calculado passa a ser zero.
const digito1 = (resto === 10 || resto === 11) ? 0 : resto;
    // Compara o primeiro dígito calculado com o primeiro dígito informado no CPF.
if (digito1 !== parseInt(cpf.charAt(9), 10)) return true;

    soma = 0;
    // Percorre agora os dez primeiros dígitos, incluindo o primeiro verificador.
for (let j = 0; j < 10; j++) {
        // Aplica a sequência de pesos correspondente ao cálculo do segundo dígito.
soma += parseInt(cpf.charAt(j), 10) * (11 - j);
    }
    resto = 11 - (soma % 11);
    // Converte os resultados dez e onze em zero, seguindo a regra de validação.
const digito2 = (resto === 10 || resto === 11) ? 0 : resto;
    // Compara o segundo dígito calculado com o último número informado.
if (digito2 !== parseInt(cpf.charAt(10), 10)) return true;

    return false;
}

// Verifica a regra de idade quando o formulário possui campo de nascimento ou indicação de menoridade.
function verificarMaioridadeCadastro(f) {
    if (!f) return { ok: true };

    // Procura um campo de data ou cujo nome/id contenha nasc, permitindo reutilizar a função em formulários diferentes.
const campoNasc = f.querySelector('input[type="date"], input[name*="nasc"], input[id*="nasc"]');
    if (campoNasc && campoNasc.value) {
        // Converte a data preenchida em um objeto Date para calcular a idade.
const dataNasc = new Date(`${campoNasc.value}T00:00:00`);
        // Só continua o cálculo se a data puder ser interpretada pelo JavaScript.
if (!Number.isNaN(dataNasc.getTime())) {
            const hoje = new Date();
            // Calcula inicialmente a diferença entre os anos atual e de nascimento.
let idade = hoje.getFullYear() - dataNasc.getFullYear();
            // Verifica a diferença entre os meses para saber se o aniversário já ocorreu neste ano.
const m = hoje.getMonth() - dataNasc.getMonth();
            // Se o aniversário ainda não chegou, subtrai um ano da idade calculada.
if (m < 0 || (m === 0 && hoje.getDate() < dataNasc.getDate())) {
                // Corrige a idade para baixo porque o aniversário ainda não aconteceu.
idade--;
            }
            // Aplica a regra do projeto que restringe o cadastro a maiores de idade.
if (idade < 18) {
                return { ok: false, motivo: 'Cadastro restrito a maiores de 18 anos (RN05).' };
            }
        }
    }

    // Também procura uma opção explícita de menoridade, caso o formulário possua esse campo.
const campoMenor = f.querySelector('input[name*="menor"], input[id*="menor"]');
    // Se a opção de menor estiver marcada, a validação retorna uma restrição.
if (campoMenor && campoMenor.checked) {
        return { ok: false, motivo: 'Cadastro restrito a maiores de 18 anos (RN05).' };
    }

    return { ok: true };
}

// Guarda temporariamente o registro encontrado durante o login para utilizá-lo na confirmação.
var usuarioEncontradoLogin = null;

// LOGIN: executa a validação das credenciais e procura o cadastro correspondente antes de criar a sessão.
async function validaLogin() {
    // Acessa o formulário pelo atributo name frmlogin definido no HTML.
// Recupera o formulário de login para ler os campos preenchidos.
// Acessa o formulário para obter novamente o e-mail informado.
const f = document.frmlogin;
    // Sem o formulário na página, encerra a função com segurança.
// Sem formulário, encerra a função sem tentar acessar campos inexistentes.
if (!f) return false;

    // Lê o e-mail, remove espaços externos e padroniza em letras minúsculas.
const email = f.txtemail.value.trim().toLowerCase();
    // Lê a senha digitada; não altera os caracteres informados.
// Recupera a senha escolhida para a nova conta.
const senha = f.txtsenha.value;

    // Expressão regular usada para verificar se o e-mail tem uma estrutura básica válida.
// Define o padrão básico aceito para o endereço eletrônico.
const expRegemail = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
    // Se o e-mail não corresponder ao formato esperado, mostra um aviso e interrompe o login.
if (!expRegemail.test(email)) {
        exibirAvisoSite('Preencha o Campo Email ou formato inválido!', '- Login -', () => {
            // Devolve o cursor ao campo de e-mail para facilitar a correção.
f.txtemail.focus();
        });
        return false;
    }

    // Impede a tentativa de login quando a senha está vazia ou contém somente espaços.
if (senha.trim() === '') {
        exibirAvisoSite('Preencha o Campo Senha corretamente!', '- Login -', () => {
            // Coloca o foco novamente no campo de senha.
f.txtsenha.focus();
        });
        return false;
    }

    // Lê os usuários cadastrados no navegador; o segundo argumento define uma lista vazia como alternativa.
// Recupera os clientes já cadastrados no navegador.
// Recupera os registros existentes para acrescentar o novo usuário sem apagar os anteriores.
const usuariosLocais = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.usuarios, []);
    // Prepara uma lista para receber os registros iniciais do arquivo clientes.json.
let clientesJSON = [];
    try {
        // Tenta consultar o arquivo JSON que contém os cadastros iniciais de demonstração.
const respClientes = await fetch('clientes.json');
        // Se a resposta foi bem-sucedida, converte o conteúdo do arquivo em uma lista JavaScript.
if (respClientes.ok) clientesJSON = await respClientes.json();
    } catch {}

    // Garante que os dados locais sejam uma lista antes de combinar as duas fontes de cadastro.
const todosClientes = (Array.isArray(usuariosLocais) ? usuariosLocais : [])
        // Junta os cadastros feitos no navegador com os registros iniciais do JSON.
.concat(Array.isArray(clientesJSON) ? clientesJSON : []);

    // Procura o primeiro registro cujo e-mail e senha correspondam aos valores digitados.
usuarioEncontradoLogin = todosClientes.find((u) =>
        u.email && u.email.trim().toLowerCase() === email && u.senha === senha
    );

    // Se nenhum registro corresponder, informa que as credenciais não foram reconhecidas.
if (!usuarioEncontradoLogin) {
        exibirAvisoSite('E-mail ou senha incorretos! Verifique seus dados ou cadastre-se.', '- Credenciais Inválidas -');
        return false;
    }

    // Quando os dados são encontrados, abre a etapa de conferência antes de confirmar a entrada.
abreModalLogin();
    return false;
}

// Injeta atalhos administrativos (Gerenciar Estoque e Cadastrar Novo Admin) no menu caso o usuário logado seja admin
document.addEventListener('DOMContentLoaded', () => {
    // Busca o menu da conta para adicionar atalhos específicos do administrador.
const navUsuario = document.querySelector('#modalCliente .nav-usuario');
    // Verifica se existe uma sessão ativa no navegador.
const usuarioLogado = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioLogado) === 'true';
    // Recupera o tipo de perfil salvo para distinguir administrador de cliente.
const tipoUsuario = localStorage.getItem(CONFIG_SITE_SR.chaves.tipoUsuario);

    // Só mostra os atalhos administrativos se o menu existir e a sessão pertencer a um administrador.
if (navUsuario && usuarioLogado && tipoUsuario === 'admin') {
        // Evita adicionar o link de estoque mais de uma vez.
if (!navUsuario.querySelector('a[href="estoque.html"]')) {
            // Cria o elemento de link para abrir a página de gerenciamento de estoque.
const linkEstoque = document.createElement('a');
            // Define o destino do link recém-criado.
linkEstoque.href = 'estoque.html';
            // Define o texto que será mostrado no menu.
linkEstoque.textContent = '📦 Gerenciar Estoque';
            // Coloca o atalho no início da navegação do usuário.
navUsuario.prepend(linkEstoque);
        }

        // Confere se o atalho de cadastrar administrador já existe.
if (!navUsuario.querySelector('a[href="cadastroAdmin.html"]')) {
            const linkNovoAdmin = document.createElement('a');
            linkNovoAdmin.href = 'cadastroAdmin.html';
            linkNovoAdmin.textContent = '🛡️ Cadastrar Novo Admin';
            navUsuario.prepend(linkNovoAdmin);
        }
    }
});

// Monta o resumo das credenciais e abre o modal de revisão do login.
function abreModalLogin() {
    const f = document.frmlogin;
    // Interrompe se a página não tiver o formulário esperado.
// Interrompe se o formulário não estiver disponível.
if (!f) return;
    const dados = [
        // Inclui o e-mail no resumo, retirando espaços excedentes.
// Inclui o e-mail informado para que possa ser revisado.
['Email', f.txtemail.value.trim()],
        // Representa a senha com pontos, preservando apenas a quantidade de caracteres.
['Senha', '•'.repeat(f.txtsenha.value.length)]
    ];
    // Envia os itens para a função genérica que monta a lista dentro do modal.
renderizarListaModal('listaDadosLogin', dados);
    // Localiza a janela de conferência de login.
// Busca o modal pelo id declarado no HTML.
const modal = document.getElementById('modalDadosLogin');
    if (modal) modal.classList.add('aberto');
}

// Função reutilizável que cria itens de lista a partir de pares de rótulo e valor.
function renderizarListaModal(idElemento, dados) {
    // Localiza a lista de destino pelo id recebido como parâmetro.
const elemento = document.getElementById(idElemento);
    // Não tenta inserir conteúdo se a lista não existir na página.
if (!elemento) return;
    // Limpa o conteúdo anterior para não duplicar informações ao abrir o modal novamente.
elemento.innerHTML = '';
    // Percorre cada par de dados para criar um item visual.
dados.forEach((item) => {
        // Cria um novo item de lista no HTML.
const li = document.createElement('li');
        // Insere rótulo e valor após escapar o texto para evitar interpretar caracteres como HTML.
li.innerHTML = `<strong>${escaparTextoSiteSR(item[0])}:</strong> ${escaparTextoSiteSR(item[1])}`;
        // Adiciona o item recém-criado à lista visível no modal.
elemento.appendChild(li);
    });
}

// Fecha a janela de conferência do login sem criar uma sessão.
function fechaModalLogin() {
    const modal = document.getElementById('modalDadosLogin');
    if (modal) modal.classList.remove('aberto');
}

// CONFIRMA LOGIN: grava os dados da conta ativa no localStorage e direciona o cliente para a loja.
function confirmaLogin() {
    const f = document.frmlogin;
    // Prioriza o e-mail atual do formulário; se o formulário não estiver disponível, utiliza o registro localizado.
const email = f ? f.txtemail.value.trim().toLowerCase() : ((usuarioEncontradoLogin && usuarioEncontradoLogin.email) || '');
    // Usa o nome completo salvo no cadastro; se não houver, cria uma identificação a partir do e-mail.
const nomeUsuario = (usuarioEncontradoLogin && usuarioEncontradoLogin.nome) ? usuarioEncontradoLogin.nome : email.split('@')[0];

    // Marca a sessão como autenticada para que outras páginas reconheçam o login.
// Já inicia a sessão porque o visitante acabou de criar a própria conta.
localStorage.setItem(CONFIG_SITE_SR.chaves.usuarioLogado, 'true');
    // Salva o e-mail que identifica a conta atualmente conectada.
localStorage.setItem(CONFIG_SITE_SR.chaves.usuarioAtual, email);
    // Salva o nome para personalizar o menu do usuário.
localStorage.setItem(CONFIG_SITE_SR.chaves.usuarioNome, nomeUsuario);
    // Dispara um evento personalizado para avisar outros componentes de que o usuário mudou.
window.dispatchEvent(new CustomEvent('sr:usuario-atualizado'));
    // Identifica a sessão como perfil de cliente.
// Define o tipo de sessão como cliente, não administrador.
localStorage.setItem(CONFIG_SITE_SR.chaves.tipoUsuario, 'cliente');
    // Salva um objeto com os dados básicos do cliente em formato JSON.
localStorage.setItem(CONFIG_SITE_SR.chaves.clienteLogado, JSON.stringify({
        nome: nomeUsuario,
        email,
        cpf: (usuarioEncontradoLogin && usuarioEncontradoLogin.cpf) || '',
        tipo: 'cliente'
    }));

    // Fecha a janela de conferência depois da confirmação.
fechaModalLogin();
    // Limpa os campos de login após registrar a sessão.
if (f) f.reset();

    exibirAvisoSite('Login realizado com sucesso!', '- Bem-vindo -', () => {
        window.location.href = 'index.html';
    });
}

// Reinicia o medidor visual de força da senha quando o formulário é limpo.
function verificaMotivo() {
    // Localiza a parte preenchida da barra que representa a força da senha.
const barraFill = document.querySelector('.forca-senha-barra-fill');
    // Localiza o texto que descreve o nível de força da senha.
const barraTexto = document.querySelector('.forca-senha-texto');
    // Zera visualmente a barra de progresso.
if (barraFill) barraFill.style.width = '0%';
    if (barraTexto) {
        barraTexto.style.color = '#888';
        // Restaura a mensagem inicial do medidor.
barraTexto.textContent = 'Força da senha';
    }
}

// CADASTRO: verifica os dados preenchidos e impede que informações inválidas ou repetidas avancem.
async function validaCadastro() {
    // Localiza o formulário de cadastro pelo nome declarado no HTML.
// Acessa os campos do formulário que foi revisado.
const f = document.frmcadastro;
    if (!f) return false;

    // Lê o nome digitado pelo visitante.
const nome = f.txtnome.value;
    // Expressão regular que verifica nome e sobrenome, com inicial maiúscula e letras acentuadas permitidas.
const expRegnome = /^[A-ZÀ-Ú][a-zà-ú]+(\s+[A-ZÀ-Ú][a-zà-ú]+)+$/i;
    // Se o nome não tiver o formato esperado, apresenta aviso e impede o avanço.
if (!expRegnome.test(nome.trim())) {
        exibirAvisoSite('Preencha o Campo Nome completo (nome e sobrenome)!', '- Cadastro -', () => {
            f.txtnome.focus();
        });
        return false;
    }

    // Lê o endereço de e-mail informado no cadastro.
const email = f.txtemail.value;
    const expRegemail = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
    // Confere o formato do e-mail antes de consultar os cadastros existentes.
if (!expRegemail.test(email.trim())) {
        exibirAvisoSite('Preencha o Campo Email ou formato inválido!', '- Cadastro -', () => {
            f.txtemail.focus();
        });
        return false;
    }

    // Recupera o CPF digitado e remove espaços extras.
const cpf = f.txtcpf.value.trim();
    // Rejeita o campo vazio ou um CPF que não passe pela validação dos dígitos verificadores.
if (cpf === '' || cpfInvalido(cpf)) {
        exibirAvisoSite('CPF inválido! Verifique os números digitados.', '- Cadastro -', () => {
            f.txtcpf.focus();
        });
        return false;
    }

    // Chama a verificação complementar da regra de idade.
const checagemIdade = verificarMaioridadeCadastro(f);
    // Se a verificação de idade falhar, mostra o motivo e encerra o cadastro.
if (!checagemIdade.ok) {
        exibirAvisoSite(checagemIdade.motivo, '- Restrição de Idade (18+) -', () => {
            f.txtcpf.focus();
        });
        return false;
    }

    const senha = f.txtsenha.value;
    // Exige pelo menos oito caracteres, uma letra e um número.
const expRegsenha = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
    // Impede senha vazia ou que não atenda aos critérios mínimos definidos no projeto.
if (senha.trim() === '' || !expRegsenha.test(senha)) {
        exibirAvisoSite('Preencha o Campo Senha corretamente! Ela deve ter no mínimo 8 caracteres, contendo letras e números.', '- Cadastro -', () => {
            f.txtsenha.focus();
        });
        return false;
    }

    // Evita duplicidade também com os cadastros iniciais do clientes.json.
    // O projeto continua 100% front-end: o JSON é apenas a base inicial de demonstração.
    const usuariosLocais = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.usuarios, []);
    // Garante que os registros locais estejam em formato de lista.
// Garante que a estrutura a ser atualizada seja uma lista.
const listaUsuarios = Array.isArray(usuariosLocais) ? usuariosLocais : [];
    // Prepara uma lista separada para os usuários fornecidos inicialmente no arquivo JSON.
let clientesIniciais = [];
    try {
        // Tenta carregar os cadastros iniciais para impedir duplicidade entre o JSON e os novos registros.
const respostaClientes = await fetch('clientes.json');
        // Só processa o conteúdo quando a resposta do arquivo foi bem-sucedida.
if (respostaClientes.ok) {
            // Converte a resposta em dados JavaScript.
const dadosClientes = await respostaClientes.json();
            // Aceita o conteúdo apenas se ele tiver estrutura de lista.
if (Array.isArray(dadosClientes)) clientesIniciais = dadosClientes;
        }
    } catch (erro) {
        // Registra no console a falha de leitura sem interromper a navegação do usuário.
console.warn('Não foi possível consultar clientes.json durante o cadastro.', erro);
    }

    // Padroniza e-mails para comparar sem diferenças de espaços ou letras maiúsculas.
const emailNormalizado = novoEmail => String(novoEmail || '').trim().toLowerCase();
    // Padroniza CPFs removendo pontuação para comparar apenas os números.
const cpfNormalizado = novoCpf => String(novoCpf || '').replace(/\D/g, '');
    // Percorre os cadastros locais e verifica se já existe e-mail ou CPF igual.
const duplicadoLocal = listaUsuarios.some(u =>
        emailNormalizado(u.email) === emailNormalizado(email) ||
        (cpfNormalizado(u.cpf) && cpfNormalizado(u.cpf) === cpfNormalizado(cpf))
    );
    // Faz a mesma verificação na lista inicial que veio do arquivo JSON.
const duplicadoInicial = clientesIniciais.some(u =>
        emailNormalizado(u.email) === emailNormalizado(email) ||
        (cpfNormalizado(u.cpf) && cpfNormalizado(u.cpf) === cpfNormalizado(cpf))
    );

    // Se qualquer uma das duas fontes tiver um registro repetido, bloqueia a criação da conta.
if (duplicadoLocal || duplicadoInicial) {
        exibirAvisoSite('Este e-mail ou CPF já está cadastrado! Tente entrar com sua conta.', '- Cadastro Duplicado -');
        return false;
    }

    // Quando as verificações passam, mostra a tela de revisão antes de gravar os dados.
abreModalCadastro();
    return false;
}

// Prepara o resumo dos dados do novo cliente e abre o modal de conferência.
function abreModalCadastro() {
    const f = document.frmcadastro;
    if (!f) return;
    const dados = [
        // Inclui o nome completo no resumo apresentado ao usuário.
['Nome Completo', f.txtnome.value.trim()],
        ['Email', f.txtemail.value.trim()],
        // Oculta a senha com pontos, sem exibir o conteúdo real no resumo.
['Senha', '•'.repeat(f.txtsenha.value.length)],
        // Inclui o CPF formatado para conferência.
['CPF', f.txtcpf.value.trim()]
    ];
    // Reutiliza a função genérica para montar os itens do modal de cadastro.
renderizarListaModal('listaDadosCadastro', dados);
    // Localiza a janela de revisão dos dados de cadastro.
// Obtém a janela pelo id definido no HTML.
const modal = document.getElementById('modalDadosCadastro');
    if (modal) modal.classList.add('aberto');
}

// Fecha a revisão para permitir que o usuário volte e corrija algum campo.
function fechaModalCadastro() {
    const modal = document.getElementById('modalDadosCadastro');
    if (modal) modal.classList.remove('aberto');
}

// CONFIRMA CADASTRO: cria o objeto do usuário, grava a lista e inicia a sessão da nova conta.
function confirmaCadastro() {
    const f = document.frmcadastro;
    if (!f) return;

    // Agrupa os dados do novo cliente em um objeto com propriedades nome, e-mail, CPF e senha.
const novoUsuario = {
        // Armazena o nome sem espaços excedentes.
nome: f.txtnome.value.trim(),
        // Armazena o e-mail padronizado em letras minúsculas.
email: f.txtemail.value.trim().toLowerCase(),
        // Armazena o CPF digitado.
cpf: f.txtcpf.value.trim(),
        // Armazena a senha escolhida para permitir a autenticação posterior.
senha: f.txtsenha.value
    };

    const usuariosLocais = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.usuarios, []);
    const listaUsuarios = Array.isArray(usuariosLocais) ? usuariosLocais : [];

    // Confere novamente se o e-mail ou CPF já foi gravado, evitando duplicidade na confirmação.
const jaExiste = listaUsuarios.some((u) =>
        (u.email && u.email.toLowerCase() === novoUsuario.email) || (u.cpf && u.cpf === novoUsuario.cpf)
    );

    // Se o cadastro já existir, fecha a revisão e informa o problema.
if (jaExiste) {
        fechaModalCadastro();
        exibirAvisoSite('Este e-mail ou CPF já está cadastrado!', '- Cadastro Duplicado -');
        return;
    }

    // Adiciona o objeto do novo cliente ao final da lista de usuários.
listaUsuarios.push(novoUsuario);
    // Converte toda a lista para JSON e salva no navegador para manter os cadastros entre acessos.
localStorage.setItem(CONFIG_SITE_SR.chaves.usuarios, JSON.stringify(listaUsuarios));
    localStorage.setItem(CONFIG_SITE_SR.chaves.usuarioLogado, 'true');
    // Guarda o e-mail que identifica a conta recém-criada.
localStorage.setItem(CONFIG_SITE_SR.chaves.usuarioAtual, novoUsuario.email);
    // Guarda o nome para personalizar o menu e outras áreas do site.
localStorage.setItem(CONFIG_SITE_SR.chaves.usuarioNome, novoUsuario.nome);
    localStorage.setItem(CONFIG_SITE_SR.chaves.tipoUsuario, 'cliente');
    localStorage.setItem(CONFIG_SITE_SR.chaves.clienteLogado, JSON.stringify({
        nome: novoUsuario.nome,
        email: novoUsuario.email,
        cpf: novoUsuario.cpf,
        tipo: 'cliente'
    }));

    fechaModalCadastro();
    f.reset();

    exibirAvisoSite('Cadastro realizado com sucesso!', '- Bem-vindo à Shadow Realm -', () => {
        window.location.href = 'index.html';
    });
}

// =========================================================
// CARRINHO, CUPONS, FRETE, RETIRADA NA LOJA E CHECKOUT
// =========================================================

// Valida o formato do CEP (8 dígitos) e simula elegibilidade para retirada na loja e prazo de entrega
function validarCepERaioLojaSR(cepBruto) {
    const digitos = String(cepBruto || '').replace(/\D/g, '');
    if (digitos.length !== 8) {
        return { valido: false, mensagem: 'Informe um CEP válido com 8 dígitos.' };
    }
    const prefixo = parseInt(digitos.slice(0, 2), 10);
    // Demonstração acadêmica: CEPs iniciados em 89 são tratados como região elegível.
    // Isso NÃO calcula distância real nem comprova raio de 15 km.
    const elegivelRetirada = prefixo === 89;
    return {
        valido: true,
        cepFormatado: `${digitos.slice(0, 5)}-${digitos.slice(5)}`,
        elegivelRetirada,
        prazoDias: elegivelRetirada ? '2 a 4 dias úteis' : '4 a 8 dias úteis'
    };
}

// Inicialização da lógica da página de carrinho e fluxo de checkout
document.addEventListener('DOMContentLoaded', () => {
    const productsList = document.getElementById('products-list');
    const priceBreakdown = document.querySelector('.price-breakdown');
    const modalTotalValue = document.querySelector('.modal-total-value');
    const addressForm = document.querySelector('.address-column');
    const btnBuy = document.querySelector('.btn-buy');

    const couponInput = document.getElementById('coupon-input');
    const btnCoupon = document.getElementById('btn-coupon');
    const couponMessage = document.getElementById('coupon-message');
    const btncancelar = document.getElementById('btn-cancelar');

    // Estado local do carrinho/checkout
    let descontoCupomPerc = 0;
    let cupomAtivo = '';
    let retiradaNaLojaAtiva = false;

    // Lê os itens atuais do carrinho no localStorage
    function obterCarrinho() {
        const dados = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.carrinho, []);
        return Array.isArray(dados) ? dados : [];
    }

    // Verifica se o cliente já realizou alguma compra anterior ou já usou o cupom de primeira compra (SHADOW26)
    function clienteJaFezCompra() {
        const emailAtual = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim().toLowerCase();
        const clienteObj = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.clienteLogado, {});
        const cpfAtual = String(clienteObj?.cpf || '').replace(/\D/g, '');
        const pedidos = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.pedidos, []);
        const usados = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.cuponsUsados, []);

        const temPedidoAnterior = Array.isArray(pedidos) && pedidos.some((p) => {
            const mesmoEmail = emailAtual && String(p.clienteEmail || '').toLowerCase() === emailAtual;
            const mesmoCpf = cpfAtual && String(p.clienteCpf || '').replace(/\D/g, '') === cpfAtual;
            return (mesmoEmail || mesmoCpf) && !String(p.status || '').toLowerCase().includes('cancel');
        });

        const usouShadow26 = Array.isArray(usados) && usados.some((u) => {
            const mesmoEmail = emailAtual && String(u.email || '').toLowerCase() === emailAtual;
            const mesmoCpf = cpfAtual && String(u.cpf || '').replace(/\D/g, '') === cpfAtual;
            return u.cupom === 'SHADOW26' && (mesmoEmail || mesmoCpf);
        });

        return temPedidoAnterior || usouShadow26;
    }

    // Injeta dinamicamente o campo de CEP e a opção de retirada na loja no formulário de endereço do checkout
    function injetarControlesEntregaNoCheckout() {
        if (!addressForm || document.getElementById('grupo-cep-retirada-sr')) return;

        const containerExtra = document.createElement('div');
        containerExtra.id = 'grupo-cep-retirada-sr';
        containerExtra.style.cssText = 'display:flex; flex-direction:column; gap:8px; margin-top:6px;';
        containerExtra.innerHTML = `
            <div class="form-group">
                <label for="input-cep-sr">CEP</label>
                <input type="text" id="input-cep-sr" maxlength="9" inputmode="numeric" autocomplete="postal-code" placeholder="00000-000" required>
            </div>
            <label style="display:flex; align-items:center; gap:8px; font-size:14px; color:#ffca28; cursor:pointer;">
                <input type="checkbox" id="check-retirada-loja-sr" disabled>
                <span>Consultar retirada na loja (simulação regional)</span>
            </label>
            <small id="status-cep-sr" style="color:#cccccc; font-size:12px; text-align:left;"></small>
        `;

        const btnConfirmarPag = addressForm.querySelector('.btn-confirm-payment');
        if (btnConfirmarPag) {
            addressForm.insertBefore(containerExtra, btnConfirmarPag);
        } else {
            addressForm.appendChild(containerExtra);
        }

        const inputCep = document.getElementById('input-cep-sr');
        const checkRetirada = document.getElementById('check-retirada-loja-sr');
        const statusCep = document.getElementById('status-cep-sr');

        // Aplica máscara no CEP e valida elegibilidade de retirada a cada digitação
        if (inputCep) {
            inputCep.addEventListener('input', (e) => {
                let v = e.target.value.replace(/\D/g, '').slice(0, 8);
                if (v.length > 5) v = `${v.slice(0, 5)}-${v.slice(5)}`;
                e.target.value = v;

                const info = validarCepERaioLojaSR(v);
                if (!info.valido) {
                    retiradaNaLojaAtiva = false;
                    if (checkRetirada) {
                        checkRetirada.checked = false;
                        checkRetirada.disabled = true;
                    }
                    if (statusCep) statusCep.textContent = v.length > 0 ? 'Digite os 8 dígitos do CEP para calcular entrega e retirada.' : '';
                    renderizarCarrinho();
                    return;
                }

                if (checkRetirada) {
                    checkRetirada.disabled = !info.elegivelRetirada;
                    if (!info.elegivelRetirada) {
                        checkRetirada.checked = false;
                        retiradaNaLojaAtiva = false;
                    }
                }

                if (statusCep) {
                    statusCep.textContent = info.elegivelRetirada
                        ? `CEP ${info.cepFormatado}: retirada regional disponível nesta simulação. A distância real deve ser confirmada com a loja • Prazo estimado: ${info.prazoDias}.`
                        : `CEP ${info.cepFormatado}: retirada indisponível nesta simulação • Prazo estimado de entrega: ${info.prazoDias}.`;
                }
                renderizarCarrinho();
            });
        }

        // Alterna obrigatoriedade dos campos de endereço quando o cliente opta por retirada na loja
        if (checkRetirada) {
            const camposEndereco = ['input-rua', 'input-cidade', 'input-estado']
                .map((id) => document.getElementById(id)).filter(Boolean);
            checkRetirada.addEventListener('change', () => {
                retiradaNaLojaAtiva = Boolean(checkRetirada.checked && !checkRetirada.disabled);
                camposEndereco.forEach((campo) => {
                    campo.required = !retiradaNaLojaAtiva;
                    campo.setAttribute('aria-required', String(!retiradaNaLojaAtiva));
                });
                renderizarCarrinho();
            });
        }
    }

    injetarControlesEntregaNoCheckout();

    // Valida se há itens no carrinho e se o usuário está logado ao clicar no botão "Comprar"
    if (btnBuy) {
        btnBuy.onclick = (e) => {
            const carrinho = obterCarrinho();
            if (carrinho.length === 0) {
                e.preventDefault();
                exibirAvisoSite('Seu carrinho está vazio! Adicione produtos antes de prosseguir.', '- Carrinho Vazio -');
                return;
            }
            const estaLogado = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioLogado) === 'true';
            if (!estaLogado) {
                e.preventDefault();
                exibirAvisoSite('Você precisa estar logado para finalizar a compra!', '- Login Necessário -', () => {
                    window.location.href = 'cliente.html';
                });
            }
        };
    }

    // Validação e aplicação de cupom promocional
    if (btnCoupon && couponInput) {
        btnCoupon.onclick = () => {
            const codigoDigitado = couponInput.value.trim().toUpperCase();
            if (!codigoDigitado) {
                exibirMensagemCupom('Digite um cupom.', '#ffaa00');
                return;
            }
            if (cupomAtivo) {
                exibirMensagemCupom(`O cupom ${cupomAtivo} já está aplicado. Cancele-o antes de escolher outro. Só é permitido um cupom por pedido.`, '#ffaa00');
                return;
            }
            const regraCupom = CONFIG_SITE_SR.cupons[codigoDigitado];
            if (!regraCupom) {
                exibirMensagemCupom('Cupom inválido.', '#ff4444');
                return;
            }
            const identidade = srIdentidadeAtualCupom();
            if (!identidade.email || localStorage.getItem('usuarioLogado') !== 'true') {
                exibirMensagemCupom('Entre na sua conta para validar e resgatar um cupom.', '#ff4444');
                return;
            }
            if (srCupomJaUtilizadoPelaConta(codigoDigitado)) {
                exibirMensagemCupom(`O cupom ${codigoDigitado} já foi utilizado nesta conta e não pode ser resgatado novamente.`, '#ff4444');
                return;
            }
            if (regraCupom.exclusivoVip && !window.srUsuarioVipAtual()) {
                exibirMensagemCupom('SHADOW50 é exclusivo da conta cadastrada no Clube VIP. Entre com o e-mail usado no cadastro VIP.', '#ff4444');
                return;
            }
            if (regraCupom.apenasPrimeiraCompra && clienteJaFezCompra()) {
                exibirMensagemCupom('Cupom SHADOW26 é exclusivo para a primeira compra desta conta.', '#ff4444');
                return;
            }
            descontoCupomPerc = regraCupom.desconto;
            cupomAtivo = codigoDigitado;
            exibirMensagemCupom(`Cupom ${codigoDigitado} aplicado! (-${Math.round(descontoCupomPerc * 100)}%). Não é possível acumular outro cupom.`, '#00ff88');
            renderizarCarrinho();
        };
    }

    // Cancelamento do cupom atualmente aplicado
    if (btncancelar) {
        btncancelar.onclick = () => {
            if (descontoCupomPerc === 0 && cupomAtivo === '') {
                exibirMensagemCupom('Nenhum cupom aplicado no momento.', '#ffaa00');
                return;
            }
            descontoCupomPerc = 0;
            cupomAtivo = '';
            if (couponInput) couponInput.value = '';
            exibirMensagemCupom('Cupom cancelado.', '#ffaa00');
            renderizarCarrinho();
        };
    }

    // Exibe feedback visual abaixo do campo de cupom
    function exibirMensagemCupom(texto, cor) {
        if (couponMessage) {
            couponMessage.textContent = texto;
            couponMessage.style.color = cor;
        }
    }

    // Calcula todos os valores financeiros do carrinho: subtotal, desconto por volume, cupom, vale-presente, Shadow Points, Shadow Coins, frete e total final
    function calcularTotaisCarrinho(itens) {
        const totalUnidades = itens.reduce((acc, item) => acc + Math.max(0, Number(item.quantidade) || 0), 0);
        const subtotalBruto = itens.reduce((acc, item) => {
            const preco = Math.max(0, Number(item.preco) || 0);
            const quantidade = Math.max(0, Number(item.quantidade) || 0);
            return acc + (preco * quantidade);
        }, 0);

        const descontoVolume = totalUnidades >= CONFIG_SITE_SR.minItensDescontoVolume
            ? subtotalBruto * CONFIG_SITE_SR.descontoVolumePercentual
            : 0;
        const subtotalAposVolume = Math.max(0, subtotalBruto - descontoVolume);
        const valorDescontoCupom = subtotalAposVolume * descontoCupomPerc;
        const subtotalLiquido = Math.max(0, subtotalAposVolume - valorDescontoCupom);

        // Frete grátis considera o subtotal bruto dos produtos, antes dos descontos, conforme a barra de progresso.
        const frete = subtotalBruto === 0
            ? 0
            : (retiradaNaLojaAtiva || subtotalBruto >= CONFIG_SITE_SR.limiteFreteGratis ? 0 : CONFIG_SITE_SR.valorFretePadrao);

        let restanteParaDescontos = subtotalLiquido;
        let descontoValePresente = 0;
        let valePresenteAplicado = null;
        try {
            valePresenteAplicado = JSON.parse(localStorage.getItem('sr_ext_gift_aplicado') || 'null');
        } catch { valePresenteAplicado = null; }
        if (valePresenteAplicado && valePresenteAplicado.codigo) {
            descontoValePresente = Math.min(restanteParaDescontos, Math.max(0, Number(valePresenteAplicado.valor) || 0));
            restanteParaDescontos -= descontoValePresente;
        }

        const pontosResgateAtivo = localStorage.getItem('sr_nf_cupom_resgate_ativo') === 'true';
        const saldoVoucherPontos = Math.max(0, Number(localStorage.getItem('sr_nf_cupom_resgate_valor')) || 30);
        const descontoShadowPoints = pontosResgateAtivo ? Math.min(restanteParaDescontos, saldoVoucherPontos) : 0;
        restanteParaDescontos -= descontoShadowPoints;

        // Cada Shadow Coin vale R$ 0,10. O resgate só é consumido depois do pedido ser salvo.
        const saldoCoins = Math.max(0, Math.floor(Number(localStorage.getItem('sr_mkt_shadow_coins')) || 0));
        const aplicarCoins = localStorage.getItem('sr_mkt_coins_aplicar') === 'true';
        const maxCoinsPorCompra = Math.floor((restanteParaDescontos + 0.000001) * 10);
        const coinsUtilizadas = aplicarCoins ? Math.min(saldoCoins, maxCoinsPorCompra) : 0;
        const descontoShadowCoins = Number((coinsUtilizadas * 0.10).toFixed(2));
        const totalFinal = Number(Math.max(0, restanteParaDescontos - descontoShadowCoins + frete).toFixed(2));

        return {
            totalUnidades,
            subtotal: Number(subtotalBruto.toFixed(2)),
            descontoVolume: Number(descontoVolume.toFixed(2)),
            valorDesconto: Number(valorDescontoCupom.toFixed(2)),
            subtotalComDesconto: Number(subtotalLiquido.toFixed(2)),
            descontoValePresente: Number(descontoValePresente.toFixed(2)),
            valePresenteCodigo: valePresenteAplicado?.codigo || null,
            descontoShadowPoints: Number(descontoShadowPoints.toFixed(2)),
            descontoShadowCoins,
            coinsUtilizadas,
            frete,
            totalFinal
        };
    }

    // Consulta o estoque disponível de um produto pelo módulo de estoque ou diretamente no localStorage
    function obterEstoqueCarrinho(nomeProduto) {
        if (typeof window.obterEstoque === 'function') {
            return window.obterEstoque(nomeProduto);
        }
        const est = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.estoque, null);
        if (est && est[nomeProduto] !== undefined) {
            return Number(est[nomeProduto]);
        }
        return 0;
    }

    // Renderiza a lista de produtos do carrinho, ajusta o botão principal e atualiza o resumo financeiro
    function renderizarCarrinho() {
        const carrinho = obterCarrinho();
        const botaoComprar = document.querySelector('.btn-buy');
        if (botaoComprar) {
            if (carrinho.length === 0) {
                botaoComprar.href = 'produtos.html';
                botaoComprar.textContent = 'Explorar produtos';
                botaoComprar.setAttribute('aria-label', 'Carrinho vazio. Explorar produtos da loja');
            } else {
                botaoComprar.href = '#tela-pagamento';
                botaoComprar.textContent = 'Comprar';
                botaoComprar.removeAttribute('aria-label');
            }
        }

        if (productsList && typeof window.reRenderizarCarrinhoSemReload !== 'function') {
            if (carrinho.length === 0) {
                productsList.innerHTML = '<p class="empty-cart-msg" style="color: #ffffff; text-align: center;">Seu carrinho está vazio. <a href="produtos.html" style="color:#ffca28; text-decoration:underline;">Ir para a vitrine</a></p>';
            } else {
                productsList.innerHTML = '';

                carrinho.forEach((item, index) => {
                    const disponivel = obterEstoqueCarrinho(item.nome);
                    const atingiuLimite = item.quantidade >= disponivel;

                    const card = document.createElement('article');
                    card.className = 'product-card';
                    card.innerHTML = `
                        <div class="product-thumb">
                            <img src="${escaparTextoSiteSR(item.imagem || 'imagens/logo.png')}" alt="${escaparTextoSiteSR(item.nome)}">
                        </div>
                        <div style="flex:1; margin-left: 20px;">
                            <h3 class="product-name" style="margin-left:0;">${escaparTextoSiteSR(item.nome)}</h3>
                            <small style="color:#ffca28;">R$ ${formatarBRLSiteSR(item.preco * item.quantidade)}</small>
                            <small style="display:block; margin-top:4px; font-size:12px; color:${atingiuLimite ? '#ff4d4d' : '#aaa'};">
                                Disponível em estoque: ${disponivel} un.
                            </small>
                        </div>
                        <div class="quantity-controls">
                            <button type="button" class="btn-plus" onclick="alterarQuantidade(${index}, 1)"
                                ${atingiuLimite ? 'disabled style="opacity:0.35; cursor:not-allowed;" title="Limite máximo de estoque atingido"' : ''}>+</button>
                            <span class="qty-value">${item.quantidade}</span>
                            <button type="button" class="btn-minus" onclick="alterarQuantidade(${index}, -1)">-</button>
                        </div>
                        <button type="button" class="btn-remove" onclick="removerProduto(${index})" title="Remover item" aria-label="Remover ${escaparTextoSiteSR(item.nome)}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    `;
                    productsList.appendChild(card);
                });
            }
        }

        atualizarResumo(carrinho);
        window.dispatchEvent(new CustomEvent('sr:carrinho-atualizado'));
    }

    // Incrementa ou decrementa a quantidade de um item no carrinho respeitando o estoque disponível
    if (typeof window.alterarQuantidade !== 'function') {
        window.alterarQuantidade = function (index, delta) {
            const carrinho = obterCarrinho();
            if (!carrinho[index]) return;

            if (delta > 0) {
                const disponivel = obterEstoqueCarrinho(carrinho[index].nome);
                if (carrinho[index].quantidade + delta > disponivel) {
                    exibirAvisoSite(`Limite de estoque atingido! Temos apenas <strong>${disponivel}</strong> unidade(s) de <strong>${escaparTextoSiteSR(carrinho[index].nome)}</strong>.`, '- Estoque Máximo -', null, true);
                    renderizarCarrinho();
                    return;
                }
            }

            carrinho[index].quantidade += delta;
            if (carrinho[index].quantidade <= 0) {
                carrinho.splice(index, 1);
            }

            localStorage.setItem(CONFIG_SITE_SR.chaves.carrinho, JSON.stringify(carrinho));
            renderizarCarrinho();
            if (typeof atualizarBadgeCarrinho === 'function') atualizarBadgeCarrinho();
        };
    }

    // Remove completamente um item do carrinho pelo seu índice
    if (typeof window.removerProduto !== 'function') {
        window.removerProduto = function (index) {
            const carrinho = obterCarrinho();
            carrinho.splice(index, 1);
            localStorage.setItem(CONFIG_SITE_SR.chaves.carrinho, JSON.stringify(carrinho));
            renderizarCarrinho();
            if (typeof atualizarBadgeCarrinho === 'function') atualizarBadgeCarrinho();
        };
    }

    // Atualiza o detalhamento de preços, descontos, frete grátis e valor total no resumo lateral e no modal de pagamento
    function atualizarResumo(itens) {
        if (!priceBreakdown) return;

        const {
            totalUnidades,
            subtotal,
            descontoVolume,
            valorDesconto,
            subtotalComDesconto,
            descontoValePresente,
            valePresenteCodigo,
            descontoShadowPoints,
            descontoShadowCoins,
            coinsUtilizadas,
            frete,
            totalFinal
        } = calcularTotaisCarrinho(itens);

        let breakdownHTML = '';

        if (itens.length === 0) {
            breakdownHTML = '<p class="price-item">R$ 0,00</p>';
        } else {
            itens.forEach((item, index) => {
                const mathPrefix = index === 0 ? '' : '+ ';
                const itemSub = item.preco * item.quantidade;
                breakdownHTML += `<p class="price-item">${mathPrefix}R$ ${formatarBRLSiteSR(itemSub)}</p>`;
            });
        }

        if (descontoVolume > 0) {
            breakdownHTML += `<p class="price-item" style="color: #ffca28;">- Desconto Volume (${totalUnidades} itens): R$ ${formatarBRLSiteSR(descontoVolume)}</p>`;
        }

        if (descontoCupomPerc > 0 && subtotal > 0) {
            breakdownHTML += `<p class="price-item" style="color: #00ff88;">- Desconto (${Math.round(descontoCupomPerc * 100)}%): R$ ${formatarBRLSiteSR(valorDesconto)}</p>`;
        }

        if (descontoValePresente > 0) {
            breakdownHTML += `<p class="price-item" style="color: #00e676;">- Vale-presente ${escaparTextoSiteSR(valePresenteCodigo || '')}: R$ ${formatarBRLSiteSR(descontoValePresente)}</p>`;
        }
        if (descontoShadowPoints > 0) {
            breakdownHTML += `<p class="price-item" style="color: #00e676;">- Shadow Points resgatados (300 pts = R$ 30,00): R$ ${formatarBRLSiteSR(descontoShadowPoints)}</p>`;
        }
        if (descontoShadowCoins > 0) {
            breakdownHTML += `<p class="price-item" style="color: #ffca28;">- Shadow Coins (${coinsUtilizadas}): R$ ${formatarBRLSiteSR(descontoShadowCoins)}</p>`;
        }

        if (itens.length > 0) {
            if (retiradaNaLojaAtiva) {
                breakdownHTML += `<p class="price-item" style="color: #00e676;">Retirada na Loja: GRÁTIS (R$ 0,00)</p>`;
            } else if (frete === 0) {
                breakdownHTML += `<p class="price-item" style="color: #00e676;">Frete: GRÁTIS (R$ 0,00)</p>`;
            } else {
                breakdownHTML += `<p class="price-item" style="color: #ffca28;">Frete: + R$ ${formatarBRLSiteSR(CONFIG_SITE_SR.valorFretePadrao)}</p>`;
            }
        }

        breakdownHTML += `<hr class="summary-divider">`;
        breakdownHTML += `<p class="total-final">Valor Total: <span>R$ ${formatarBRLSiteSR(totalFinal)}</span></p>`;

        priceBreakdown.innerHTML = breakdownHTML;
        let avisoPontos = document.getElementById('sr-points-resgate-notice');
        const pontosAtivos = localStorage.getItem('sr_nf_cupom_resgate_ativo') === 'true';
        if (pontosAtivos && descontoShadowPoints > 0) {
            if (!avisoPontos) {
                avisoPontos = document.createElement('p');
                avisoPontos.id = 'sr-points-resgate-notice';
                avisoPontos.style.cssText = 'margin:8px 0;padding:8px 10px;border:1px solid #00a85a;border-radius:8px;color:#00e676;font-size:12px;';
                priceBreakdown.parentNode.insertBefore(avisoPontos, priceBreakdown);
            }
            avisoPontos.textContent = `🎁 Resgate aplicado: ${descontoShadowPoints >= 29.995 ? '300 Shadow Points' : 'Shadow Points'} = R$ ${formatarBRLSiteSR(descontoShadowPoints)} de desconto. Veja a linha discriminada abaixo.`;
        } else if (avisoPontos) avisoPontos.remove();

        if (modalTotalValue) {
            modalTotalValue.textContent = `Valor Total: R$ ${formatarBRLSiteSR(totalFinal)}`;
        }

        // Atualiza a mensagem dinâmica de progresso para Frete Grátis
        const avisoFrete = document.getElementById('aviso-frete-gratis');
        if (avisoFrete) {
            if (subtotal === 0) {
                avisoFrete.style.display = 'none';
            } else if (retiradaNaLojaAtiva) {
                avisoFrete.style.display = 'block';
                avisoFrete.style.color = '#00e676';
                avisoFrete.innerHTML = '🏬 Retirada na Loja selecionada — <strong>Frete Grátis</strong>!';
            } else if (subtotal >= CONFIG_SITE_SR.limiteFreteGratis) {
                avisoFrete.style.display = 'block';
                avisoFrete.style.color = '#00e676';
                avisoFrete.innerHTML = `🚚 Parabéns! Você ganhou <strong>Frete Grátis</strong> em compras a partir de R$ ${formatarBRLSiteSR(CONFIG_SITE_SR.limiteFreteGratis)}!`;
            } else {
                const falta = formatarBRLSiteSR(CONFIG_SITE_SR.limiteFreteGratis - subtotal);
                avisoFrete.style.display = 'block';
                avisoFrete.style.color = '#ffca28';
                avisoFrete.innerHTML = `🚚 Adicione mais <strong>R$ ${falta}</strong> para ganhar Frete Grátis!`;
            }
        }
    }

    // Outros módulos podem solicitar a atualização, mas não recalculam nem sobrescrevem o resumo.
    window.srAtualizarResumoCarrinho = function () {
        atualizarResumo(obterCarrinho());
    };
    window.srObterResumoCarrinho = function () {
        return calcularTotaisCarrinho(obterCarrinho());
    };


    // Cria e exibe um modal demonstrativo de pagamento via Pix (com QR Code fictício e botão de copiar chave)
    function abrirModalPixDemonstrativo(total, aoConfirmar) {
        let dlg = document.getElementById('sr-pix-demo-dialog');
        if (!dlg) {
            dlg = document.createElement('dialog');
            dlg.id = 'sr-pix-demo-dialog';
            dlg.style.cssText = 'max-width:480px;width:calc(100% - 28px);border:1px solid #C62828;border-radius:18px;background:#202020;color:#fff;padding:22px;box-shadow:0 16px 48px #000;';
            dlg.innerHTML = `
                <h2 style="margin:0 0 8px;color:#fff;text-align:center;">Pagamento via Pix (demonstração)</h2>
                <p style="font-size:13px;color:#ffca28;text-align:center;">Este QR Code e esta chave são fictícios. Não faça uma transferência real.</p>
                <div class="sr-pix-demo-qr" aria-label="QR Code fictício de demonstração" role="img"></div>
                <p style="text-align:center;font-size:13px;">Valor demonstrativo: <strong id="sr-pix-demo-total" style="color:#00e676;"></strong></p>
                <label for="sr-pix-demo-chave" style="display:block;font-size:12px;color:#ccc;margin:12px 0 5px;">Chave Pix fictícia para copiar</label>
                <div style="display:flex;gap:6px;">
                    <input id="sr-pix-demo-chave" value="shadowrealm-demo@pix.local" readonly style="flex:1;min-width:0;padding:9px;border:1px solid #C62828;border-radius:8px;background:#111;color:#fff;">
                    <button type="button" id="sr-pix-demo-copy" style="padding:8px 12px;border-radius:8px;background:#333;color:#fff;border:1px solid #777;">Copiar</button>
                </div>
                <p style="font-size:11px;color:#aaa;margin:10px 0;">Nenhum pagamento real será processado. Ao confirmar, o pedido será registrado apenas para fins acadêmicos.</p>
                <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px;">
                    <button type="button" id="sr-pix-demo-cancel" style="padding:10px 16px;border-radius:20px;background:transparent;color:#fff;border:1px solid #C62828;">Voltar</button>
                    <button type="button" id="sr-pix-demo-confirm" style="padding:10px 16px;border-radius:20px;background:#C62828;color:#fff;border:0;font-weight:bold;">Confirmar pagamento (simulação)</button>
                </div>`;
            const style = document.createElement('style');
            style.id = 'sr-pix-demo-style';
            style.textContent = `#sr-pix-demo-dialog::backdrop{background:rgba(0,0,0,.78)}.sr-pix-demo-qr{width:190px;height:190px;margin:14px auto;background-color:#fff;background-image:repeating-conic-gradient(#111 0% 25%,#fff 0% 50%);background-size:14px 14px;position:relative;border:10px solid #fff;border-radius:4px}.sr-pix-demo-qr:before,.sr-pix-demo-qr:after{content:'';position:absolute;width:42px;height:42px;background:repeating-linear-gradient(45deg,#111 0 5px,#fff 5px 10px);border:6px solid #fff;outline:4px solid #111}.sr-pix-demo-qr:before{left:3px;top:3px}.sr-pix-demo-qr:after{right:3px;bottom:3px}`;
            document.head.appendChild(style);
            document.body.appendChild(dlg);
            dlg.querySelector('#sr-pix-demo-copy').addEventListener('click', async () => {
                const inp = dlg.querySelector('#sr-pix-demo-chave');
                try { await navigator.clipboard.writeText(inp.value); } catch { inp.select(); try { document.execCommand('copy'); } catch {} }
                dlg.querySelector('#sr-pix-demo-copy').textContent = 'Copiado';
            });
            dlg.querySelector('#sr-pix-demo-cancel').addEventListener('click', () => dlg.close());
        }
        dlg.querySelector('#sr-pix-demo-total').textContent = `R$ ${formatarBRLSiteSR(total)}`;
        const btn = dlg.querySelector('#sr-pix-demo-confirm');
        btn.onclick = () => { dlg.close(); aoConfirmar(); };
        if (!dlg.open) dlg.showModal();
    }

    // Processamento da confirmação do pedido (submit do formulário de endereço/pagamento)
    if (addressForm) {
        addressForm.onsubmit = async (e) => {
            e.preventDefault();

            // Evita pedidos duplicados enquanto o catálogo atualizado é carregado.
            if (addressForm.dataset.srProcessandoCheckout === 'true') return;
            addressForm.dataset.srProcessandoCheckout = 'true';

            try {
                // Sincroniza preços do carrinho com o catálogo antes de fechar o pedido
                if (typeof window.srSincronizarCarrinhoComCatalogoSR === 'function') {
                    await window.srSincronizarCarrinhoComCatalogoSR();
                }
                if (typeof window.srAtualizarResumoCarrinho === 'function') {
                    window.srAtualizarResumoCarrinho();
                }

            const carrinho = obterCarrinho();
            if (carrinho.length === 0) {
                exibirAvisoSite('Seu carrinho está vazio!', '- Carrinho Vazio -');
                return;
            }

            // Verifica autenticação do usuário
            const estaLogado = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioLogado) === 'true';
            const usuarioAtual = (localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim().toLowerCase();
            if (!estaLogado || !usuarioAtual) {
                exibirAvisoSite('Faça login para confirmar seu pedido!', '- Login Necessário -', () => {
                    window.location.href = 'cliente.html';
                });
                return;
            }

            // Valida CEP e endereço (obrigatório quando não for retirada na loja)
            const rua = document.getElementById('input-rua')?.value.trim() || '';
            const cidade = document.getElementById('input-cidade')?.value.trim() || '';
            const estado = document.getElementById('input-estado')?.value.trim().toUpperCase() || '';
            const cepDigitado = document.getElementById('input-cep-sr')?.value.trim() || '';
            const cepInfo = validarCepERaioLojaSR(cepDigitado);
            if (!cepInfo.valido) {
                exibirAvisoSite('Informe um CEP válido com 8 dígitos para calcular a entrega.', '- CEP Inválido -');
                document.getElementById('input-cep-sr')?.focus();
                return;
            }
            if (!retiradaNaLojaAtiva && (!rua || !cidade || !estado || estado.length !== 2)) {
                exibirAvisoSite('Preencha rua, cidade e UF (duas letras) para receber o pedido.', '- Endereço Incompleto -');
                return;
            }

            // Identifica o método de pagamento selecionado e valida cartão cadastrado quando aplicável
            const metodoRadio = document.querySelector('input[name="payment-group"]:checked');
            const metodo = metodoRadio ? metodoRadio.value : 'pix';
            const cartoesSalvos = lerCartoesUsuario();

            let descricaoPagamento = 'Pix';
            if (metodo === 'debito' || metodo === 'parcelado') {
                if (cartoesSalvos.length === 0) {
                    exibirAvisoSite('Você não possui cartão cadastrado! Cadastre um cartão ou selecione Pix.', '- Cartão Necessário -');
                    return;
                }
                const selectCartao = document.getElementById('select-cartao-uso');
                const idx = selectCartao ? parseInt(selectCartao.value, 10) : 0;
                const cartaoEscolhido = cartoesSalvos[idx] || cartoesSalvos[0];
                const labelTipo = metodo === 'debito' ? 'Débito' : 'Crédito em até 12x sem juros';
                descricaoPagamento = `${labelTipo} (${cartaoEscolhido.numeroMascarado})`;
            }

            // Se for Pix, exibe primeiro o modal demonstrativo antes de concluir o pedido
            const calculoFinal = calcularTotaisCarrinho(carrinho);
            if (metodo === 'pix' && window.__SR_PIX_CONFIRMADO__ !== true) {
                abrirModalPixDemonstrativo(calculoFinal.totalFinal, () => {
                    window.__SR_PIX_CONFIRMADO__ = true;
                    if (addressForm.requestSubmit) addressForm.requestSubmit();
                    else addressForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
                });
                return;
            }
            if (metodo === 'pix') window.__SR_PIX_CONFIRMADO__ = false;
            const {
                totalFinal, descontoShadowCoins, coinsUtilizadas,
                descontoValePresente, valePresenteCodigo, descontoShadowPoints
            } = calculoFinal;

            // Dá baixa no estoque dos produtos comprados
            if (typeof window.darBaixaNoEstoque === 'function') {
                const resultadoEstoque = window.darBaixaNoEstoque(carrinho);
                if (!resultadoEstoque.sucesso) {
                    exibirAvisoSite(resultadoEstoque.mensagem, '- Estoque Insuficiente -');
                    return;
                }
            }

            // Monta e registra o novo pedido na lista de pedidos do localStorage
            const clienteObj = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.clienteLogado, {});
            const cpfAtual = String(clienteObj?.cpf || '').replace(/\D/g, '');
            const pedidosSalvos = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.pedidos, []);
            const pedidos = Array.isArray(pedidosSalvos) ? pedidosSalvos : [];
            const proximoNumero = pedidos.length > 0
                ? Math.max(...pedidos.map((p) => Number(p.numeroPedido) || 1000)) + 1
                : 1001;

            pedidos.push({
                numeroPedido: proximoNumero,
                clienteEmail: usuarioAtual,
                clienteCpf: cpfAtual,
                data: new Date().toLocaleDateString('pt-BR'),
                timestamp: Date.now(),
                status: retiradaNaLojaAtiva ? 'Pronto para Retirada na Loja' : 'Pedido Confirmado',
                etapaRastreio: retiradaNaLojaAtiva ? 4 : 0,
                estoqueDevolvido: false,
                modalidadeEntrega: retiradaNaLojaAtiva ? 'Retirada na Loja (elegibilidade simulada por CEP)' : 'Entrega Padrão',
                cep: cepInfo.cepFormatado,
                cartaoUsado: descricaoPagamento,
                enderecoEntrega: retiradaNaLojaAtiva ? 'Retirada na loja física' : `${rua} - ${cidade}/${estado}`,
                cupom: cupomAtivo || null,
                descontoValePresente,
                valePresenteCodigo,
                descontoShadowPoints,
                descontoShadowCoins,
                shadowCoinsUtilizadas: coinsUtilizadas,
                total: Number(totalFinal.toFixed(2)),
                itens: carrinho
            });

            // Anexa informações de embalagem/mensagem de presente ao pedido, caso o modo presente esteja ativo
            const pedidoRecemCriado = pedidos[pedidos.length - 1];
            try {
                const presente = JSON.parse(localStorage.getItem('sr_nf_modo_presente') || 'null');
                if (presente && presente.ativo) {
                    pedidoRecemCriado.presenteInfo = `Presente (${presente.embalagem || 'Embalagem especial'})${presente.mensagem ? ': ' + presente.mensagem : ''}`;
                    localStorage.removeItem('sr_nf_modo_presente');
                }
            } catch {}

            // Abate o saldo utilizado do vale-presente, se aplicável
            if (valePresenteCodigo) {
                try {
                    const cards = JSON.parse(localStorage.getItem('sr_ext_gift_cards') || '[]');
                    const cardUsado = Array.isArray(cards) ? cards.find((card) => card.codigo === valePresenteCodigo) : null;
                    if (cardUsado) {
                        const saldoGiftRestante = Math.max(0, (Number(cardUsado.valor) || 0) - descontoValePresente);
                        cardUsado.valor = Number(saldoGiftRestante.toFixed(2));
                        cardUsado.usado = saldoGiftRestante < 0.005;
                        cardUsado.usadoEm = new Date().toLocaleDateString('pt-BR');
                        localStorage.setItem('sr_ext_gift_cards', JSON.stringify(cards));
                    }
                    localStorage.removeItem('sr_ext_gift_aplicado');
                } catch {}
            }
            // Abate ou consome o voucher de Shadow Points utilizado
            if (descontoShadowPoints > 0) {
                const pontosRestantes = Math.max(0, Number(localStorage.getItem('sr_nf_cupom_resgate_valor')) || 30) - descontoShadowPoints;
                if (pontosRestantes < 0.005) {
                    localStorage.setItem('sr_nf_cupom_resgate_ativo', 'false');
                    localStorage.removeItem('sr_nf_cupom_resgate_valor');
                } else {
                    localStorage.setItem('sr_nf_cupom_resgate_valor', pontosRestantes.toFixed(2));
                    localStorage.setItem('sr_nf_cupom_resgate_ativo', 'true');
                }
            }

            // Registra o cupom como utilizado pela conta atual
            if (cupomAtivo) {
                const usados = lerJsonSeguroSR(CONFIG_SITE_SR.chaves.cuponsUsados, []);
                const listaUsados = Array.isArray(usados) ? usados : [];
                if (!listaUsados.some((r) => r.cupom === cupomAtivo && String(r.email || '').toLowerCase() === usuarioAtual)) {
                    listaUsados.push({ cupom: cupomAtivo, email: usuarioAtual, cpf: cpfAtual, data: new Date().toLocaleDateString('pt-BR'), pedido: proximoNumero });
                    localStorage.setItem(CONFIG_SITE_SR.chaves.cuponsUsados, JSON.stringify(listaUsados));
                }
            }

            // Debita as Shadow Coins utilizadas, salva os pedidos e limpa o carrinho
            if (coinsUtilizadas > 0) {
                const saldoAtual = Math.max(0, Math.floor(Number(localStorage.getItem('sr_mkt_shadow_coins')) || 0));
                localStorage.setItem('sr_mkt_shadow_coins', String(Math.max(0, saldoAtual - coinsUtilizadas)));
            }
            localStorage.setItem('sr_mkt_coins_aplicar', 'false');
            localStorage.setItem(CONFIG_SITE_SR.chaves.pedidos, JSON.stringify(pedidos));
            localStorage.removeItem(CONFIG_SITE_SR.chaves.carrinho);

            // Gera notificação de confirmação do pedido
            window.adicionarNotificacaoSR(
                `Pedido #${proximoNumero} confirmado`,
                `Seu pedido no valor de R$ ${formatarBRLSiteSR(totalFinal)} foi registrado com sucesso.`,
                'pedido'
            );

            exibirAvisoSite(
                `Pagamento confirmado com sucesso! Pedido <strong>#${proximoNumero}</strong> registrado.`,
                '- Pedido Confirmado -',
                () => {
                    window.location.href = 'pedidos.html';
                },
                true
            );
            } finally {
                addressForm.dataset.srProcessandoCheckout = 'false';
            }
        };
    }

    // Renderização inicial do carrinho (e re-renderização após o estoque carregar, se houver promessa pendente)
    renderizarCarrinho();
    if (window.promessaEstoqueSR) {
        window.promessaEstoqueSR.then(() => renderizarCarrinho());
    }
});

// =========================================================
// CADASTRO E GERENCIAMENTO DE CARTÕES
// =========================================================

// Referências aos elementos do formulário e modal de confirmação de cartão
const inputNumero = document.getElementById('numero');
const inputTitular = document.getElementById('titular');
const inputValidade = document.getElementById('validade');
const inputCvv = document.getElementById('cvv');
const inputEndereco = document.getElementById('endereco');
const form = document.getElementById('formCartao');

const modal = document.getElementById('modalDados');
const btnCorrigir = document.getElementById('btnCorrigir');
const btnConfirmar = document.getElementById('btnConfirmar');
const resNumero = document.getElementById('resNumero');
const resTitular = document.getElementById('resTitular');
const resValidade = document.getElementById('resValidade');
const resCvv = document.getElementById('resCvv');
const resEndereco = document.getElementById('resEndereco');

// Máscara para número do cartão em blocos de 4 dígitos (0000 0000 0000 0000)
if (inputNumero) {
    inputNumero.addEventListener('input', (e) => {
        const valor = e.target.value.replace(/\D/g, '').substring(0, 16);
        e.target.value = valor.replace(/(\d{4})(?=\d)/g, '$1 ');
    });
}

// Converte automaticamente o nome do titular para letras maiúsculas
if (inputTitular) {
    inputTitular.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase();
    });
}

// Máscara para validade do cartão no formato MM/AA
if (inputValidade) {
    inputValidade.addEventListener('input', (e) => {
        const valor = e.target.value.replace(/\D/g, '').substring(0, 4);
        if (valor.length >= 3) {
            e.target.value = valor.slice(0, 2) + '/' + valor.slice(2);
        } else {
            e.target.value = valor;
        }
    });
}

// Restringe o CVV a no máximo 3 dígitos numéricos
if (inputCvv) {
    inputCvv.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
    });
}

// Valida o campo de validade do cartão, conferindo formato e se a data ainda está dentro do prazo.
function validarValidadeCartao(validade) {
    if (!/^\d{2}\/\d{2}$/.test(validade)) return false;

    const [mesStr, anoStr] = validade.split('/');
    const mes = parseInt(mesStr, 10);
    const ano = 2000 + parseInt(anoStr, 10);

    if (mes < 1 || mes > 12) return false;

    const hoje = new Date();
    const anoAtual = hoje.getFullYear();
    const mesAtual = hoje.getMonth() + 1;

    if (ano < anoAtual || (ano === anoAtual && mes < mesAtual)) {
        return false;
    }
    return true;
}

// Atualiza a área visual de cartões usando somente os registros da conta conectada.
function renderizarCartoesSalvos() {
    // Localiza o contêiner HTML onde os cartões serão desenhados.
const container = document.getElementById('listaCartoesSalvos');
    if (!container) return;

    const estaLogado = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioLogado) === 'true' &&
        Boolean((localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim());
    if (!estaLogado) {
        container.innerHTML = '<p style="color:#ffca28;font-size:16px;">Entre na sua conta para visualizar e gerenciar seus cartões. <a href="cliente.html" style="color:#fff;text-decoration:underline;">Fazer login</a></p>';
        return;
    }

    // Carrega os cartões associados à conta conectada para montar a visualização.
const cartoes = lerCartoesUsuario();

    if (cartoes.length === 0) {
        container.innerHTML = '<p style="color: #aaa; font-size: 18px;">Nenhum cartão cadastrado ainda.</p>';
        return;
    }

    // Limpa os cartões exibidos anteriormente para desenhar a lista atual sem duplicações.
container.innerHTML = '';
    // Percorre a lista e cria um cartão visual para cada registro salvo.
cartoes.forEach((cartao, index) => {
        const tipo = index === 0 ? 'Cartão Principal' : 'Cartão Secundário';
        const botaoPrincipal = index === 1
            ? `<button type="button" class="btn-secundario-cartao" onclick="definirCartaoPrincipal(${index})">Tornar Principal</button>`
            : '';

        const div = document.createElement('div');
        div.className = 'card-cartao-salvo';
        div.innerHTML = `
            <span class="badge-cartao">${tipo}</span>
            <p class="numero-mascarado">${escaparTextoSiteSR(cartao.numeroMascarado)}</p>
            <p><strong>Titular:</strong> ${escaparTextoSiteSR(cartao.titular)}</p>
            <p><strong>Validade:</strong> ${escaparTextoSiteSR(cartao.validade)}</p>
            <div class="acoes-cartao">
                ${botaoPrincipal}
                <button type="button" class="btn-remover-cartao" onclick="removerCartao(${index})">Remover</button>
            </div>
        `;
        container.appendChild(div);
    });
}

// Função global chamada pelos botões de remoção criados junto de cada cartão exibido.
window.removerCartao = function (index) {
    exibirConfirmacaoSite('Deseja realmente remover este cartão?', () => {
        const cartoes = lerCartoesUsuario();
        cartoes.splice(index, 1);
        salvarCartoesUsuario(cartoes);
        // Atualiza a interface para refletir a lista modificada.
renderizarCartoesSalvos();
    }, '- Remover Cartão -');
};

// Função global que marca o cartão escolhido como principal dentro da lista do cliente.
window.definirCartaoPrincipal = function (index) {
    const cartoes = lerCartoesUsuario();
    if (index === 1 && cartoes.length === 2) {
        [cartoes[0], cartoes[1]] = [cartoes[1], cartoes[0]];
        salvarCartoesUsuario(cartoes);
        renderizarCartoesSalvos();
    }
};

// Valida o formulário de cadastro de cartão e abre o modal de revisão antes de salvar
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const estaLogado = localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioLogado) === 'true' &&
            Boolean((localStorage.getItem(CONFIG_SITE_SR.chaves.usuarioAtual) || '').trim());
        if (!estaLogado) {
            exibirAvisoSite('Faça login antes de cadastrar um cartão. Assim, os dados ficam associados à sua conta.', '- Login Necessário -', () => {
                window.location.href = 'cliente.html';
            });
            return;
        }

        const cartoes = lerCartoesUsuario();
        if (cartoes.length >= 2) {
            exibirAvisoSite('Você já atingiu o limite de 2 cartões (Principal e Secundário). Remova um para cadastrar outro.', '- Limite de Cartões -');
            return;
        }

        const numeroLimpo = inputNumero.value.replace(/\s/g, '');
        if (numeroLimpo.length !== 16) {
            exibirAvisoSite('Por favor, insira os 16 dígitos do cartão.', '- Cartão Inválido -', () => {
                inputNumero.focus();
            });
            return;
        }

        const numeroMascarado = '**** **** **** ' + numeroLimpo.slice(-4);
        const jaCadastrado = cartoes.some((c) => c.numeroMascarado === numeroMascarado && c.validade === inputValidade.value);
        if (jaCadastrado) {
            exibirAvisoSite('Este cartão já está cadastrado!', '- Cartão Duplicado -');
            return;
        }

        if (!validarValidadeCartao(inputValidade.value)) {
            exibirAvisoSite('Data de validade inválida ou cartão vencido! Use o formato MM/AA.', '- Validade Inválida -', () => {
                inputValidade.focus();
            });
            return;
        }

        if (inputCvv.value.length !== 3) {
            exibirAvisoSite('O CVV deve conter exatamente 3 dígitos.', '- CVV Inválido -', () => {
                inputCvv.focus();
            });
            return;
        }

        // Preenche o modal de confirmação com dados mascarados
        const numeroParaConfirmacao = inputNumero.value.replace(/\D/g, '');
        resNumero.textContent = `**** **** **** ${numeroParaConfirmacao.slice(-4)}`;
        resTitular.textContent = inputTitular.value;
        resValidade.textContent = inputValidade.value;
        resCvv.textContent = '•••';
        resEndereco.textContent = inputEndereco.value;

        if (modal) modal.showModal();
    });
}

// Fecha o modal de revisão de cartão para permitir correção dos dados
if (btnCorrigir) {
    btnCorrigir.addEventListener('click', () => {
        if (modal) modal.close();
    });
}

// Confirma e salva o cartão mascarado no localStorage do usuário
if (btnConfirmar) {
    btnConfirmar.addEventListener('click', () => {
        const cartoes = lerCartoesUsuario();
        const numeroLimpo = inputNumero.value.replace(/\s/g, '');
        const tipoCartaoTexto = cartoes.length === 0 ? 'Cartão Principal' : 'Cartão Secundário';

        // RNF05: não persiste número completo do cartão nem CVV
        cartoes.push({
            numeroMascarado: '**** **** **** ' + numeroLimpo.slice(-4),
            final: numeroLimpo.slice(-4),
            titular: inputTitular.value.trim(),
            validade: inputValidade.value,
            endereco: inputEndereco.value.trim()
        });

        salvarCartoesUsuario(cartoes);

        if (modal) modal.close();
        form.reset();
        renderizarCartoesSalvos();

        exibirAvisoSite(`${tipoCartaoTexto} cadastrado com sucesso!`, '- Cartão Salvo -');
    });
}

// Renderiza imediatamente os cartões salvos caso a página atual contenha o container correspondente
renderizarCartoesSalvos();