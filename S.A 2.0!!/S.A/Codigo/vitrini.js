/* vitrini.js */
function escVitriniSR(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function lerJsonVitriniSR(chave, fallback = null) {
    try {
        const bruto = localStorage.getItem(chave);
        if (bruto === null || bruto === '') return fallback;
        return JSON.parse(bruto);
    } catch {
        return fallback;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const produtosOriginais = [
        'ichigo kurosaki',
        'kisuke urahara',
        'renji abarai',
        'rukia kuchiki',
        'toshiro hitsugaya',
        'levi ackerman',
        'maomao',
        'satoru gojo',
        'greninja',
        'snorlax'
    ];

    injetarEstilosVitrine();
    configurarFavoritosGlobal();
    processarCardsVitrine(produtosOriginais);
    inicializarComentariosHTML();
});

function injetarEstilosVitrine() {
    if (document.getElementById('estilos-vitrine-sr')) return;
    const style = document.createElement('style');
    style.id = 'estilos-vitrine-sr';
    style.textContent = `
        .destaques > div { position: relative; }
        .btn-favorito-card {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 36px !important;
            height: 36px !important;
            border-radius: 50% !important;
            background: rgba(15, 15, 15, 0.85) !important;
            border: 1px solid #b82929 !important;
            color: #fff;
            font-size: 18px;
            display: flex !important;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            z-index: 5;
            padding: 0 !important;
            margin: 0 !important;
            transition: transform 0.2s;
        }
        .btn-favorito-card:hover { transform: scale(1.12); }
        .selo-originalidade {
            display: inline-flex;
            align-items: center;
            gap: 5px;
            background: linear-gradient(135deg, #d4af37, #f9e076);
            color: #111;
            font-weight: 800;
            font-size: 11px;
            padding: 3px 9px;
            border-radius: 20px;
            margin: 4px auto;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 2px 6px rgba(212, 175, 55, 0.35);
        }
        .form-comentario-html {
            background: #1a1a1a;
            border: 1px solid #C62828;
            border-radius: 14px;
            padding: 15px;
            margin-bottom: 12px;
        }
        .form-comentario-html h3 {
            color: #ffca28;
            font-size: 18px;
            margin-bottom: 10px;
        }
        .form-comentario-linha {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 12px;
            margin-bottom: 10px;
        }
        .form-comentario-html select {
            width: auto !important;
            height: 38px !important;
            margin: 0 !important;
            padding: 4px 12px !important;
            border-radius: 10px !important;
            background: #121212 !important;
            color: #ffca28 !important;
            border: 1px solid #C62828 !important;
            font-size: 14px !important;
        }
        .form-comentario-html textarea {
            width: 100% !important;
            min-height: 75px;
            padding: 10px 12px;
            border-radius: 10px;
            border: 1px solid #C62828;
            background: #121212;
            color: #ffffff;
            font-family: inherit;
            font-size: 15px;
            resize: vertical;
            margin-bottom: 10px;
        }
        .acoes-comentario-sr {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
        }
        .btn-enviar-comentario {
            background: #C62828;
            color: #ffffff;
            border: 1px solid #C62828;
            border-radius: 12px;
            padding: 9px 18px;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.25s;
        }
        .btn-enviar-comentario:hover {
            background: #000000;
            box-shadow: 0 4px 14px rgba(198, 40, 40, 0.6);
        }
        .btn-limpar-comentario {
            background: #262626;
            color: #ffffff;
            border: 1px solid #ffca28;
            border-radius: 12px;
            padding: 9px 18px;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
            transition: 0.25s;
        }
        .btn-limpar-comentario:hover {
            background: #ffca28;
            color: #111111;
        }
        .aviso-nao-logado {
            background: #1a1a1a;
            border: 1px dashed #ffca28;
            border-radius: 12px;
            padding: 12px 16px;
            color: #e0e0e0;
            font-size: 15px;
            text-align: center;
        }
        .aviso-nao-logado a {
            color: #ffca28;
            font-weight: bold;
            text-decoration: underline;
        }
        #modalFavoritosSR[open] {
            position: fixed !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
            margin: 0 !important;
            background: #1a1a1a;
            color: #fff;
            border: 2px solid #b82929;
            border-radius: 15px;
            padding: 25px;
            max-width: 500px;
            width: 92%;
            max-height: 80vh;
            overflow-y: auto;
            scrollbar-width: thin;
            scrollbar-color: #b82929 #1a1a1a;
        }
        #modalFavoritosSR[open]::-webkit-scrollbar {
            width: 6px;
        }
        #modalFavoritosSR[open]::-webkit-scrollbar-track {
            background: #1a1a1a;
            border-radius: 10px;
        }
        #modalFavoritosSR[open]::-webkit-scrollbar-thumb {
            background: #b82929;
            border-radius: 10px;
        }
        .item-fav-modal {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            background: #252525;
            padding: 10px;
            border-radius: 10px;
            margin-bottom: 10px;
            border: 1px solid #333;
        }
        .item-fav-modal img {
            width: 50px;
            height: 50px;
            object-fit: cover;
            border-radius: 6px;
        }
    `;
    document.head.appendChild(style);
}

function obterFavoritos() {
    const dados = lerJsonVitriniSR('favoritosShadowRealm', []);
    return Array.isArray(dados) ? dados : [];
}

function salvarFavoritos(lista) {
    localStorage.setItem('favoritosShadowRealm', JSON.stringify(Array.isArray(lista) ? lista : []));
}

function configurarFavoritosGlobal() {
    const navUsuario = document.querySelector('#modalCliente .nav-usuario');
    if (navUsuario && !document.getElementById('link-meus-favoritos')) {
        const btnFavMenu = document.createElement('a');
        btnFavMenu.href = '#';
        btnFavMenu.id = 'link-meus-favoritos';
        btnFavMenu.textContent = '⭐ Meus Favoritos';
        btnFavMenu.addEventListener('click', (e) => {
            e.preventDefault();
            if (typeof fechaModalCliente === 'function') fechaModalCliente();
            abrirModalFavoritos();
        });
        const linkSair = Array.from(navUsuario.querySelectorAll('a')).find(a => a.textContent.trim().toLowerCase() === 'sair');
        if (linkSair) navUsuario.insertBefore(btnFavMenu, linkSair);
        else navUsuario.appendChild(btnFavMenu);
    }

    if (!document.getElementById('modalFavoritosSR')) {
        const dialogFav = document.createElement('dialog');
        dialogFav.id = 'modalFavoritosSR';
        dialogFav.innerHTML = `
            <h2 style="text-align:center; margin-bottom:15px;">⭐ Meus Favoritos</h2>
            <div id="conteudoFavoritosSR"></div>
            <div style="text-align:right; margin-top:15px;">
                <button type="button" onclick="document.getElementById('modalFavoritosSR').close()"
                    style="background:#b82929; color:#fff; border:none; padding:8px 18px; border-radius:20px; cursor:pointer; font-weight:bold; width:200px; height:50px;">
                    Fechar
                </button>
            </div>
        `;
        document.body.appendChild(dialogFav);
    }
}

window.abrirModalFavoritos = function () {
    const modal = document.getElementById('modalFavoritosSR');
    const container = document.getElementById('conteudoFavoritosSR');
    if (!modal || !container) return;

    const favoritos = obterFavoritos();

    if (favoritos.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#bbb;">Você ainda não favoritou nenhuma figure.</p>';
    } else {
        container.innerHTML = favoritos.map(item => {
            const nomeSeguro = escVitriniSR(item.nome);
            const imgSegura = escVitriniSR(item.imagem || 'imagens/produto.png');
            const precoFormatado = (Number(item.preco) || 0).toFixed(2).replace('.', ',');
            return `
                <div class="item-fav-modal">
                    <img src="${imgSegura}" alt="${nomeSeguro}">
                    <div style="flex:1; text-align:left;">
                        <strong>${nomeSeguro}</strong>
                        <p style="color:#ffca28; font-size:14px; margin:2px 0;">R$ ${precoFormatado}</p>
                    </div>
                    <button type="button" class="btn-remover-fav-modal" data-nome-fav="${nomeSeguro}"
                        style="background:transparent; border:1px solid #ff4d4d; color:#ff4d4d; padding:5px 10px; border-radius:6px; cursor:pointer;">
                        Remover
                    </button>
                </div>
            `;
        }).join('');

        container.querySelectorAll('.btn-remover-fav-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                window.removerFavoritoModal(btn.getAttribute('data-nome-fav') || '');
            });
        });
    }

    if (!modal.open) modal.showModal();
};

