// Inicialização do módulo de conta: organiza a instalação dos recursos complementares quando a página estiver pronta.
function iniciarContaShadowRealm() {
    injetarEstilosConta();
    injetarEditarPerfilNoMenu();
    injetarForcaSenhaCadastro();
    injetarEsqueciSenhaLogin();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarContaShadowRealm);
// Se o perfil não estava na lista local, inclui o registro atualizado.
} else {
    iniciarContaShadowRealm();
}

// Configura o fechamento de um diálogo ao clicar na área externa do conteúdo.
function habilitarFechoBackdropDialog(dialog) {
    if (!dialog || dialog.dataset.backdropBound === 'true') return;
    dialog.dataset.backdropBound = 'true';
    // Observa cliques dentro do elemento dialog.
dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            dialog.close();
        }
    });
}

// Cria uma folha de estilos complementar para os componentes de conta construídos via JavaScript.
function injetarEstilosConta() {
    if (document.getElementById('estilos-conta-sr')) return;
    const style = document.createElement('style');
    style.id = 'estilos-conta-sr';
    style.textContent = `
        .forca-senha-wrapper {
            width: 80%;
            margin: 3px auto 2px auto;
            text-align: left;
            line-height: 1.1;
        }
        .forca-senha-barra-bg {
            width: 100%;
            height: 4px;
            background: #2b2b2b;
            border-radius: 4px;
            overflow: hidden;
        }
        .forca-senha-barra-fill {
            height: 100%;
            width: 0%;
            transition: width 0.25s ease, background-color 0.25s ease;
        }
        .forca-senha-texto {
            display: block;
            font-size: 11px;
            margin-top: 2px;
            font-weight: bold;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        form[name="frmcadastro"].formLogin {
            height: auto !important;
            min-height: 360px;
            padding-bottom: 15px;
        }
        dialog.modal-conta-sr[open] {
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
            max-width: 440px;
            width: 92%;
            z-index: 9999;
        }
        dialog.modal-conta-sr::backdrop {
            background: rgba(0, 0, 0, 0.78);
        }
        .modal-conta-sr h2 {
            text-align: center;
            color: #ffca28;
            margin-bottom: 15px;
            font-size: 22px;
        }
        .modal-conta-sr label {
            display: block;
            text-align: left;
            font-size: 14px;
            font-weight: bold;
            margin: 10px 0 4px 0;
            color: #eee;
        }
        .modal-conta-sr input {
            width: 100% !important;
            box-sizing: border-box;
            padding: 10px !important;
            margin: 0 !important;
            border-radius: 8px !important;
            border: 1px solid #b82929 !important;
            background: #121212 !important;
            color: #fff !important;
        }
        .modal-conta-sr .forca-senha-wrapper {
            width: 100%;
            margin: 5px 0 6px 0;
        }
        .modal-conta-acoes {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 18px;
        }
        .btn-conta-primario {
            background: #b82929 !important;
            color: #fff !important;
            border: none !important;
            padding: 9px 16px !important;
            border-radius: 8px !important;
            font-weight: bold;
            cursor: pointer;
            width: auto !important;
            height: auto !important;
        }
        .btn-conta-secundario {
            background: #333 !important;
            color: #fff !important;
            border: 1px solid #555 !important;
            padding: 9px 16px !important;
            border-radius: 8px !important;
            cursor: pointer;
            width: auto !important;
            height: auto !important;
        }
    `;
    document.head.appendChild(style);
}

// Recupera a lista de contas existentes e identifica qual chave do armazenamento contém os dados.
function lerUsuariosCadastrados() {
    // Reúne nomes de chaves possíveis para compatibilidade com as formas de armazenamento do projeto.
const chavesPossiveis = ['usuariosShadowRealm', 'clientesShadowRealm', 'usuarios', 'clientes'];
    // Testa cada chave conhecida até encontrar uma lista de usuários válida.
for (const chave of chavesPossiveis) {
        // Tenta converter o texto JSON sem interromper o restante da página se houver erro.
try {
            const dados = JSON.parse(localStorage.getItem(chave));
            if (Array.isArray(dados) && dados.length > 0) {
                return { chave, lista: dados };
            }
        // Ignora uma chave com JSON inválido e continua procurando outra.
} catch {}
    }
    return { chave: 'usuariosShadowRealm', lista: [] };
}

