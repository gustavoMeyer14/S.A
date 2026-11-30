// =========================================================
// VITRINE TURBO, OFERTAS & NOTIFICAÇÕES - SHADOW REALM STORE
// =========================================================

const CONFIG_SHOPEE_SR = {
    chaveCarrinho: 'carrinhoShadowRealm',
    chaveFavoritos: 'favoritosShadowRealm',
    chaveVip: 'vipShadowRealm',
    chaveNotificacoes: 'notificacoesShadowRealm',
    limiteFreteGratis: 700,
    cupomDestaque: 'SHADOW26',
};


document.addEventListener('DOMContentLoaded', () => {
    injetarEstilosTurboShopeeSR();
    injetarBarraTopo();
    injetarBotaoNotificacoesSR();
    injetarElementosHome();
    turbinarCardsProdutos();
    atualizarBadgeCarrinho();
    gerarAlertasInteligentesVitrineSR();
});

function lerJsonShopeeSR(chave, fallback) {
    try {
        const bruto = localStorage.getItem(chave);
        if (bruto === null || bruto === '') return fallback;
        return JSON.parse(bruto);
    } catch {
        return fallback;
    }
}

function salvarJsonShopeeSR(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
        // Ignora falhas de quota/storage privado
    }
}

function escShopeeSR(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function injetarEstilosTurboShopeeSR() {
    if (document.getElementById('estilos-turbo-shopee-sr')) return;
    const style = document.createElement('style');
    style.id = 'estilos-turbo-shopee-sr';
    style.textContent = `
        .sr-notif-wrapper {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 46px;
            height: 46px;
            margin: 0 2px;
            flex: 0 0 auto;
            z-index: 10020;
        }
        .sr-btn-notif {
            position: relative;
            width: 44px;
            height: 44px;
            padding: 0;
            border: 0;
            border-radius: 50%;
            background: rgba(0,0,0,.13);
            color: #fff;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: background-color .2s ease, transform .2s ease;
        }
        .sr-btn-notif:hover,
        .sr-btn-notif:focus-visible {
            background: rgba(255,255,255,.16);
            transform: translateY(-1px);
            outline: 2px solid rgba(255,255,255,.45);
            outline-offset: 2px;
        }
        .sr-notif-icon { font-size: 25px; line-height: 1; filter: grayscale(1) brightness(0) invert(1); }
        .sr-notif-count {
            position: absolute;
            top: 1px;
            right: 0;
            min-width: 17px;
            height: 17px;
            padding: 0 4px;
            border: 2px solid #9d1717;
            border-radius: 999px;
            background: #ffca28;
            color: #1b0909;
            font-size: 10px;
            line-height: 13px;
            font-weight: 900;
            text-align: center;
        }
        .sr-notif-painel {
            display: none;
            position: absolute;
            top: calc(100% + 10px);
            right: 0;
            width: 340px;
            max-width: min(340px, calc(100vw - 24px));
            max-height: min(420px, calc(100vh - 130px));
            overflow-y: auto;
            background: #141414;
            color: #ffffff;
            border: 1px solid #C62828;
            border-radius: 16px;
            padding: 14px;
            box-shadow: 0 14px 35px rgba(0, 0, 0, 0.65);
            z-index: 10030;
            text-align: left;
        }
        .sr-notif-painel.aberto {
            display: block;
        }
        .sr-notif-topo {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #333;
            padding-bottom: 8px;
            margin-bottom: 10px;
        }
        .sr-notif-topo strong {
            color: #ffca28;
            font-size: 15px;
        }
        .sr-notif-limpar {
            background: transparent;
            color: #ff6b6b;
            border: 1px solid #ff6b6b;
            border-radius: 10px;
            padding: 3px 8px;
            font-size: 11px;
            cursor: pointer;
        }
        .sr-notif-item {
            background: #222222;
            border-left: 3px solid #ffca28;
            border-radius: 10px;
            padding: 9px 11px;
            margin-bottom: 8px;
        }
        .sr-notif-item.lida {
            opacity: 0.72;
            border-left-color: #666;
        }
        .sr-notif-item h4 {
            font-size: 13px;
            color: #ffffff;
            margin-bottom: 3px;
        }
        .sr-notif-item p {
            font-size: 12px;
            color: #dddddd;
            margin-bottom: 4px;
        }
        .sr-notif-item small {
            font-size: 10px;
            color: #999999;
        }
    `;
    document.head.appendChild(style);
}

function copiarTextoSeguroSR(texto) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        return navigator.clipboard.writeText(texto).catch(() => copiarPorExecCommandSR(texto));
    }
    return Promise.resolve(copiarPorExecCommandSR(texto));
}

