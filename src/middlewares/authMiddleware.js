exports.estaLogado = (req, res, next) => {
    if (!req.session.usuario) {
        return res.status(401).json({ mensagem: 'Acesso negado. Faça login primeiro.' });
    }
    next();
};

exports.apenasAdmin = (req, res, next) => {
    if (!req.session.usuario || req.session.usuario.perfil !== 'admin') {
        return res.status(403).json({ mensagem: 'Acesso restrito a administradores.' });
    }
    next();
};
