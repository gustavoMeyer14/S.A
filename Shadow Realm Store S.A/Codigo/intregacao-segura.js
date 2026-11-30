/* integracao-segura.js */
// =========================================================
// INTEGRAÇÃO SEGURA - SHADOW REALM STORE (integracao-segura.js)
// =========================================================

(function () {
    function escIntegracaoSR(texto) {
        return String(texto ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function lerJsonIntegracaoSR(chave, fallback = null) {
        try {
            const bruto = localStorage.getItem(chave);
            if (bruto === null || bruto === '') return fallback;
            return JSON.parse(bruto);
        } catch {
            return fallback;
        }
    }

    function sincronizarEstadoGlobalSR() {
        if (typeof window.atualizarBadgeCarrinho === 'function') {
            window.atualizarBadgeCarrinho();
        }
        if (typeof window.atualizarBotoesFavoritosSR === 'function') {
            window.atualizarBotoesFavoritosSR();
        }
        if (typeof window.atualizarInterfaceEstoque === 'function') {
            window.atualizarInterfaceEstoque();
        }
    }

    function protegerModaisEFechamentoSR() {
        document.querySelectorAll('dialog').forEach((dialog) => {
            if (dialog.id === 'sr-modal-global' || dialog.getAttribute('data-sr-esc-bound') === '1') {
                return;
            }
            dialog.setAttribute('data-sr-esc-bound', '1');
            dialog.addEventListener('cancel', (e) => {
                e.preventDefault();
                if (dialog.open) dialog.close();
            });
        });
    }

    function garantirAtalhoMeusPedidosSR() {
        const navUsuario = document.querySelector('#modalCliente .nav-usuario');
        if (!navUsuario) return;

        if (!navUsuario.querySelector('a[href="pedidos.html"]')) {
            const linkPedidos = document.createElement('a');
            linkPedidos.href = 'pedidos.html';
            linkPedidos.textContent = 'Meus Pedidos';
            navUsuario.appendChild(linkPedidos);
        }
    }

    function exibirResumoSessaoSeguroSR() {
        // O nome da pessoa é mostrado discretamente no tooltip do ícone de perfil,
        // sem manter uma etiqueta fixa ao lado do cabeçalho.
        if (typeof window.atualizarNomeUsuarioTooltipShopeeSR === 'function') {
            window.atualizarNomeUsuarioTooltipShopeeSR();
        }
    }

    function observarMudancasDOMSR() {
        if (typeof MutationObserver === 'undefined' || !document.body) return;

        let agendado = false;
        const obs = new MutationObserver(() => {
            if (agendado) return;
            agendado = true;
            requestAnimationFrame(() => {
                agendado = false;
                protegerModaisEFechamentoSR();
                sincronizarEstadoGlobalSR();
            });
        });

        obs.observe(document.body, { childList: true, subtree: true });
    }

    function iniciarIntegracaoSeguraSR() {
        garantirAtalhoMeusPedidosSR();
        exibirResumoSessaoSeguroSR();
        protegerModaisEFechamentoSR();
        sincronizarEstadoGlobalSR();
        observarMudancasDOMSR();
    }

    window.escIntegracaoSR = escIntegracaoSR;
    window.lerJsonIntegracaoSR = lerJsonIntegracaoSR;
    window.sincronizarEstadoGlobalSR = sincronizarEstadoGlobalSR;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarIntegracaoSeguraSR);
    } else {
        iniciarIntegracaoSeguraSR();
    }

    if (window.promessaEstoqueSR && typeof window.promessaEstoqueSR.then === 'function') {
        window.promessaEstoqueSR.then(() => sincronizarEstadoGlobalSR());
    }

    window.addEventListener('storage', (e) => {
        const chavesMonitoradas = [
            'carrinhoShadowRealm',
            'pedidosShadowRealm',
            'usuarioLogado',
            'usuarioAtual',
            'usuarioNome'
        ];
        if (!e.key || chavesMonitoradas.includes(e.key)) {
            sincronizarEstadoGlobalSR();
            if (typeof window.atualizarNomeUsuarioTooltipShopeeSR === 'function') {
                window.atualizarNomeUsuarioTooltipShopeeSR();
            }
        }
    });
})();
window.addEventListener('sr:usuario-atualizado', () => window.atualizarNomeUsuarioTooltipShopeeSR?.());