function copiarPorExecCommandSR(texto) {
    try {
        const temp = document.createElement('textarea');
        temp.value = texto;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        return true;
    } catch {
        return false;
    }
}

function injetarBarraTopo() {
    // Não criamos mais uma faixa acima do cabeçalho: a navegação fica em uma única linha.
    document.getElementById('sr-mkt-top-strip')?.remove();
    document.querySelectorAll('.shopee-topbar').forEach((el) => el.remove());
}

function obterPrimeiroNomeLogadoShopeeSR() {
    if (localStorage.getItem('usuarioLogado') !== 'true') return 'Minha conta';

    let nome = String(localStorage.getItem('usuarioNome') || '').trim();
    if (!nome) {
        try {
            const cliente = JSON.parse(localStorage.getItem('clienteLogado') || '{}');
            nome = String(cliente.nome || '').trim();
        } catch {}
    }
    if (!nome) {
        const email = String(localStorage.getItem('usuarioAtual') || '').trim();
        nome = email.includes('@') ? email.split('@')[0].replace(/[._-]+/g, ' ') : email;
    }
    const primeiro = nome.split(/\s+/).filter(Boolean)[0] || 'Minha conta';
    return primeiro.charAt(0).toLocaleUpperCase('pt-BR') + primeiro.slice(1);
}

function atualizarNomeUsuarioTooltipShopeeSR() {
    const botao = document.querySelector('header#topo .botaoUsuario');
    if (!botao) return;
    const nome = obterPrimeiroNomeLogadoShopeeSR();
    botao.setAttribute('aria-label', `Abrir conta de ${nome}`);
    botao.setAttribute('data-tooltip', nome);
    botao.title = nome;
    const imagem = botao.querySelector('img');
    if (imagem) imagem.alt = `Conta de ${nome}`;
}

window.atualizarNomeUsuarioTooltipShopeeSR = atualizarNomeUsuarioTooltipShopeeSR;

function obterNotificacoesShopeeSR() {
    const lista = lerJsonShopeeSR(CONFIG_SHOPEE_SR.chaveNotificacoes, []);
    return Array.isArray(lista) ? lista : [];
}

function registrarNotificacaoShopeeSR(titulo, mensagem, tipo = 'promo') {
    if (typeof window.adicionarNotificacaoSR === 'function') {
        window.adicionarNotificacaoSR(titulo, mensagem, tipo);
    } else {
        const atual = obterNotificacoesShopeeSR();
        atual.unshift({
            id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            titulo,
            mensagem,
            tipo,
            lida: false,
            dataHora: new Date().toLocaleString('pt-BR')
        });
        salvarJsonShopeeSR(CONFIG_SHOPEE_SR.chaveNotificacoes, atual.slice(0, 50));
    }
    atualizarBadgeNotificacoesSR();
}

function atualizarBadgeNotificacoesSR() {
    const badge = document.getElementById('sr-notif-count');
    if (!badge) return;
    const naoLidas = obterNotificacoesShopeeSR().filter((n) => !n.lida).length;
    badge.textContent = String(naoLidas);
    badge.style.display = naoLidas > 0 ? 'inline-block' : 'none';
}

function renderizarPainelNotificacoesSR() {
    const listaEl = document.getElementById('sr-notif-lista');
    if (!listaEl) return;

    const notificacoes = obterNotificacoesShopeeSR();
    if (notificacoes.length === 0) {
        listaEl.innerHTML = '<p style="font-size:12px; color:#aaaaaa; text-align:center; padding:12px 0;">Nenhuma notificação no momento.</p>';
        return;
    }

    listaEl.innerHTML = notificacoes.slice(0, 12).map((n) => `
        <div class="sr-notif-item ${n.lida ? 'lida' : ''}">
            <h4>${escShopeeSR(n.titulo)}</h4>
            <p>${escShopeeSR(n.mensagem)}</p>
            <small>${escShopeeSR(n.dataHora || '')}</small>
        </div>
    `).join('');
}

