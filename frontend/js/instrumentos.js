
const formulario = document.getElementById('formInstrumento');

async function carregarOpcoes() {
    try {
        const categorias = await API.requisicao('/api/categorias');
        const fornecedores = await API.requisicao('/api/fornecedores');

        document.getElementById('categoria_id').innerHTML =
            '<option value="">Selecione uma categoria</option>' +
            categorias.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');

        document.getElementById('fornecedor_id').innerHTML =
            '<option value="">Selecione um fornecedor</option>' +
            fornecedores.map(f => `<option value="${f.id}">${f.nome}</option>`).join('');

    } catch (erro) {
        alert(erro.message);
    }
}

async function carregarInstrumentos() {
    try {
        const instrumentos = await API.requisicao('/api/instrumentos');

        document.getElementById('listaInstrumentos').innerHTML =
            instrumentos.map(i => `
                <tr>
                    <td>${i.codigo}</td>
                    <td>${i.nome}</td>
                    <td>R$ ${Number(i.preco).toFixed(2)}</td>
                    <td>${i.quantidade}</td>
                    <td>${i.categoria || i.categoria_id}</td>
                    <td>${i.fornecedor || i.fornecedor_id}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editarInstrumento(${i.id})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="excluirInstrumento(${i.id})">Excluir</button>
                    </td>
                </tr>
            `).join('');

    } catch (erro) {
        alert(erro.message);
    }
}

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const id = document.getElementById('id').value;

    const dados = {
        codigo: document.getElementById('codigo').value,
        nome: document.getElementById('nome').value,
        descricao: document.getElementById('descricao').value,
        preco: Number(document.getElementById('preco').value),
        quantidade: Number(document.getElementById('quantidade').value),
        categoria_id: Number(document.getElementById('categoria_id').value),
        fornecedor_id: Number(document.getElementById('fornecedor_id').value)
    };

    try {
        if (id) {
            await API.requisicao(`/api/instrumentos/${id}`, 'PUT', dados);
        } else {
            await API.requisicao('/api/instrumentos', 'POST', dados);
        }

        alert('Instrumento salvo com sucesso!');
        limparFormulario();
        carregarInstrumentos();

    } catch (erro) {
        alert(erro.message);
    }
});

async function editarInstrumento(id) {
    try {
        const instrumento = await API.requisicao(`/api/instrumentos/${id}`);

        document.getElementById('id').value = instrumento.id;
        document.getElementById('codigo').value = instrumento.codigo;
        document.getElementById('nome').value = instrumento.nome;
        document.getElementById('descricao').value = instrumento.descricao || '';
        document.getElementById('preco').value = instrumento.preco;
        document.getElementById('quantidade').value = instrumento.quantidade;
        document.getElementById('categoria_id').value = instrumento.categoria_id;
        document.getElementById('fornecedor_id').value = instrumento.fornecedor_id;
        document.getElementById('tituloFormulario').textContent = 'Editar instrumento';

        window.scrollTo(0, 0);

    } catch (erro) {
        alert(erro.message);
    }
}

async function excluirInstrumento(id) {
    if (!confirm('Deseja realmente excluir este instrumento?')) return;

    try {
        await API.requisicao(`/api/instrumentos/${id}`, 'DELETE');
        alert('Instrumento excluído!');
        carregarInstrumentos();

    } catch (erro) {
        alert(erro.message);
    }
}

function limparFormulario() {
    formulario.reset();
    document.getElementById('id').value = '';
    document.getElementById('tituloFormulario').textContent = 'Cadastrar instrumento';
}

verificarLogin();
carregarOpcoes();
carregarInstrumentos();
