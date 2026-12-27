// Ponto de entrada do backend: configuração do Express e registro das rotas.
const express = require("express");
const cors = require("cors");

const sistema = require("./rotas/sistema");
const usuarios = require("./rotas/usuarios");
const campanhas = require("./rotas/campanhas");
const personagens = require("./rotas/personagens");
const armas = require("./rotas/armas");
const ataques = require("./rotas/ataques");

const aplicacao = express();
const PORTA = 3000;

// Middlewares globais
aplicacao.use(cors({
    origin: [
        "https://richard-crozara.github.io",
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

aplicacao.use(express.json());

// Registro das rotas (nomes em português, mantendo a ordem e os métodos).
aplicacao.get("/", sistema.verificarConexaoBanco);
aplicacao.post("/api/cadastro", usuarios.cadastrarUsuario);
aplicacao.post("/api/login", usuarios.realizarLogin);
aplicacao.get("/api/usuario-logado", usuarios.consultarUsuarioLogado);
aplicacao.post("/api/campanhas", campanhas.criarCampanha);
aplicacao.get("/api/campanhas", campanhas.listarCampanhas);
aplicacao.get("/api/campanhas/:id", campanhas.buscarCampanha);
aplicacao.post("/api/campanhas/entrar", campanhas.entrarCampanha);
aplicacao.get("/api/campanhas/:id/participantes", campanhas.listarParticipantes);
aplicacao.get("/api/personagens", personagens.listarPersonagens);
aplicacao.post("/api/personagens", personagens.criarPersonagem);
aplicacao.get("/api/personagens/:id", personagens.buscarPersonagem);
aplicacao.put("/api/personagens/:id", personagens.atualizarPersonagem);
aplicacao.post("/api/personagens/:id/armas", armas.adicionarArma);
aplicacao.get("/api/personagens/:id/armas", armas.listarArmas);
aplicacao.post("/api/armas/:idArma/ataques", ataques.adicionarAtaque);
aplicacao.get("/api/armas/:idArma/ataques", ataques.listarAtaques);
aplicacao.put("/api/personagens/:id/armas/:idArma", armas.atualizarArma);
aplicacao.delete("/api/personagens/:id/armas/:idArma", armas.excluirArma);
aplicacao.put("/api/armas/:idArma/ataques/:idAtaque", ataques.atualizarAtaque);
aplicacao.delete("/api/armas/:idArma/ataques/:idAtaque", ataques.excluirAtaque);

aplicacao.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