function injetarBotaoNotificacoesSR() {
    const nav = document.querySelector('header#topo .nav nav');
    if (!nav || document.querySelector('.sr-notif-wrapper')) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'sr-notif-wrapper';
    wrapper.innerHTML = `
        <button type="button" class="sr-btn-notif" id="sr-btn-notif" aria-label="Abrir notificações" title="Notificações">
            <span class="sr-notif-icon" aria-hidden="true">🔔</span>
            <span class="sr-notif-count" id="sr-notif-count" style="display:none">0</span>
        </button>
        <div id="sr-notif-painel" class="sr-notif-painel" aria-label="Central de notificações">
            <div class="sr-notif-topo">
                <strong>Notificações</strong>
                <button type="button" class="sr-notif-limpar" id="sr-notif-limpar">Limpar</button>
            </div>
            <div id="sr-notif-lista"></div>
        </div>
    `;

    const botaoUsuario = nav.querySelector('.botaoUsuario');
    if (botaoUsuario) nav.insertBefore(wrapper, botaoUsuario);
    else nav.appendChild(wrapper);

    const painel = wrapper.querySelector('#sr-notif-painel');
    const btn = wrapper.querySelector('#sr-btn-notif');
    const btnLimpar = wrapper.querySelector('#sr-notif-limpar');

    btn?.addEventListener('click', (e) => {
        e.stopPropagation();
        const vaiAbrir = !painel.classList.contains('aberto');
        painel.classList.toggle('aberto', vaiAbrir);
        btn.setAttribute('aria-expanded', vaiAbrir ? 'true' : 'false');
        if (vaiAbrir) {
            const atual = obterNotificacoesShopeeSR().map((item) => ({ ...item, lida: true }));
            salvarJsonShopeeSR(CONFIG_SHOPEE_SR.chaveNotificacoes, atual);
            atualizarBadgeNotificacoesSR();
            renderizarPainelNotificacoesSR();
        }
    });

    btnLimpar?.addEventListener('click', (e) => {
        e.stopPropagation();
        salvarJsonShopeeSR(CONFIG_SHOPEE_SR.chaveNotificacoes, []);
        atualizarBadgeNotificacoesSR();
        renderizarPainelNotificacoesSR();
    });

    document.addEventListener('click', (e) => {
        if (painel.classList.contains('aberto') && !wrapper.contains(e.target)) {
            painel.classList.remove('aberto');
            btn.setAttribute('aria-expanded', 'false');
        }
    });

    atualizarBadgeNotificacoesSR();
    atualizarNomeUsuarioTooltipShopeeSR();
}

function gerarAlertasInteligentesVitrineSR() {
    const carrinho = lerJsonShopeeSR(CONFIG_SHOPEE_SR.chaveCarrinho, []);
    const favoritos = lerJsonShopeeSR(CONFIG_SHOPEE_SR.chaveFavoritos, []);
    const existentes = obterNotificacoesShopeeSR();
    if (existentes.length > 0) return;

    if (Array.isArray(carrinho) && carrinho.length > 0) {
        registrarNotificacaoShopeeSR(
            'Itens aguardando no carrinho',
            `Você tem ${carrinho.length} item(ns) no carrinho. Use SHADOW26 (15% na 1ª compra) ou aproveite frete grátis acima de R$ ${CONFIG_SHOPEE_SR.limiteFreteGratis}!`,
            'carrinho'
        );
    } else if (Array.isArray(favoritos) && favoritos.length > 0) {
        registrarNotificacaoShopeeSR(
            'Oferta para seus favoritos',
            `Seus favoritos estão em destaque na Shadow Realm Store com parcelamento em até 12x sem juros!`,
            'favoritos'
        );
    } else {
        registrarNotificacaoShopeeSR(
            'Festival Geek Shadow Realm',
            `Cupom SHADOW26 garante 15% OFF na primeira compra e frete grátis acima de R$ ${CONFIG_SHOPEE_SR.limiteFreteGratis}.`,
            'promo'
        );
    }
}

