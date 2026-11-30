/* extras-loja.js */
// =========================================================
// EXTRAS DA LOJA: FRETE, FAQ, NEWSLETTER INTELIGENTE E TOPO
// =========================================================

function escaparTextoExtraSR(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
    const pagina = window.location.pathname.toLowerCase();
    const ehPaginaAdmin = pagina.includes('admin');
    const ehPaginaCarrinho = pagina.includes('carrinho');

    injetarBarraProgresso();

    // Nas páginas de Admin, não mostra frete, newsletter nem botões de cliente
    if (ehPaginaAdmin) return;

    injetarCalculadoraFrete();
    injetarBotoesFlutuantes();

    // Só mostra o Clube VIP se o usuário AINDA NÃO resgatou e não estiver no carrinho
    const jaEhVip = typeof window.srUsuarioVipAtual === 'function' && window.srUsuarioVipAtual();
    if (!jaEhVip && !ehPaginaCarrinho) {
        injetarNewsletter();
    }
});

function injetarBarraProgresso() {
    if (document.getElementById('sr-barra-progresso')) return;
    const barra = document.createElement('div');
    barra.id = 'sr-barra-progresso';
    document.body.prepend(barra);

    window.addEventListener('scroll', () => {
        const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
        const progresso = alturaTotal > 0 ? (window.scrollY / alturaTotal) * 100 : 0;
        barra.style.width = `${progresso}%`;
    });
}

function injetarCalculadoraFrete() {
    document.querySelectorAll('.modalProduto').forEach((modal) => {
        const conteudo = modal.querySelector('.modalProduto-conteudo');
        const btnPreco = modal.querySelector('.btn-carrinho');
        if (!conteudo || modal.querySelector('.sr-frete-box')) return;

        const precoProduto = btnPreco ? parseFloat(btnPreco.getAttribute('data-preco')) || 0 : 0;

        const box = document.createElement('div');
        box.className = 'sr-frete-box';
        box.innerHTML = `
            <label>🚚 Calcular frete e prazo:</label>
            <div class="sr-frete-linha">
                <input type="text" maxlength="9" placeholder="Digite seu CEP (ex: 89201-000)">
                <button type="button" class="sr-btn-primario" style="padding:8px 16px; font-size:13px;">Calcular</button>
            </div>
            <div class="sr-frete-resultado"></div>
        `;

        const input = box.querySelector('input');
        const btn = box.querySelector('button');
        const res = box.querySelector('.sr-frete-resultado');

        input.addEventListener('input', () => {
            let v = input.value.replace(/\D/g, '');
            if (v.length > 5) v = v.slice(0, 5) + '-' + v.slice(5, 8);
            input.value = v;
        });

        btn.addEventListener('click', () => {
            const cepLimpo = input.value.replace(/\D/g, '');
            if (cepLimpo.length !== 8) {
                res.style.color = '#ff4d4d';
                res.textContent = 'Digite um CEP válido com 8 números.';
                return;
            }
            const cepSeguro = escaparTextoExtraSR(input.value);
            res.style.color = '#00e676';
            const precoUnidade = Number(precoProduto) || 0;
            if (precoUnidade >= 700) {
                res.textContent = `✔ Esta figure, sozinha, atinge o mínimo de R$ 700,00 para frete grátis em região elegível • CEP ${cepSeguro} • Prazo estimado de 3 a 5 dias úteis.`;
            } else {
                res.textContent = `📦 Frete padrão estimado: R$ 25,00 para uma unidade deste produto. O frete grátis passa a valer quando o total de produtos no carrinho atingir R$ 700,00, em região elegível • CEP ${cepSeguro}.`;
            }
        });

        conteudo.insertAdjacentElement('afterend', box);
    });
}