// Localiza o registro do cliente atualmente conectado para preencher e editar seu perfil.
function obterPerfilLogado() {
    // Confere se o navegador indica que existe uma sessão autenticada.
const estaLogado = localStorage.getItem('usuarioLogado') === 'true';
    const emailAtual = (localStorage.getItem('usuarioAtual') || '').trim();
    if (!estaLogado && !emailAtual) return null;

    // Recupera os cadastros salvos para procurar o usuário conectado.
const { lista } = lerUsuariosCadastrados();
    // Procura um registro cujo e-mail seja igual ao e-mail da sessão.
const encontrado = lista.find(u =>
        u.email && u.email.toLowerCase() === emailAtual.toLowerCase()
    );

    let clienteObj = {};
    try {
        clienteObj = JSON.parse(localStorage.getItem('clienteLogado')) || {};
    } catch {}

    return {
        nome: encontrado?.nome || clienteObj.nome || localStorage.getItem('usuarioNome') || (emailAtual.includes('@') ? emailAtual.split('@')[0] : emailAtual),
        email: encontrado?.email || clienteObj.email || emailAtual,
        cpf: encontrado?.cpf || clienteObj.cpf || '',
        senha: encontrado?.senha || clienteObj.senha || ''
    };
}

// Padroniza o CPF durante a digitação, acrescentando pontos e hífen.
function formatarCampoCpf(valor) {
    const v = String(valor || '').replace(/\D/g, '').slice(0, 11);
    return v
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
}

// Adiciona uma barra e um texto que ajudam a pessoa a visualizar a força da senha escolhida.
function anexarMedidorForcaSenha(inputSenha) {
    if (!inputSenha || inputSenha.dataset.medidorAtivo === 'true') return;
    inputSenha.dataset.medidorAtivo = 'true';

    // Cria um contêiner que agrupa a barra e o texto do medidor.
const wrapper = document.createElement('div');
    wrapper.className = 'forca-senha-wrapper';
    wrapper.innerHTML = `
        <div class="forca-senha-barra-bg">
            <div class="forca-senha-barra-fill"></div>
        </div>
        <small class="forca-senha-texto" style="color:#888;">Força da senha</small>
    `;

    const containerPai = inputSenha.parentElement;
    containerPai.insertAdjacentElement('afterend', wrapper);

    const fill = wrapper.querySelector('.forca-senha-barra-fill');
    const texto = wrapper.querySelector('.forca-senha-texto');

    // Recalcula a força sempre que a pessoa digitar, apagar ou alterar a senha.
inputSenha.addEventListener('input', () => {
        // Captura o conteúdo atual do campo para avaliar seus critérios.
const val = inputSenha.value;
        if (!val) {
            fill.style.width = '0%';
            fill.style.backgroundColor = '';
            texto.style.color = '#888';
            texto.textContent = 'Força da senha';
            return;
        }

        // Inicia a pontuação que representa a quantidade de critérios atendidos.
let pontos = 0;
        // Soma um ponto se a senha tiver pelo menos oito caracteres.
if (val.length >= 8) pontos++;
        if (val.length >= 10) pontos++;
        // Soma um ponto se houver ao menos uma letra maiúscula.
if (/[A-Z]/.test(val)) pontos++;
        if (/[0-9]/.test(val)) pontos++;
        // Soma um ponto se houver ao menos um símbolo ou caractere especial.
if (/[^A-Za-z0-9]/.test(val)) pontos++;

        if (pontos <= 2) {
            fill.style.width = '33%';
            fill.style.backgroundColor = '#ff4d4d';
            texto.style.color = '#ff4d4d';
            texto.textContent = 'Senha fraca (mín. 8 chars com letras e números)';
        } else if (pontos <= 4) {
            fill.style.width = '68%';
            fill.style.backgroundColor = '#ffca28';
            texto.style.color = '#ffca28';
            texto.textContent = 'Senha média';
        } else {
            fill.style.width = '100%';
            fill.style.backgroundColor = '#00e676';
            texto.style.color = '#00e676';
            texto.textContent = 'Senha forte ✔';
        }
    });
}

