
const Fornecedor = require('../models/fornecedorModel');

// CADASTRAR FORNECEDOR
exports.cadastrar = async (req, res) => {
    try {
        const { nome, telefone, email } = req.body;

        if (!nome) {
            return res.status(400).json({
                mensagem: 'Informe o nome do fornecedor.'
            });
        }

        await Fornecedor.criar({
            nome,
            telefone,
            email
        });

        res.status(201).json({
            mensagem: 'Fornecedor cadastrado com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao cadastrar fornecedor.'
        });
    }
};

// LISTAR FORNECEDORES
exports.listar = async (req, res) => {
    try {
        const fornecedores = await Fornecedor.listar();

        res.json(fornecedores);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar fornecedores.'
        });
    }
};

// BUSCAR FORNECEDOR POR ID
exports.buscarPorId = async (req, res) => {
    try {
        const fornecedor = await Fornecedor.buscarPorId(req.params.id);

        if (!fornecedor) {
            return res.status(404).json({
                mensagem: 'Fornecedor nao encontrado.'
            });
        }

        res.json(fornecedor);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar fornecedor.'
        });
    }
};

// ATUALIZAR FORNECEDOR
exports.atualizar = async (req, res) => {
    try {
        const { nome, telefone, email } = req.body;

        if (!nome) {
            return res.status(400).json({
                mensagem: 'Informe o nome do fornecedor.'
            });
        }

        const fornecedor = await Fornecedor.buscarPorId(req.params.id);

        if (!fornecedor) {
            return res.status(404).json({
                mensagem: 'Fornecedor nao encontrado.'
            });
        }

        await Fornecedor.atualizar(req.params.id, {
            nome,
            telefone,
            email
        });

        res.json({
            mensagem: 'Fornecedor atualizado com sucesso!'
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao atualizar fornecedor.'
        });
    }
};

// EXCLUIR FORNECEDOR
exports.excluir = async (req, res) => {
    try {
        const fornecedor = await Fornecedor.buscarPorId(req.params.id);

        if (!fornecedor) {
            return res.status(404).json({
                mensagem: 'Fornecedor nao encontrado.'
            });
        }

        await Fornecedor.excluir(req.params.id);

        res.json({
            mensagem: 'Fornecedor excluido com sucesso!'
        });
    } catch (erro) {
        res.status(500).json({
            mensagem: 'Nao foi possivel excluir o fornecedor.'
        });
    }
};
