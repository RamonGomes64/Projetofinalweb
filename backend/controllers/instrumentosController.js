
const Instrumento = require('../models/instrumentoModel');

// CADASTRAR INSTRUMENTO
exports.cadastrar = async (req, res) => {
    try {
        const {
            codigo,
            nome,
            descricao,
            preco,
            quantidade,
            categoria_id,
            fornecedor_id
        } = req.body;

        if (
            !codigo || !nome || preco === undefined ||
            quantidade === undefined || !categoria_id ||
            !fornecedor_id
        ) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos obrigatorios.'
            });
        }

        if (
            !Number.isFinite(Number(preco)) ||
            !Number.isInteger(Number(quantidade)) ||
            Number(preco) < 0 ||
            Number(quantidade) < 0
        ) {
            return res.status(400).json({
                mensagem: 'Preco ou quantidade invalidos.'
            });
        }

        await Instrumento.criar({
            codigo,
            nome,
            descricao,
            preco,
            quantidade,
            categoria_id,
            fornecedor_id
        });

        res.status(201).json({
            mensagem: 'Instrumento cadastrado com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar instrumento.'
        });
    }
};

// LISTAR INSTRUMENTOS
exports.listar = async (req, res) => {
    try {
        const instrumentos = await Instrumento.listar();

        res.json(instrumentos);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar instrumentos.'
        });
    }
};

// BUSCAR INSTRUMENTO POR ID
exports.buscarPorId = async (req, res) => {
    try {
        const instrumento = await Instrumento.buscarPorId(req.params.id);

        if (!instrumento) {
            return res.status(404).json({
                mensagem: 'Instrumento nao encontrado.'
            });
        }

        res.json(instrumento);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar instrumento.'
        });
    }
};

// CONSULTA CRUZADA
exports.listarPorCategoria = async (req, res) => {
    try {
        const instrumentos = await Instrumento.listarPorCategoria(
            req.params.categoria_id
        );

        res.json(instrumentos);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao consultar instrumentos por categoria.'
        });
    }
};

// ATUALIZAR INSTRUMENTO
exports.atualizar = async (req, res) => {
    try {
        const {
            codigo,
            nome,
            descricao,
            preco,
            quantidade,
            categoria_id,
            fornecedor_id
        } = req.body;

        if (
            !codigo || !nome || preco === undefined ||
            quantidade === undefined || !categoria_id ||
            !fornecedor_id
        ) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos obrigatorios.'
            });
        }

        if (
            !Number.isFinite(Number(preco)) ||
            !Number.isInteger(Number(quantidade)) ||
            Number(preco) < 0 ||
            Number(quantidade) < 0
        ) {
            return res.status(400).json({
                mensagem: 'Preco ou quantidade invalidos.'
            });
        }

        const instrumento = await Instrumento.buscarPorId(req.params.id);

        if (!instrumento) {
            return res.status(404).json({
                mensagem: 'Instrumento nao encontrado.'
            });
        }

        await Instrumento.atualizar(req.params.id, {
            codigo,
            nome,
            descricao,
            preco,
            quantidade,
            categoria_id,
            fornecedor_id
        });

        res.json({
            mensagem: 'Instrumento atualizado com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar instrumento.'
        });
    }
};

// EXCLUIR INSTRUMENTO
exports.excluir = async (req, res) => {
    try {
        const instrumento = await Instrumento.buscarPorId(req.params.id);

        if (!instrumento) {
            return res.status(404).json({
                mensagem: 'Instrumento nao encontrado.'
            });
        }

        await Instrumento.excluir(req.params.id);

        res.json({
            mensagem: 'Instrumento excluido com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Nao foi possivel excluir o instrumento.'
        });
    }
};
