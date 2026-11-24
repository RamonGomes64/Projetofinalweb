
const formLogin = document.getElementById('formLogin');

formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const mensagem = document.getElementById('mensagem');

    try {
        await API.requisicao('/api/usuarios/login', 'POST', {
            email,
            senha
        });

        window.location.href = '/index.html';

    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.className = 'text-center mt-3 text-danger';
    }
});