// Localiza o campo de senha na página de cadastro e instala o medidor de força.
function injetarForcaSenhaCadastro() {
    // Busca o formulário de cadastro pelo nome definido no HTML.
const formCadastro = document.querySelector('form[name="frmcadastro"]');
    if (!formCadastro) return;
    // Localiza o campo de senha dentro do formulário encontrado.
const inputSenha = formCadastro.querySelector('#senha');
    // Reutiliza a função genérica para criar o medidor nesse campo.
anexarMedidorForcaSenha(inputSenha);
}

// Acrescenta à página de login um link e uma janela para recuperação da senha.
function injetarEsqueciSenhaLogin() {
    // Localiza o formulário de login no qual o link será inserido.
const formLogin = document.querySelector('form[name="frmlogin"]');
    if (!formLogin || document.getElementById('link-esqueci-senha')) return;

    const inputSenhaLogin = formLogin.querySelector('#senha');
    const containerSenha = inputSenhaLogin ? inputSenhaLogin.parentElement : null;

    // Cria o link clicável para abrir a recuperação de senha.
const linkRecuperar = document.createElement('a');
    // Define um destino neutro porque a ação será controlada por evento JavaScript.
linkRecuperar.href = '#';
    linkRecuperar.id = 'link-esqueci-senha';
    // Define o texto visível para o usuário.
linkRecuperar.textContent = 'Esqueci minha senha';
    linkRecuperar.style.cssText = 'display: inline-block; margin-top: 8px; color: #ffca28; font-size: 13px; text-decoration: underline; cursor: pointer;';

    if (containerSenha) {
        containerSenha.insertAdjacentElement('afterend', linkRecuperar);
    } else {
        // Insere o link dentro do formulário de login.
formLogin.appendChild(linkRecuperar);
    }

    // Cria uma janela de diálogo para receber e validar os dados da recuperação.
const dialogRec = document.createElement('dialog');
    dialogRec.id = 'modalEsqueciSenhaSR';
    dialogRec.className = 'modal-conta-sr';
    // Monta os campos e botões da recuperação usando uma estrutura HTML em texto.
dialogRec.innerHTML = `
        <h2>🔑 Recuperar Senha</h2>
        <p style="font-size:13px; color:#ccc; text-align:center; margin-bottom:10px;">
            Informe o e-mail da sua conta para definir uma nova senha.
        </p>
        <form id="formRecuperarSenhaSR">
            <label for="rec-email">E-mail cadastrado:</label>
            <input type="email" id="rec-email" placeholder="seuemail@exemplo.com" required>

            <label for="rec-nova-senha">Nova senha (mín. 8 caracteres, letras e números):</label>
            <div style="position:relative;">
                <input type="password" id="rec-nova-senha" placeholder="Digite a nova senha" required>
            </div>

            <label for="rec-confirma-senha">Confirmar nova senha:</label>
            <input type="password" id="rec-confirma-senha" placeholder="Repita a nova senha" required>

            <small id="msg-recuperar-senha" style="display:block; margin-top:8px; font-weight:bold;"></small>

            <div class="modal-conta-acoes">
                <button type="button" class="btn-conta-secundario" id="btnFecharRecSenha">Cancelar</button>
                <button type="submit" class="btn-conta-primario">Salvar Nova Senha</button>
            </div>
        </form>
    `;
    // Insere o diálogo no documento para que possa ser exibido.
document.body.appendChild(dialogRec);
    habilitarFechoBackdropDialog(dialogRec);

    // Recupera o campo de nova senha que receberá o medidor de força.
const inputNovaSenhaRec = dialogRec.querySelector('#rec-nova-senha');
    // Aplica o medidor de força também à senha criada durante a recuperação.
anexarMedidorForcaSenha(inputNovaSenhaRec);

    // Define o que acontece quando a pessoa escolhe recuperar a senha.
linkRecuperar.addEventListener('click', (e) => {
        // Evita que o link navegue para o símbolo #.
// Impede o recarregamento padrão da página.
// Evita a navegação padrão do link.
e.preventDefault();
        // Aproveita o e-mail já digitado na tela de login para facilitar o preenchimento da recuperação.
const emailDigitado = formLogin.querySelector('#email')?.value.trim() || '';
        // Copia o e-mail para o campo correspondente no diálogo.
dialogRec.querySelector('#rec-email').value = emailDigitado;
        // Limpa uma possível senha antiga antes de abrir novamente a janela.
dialogRec.querySelector('#rec-nova-senha').value = '';
        // Limpa a confirmação da senha para evitar reaproveitar valores anteriores.
dialogRec.querySelector('#rec-confirma-senha').value = '';
        // Apaga mensagens anteriores de erro ou sucesso.
dialogRec.querySelector('#msg-recuperar-senha').textContent = '';
        inputNovaSenhaRec?.dispatchEvent(new Event('input'));
        // Abre o diálogo nativo por cima da página.
dialogRec.showModal();
    });

    // Configura o botão que fecha a janela sem alterar a senha.
dialogRec.querySelector('#btnFecharRecSenha').addEventListener('click', () => {
        // Fecha o diálogo de recuperação.
dialogRec.close();
    });

    // Intercepta o envio do formulário de recuperação para validar os campos antes de salvar.
dialogRec.querySelector('#formRecuperarSenhaSR').addEventListener('submit', async (e) => {
        e.preventDefault();
        // Lê e padroniza o e-mail da conta que terá a senha alterada.
const email = dialogRec.querySelector('#rec-email').value.trim().toLowerCase();
        // Recupera a nova senha digitada.
const novaSenha = dialogRec.querySelector('#rec-nova-senha').value;
        // Recupera a repetição da senha para comparar os dois campos.
const confirmaSenha = dialogRec.querySelector('#rec-confirma-senha').value;
        // Guarda o elemento em que serão exibidas mensagens de validação.
const msgEl = dialogRec.querySelector('#msg-recuperar-senha');

        // Define o padrão mínimo: oito caracteres, pelo menos uma letra e um número.
const expRegsenha = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
        // Se a senha não atingir os critérios, apresenta o erro e não continua.
if (!expRegsenha.test(novaSenha)) {
            msgEl.style.color = '#ff4d4d';
            msgEl.textContent = 'A nova senha deve ter no mínimo 8 caracteres, com letras e números.';
            return;
        }
        // Garante que a senha e sua confirmação sejam idênticas.
if (novaSenha !== confirmaSenha) {
            msgEl.style.color = '#ff4d4d';
            msgEl.textContent = 'As senhas não coincidem.';
            return;
        }

        // Recupera a lista de usuários e a chave em que ela está armazenada.
// Recupera a lista e a chave de armazenamento para atualizar o registro correto.
const { chave, lista } = lerUsuariosCadastrados();
        // Procura a posição do usuário cujo e-mail corresponde ao informado.
let idx = lista.findIndex(u => u.email && u.email.toLowerCase() === email);

        // Se não encontrou na lista local, tenta localizar o cadastro na base inicial.
if (idx === -1) {
            try {
                // Consulta o arquivo de cadastros iniciais para verificar se a conta está nele.
const resp = await fetch('clientes.json');
                // Continua somente se o arquivo foi carregado com sucesso.
if (resp.ok) {
                    // Converte o conteúdo JSON para uma lista JavaScript.
const clientesJSON = await resp.json();
                    // Verifica se o conteúdo é uma lista e procura nela o e-mail informado.
const clienteBase = Array.isArray(clientesJSON)
                        ? clientesJSON.find(u => u.email && u.email.toLowerCase() === email)
                        : null;
                    // Quando a conta existe no arquivo inicial, cria uma cópia local com a nova senha.
if (clienteBase) {
                        // Copia os dados do registro original e substitui a senha pela nova senha escolhida.
lista.push({ ...clienteBase, senha: novaSenha });
                        // Guarda a posição do registro que acabou de ser incluído.
idx = lista.length - 1;
                    }
                }
            } catch {}
        }

        if (idx === -1) {
            msgEl.style.color = '#ff4d4d';
            // Informa que não existe conta correspondente ao e-mail informado.
msgEl.textContent = 'Nenhuma conta encontrada com este e-mail.';
            return;
        }

        // Atualiza a senha no registro encontrado.
lista[idx].senha = novaSenha;
        // Salva a lista atualizada no armazenamento local do navegador.
// Persiste todas as alterações convertendo a lista para JSON.
localStorage.setItem(chave, JSON.stringify(lista));

        msgEl.style.color = '#00e676';
        // Apresenta a confirmação de que a senha foi atualizada.
msgEl.textContent = '✔ Senha alterada com sucesso! Já pode fazer login.';

        // Aguarda um curto intervalo para que a pessoa consiga ler a mensagem de sucesso.
// Aguarda um pequeno intervalo para que a mensagem de sucesso possa ser lida.
setTimeout(() => {
            dialogRec.close();
            // Localiza o e-mail do formulário principal para preenchê-lo automaticamente.
const campoEmailLogin = formLogin.querySelector('#email');
            // Localiza a senha do login para deixá-la limpa.
const campoSenhaLogin = formLogin.querySelector('#senha');
            // Reaproveita o e-mail da recuperação na tela de login.
if (campoEmailLogin) campoEmailLogin.value = email;
            // Não preenche a senha automaticamente; a pessoa deve digitá-la novamente.
if (campoSenhaLogin) campoSenhaLogin.value = '';
        }, 1200);
    });
}