function injetarNewsletter() {
    const footer = document.querySelector('body > footer');
    if (!footer || document.querySelector('.sr-newsletter')) return;
    const estaLogado = localStorage.getItem('usuarioLogado') === 'true';
    const emailConta = String(localStorage.getItem('usuarioAtual') || '').trim().toLowerCase();
    if (estaLogado && typeof window.srUsuarioVipAtual === 'function' && window.srUsuarioVipAtual()) return;

    const secao = document.createElement('section');
    secao.className = 'sr-newsletter';
    secao.id = 'clube-vip-sr';
    secao.innerHTML = estaLogado && emailConta.includes('@') ? `
        <h3>🔥 Clube VIP Shadow Realm</h3>
        <p>Desbloqueie o cupom SHADOW50 para a conta cadastrada. O e-mail será o mesmo do seu login.</p>
        <form class="sr-newsletter-form" id="sr-form-news">
            <input type="email" id="sr-email-news" value="${escaparTextoExtraSR(emailConta)}" readonly required aria-label="E-mail da conta cadastrada">
            <button type="submit" class="sr-btn-primario">Vincular minha conta ao Clube VIP</button>
        </form>` : `
        <h3>🔥 Clube VIP Shadow Realm</h3>
        <p>Entre na sua conta para vincular o Clube VIP ao mesmo e-mail usado no cadastro.</p>
        <a class="sr-btn-primario" href="cliente.html">Entrar na minha conta</a>`;
    footer.parentNode.insertBefore(secao, footer);
    const form = document.getElementById('sr-form-news');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailAtual = String(localStorage.getItem('usuarioAtual') || '').trim().toLowerCase();
        if (localStorage.getItem('usuarioLogado') !== 'true' || !emailAtual || emailAtual !== emailConta) {
            secao.querySelector('p').textContent = 'Sua sessão mudou. Atualize a página e entre com a conta correta.';
            return;
        }
        localStorage.setItem('vipShadowRealm', 'true');
        localStorage.setItem('vipEmailShadowRealm', emailAtual);
        secao.remove();
        const ticketVip = document.getElementById('ticket-vip-home');
        if (ticketVip) ticketVip.innerHTML = `<div><strong>50% OFF 🔓</strong><small>Cupom VIP: SHADOW50</small></div><button type="button" onclick="copiarCupom('SHADOW50', this)">COPIAR</button>`;
        if (window.srModal) {
            const htmlVip = `<p>Conta <strong>${escaparTextoExtraSR(emailAtual)}</strong> vinculada ao Clube VIP! 🎉</p><p>O cupom SHADOW50 está disponível para esta conta e só poderá ser utilizado uma vez.</p><strong style="font-size:22px;color:#ffca28;">SHADOW50</strong>`;
            window.srModal.alerta(htmlVip, '- Clube VIP Desbloqueado 🔥 -', true);
        }
    });
}

function injetarBotoesFlutuantes() {
    if (document.querySelector('.sr-botoes-flutuantes')) return;
    const container = document.createElement('div');
    container.className = 'sr-botoes-flutuantes';
    container.innerHTML = `
        <button type="button" class="sr-fab" id="sr-fab-fav" title="Meus Favoritos">
            ⭐<span class="sr-fab-badge" id="sr-badge-fav">0</span>
        </button>
        <button type="button" class="sr-fab" id="sr-fab-faq" title="Dúvidas Frequentes">❓</button>
        <button type="button" class="sr-fab" id="sr-fab-topo" title="Voltar ao Topo" style="display:none;">⬆️</button>
    `;
    document.body.appendChild(container);

    document.getElementById('sr-fab-fav').addEventListener('click', () => {
        if (typeof window.abrirModalFavoritos === 'function') {
            window.abrirModalFavoritos();
        }
    });

    document.getElementById('sr-fab-faq').addEventListener('click', () => {
        const faqHTML = `
            <details class="sr-faq-item" open>
                <summary>As figures são originais e em resina?</summary>
                <p>Sim! Todas as peças são escala 1/6 em resina de alto padrão com base diorama e embalagem reforçada.</p>
            </details>
            <details class="sr-faq-item">
                <summary>Como funciona o Frete Grátis?</summary>
                <p>Frete grátis em pedidos a partir de R$ 700,00, nas regiões elegíveis. A disponibilidade é uma simulação por CEP.</p>
            </details>
            <details class="sr-faq-item">
                <summary>Posso cancelar um pedido?</summary>
                <p>Sim, basta acessar "Meus Pedidos" no menu do usuário e clicar em Cancelar Pedido.</p>
            </details>
            <details class="sr-faq-item">
                <summary>Quais cupons estão ativos?</summary>
                <p>Use <strong>SHADOW26</strong> (15% OFF), <strong>GEEK15</strong> (15% OFF) ou cadastre-se no <strong>Clube VIP</strong> para desbloquear o cupom secreto de 50% OFF!</p>
            </details>
        `;
        if (window.srModal) {
            window.srModal.alerta(faqHTML, '- Central de Ajuda (FAQ) -', true);
        }
    });

    const btnTopo = document.getElementById('sr-fab-topo');
    window.addEventListener('scroll', () => {
        btnTopo.style.display = window.scrollY > 300 ? 'flex' : 'none';
    });
    btnTopo.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}