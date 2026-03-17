const express = require('express');
const app = express();
const authController = require('./AuthController');
 
app.use(express.json());
 
app.post('/login', (req, res) => authController.login(req, res));
app.get('/produtos', (req, res) => authController.listarProdutos(req, res));
app.post('/produtos', (req, res) => authController.cadastrarProduto(req, res));
 
app.listen(3000, () => {
    console.log("Servidor Rodando: http://172.16.78.56:3000");
});