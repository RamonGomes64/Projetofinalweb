
const Movimentacao = require('../models/movimentacaoModel');

// REGISTRAR ENTRADA
exports.entrada = async (req, res) => {
    try {
        const { instrumento_id, quantidade } = req.body;

        if (
            !instrumento_id ||
            !Number.isInteger(Number(quantidade)) ||
            Number(quantidade) <= 0
        ) {
            return res.status(400).json({
                mensagem: 'Informe um instrumento e uma quantidade valida.'
            });
        }

        await Movimentacao.registrar({
            tipo: 'entrada',
            instrumento_id,
            quantidade,
            usuario_id: req.session.usuario.id
        });

        res.status(201).json({
            mensagem: 'Entrada registrada com sucesso!'
        });

    } catch (erro) {
        res.status(400).json({
            mensagem: erro.message || 'Erro ao registrar entrada.'
        });
    }
};

// REGISTRAR SAIDA
exports.saida = async (req, res) => {
    try {
        const { instrumento_id, quantidade } = req.body;

        if (
            !instrumento_id ||
            !Number.isInteger(Number(quantidade)) ||
            Number(quantidade) <= 0
        ) {
            return res.status(400).json({
                mensagem: 'Informe um instrumento e uma quantidade valida.'
            });
        }

        await Movimentacao.registrar({
            tipo: 'saida',
            instrumento_id,
            quantidade,
            usuario_id: req.session.usuario.id
        });

        res.status(201).json({
            mensagem: 'Saida registrada com sucesso!'
        });

    } catch (erro) {
        res.status(400).json({
            mensagem: erro.message || 'Erro ao registrar saida.'
        });
    }
};

// LISTAR MOVIMENTACOES
exports.listar = async (req, res) => {
    try {
        const movimentacoes = await Movimentacao.listar();

        res.json(movimentacoes);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao listar movimentacoes.'
        });
    }
};

// BUSCAR MOVIMENTACAO POR ID
exports.buscarPorId = async (req, res) => {
    try {
        const movimentacao = await Movimentacao.buscarPorId(req.params.id);

        if (!movimentacao) {
            return res.status(404).json({
                mensagem: 'Movimentacao nao encontrada.'
            });
        }

        res.json(movimentacao);

    } catch (erro) {
        res.status(500).json({
            mensagem: 'Erro ao buscar movimentacao.'
        });
    }
};