function injetarElementosHome() {
    const secaoDestaques = document.querySelector('.destaques');
    // A página inicial é identificada pela própria seção de destaques; isso também funciona
    // em pastas com nomes diferentes e em ambientes de pré-visualização local.
    if (!secaoDestaques || document.querySelector('.shopee-vitrine-extras')) return;

    const isVip = typeof window.srUsuarioVipAtual === 'function' && window.srUsuarioVipAtual();
    const vitrineShopee = document.createElement('section');
    vitrineShopee.className = 'shopee-vitrine-extras';
    vitrineShopee.innerHTML = `
        <section class="sr-festival-carousel" id="sr-festival-carousel" aria-label="Festival Geek 2026 e informações da loja">
            <div class="sr-festival-slides" aria-live="polite">
                <article class="sr-festival-slide ativo" data-festival-slide="0" aria-hidden="false">
                    <div class="sr-festival-copy">
                        <span class="tag-destaque">🔥 FESTIVAL GEEK 2026</span>
                        <h2>FIGURES COLECIONÁVEIS COM OFERTAS ESPECIAIS</h2>
                        <p>Parcelamento em até 12x sem juros no cartão ou desconto no Pix • Frete grátis acima de R$ ${CONFIG_SHOPEE_SR.limiteFreteGratis}!</p>
                        <a href="produtos.html" class="btn-hero-shopee">VER CATÁLOGO COMPLETO ➔</a>
                    </div>
                    <aside class="sr-festival-side sr-festival-coupons" aria-label="Cupons em destaque">
                        <div class="cupom-ticket">
                            <div><strong>15% OFF</strong><small>1ª compra no site</small></div>
                            <button type="button" onclick="copiarCupomShopee('SHADOW26', this)">SHADOW26 📋</button>
                        </div>
                        <div class="cupom-ticket">
                            <div><strong>15% OFF</strong><small>Fãs de Anime</small></div>
                            <button type="button" onclick="copiarCupomShopee('GEEK15', this)">GEEK15 📋</button>
                        </div>
                        ${isVip ? `
                        <div class="cupom-ticket vip">
                            <div><strong>50% OFF 🔓</strong><small>Cupom VIP: SHADOW50</small></div>
                            <button type="button" onclick="copiarCupomShopee('SHADOW50', this)">COPIAR</button>
                        </div>` : `
                        <div class="cupom-ticket vip">
                            <div><strong>50% OFF 🔒</strong><small>Exclusivo Clube VIP</small></div>
                            <button type="button" onclick="document.querySelector('.sr-newsletter')?.scrollIntoView({behavior:'smooth'})">DESBLOQUEAR ↓</button>
                        </div>`}
                    </aside>
                </article>

                <article class="sr-festival-slide" data-festival-slide="1" aria-hidden="true">
                    <div class="sr-festival-copy">
                        <span class="sr-festival-kicker">⚔️ EXPLORE O CATÁLOGO</span>
                        <h2>SUA PRÓXIMA FIGURE FAVORITA ESTÁ AQUI</h2>
                        <p>Encontre personagens de Bleach, Attack on Titan, Jujutsu Kaisen, Pokémon e Diário de uma Apotecária em um só lugar.</p>
                        <a href="produtos.html" class="btn-hero-shopee">EXPLORAR CATEGORIAS ➔</a>
                    </div>
                    <aside class="sr-festival-side sr-festival-showcase" aria-label="Coleções em destaque">
                        <div class="sr-showcase-item"><img src="imagens/Levi.png" alt="Levi Ackerman"><span>Attack on Titan</span></div>
                        <div class="sr-showcase-item"><img src="imagens/Canva - download.png" alt="Figure Satoru Gojo"><span>Jujutsu Kaisen</span></div>
                        <div class="sr-showcase-item"><img src="imagens/Maomao.png" alt="Figure Maomao"><span>Apotecária</span></div>
                    </aside>
                </article>

                <article class="sr-festival-slide" data-festival-slide="2" aria-hidden="true">
                    <div class="sr-festival-copy">
                        <span class="sr-festival-kicker">✨ UMA EXPERIÊNCIA SIMPLES</span>
                        <h2>MONTE SEU PEDIDO DO SEU JEITO</h2>
                        <p>Escolha suas figures, acompanhe o resumo do carrinho e consulte as opções demonstrativas de pagamento e entrega.</p>
                        <a href="carrinho.html" class="btn-hero-shopee">ABRIR MEU CARRINHO ➔</a>
                    </div>
                    <aside class="sr-festival-side sr-festival-benefit-preview" aria-label="Recursos da loja">
                        <div class="sr-festival-feature"><span>🚚</span><div><strong>Frete grátis</strong><small>Em compras a partir de R$ ${CONFIG_SHOPEE_SR.limiteFreteGratis}</small></div></div>
                        <div class="sr-festival-feature"><span>💳</span><div><strong>Pagamento demonstrativo</strong><small>Cartão ou Pix simulado para o projeto</small></div></div>
                        <div class="sr-festival-feature"><span>🎁</span><div><strong>Benefícios da loja</strong><small>Cupons, pontos e Shadow Coins</small></div></div>
                    </aside>
                </article>
            </div>
            <div class="sr-festival-controls" aria-label="Controles do carrossel">
                <button type="button" class="sr-festival-arrow" data-festival-prev aria-label="Slide anterior">‹</button>
                <div class="sr-festival-dots" role="group" aria-label="Escolher slide">
                    <button type="button" class="ativo" data-festival-dot="0" aria-label="Mostrar Festival Geek" aria-current="true"></button>
                    <button type="button" data-festival-dot="1" aria-label="Mostrar coleções" aria-current="false"></button>
                    <button type="button" data-festival-dot="2" aria-label="Mostrar experiência de compra" aria-current="false"></button>
                </div>
                <button type="button" class="sr-festival-arrow" data-festival-next aria-label="Próximo slide">›</button>
            </div>
        </section>

        <nav class="shopee-categorias" aria-label="Categorias de produtos">
            <a href="produtos.html?categoria=Bleach" class="cat-item">⚔️<span>Bleach</span></a>
            <a href="produtos.html?categoria=Attack%20on%20Titan" class="cat-item">🛡️<span>Attack on Titan</span></a>
            <a href="produtos.html?categoria=Jujutsu%20Kaisen" class="cat-item">👁️<span>Jujutsu Kaisen</span></a>
            <a href="produtos.html?categoria=Pok%C3%A9mon" class="cat-item">⚡<span>Pokémon</span></a>
            <a href="produtos.html?categoria=Di%C3%A1rio%20de%20uma%20Apotec%C3%A1ria" class="cat-item">🧪<span>Apotecária</span></a>
            <a href="produtos.html" class="cat-item">🔥<span>Ver Tudo</span></a>
        </nav>
    `;

    secaoDestaques.parentNode.insertBefore(vitrineShopee, secaoDestaques);
    inicializarCarrosselFestivalSR(vitrineShopee.querySelector('#sr-festival-carousel'));
}

