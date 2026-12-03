let listaInstrumentos = [];

document.addEventListener('DOMContentLoaded', () => {
    verificarPermissaoVisual();
    carregarInstrumentos();
    carregarCategorias();

    document.getElementById('campo-busca').addEventListener('input', filtrarInstrumentos);
    document.getElementById('filtro-categoria').addEventListener('change', filtrarInstrumentos);
});

function verificarPermissaoVisual() {
    const perfil = localStorage.getItem('perfilUsuario');

    if (!perfil) {
        window.location.href = '/login.html';
        return;
    }

    if (perfil !== 'admin') {
        document.querySelectorAll('.apenas-admin').forEach(el => {
            el.classList.add('d-none');
        });
    }
}

async function carregarInstrumentos() {
    const resposta = await fetch('/api/instrumentos');
    
    if (resposta.status === 401) {
        window.location.href = '/login.html';
        return;
    }

    listaInstrumentos = await resposta.json();
    
    const selectInstrumento = document.getElementById('select-instrumento');
    selectInstrumento.innerHTML = '<option value="">Selecione um instrumento...</option>';
    listaInstrumentos.forEach(item => {
        selectInstrumento.innerHTML += `<option value="${item.id}">${item.nome} - ${item.modelo} (${item.marca}) - Atual: ${item.quantidade_estoque}</option>`;
    });

    filtrarInstrumentos();
}

function filtrarInstrumentos() {
    const termo = document.getElementById('campo-busca').value.toLowerCase();
    const categoriaId = document.getElementById('filtro-categoria').value;

    const filtrados = listaInstrumentos.filter(item => {
        const bateTexto = 
            item.nome.toLowerCase().includes(termo) ||
            item.marca.toLowerCase().includes(termo) ||
            (item.modelo && item.modelo.toLowerCase().includes(termo));

        const bateCategoria = categoriaId === '' || String(item.categoria_id) === categoriaId;

        return bateTexto && bateCategoria;
    });

    renderizarTabela(filtrados);
}

function renderizarTabela(instrumentos) {
    const perfil = localStorage.getItem('perfilUsuario');
    const tabela = document.getElementById('tabela-instrumentos');
    tabela.innerHTML = '';

    if (instrumentos.length === 0) {
        const colunas = perfil === 'admin' ? 7 : 6;
        tabela.innerHTML = `<tr><td colspan="${colunas}" class="text-center text-muted py-3">Nenhum instrumento encontrado.</td></tr>`;
        return;
    }

    instrumentos.forEach(item => {
        const colunaAcoes = perfil === 'admin' 
            ? `<td><button class="btn btn-outline-danger btn-sm" onclick="excluirInstrumento(${item.id})">Excluir</button></td>` 
            : '';

        tabela.innerHTML += `
            <tr>
                <td title="${item.descricao || ''}">${item.nome}</td>
                <td>${item.marca}</td>
                <td>${item.modelo || '-'}</td>
                <td>${item.categoria_nome || 'Sem categoria'}</td>
                <td>R$ ${Number(item.preco).toFixed(2)}</td>
                <td><span class="badge bg-secondary fs-6">${item.quantidade_estoque}</span></td>
                ${colunaAcoes}
            </tr>
        `;
    });
}

async function carregarCategorias() {
    const resposta = await fetch('/api/categorias');
    if (!resposta.ok) return;

    const categorias = await resposta.json();
    
    const selectModal = document.getElementById('novo-categoria');
    const selectFiltro = document.getElementById('filtro-categoria');

    selectModal.innerHTML = '<option value="">Selecione...</option>';
    selectFiltro.innerHTML = '<option value="">Todas as categorias</option>';

    categorias.forEach(cat => {
        selectModal.innerHTML += `<option value="${cat.id}">${cat.nome}</option>`;
        selectFiltro.innerHTML += `<option value="${cat.id}">${cat.nome}</option>`;
    });
}

document.getElementById('form-movimentacao').addEventListener('submit', async (e) => {
    e.preventDefault();

    const dados = {
        instrumento_id: document.getElementById('select-instrumento').value,
        tipo: document.getElementById('tipo-movimentacao').value,
        quantidade: document.getElementById('qtd-movimentacao').value,
        observacao: document.getElementById('obs-movimentacao').value
    };

    const resposta = await fetch('/api/movimentacoes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
        alert(resultado.mensagem);
        e.target.reset();
        bootstrap.Modal.getInstance(document.getElementById('modalMovimentacao')).hide();
        carregarInstrumentos();
    } else {
        alert(resultado.mensagem);
    }
});

document.getElementById('form-novo-instrumento').addEventListener('submit', async (e) => {
    e.preventDefault();

    const dados = {
        nome: document.getElementById('novo-nome').value,
        marca: document.getElementById('novo-marca').value,
        modelo: document.getElementById('novo-modelo').value,
        descricao: document.getElementById('novo-descricao').value,
        categoria_id: document.getElementById('novo-categoria').value,
        preco: document.getElementById('novo-preco').value,
        quantidade_estoque: document.getElementById('novo-qtd').value
    };

    const resposta = await fetch('/api/instrumentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
        alert(resultado.mensagem);
        e.target.reset();
        bootstrap.Modal.getInstance(document.getElementById('modalNovoInstrumento')).hide();
        carregarInstrumentos();
    } else {
        alert(resultado.mensagem);
    }
});

async function excluirInstrumento(id) {
    if (!confirm('Tem certeza que deseja excluir este instrumento?')) {
        return;
    }

    const resposta = await fetch(`/api/instrumentos/${id}`, {
        method: 'DELETE'
    });

    const resultado = await resposta.json();

    if (resposta.ok) {
        alert(resultado.mensagem);
        carregarInstrumentos();
    } else {
        alert(resultado.mensagem);
    }
}

async function carregarHistorico() {
    const resposta = await fetch('/api/movimentacoes');
    if (!resposta.ok) return;

    const movimentacoes = await resposta.json();
    const tabela = document.getElementById('tabela-historico');
    tabela.innerHTML = '';

    if (movimentacoes.length === 0) {
        tabela.innerHTML = '<tr><td colspan="6" class="text-center text-muted">Nenhuma movimentação registrada ainda.</td></tr>';
        return;
    }

    movimentacoes.forEach(mov => {
        const dataFormatada = new Date(mov.data_hora).toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        const badgeTipo = mov.tipo === 'entrada'
            ? '<span class="badge bg-success">Entrada (+)</span>'
            : '<span class="badge bg-danger">Saída (-)</span>';

        tabela.innerHTML += `
            <tr>
                <td>${dataFormatada}</td>
                <td>${mov.instrumento_nome}</td>
                <td>${badgeTipo}</td>
                <td><strong>${mov.quantidade}</strong></td>
                <td>${mov.usuario_nome}</td>
                <td>${mov.observacao || '-'}</td>
            </tr>
        `;
    });
}

document.getElementById('btn-sair').addEventListener('click', async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    localStorage.removeItem('perfilUsuario');
    window.location.href = '/login.html';
});