// Acrescenta ao menu do cliente um link para atualizar as próprias informações cadastrais.
function injetarEditarPerfilNoMenu() {
    // Localiza a área de navegação dentro do menu do usuário.
const navUsuario = document.querySelector('#modalCliente .nav-usuario');
    // Recupera os dados do cliente que está conectado.
// Recupera os dados atuais da conta para preencher o formulário.
const perfil = obterPerfilLogado();
    // Só cria a opção se o menu e o perfil existirem e se o link ainda não tiver sido adicionado.
if (!navUsuario || !perfil || document.getElementById('link-editar-perfil')) return;

    // Cria o link que abrirá a edição do perfil.
const linkEditar = document.createElement('a');
    // Define destino neutro porque a navegação será substituída por uma ação JavaScript.
linkEditar.href = '#';
    // Identifica o link para impedir sua criação repetida.
linkEditar.id = 'link-editar-perfil';
    // Texto e ícone que serão apresentados no menu.
linkEditar.textContent = '✏️ Editar Perfil';
    // Registra a ação executada ao clicar em editar perfil.
linkEditar.addEventListener('click', (e) => {
        e.preventDefault();
        // Fecha o menu principal antes de abrir a janela de edição, se a função estiver disponível.
if (typeof fechaModalCliente === 'function') fechaModalCliente();
        // Abre e preenche o formulário de edição com os dados atuais do cliente.
abrirModalEditarPerfil();
    });

    // Procura o link Sair para posicionar a opção de edição logo antes dele.
const linkSair = Array.from(navUsuario.querySelectorAll('a')).find(a => a.textContent.trim().toLowerCase() === 'sair');
    // Insere Editar Perfil antes do link de saída quando ele está presente.
if (linkSair) navUsuario.insertBefore(linkEditar, linkSair);
    // Caso não exista link Sair, adiciona a edição no final do menu.
else navUsuario.appendChild(linkEditar);

    // Evita criar mais de uma janela de edição no mesmo documento.
if (!document.getElementById('modalEditarPerfilSR')) {
        // Cria o diálogo que conterá o formulário de edição do cliente.
const dialogPerfil = document.createElement('dialog');
        // Define um id único para encontrar o diálogo em outras funções.
dialogPerfil.id = 'modalEditarPerfilSR';
        // Aplica a classe CSS responsável pelo visual do modal de conta.
dialogPerfil.className = 'modal-conta-sr';
        // Monta o conteúdo do modal: campos de nome, e-mail, CPF, senha e botões.
dialogPerfil.innerHTML = `
            <h2>✏️ Editar Meu Perfil</h2>
            <form id="formEditarPerfilSR">
                <label for="edit-perfil-nome">Nome Completo:</label>
                <input type="text" id="edit-perfil-nome" required>

                <label for="edit-perfil-email">E-mail:</label>
                <input type="email" id="edit-perfil-email" required>

                <label for="edit-perfil-cpf">CPF:</label>
                <input type="text" id="edit-perfil-cpf" maxlength="14" placeholder="000.000.000-00">

                <label for="edit-perfil-senha">Nova Senha (deixe em branco para manter a atual):</label>
                <div style="position:relative;">
                    <input type="password" id="edit-perfil-senha" placeholder="••••••••">
                </div>

                <small id="msg-editar-perfil" style="display:block; margin-top:8px; font-weight:bold;"></small>

                <div class="modal-conta-acoes">
                    <button type="button" class="btn-conta-secundario" id="btnFecharEditarPerfil">Cancelar</button>
                    <button type="submit" class="btn-conta-primario">Salvar Alterações</button>
                </div>
            </form>
        `;
        // Insere o modal no corpo do documento para poder abri-lo.
document.body.appendChild(dialogPerfil);
        habilitarFechoBackdropDialog(dialogPerfil);

        // Localiza o campo de CPF da edição.
const inputCpfEdit = dialogPerfil.querySelector('#edit-perfil-cpf');
        if (inputCpfEdit) {
            // Aplica a máscara do CPF enquanto o usuário altera o dado.
inputCpfEdit.addEventListener('input', (e) => {
                // Substitui o conteúdo pelo CPF formatado pela função auxiliar.
e.target.value = formatarCampoCpf(e.target.value);
            });
        }

        // Localiza o campo opcional de nova senha do perfil.
const inputSenhaEdit = dialogPerfil.querySelector('#edit-perfil-senha');
        // Adiciona o indicador de força à senha, caso o usuário decida alterá-la.
anexarMedidorForcaSenha(inputSenhaEdit);

        // Configura o botão Cancelar para fechar a edição sem salvar.
dialogPerfil.querySelector('#btnFecharEditarPerfil').addEventListener('click', () => {
            dialogPerfil.close();
        });

        // Intercepta o envio para validar e salvar os novos dados sem recarregar imediatamente.
dialogPerfil.querySelector('#formEditarPerfilSR').addEventListener('submit', (e) => {
            e.preventDefault();
            // Recupera novamente o perfil atual para garantir que há uma conta válida sendo editada.
const atual = obterPerfilLogado();
            // Se a sessão não tiver perfil correspondente, não permite a alteração.
if (!atual) return;

            // Lê o novo nome e remove espaços externos.
const novoNome = dialogPerfil.querySelector('#edit-perfil-nome').value.trim();
            // Lê o novo e-mail, remove espaços e padroniza letras minúsculas.
const novoEmail = dialogPerfil.querySelector('#edit-perfil-email').value.trim().toLowerCase();
            // Lê e aplica a máscara no CPF informado.
const novoCpf = formatarCampoCpf(dialogPerfil.querySelector('#edit-perfil-cpf').value.trim());
            // Recupera a nova senha; se estiver vazia, a senha atual será mantida.
const novaSenha = dialogPerfil.querySelector('#edit-perfil-senha').value;
            // Localiza o espaço reservado para mensagens de erro e sucesso.
const msgEl = dialogPerfil.querySelector('#msg-editar-perfil');

            // Exige nome e e-mail com formato válido antes de permitir salvar.
if (!novoNome || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(novoEmail)) {
                msgEl.style.color = '#ff4d4d';
                msgEl.textContent = 'Preencha o nome e um e-mail válido.';
                return;
            }

            // Só valida a senha quando o campo foi preenchido; senha vazia significa manter a atual.
if (novaSenha && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(novaSenha)) {
                msgEl.style.color = '#ff4d4d';
                msgEl.textContent = 'A nova senha deve ter no mínimo 8 caracteres, com letras e números.';
                return;
            }

            const { chave, lista } = lerUsuariosCadastrados();
            // Localiza a posição do cadastro pelo e-mail que o usuário tinha antes da edição.
const idx = lista.findIndex(u =>
                u.email && u.email.toLowerCase() === atual.email.toLowerCase()
            );

            // Monta o objeto atualizado preservando propriedades anteriores e substituindo os campos editados.
const registroAtualizado = {
                // Copia os dados anteriores quando o registro foi encontrado, preservando campos não editados.
...(idx >= 0 ? lista[idx] : {}),
                // Define o novo nome completo.
nome: novoNome,
                // Define o novo e-mail da conta.
email: novoEmail,
                // Define o CPF com máscara.
cpf: novoCpf,
                // Usa a senha nova se foi digitada; caso contrário, mantém a senha já registrada.
senha: novaSenha ? novaSenha : (idx >= 0 ? lista[idx].senha : atual.senha)
            };

            // Se o usuário já estava na lista, substitui o registro na posição encontrada.
if (idx >= 0) {
                // Atualiza o objeto existente sem criar uma segunda conta.
lista[idx] = registroAtualizado;
            } else {
                // Adiciona o objeto do perfil ao final da lista.
lista.push(registroAtualizado);
            }

            localStorage.setItem(chave, JSON.stringify(lista));
            // Atualiza o identificador da sessão para acompanhar o novo e-mail.
localStorage.setItem('usuarioAtual', novoEmail);
            // Atualiza o nome utilizado na saudação do menu.
localStorage.setItem('usuarioNome', novoNome);
            // Avisa outros recursos do site que os dados do usuário foram modificados.
window.dispatchEvent(new CustomEvent('sr:usuario-atualizado'));
            // Atualiza a cópia dos dados do cliente que está conectada.
localStorage.setItem('clienteLogado', JSON.stringify(registroAtualizado));

            // Se o e-mail mudou, verifica se é necessário transferir a referência aos cartões antigos.
if (atual.email && atual.email.toLowerCase() !== novoEmail) {
                // Busca os cartões associados ao e-mail anterior.
const cartoesAntigos = localStorage.getItem(`cartoesShadowRealm_${atual.email.toLowerCase()}`);
                // Só copia os cartões se houver dados salvos na chave antiga.
if (cartoesAntigos) {
                    // Cria a chave dos cartões usando o novo e-mail para manter a associação com a conta editada.
localStorage.setItem(`cartoesShadowRealm_${novoEmail}`, cartoesAntigos);
                }
            }

            msgEl.style.color = '#00e676';
            // Exibe uma mensagem confirmando a gravação das alterações.
msgEl.textContent = '✔ Perfil atualizado com sucesso!';

            setTimeout(() => {
                dialogPerfil.close();
                // Recarrega a página para que nome, e-mail e informações do menu sejam atualizados.
window.location.reload();
            }, 900);
        });
    }
}