function inicializarCarrosselFestivalSR(carrossel) {
    if (!carrossel || carrossel.dataset.inicializado === 'true') return;
    carrossel.dataset.inicializado = 'true';
    const slides = Array.from(carrossel.querySelectorAll('[data-festival-slide]'));
    const dots = Array.from(carrossel.querySelectorAll('[data-festival-dot]'));
    if (slides.length < 2) return;

    let atual = 0;
    let timer = null;
    const movimentoReduzido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const mostrar = (indice) => {
        atual = (indice + slides.length) % slides.length;
        slides.forEach((slide, i) => {
            const ativo = i === atual;
            slide.classList.toggle('ativo', ativo);
            slide.setAttribute('aria-hidden', ativo ? 'false' : 'true');
        });
        dots.forEach((dot, i) => {
            const ativo = i === atual;
            dot.classList.toggle('ativo', ativo);
            dot.setAttribute('aria-current', ativo ? 'true' : 'false');
        });
    };
    const parar = () => { if (timer) clearInterval(timer); timer = null; };
    const iniciar = () => {
        parar();
        if (!movimentoReduzido && !document.hidden) timer = setInterval(() => mostrar(atual + 1), 6500);
    };

    carrossel.querySelector('[data-festival-prev]')?.addEventListener('click', () => { mostrar(atual - 1); iniciar(); });
    carrossel.querySelector('[data-festival-next]')?.addEventListener('click', () => { mostrar(atual + 1); iniciar(); });
    dots.forEach((dot) => dot.addEventListener('click', () => { mostrar(Number(dot.dataset.festivalDot) || 0); iniciar(); }));
    carrossel.addEventListener('mouseenter', parar);
    carrossel.addEventListener('mouseleave', iniciar);
    carrossel.addEventListener('focusin', parar);
    carrossel.addEventListener('focusout', (e) => { if (!carrossel.contains(e.relatedTarget)) iniciar(); });
    document.addEventListener('visibilitychange', () => document.hidden ? parar() : iniciar());
    iniciar();
}