window.removerFavoritoModal = function (nome) {
    const atualizados = obterFavoritos().filter(f => f.nome !== nome);
    salvarFavoritos(atualizados);
    window.abrirModalFavoritos();
    document.querySelectorAll('.btn-favorito-card').forEach(btn => {
        if (btn.getAttribute('data-nome') === nome) btn.innerHTML = '☆';
    });
};

function processarCardsVitrine(produtosOriginais) {
    const cards = document.querySelectorAll('.destaques > div');
    const favoritos = obterFavoritos();

    cards.forEach(card => {
        const nomeEl = card.querySelector('p');
        const precoEl = card.querySelector('h3');
        const imgEl = card.querySelector('img');
        const btnVerMais = card.querySelector('button[id^="card"]');
        if (!nomeEl || !precoEl) return;

        const nomeProduto = nomeEl.innerText.trim();
        const chave = nomeProduto.toLowerCase();
        const imagemProduto = imgEl ? (imgEl.getAttribute('src') || 'imagens/produto.png') : 'imagens/produto.png';
        const precoNum = parseFloat(precoEl.innerText.replace(/[^\d,]/g, '').replace(',', '.')) || 0;
        const isOriginal = produtosOriginais.includes(chave);

        if (!card.querySelector('.btn-favorito-card')) {
            const jaFavorito = favoritos.some(f => f.nome === nomeProduto);
            const btnFav = document.createElement('button');
            btnFav.type = 'button';
            btnFav.className = 'btn-favorito-card';
            btnFav.setAttribute('data-nome', nomeProduto);
            btnFav.title = 'Adicionar aos Favoritos';
            btnFav.innerHTML = jaFavorito ? '⭐' : '☆';

            btnFav.addEventListener('click', (e) => {
                e.stopPropagation();
                const lista = obterFavoritos();
                const idx = lista.findIndex(f => f.nome === nomeProduto);
                if (idx >= 0) {
                    lista.splice(idx, 1);
                    btnFav.innerHTML = '☆';
                } else {
                    lista.push({ nome: nomeProduto, preco: precoNum, imagem: imagemProduto });
                    btnFav.innerHTML = '⭐';
                    if (typeof window.adicionarNotificacaoSR === 'function') {
                        window.adicionarNotificacaoSR(
                            `Favorito salvo: ${nomeProduto}`,
                            `Fique de olho em cupons como SHADOW26 e GEEK15 para esta figure!`,
                            'promo'
                        );
                    }
                }
                salvarFavoritos(lista);
            });
            card.appendChild(btnFav);
        }

        if (isOriginal && !card.querySelector('.selo-originalidade')) {
            const selo = document.createElement('span');
            selo.className = 'selo-originalidade';
            selo.innerHTML = '🛡️ Selo Original';
            nomeEl.insertAdjacentElement('afterend', selo);
        }

        if (btnVerMais) {
            const modal = document.getElementById(`modal-${btnVerMais.id}`);
            const tituloModal = modal?.querySelector('h2');
            if (isOriginal && tituloModal && !modal.querySelector('.selo-originalidade')) {
                const seloModal = document.createElement('span');
                seloModal.className = 'selo-originalidade';
                seloModal.innerHTML = '🛡️ Produto 100% Original Certificado';
                tituloModal.insertAdjacentElement('afterend', seloModal);
            }
        }
    });
}

