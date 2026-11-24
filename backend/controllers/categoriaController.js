
const Categoria = require('../models/categoriaModel');

// CADASTRAR CATEGORIA
exports.cadastrar = async (req, res) => {
    try {
        const { nome, descricao } = req.body;

        if (!nome) {
            return res.status(400).json({
                mensagem: 'Informe o nome da categoria.'
            });
        }

        await Categoria.criar({ nome, descricao });

        res.status(201).json({
            mensagem: 'Categoria cadastrada com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar categoria.'
        });
    }
};

// LISTAR CATEGORIAS
exports.listar = async (req, res) => {
    try {
        const categorias = await Categoria.listar();

        res.json(categorias);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar categorias.'
        });
    }
};

// BUSCAR CATEGORIA POR ID
exports.buscarPorId = async (req, res) => {
    try {
        const categoria = await Categoria.buscarPorId(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensagem: 'Categoria nao encontrada.'
            });
        }

        res.json(categoria);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar categoria.'
        });
    }
};

// ATUALIZAR CATEGORIA
exports.atualizar = async (req, res) => {
    try {
        const { nome, descricao } = req.body;

        if (!nome) {
            return res.status(400).json({
                mensagem: 'Informe o nome da categoria.'
            });
        }

        const categoria = await Categoria.buscarPorId(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensagem: 'Categoria nao encontrada.'
            });
        }

        await Categoria.atualizar(req.params.id, {
            nome,
            descricao
        });

        res.json({
            mensagem: 'Categoria atualizada com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar categoria.'
        });
    }
};

// EXCLUIR CATEGORIA
exports.excluir = async (req, res) => {
    try {
        const categoria = await Categoria.buscarPorId(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                mensagem: 'Categoria nao encontrada.'
            });
        }

        await Categoria.excluir(req.params.id);

        res.json({
            mensagem: 'Categoria excluida com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Nao foi possivel excluir a categoria.'
        });
    }
};
