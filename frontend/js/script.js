const API = {
    async requisicao(url, metodo = 'GET', dados = null) {
        const configuracao = {
            method: metodo,
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            }
        };

        if (dados) {
            configuracao.body = JSON.stringify(dados);
        }

        const resposta = await fetch(url, configuracao);

        const resultado = await resposta.json().catch(() => ({}));

        if (!resposta.ok) {
            throw new Error(
                resultado.mensagem || resultado.erro || 'Erro na operação.'
            );
        }

        return resultado;
    }
};

// Função para sair da conta
async function sair() {
    try {
        await API.requisicao('/api/usuarios/logout', 'POST');

        window.location.href = '/login.html';
    } catch (erro) {
        alert(erro.message);
    }
}

// Função para verificar se o usuário está logado
async function verificarLogin() {
    try {
        await API.requisicao('/api/usuarios/sessao');
    } catch (erro) {
        window.location.href = '/login.html';
    }
}