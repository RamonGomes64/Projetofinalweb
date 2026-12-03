const MovimentacaoModel = require('../models/movimentacaoModel');
const InstrumentoModel = require('../models/instrumentoModel');

exports.registrarMovimentacao = async (req, res) => {
    try {
        const { instrumento_id, tipo, quantidade, observacao } = req.body;
        const usuario_id = req.session.usuario.id;
        const qtdNumero = Number(quantidade);

        if (!instrumento_id || !tipo || qtdNumero <= 0) {
            return res.status(400).json({ mensagem: 'Preencha os dados corretamente.' });
        }

        const instrumento = await InstrumentoModel.buscarPorId(instrumento_id);
        if (!instrumento) {
            return res.status(404).json({ mensagem: 'Instrumento não encontrado.' });
        }

        let novaQuantidade = instrumento.quantidade_estoque;

        if (tipo === 'entrada') {
            novaQuantidade += qtdNumero;
        } else if (tipo === 'saida') {
            if (instrumento.quantidade_estoque < qtdNumero) {
                return res.status(400).json({ mensagem: 'Estoque insuficiente para essa saída!' });
            }
            novaQuantidade -= qtdNumero;
        }

        await MovimentacaoModel.registrar({
            instrumento_id,
            usuario_id,
            tipo,
            quantidade: qtdNumero,
            observacao
        });

        await InstrumentoModel.atualizarQuantidade(instrumento_id, novaQuantidade);

        res.status(201).json({ 
            mensagem: 'Movimentação registrada com sucesso!', 
            novaQuantidade 
        });

    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao registrar movimentação.' });
    }
};

exports.listar = async (req, res) => {
    try {
        const historico = await MovimentacaoModel.listarHistorico();
        res.status(200).json(historico);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao buscar histórico.' });
    }
};
