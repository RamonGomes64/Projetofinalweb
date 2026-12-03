const InstrumentoModel = require('../models/instrumentoModel');
const CategoriaModel = require('../models/categoriaModel');

exports.listar = async (req, res) => {
    try {
        const instrumentos = await InstrumentoModel.listarTodos();
        res.status(200).json(instrumentos);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao buscar instrumentos no banco.' });
    }
};

exports.cadastrar = async (req, res) => {
    try {
        const { nome, marca, modelo, descricao, preco, quantidade_estoque, categoria_id } = req.body;

        if (!nome || !preco) {
            return res.status(400).json({ mensagem: 'Nome e preço são obrigatórios!' });
        }

        const novoId = await InstrumentoModel.criar({ 
            nome, marca, modelo, descricao, preco, quantidade_estoque, categoria_id 
        });
        
        res.status(201).json({ mensagem: 'Instrumento cadastrado!', id: novoId });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao cadastrar instrumento.' });
    }
};

exports.listarCategorias = async (req, res) => {
    try {
        const categorias = await CategoriaModel.listarTodas();
        res.status(200).json(categorias);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ mensagem: 'Erro ao buscar categorias.' });
    }
};

exports.excluir = async (req, res) => {
    try {
        const { id } = req.params;
        await InstrumentoModel.excluir(id);
        res.status(200).json({ mensagem: 'Instrumento excluído com sucesso!' });
    } catch (erro) {
        console.error(erro);
        if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
            return res.status(400).json({ 
                mensagem: 'Não é possível excluir este instrumento pois ele já possui movimentações registradas no histórico.' 
            });
        }
        res.status(500).json({ mensagem: 'Erro ao excluir instrumento.' });
    }
};
