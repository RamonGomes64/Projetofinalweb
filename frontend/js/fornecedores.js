
const formularioFornecedor = document.getElementById('formFornecedor');

async function carregarFornecedores() {
    try {
        const fornecedores = await API.requisicao('/api/fornecedores');

        document.getElementById('listaFornecedores').innerHTML =
            fornecedores.map(f => `
                <tr>
                    <td>${f.id}</td>
                    <td>${f.nome}</td>
                    <td>${f.telefone || ''}</td>
                    <td>${f.email || ''}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editarFornecedor(${f.id})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="excluirFornecedor(${f.id})">Excluir</button>
                    </td>
                </tr>
            `).join('');

    } catch (erro) {
        alert(erro.message);
    }
}

formularioFornecedor.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const id = document.getElementById('id').value;

    const dados = {
        nome: document.getElementById('nome').value,
        telefone: document.getElementById('telefone').value,
        email: document.getElementById('email').value
    };

    try {
        if (id) {
            await API.requisicao(`/api/fornecedores/${id}`, 'PUT', dados);
        } else {
            await API.requisicao('/api/fornecedores', 'POST', dados);
        }

        alert('Fornecedor salvo com sucesso!');
        limparFormulario();
        carregarFornecedores();

    } catch (erro) {
        alert(erro.message);
    }
});

async function editarFornecedor(id) {
    try {
        const fornecedor = await API.requisicao(`/api/fornecedores/${id}`);

        document.getElementById('id').value = fornecedor.id;
        document.getElementById('nome').value = fornecedor.nome;
        document.getElementById('telefone').value = fornecedor.telefone || '';
        document.getElementById('email').value = fornecedor.email || '';
        document.getElementById('tituloFormulario').textContent = 'Editar fornecedor';

        window.scrollTo(0, 0);

    } catch (erro) {
        alert(erro.message);
    }
}

async function excluirFornecedor(id) {
    if (!confirm('Deseja realmente excluir este fornecedor?')) return;

    try {
        await API.requisicao(`/api/fornecedores/${id}`, 'DELETE');
        alert('Fornecedor excluído!');
        carregarFornecedores();

    } catch (erro) {
        alert(erro.message);
    }
}

function limparFormulario() {
    formularioFornecedor.reset();
    document.getElementById('id').value = '';
    document.getElementById('tituloFormulario').textContent = 'Cadastrar fornecedor';
}

verificarLogin();
carregarFornecedores();