// Função global chamada pelo link do menu para abrir a edição do perfil.
window.abrirModalEditarPerfil = function () {
    // Localiza a janela de edição que foi criada dinamicamente.
const dialog = document.getElementById('modalEditarPerfilSR');
    const perfil = obterPerfilLogado();
    // Não abre a janela se ela não existir ou se não houver um perfil autenticado.
if (!dialog || !perfil) return;

    // Localiza o campo de nova senha para limpá-lo antes de abrir a edição.
const inputSenha = dialog.querySelector('#edit-perfil-senha');
    // Preenche o nome salvo ou deixa o campo vazio se não houver valor.
dialog.querySelector('#edit-perfil-nome').value = perfil.nome || '';
    // Preenche o e-mail atualmente associado à conta.
dialog.querySelector('#edit-perfil-email').value = perfil.email || '';
    // Preenche o CPF já formatado para manter o padrão visual.
dialog.querySelector('#edit-perfil-cpf').value = formatarCampoCpf(perfil.cpf || '');
    if (inputSenha) {
        // Deixa a senha vazia para não revelar a senha atual nem substituí-la sem intenção.
inputSenha.value = '';
        // Dispara o evento input para atualizar o medidor de força após limpar o campo.
inputSenha.dispatchEvent(new Event('input'));
    }
    // Limpa mensagens antigas antes de mostrar novamente a janela.
dialog.querySelector('#msg-editar-perfil').textContent = '';
    // Exibe a janela de edição ao usuário.
dialog.showModal();
};