const fs = require('fs');
const path = require('path');
 
class AuthService {
    constructor() {
        this.filePath = path.join(__dirname, 'produtos.json');
        this.usuarios = [
            { username: "admin", password: "admin", tela: "cadastrar_produtos" },
            { username: "vendas", password: "vendas", tela: "vendas" }
        ];
        this.produtos = this.carregarDoArquivo();
    }
 
    carregarDoArquivo() {
        try {
            if (fs.existsSync(this.filePath)) {
                const data = fs.readFileSync(this.filePath, 'utf-8');
                return JSON.parse(data);
            }
            return [
                { id: 1, nome: "Café Expresso", preco: 5.50, quantidade: 10 },
                { id: 2, nome: "Pão de Queijo", preco: 4.00, quantidade: 20 }
            ];
        } catch (error) {
            return [];
        }
    }
 
    salvarNoArquivo() {
        try {
            fs.writeFileSync(this.filePath, JSON.stringify(this.produtos, null, 2));
        } catch (error) {
            console.error("Erro ao salvar arquivo:", error);
        }
    }
 
    validarLogin(user, senha) {
        return this.usuarios.find(u => u.username === user && u.password === senha);
    }
 
    listarProdutos() {
        return this.produtos;
    }
 
    adicionarProduto(p) {
        const novo = {
            id: this.produtos.length > 0 ? Math.max(...this.produtos.map(pr => pr.id)) + 1 : 1,
            nome: p.nome,
            preco: parseFloat(p.preco) || 0,
            quantidade: parseInt(p.quantidade) || 0
        };
        this.produtos.push(novo);
        this.salvarNoArquivo();
        return { sucesso: true, mensagem: "Produto salvo permanentemente!" };
    }
}
 
module.exports = new AuthService();