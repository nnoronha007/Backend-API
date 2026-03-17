const authService = require('./AuthService');

const crypto = require('crypto');
 
class AuthController {

    login(req, res) {

        const { Login, Senha } = req.body;

        const user = authService.validarLogin(Login, Senha);

        if (user) {

            // Gera um token aleatório real

            const tokenReal = crypto.randomBytes(16).toString('hex');

            res.status(200).json({ 

                sucesso: true, 

                redirect: user.tela,

                token: tokenReal 

            });

        } else {

            res.status(401).json({ sucesso: false, mensagem: "Erro no login" });

        }

    }
 
    listarProdutos(req, res) {

        res.json(authService.listarProdutos());

    }
 
    cadastrarProduto(req, res) {

        const dados = {

            nome: req.body.Nome,

            preco: req.body.Preco,

            quantidade: req.body.Quantidade

        };

        const resultado = authService.adicionarProduto(dados);

        res.status(201).json(resultado);

    }

}

module.exports = new AuthController();
 