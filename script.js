// Credenciais de teste
const USUARIO_CORRETO = 'admin@exemplo.com';
const SENHA_CORRETA = '12345';

// Elementos DOM
const loginForm = document.getElementById('loginForm');
const loggedStatus = document.getElementById('loggedStatus');
const feedbackMessage = document.getElementById('feedbackMessage');
const navLinkLogin = document.getElementById('navLinkLogin');
const btnLogout = document.getElementById('btnLogout');
const loginStatusText = document.getElementById('loginStatusText');


/**
 * @description Exibe uma mensagem de feedback usando o componente Alert do Bootstrap.
 * @param {string} message - A mensagem a ser exibida.
 * @param {('success'|'danger')} type - O tipo de alerta (cor).
 */
function showFeedback(message, type) {
    // 1. Limpa e esconde mensagens anteriores
    feedbackMessage.classList.remove('d-block', 'alert-success', 'alert-danger');
    feedbackMessage.classList.add('d-none');
    feedbackMessage.textContent = '';
    
    // 2. Adiciona nova mensagem e classes para exibir
    feedbackMessage.textContent = message;
    feedbackMessage.classList.add(`alert-${type}`, 'd-block');
    feedbackMessage.classList.remove('d-none');
}

/**
 * @description Função principal para processar o login.
 * @param {Event} evento - O evento de submissão do formulário.
 */
function fazerLogin(evento) {
    evento.preventDefault();

    const email = document.getElementById("emailLogin").value.trim();
    const senha = document.getElementById("senhaLogin").value.trim();

    if (email === "" || senha === "") {
        showFeedback("Erro: Preencha todos os campos para fazer login.", 'danger');
        return;
    }

    // 1. Validação das Credenciais
    if (email === USUARIO_CORRETO && senha === SENHA_CORRETA) {
        
        // 2. Sucesso: Salvar em LocalStorage
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('lastUser', email);

        showFeedback(`Login realizado com sucesso! Bem-vindo(a), ${email}.`, 'success');
        
        // 3. Atualizar a Interface do Usuário
        updateUI();

        // Limpa os campos do formulário após o sucesso
        document.getElementById("emailLogin").value = "";
        document.getElementById("senhaLogin").value = "";

    } else {
        // 2. Falha
        showFeedback("Erro! E-mail ou senha incorretos.", 'danger');
    }
}

/**
 * @description Remove o estado de login do LocalStorage e atualiza a UI.
 */
function fazerLogout() {
    // 1. Remover item do LocalStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('lastUser');
    
    // 2. Atualizar a Interface do Usuário
    updateUI();
    
    // Opcional: Mostrar uma breve mensagem de logout
    showFeedback('Você foi desconectado(a).', 'success');
}

/**
 * @description Atualiza os elementos da interface (Navbar e Seção Login) 
 * com base no estado de login salvo no LocalStorage.
 */
function updateUI() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const lastUser = localStorage.getItem('lastUser');

    // 1. Seção Login
    if (isLoggedIn) {
        loginForm.classList.add('d-none'); // Esconde o formulário
        loggedStatus.classList.remove('d-none'); // Mostra a mensagem de logado
        loginStatusText.textContent = `Logado(a) como: ${lastUser}`;
    } else {
        loginForm.classList.remove('d-none'); // Mostra o formulário
        loggedStatus.classList.add('d-none'); // Esconde a mensagem de logado
        loginStatusText.textContent = 'Faça login para continuar.';
    }

    // 2. Barra de Navegação (Navbar)
    if (isLoggedIn) {
        navLinkLogin.classList.add('d-none'); // Esconde o link "Login"
        btnLogout.classList.remove('d-none'); // Mostra o botão "Sair"
    } else {
        navLinkLogin.classList.remove('d-none'); // Mostra o link "Login"
        btnLogout.classList.add('d-none'); // Esconde o botão "Sair"
    }
}

// Inicializa a UI na carga da página para verificar o LocalStorage
window.addEventListener('load', updateUI);