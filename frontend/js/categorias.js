
const formularioCategoria = document.getElementById('formCategoria');

async function carregarCategorias() {
    try {
        const categorias = await API.requisicao('/api/categorias');

        document.getElementById('listaCategorias').innerHTML =
            categorias.map(c => `
                <tr>
                    <td>${c.id}</td>
                    <td>${c.nome}</td>
                    <td>${c.descricao || ''}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editarCategoria(${c.id})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="excluirCategoria(${c.id})">Excluir</button>
                    </td>
                </tr>
            `).join('');

    } catch (erro) {
        alert(erro.message);
    }
}

formularioCategoria.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const id = document.getElementById('id').value;

    const dados = {
        nome: document.getElementById('nome').value,
        descricao: document.getElementById('descricao').value
    };

    try {
        if (id) {
            await API.requisicao(`/api/categorias/${id}`, 'PUT', dados);
        } else {
            await API.requisicao('/api/categorias', 'POST', dados);
        }

        alert('Categoria salva com sucesso!');
        limparFormulario();
        carregarCategorias();

    } catch (erro) {
        alert(erro.message);
    }
});

async function editarCategoria(id) {
    try {
        const categoria = await API.requisicao(`/api/categorias/${id}`);

        document.getElementById('id').value = categoria.id;
        document.getElementById('nome').value = categoria.nome;
        document.getElementById('descricao').value = categoria.descricao || '';
        document.getElementById('tituloFormulario').textContent = 'Editar categoria';

        window.scrollTo(0, 0);

    } catch (erro) {
        alert(erro.message);
    }
}

async function excluirCategoria(id) {
    if (!confirm('Deseja realmente excluir esta categoria?')) return;

    try {
        await API.requisicao(`/api/categorias/${id}`, 'DELETE');
        alert('Categoria excluída!');
        carregarCategorias();

    } catch (erro) {
        alert(erro.message);
    }
}

function limparFormulario() {
    formularioCategoria.reset();
    document.getElementById('id').value = '';
    document.getElementById('tituloFormulario').textContent = 'Cadastrar categoria';
}

verificarLogin();
carregarCategorias();
