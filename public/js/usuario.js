document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('perfilUsuario') !== 'admin') {
        alert('Acesso restrito a administradores!');
        window.location.href = '/estoque.html';
        return;
    }

    carregarUsuarios();
});

async function carregarUsuarios() {
    try {
        const resposta = await fetch('/api/usuarios');
        if (resposta.status === 401 || resposta.status === 403) {
            alert('Sua sessão expirou. Faça login novamente.');
            window.location.href = '/login.html';
            return;
        }

        const usuarios = await resposta.json();
        const tabela = document.getElementById('tabela-usuarios');
        tabela.innerHTML = '';

        usuarios.forEach(u => {
            const badge = u.perfil === 'admin' 
                ? '<span class="badge bg-warning text-dark">Administrador</span>' 
                : '<span class="badge bg-secondary">Regular</span>';

            tabela.innerHTML += `
                <tr>
                    <td>${u.nome}</td>
                    <td>${u.email}</td>
                    <td>${badge}</td>
                    <td>
                        <button class="btn btn-outline-danger btn-sm" onclick="excluirUsuario(${u.id})">Excluir</button>
                    </td>
                </tr>
            `;
        });
    } catch (erro) {
        console.error('Erro ao carregar usuários:', erro);
    }
}

document.getElementById('form-usuario').addEventListener('submit', async (e) => {
    e.preventDefault();

    const dados = {
        nome: document.getElementById('nome-usuario').value,
        email: document.getElementById('email-usuario').value,
        senha: document.getElementById('senha-usuario').value,
        perfil: document.getElementById('perfil-usuario').value
    };

    const resposta = await fetch('/api/usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
        alert(resultado.mensagem);
        e.target.reset();
        carregarUsuarios();
    } else {
        alert(resultado.mensagem || 'Erro ao cadastrar usuário.');
    }
});

async function excluirUsuario(id) {
    if (!confirm('Tem certeza que deseja excluir este usuário?')) {
        return;
    }

    const resposta = await fetch(`/api/usuarios/${id}`, {
        method: 'DELETE'
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
        alert(resultado.mensagem);
        carregarUsuarios();
    } else {
        alert(resultado.mensagem);
    }
}