window.copiarCupomShopee = function (codigo, botao) {
    copiarTextoSeguroSR(codigo);
    registrarNotificacaoShopeeSR(
        `Cupom ${codigo} copiado`,
        `Cole ${codigo} no carrinho para aplicar seu desconto na Shadow Realm Store.`,
        'cupom'
    );
    if (!botao) return;

    const original = botao.textContent;
    botao.textContent = 'COPIADO! ✔';
    botao.style.backgroundColor = '#28a745';
    mostrarToastShopee(`Cupom ${codigo} copiado! Cole no carrinho.`);
    setTimeout(() => {
        botao.textContent = original;
        botao.style.backgroundColor = '';
    }, 2000);
};

window.copiarCupom = window.copiarCupomShopee;

function turbinarCardsProdutos() {
    // Mantém apenas a classe visual. Não inventa descontos, avaliações,
    // quantidades vendidas ou percentuais de estoque que não existem nos dados.
    document.querySelectorAll('.destaques > div').forEach((card) => {
        card.classList.add('card-shopee-style');
    });
}

window.atualizarBadgeCarrinho = function () {
    const linkCarrinho = document.querySelector('header nav a[href="carrinho.html"]');
    if (!linkCarrinho) return;

    const carrinho = lerJsonShopeeSR(CONFIG_SHOPEE_SR.chaveCarrinho, []);
    const totalItens = Array.isArray(carrinho)
        ? carrinho.reduce((acc, item) => acc + (Number(item.quantidade) || 1), 0)
        : 0;

    linkCarrinho.style.position = 'relative';
    let badge = linkCarrinho.querySelector('.shopee-cart-badge');
    if (!badge) {
        badge = document.createElement('span');
        badge.className = 'shopee-cart-badge';
        linkCarrinho.appendChild(badge);
    }
    badge.textContent = String(totalItens);
    badge.style.display = totalItens > 0 ? 'flex' : 'none';
};

function mostrarToastShopee(mensagem) {
    let toast = document.getElementById('shopee-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'shopee-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = mensagem;
    toast.classList.add('visivel');
    clearTimeout(toast._timerToast);
    toast._timerToast = setTimeout(() => toast.classList.remove('visivel'), 3000);
}

window.addEventListener('storage', (e) => {
    if (e.key === CONFIG_SHOPEE_SR.chaveCarrinho) {
        atualizarBadgeCarrinho();
    }
    if (e.key === CONFIG_SHOPEE_SR.chaveNotificacoes) {
        atualizarBadgeNotificacoesSR();
        renderizarPainelNotificacoesSR();
    }
});

window.addEventListener('sr:carrinho-atualizado', () => {
    atualizarBadgeCarrinho();
    gerarAlertasInteligentesVitrineSR();
});
window.addEventListener('sr:usuario-atualizado', atualizarNomeUsuarioTooltipShopeeSR);
window.addEventListener('storage', (e) => { if (['usuarioNome','usuarioAtual','usuarioLogado','clienteLogado'].includes(e.key)) atualizarNomeUsuarioTooltipShopeeSR(); });