const comentariosIniciaisPadrao = [];

function inicializarComentariosHTML() {
    const estaLogado = localStorage.getItem('usuarioLogado') === 'true';
    const usuarioAtual = (localStorage.getItem('usuarioAtual') || '').trim().toLowerCase();
    const nomeSalvo = (localStorage.getItem('usuarioNome') || '').trim();
    const nomeUsuario = nomeSalvo || (usuarioAtual.includes('@') ? usuarioAtual.split('@')[0] : usuarioAtual);
    const rotuloAutorSeguro = escVitriniSR(nomeUsuario || 'Visitante');

    document.querySelectorAll('.modalProduto').forEach((modal) => {
        const tituloEl = modal.querySelector('.modalProduto-conteudo h2');
        const container = modal.querySelector('.modalProduto-comentarios');
        if (!tituloEl || !container) return;
        const nomeProduto = tituloEl.innerText.replace(/^[-–]\s*/, '').trim();
        const nomeProdutoSeguro = escVitriniSR(nomeProduto);
        const produtoSlug = nomeProduto.toLowerCase();
        container.dataset.produto = produtoSlug;
        if (!container.querySelector('.lista-novos-comentarios')) {
            container.innerHTML = `
                <h3 class="titulo-avaliacoes-sr" style="color:#ffffff;font-size:22px;border-bottom:1px solid #C62828;padding-bottom:8px;">
                    💬 Avaliações e Comentários (${nomeProdutoSeguro}) <span class="media-avaliacoes-sr" style="color:#ffca28;font-size:16px;"></span>
                </h3>
                <form class="form-comentario-html" style="display:none;">
                    <div class="form-comentario-linha">
                        <label style="font-size:15px;font-weight:bold;color:#eee;">Sua nota:</label>
                        <select aria-label="Nota da avaliação">
                            <option value="5">★★★★★ (5 - Excelente)</option><option value="4">★★★★☆ (4 - Muito bom)</option>
                            <option value="3">★★★☆☆ (3 - Bom)</option><option value="2">★★☆☆☆ (2 - Regular)</option><option value="1">★☆☆☆☆ (1 - Ruim)</option>
                        </select>
                        <span style="font-size:13px;color:#bbb;">Comentando como <strong style="color:#ffca28;">${rotuloAutorSeguro}</strong></span>
                    </div>
                    <textarea placeholder="Conte o que achou dos detalhes, pintura e acabamento desta figure..." required></textarea>
                    <div class="acoes-comentario-sr"><button type="submit" class="btn-enviar-comentario">Enviar</button><button type="button" class="btn-limpar-comentario">Limpar</button></div>
                </form>
                <p class="aviso-elegibilidade-avaliacao" style="color:#ffca28;font-size:13px;margin:10px 0;"></p>
                <div class="lista-novos-comentarios"></div>`;
        }

        const chave = `comentarios_${produtoSlug}`;
        const form = container.querySelector('.form-comentario-html');
        const aviso = container.querySelector('.aviso-elegibilidade-avaliacao');
        const lista = container.querySelector('.lista-novos-comentarios');
        const mediaEl = container.querySelector('.media-avaliacoes-sr');
        const normalizar = (v) => String(v || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        function obterIdentidade() {
            let cpf = '';
            try { cpf = String(JSON.parse(localStorage.getItem('clienteLogado') || '{}')?.cpf || '').replace(/\D/g, ''); } catch {}
            return { email: usuarioAtual, cpf };
        }
        function jaComprouProduto() {
            if (!estaLogado || !usuarioAtual) return false;
            const id = obterIdentidade();
            let pedidos = [];
            try { pedidos = JSON.parse(localStorage.getItem('pedidosShadowRealm') || '[]'); } catch {}
            return Array.isArray(pedidos) && pedidos.some((pedido) => {
                const emailOk = id.email && String(pedido.clienteEmail || '').toLowerCase() === id.email;
                const cpfOk = id.cpf && String(pedido.clienteCpf || '').replace(/\D/g, '') === id.cpf;
                const status = normalizar(pedido.status);
                if (!(emailOk || cpfOk) || status.includes('cancel')) return false;
                return Array.isArray(pedido.itens) && pedido.itens.some((item) => normalizar(item.nome || item.titulo || item.produto) === normalizar(nomeProduto));
            });
        }
        function jaAvaliou(salvos) {
            let mapa = {};
            try { mapa = JSON.parse(localStorage.getItem('avaliacoesFeitasShadowRealm') || '{}'); } catch {}
            const listaUser = Array.isArray(mapa[usuarioAtual]) ? mapa[usuarioAtual] : [];
            return listaUser.includes(produtoSlug) || salvos.some((item) => String(item.autorId || '').toLowerCase() === usuarioAtual);
        }
        function obterListaComentarios() {
            let salvos = lerJsonVitriniSR(chave, []);
            if (!Array.isArray(salvos)) salvos = [];
            // Remove os comentários demonstrativos que existiam no protótipo anterior.
            salvos = salvos.filter((item) => !String(item.autorId || '').startsWith('seed'));
            return salvos;
        }
        function atualizarPermissao(salvos) {
            const comprou = jaComprouProduto();
            const avaliou = jaAvaliou(salvos);
            if (form) form.style.display = comprou && !avaliou ? 'block' : 'none';
            if (!estaLogado || !usuarioAtual) aviso.textContent = 'Para avaliar, entre na sua conta e compre esta figure.';
            else if (!comprou) aviso.textContent = 'A avaliação fica disponível somente após uma compra desta figure.';
            else if (avaliou) aviso.textContent = 'Você já avaliou esta figure. É permitida apenas uma avaliação por produto.';
            else aviso.textContent = 'Compra identificada! Você pode avaliar esta figure uma única vez.';
        }
        function renderizar() {
            if (!lista) return;
            const salvos = obterListaComentarios();
            localStorage.setItem(chave, JSON.stringify(salvos));
            const soma = salvos.reduce((acc, item) => acc + (Number(item.nota) || 5), 0);
            mediaEl.textContent = salvos.length ? `• ★ ${(soma / salvos.length).toFixed(1).replace('.', ',')} (${salvos.length} avaliações)` : '';
            lista.innerHTML = '';
            if (!salvos.length) lista.innerHTML = '<p style="color:#aaa;font-size:15px;">Ainda não há avaliações verificadas para esta figure.</p>';
            salvos.slice().reverse().forEach((item) => {
                const nota = Math.min(5, Math.max(1, Number(item.nota) || 5));
                const div = document.createElement('div');
                div.className = 'comentarios';
                div.innerHTML = `<h2><span>${escVitriniSR(item.autor || 'Colecionador')}</span><span style="color:#ffca28;font-size:15px;">${'★'.repeat(nota)}${'☆'.repeat(5-nota)}</span></h2><p>${escVitriniSR(item.texto || '')}</p><small style="color:#888;">${escVitriniSR(item.data || '')} • Compra verificada no protótipo</small>`;
                lista.appendChild(div);
            });
            atualizarPermissao(salvos);
        }
        if (form && form.dataset.listenerAtivo !== 'true') {
            form.dataset.listenerAtivo = 'true';
            form.querySelector('.btn-limpar-comentario')?.addEventListener('click', () => form.reset());
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const salvos = obterListaComentarios();
                if (!jaComprouProduto()) { atualizarPermissao(salvos); return; }
                if (jaAvaliou(salvos)) { atualizarPermissao(salvos); return; }
                const texto = form.querySelector('textarea')?.value.trim() || '';
                const nota = Math.min(5, Math.max(1, Number(form.querySelector('select')?.value) || 5));
                if (!texto) return;
                salvos.push({ autorId: usuarioAtual, autor: nomeUsuario, nota, texto, data: new Date().toLocaleDateString('pt-BR') });
                localStorage.setItem(chave, JSON.stringify(salvos));
                let mapa = {};
                try { mapa = JSON.parse(localStorage.getItem('avaliacoesFeitasShadowRealm') || '{}'); } catch {}
                if (!Array.isArray(mapa[usuarioAtual])) mapa[usuarioAtual] = [];
                mapa[usuarioAtual].push(produtoSlug);
                localStorage.setItem('avaliacoesFeitasShadowRealm', JSON.stringify(mapa));
                const coins = Math.max(0, Number(localStorage.getItem('sr_mkt_shadow_coins')) || 0);
                localStorage.setItem('sr_mkt_shadow_coins', String(coins + 15));
                window.dispatchEvent(new CustomEvent('sr:coins-atualizadas', { detail: { saldo: coins + 15 } }));
                form.reset();
                renderizar();
            });
        }
        renderizar();
    });
}