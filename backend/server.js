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

// Registro das rotas (mesma ordem e mesmos caminhos da API original).
aplicacao.get("/", sistema.verificarConexaoBanco);
aplicacao.post("/api/register", usuarios.cadastrarUsuario);
aplicacao.post("/api/login", usuarios.realizarLogin);
aplicacao.get("/api/me", usuarios.consultarUsuarioLogado);
aplicacao.post("/api/campaigns", campanhas.criarCampanha);
aplicacao.get("/api/campaigns", campanhas.listarCampanhas);
aplicacao.get("/api/campaigns/:id", campanhas.buscarCampanha);
aplicacao.post("/api/campaigns/join", campanhas.entrarCampanha);
aplicacao.get("/api/campaigns/:id/members", campanhas.listarParticipantes);
aplicacao.get("/api/characters", personagens.listarPersonagens);
aplicacao.post("/api/characters", personagens.criarPersonagem);
aplicacao.get("/api/characters/:id", personagens.buscarPersonagem);
aplicacao.put("/api/characters/:id", personagens.atualizarPersonagem);
aplicacao.post("/api/characters/:id/weapons", armas.adicionarArma);
aplicacao.get("/api/characters/:id/weapons", armas.listarArmas);
aplicacao.post("/api/weapons/:weaponId/attacks", ataques.adicionarAtaque);
aplicacao.get("/api/weapons/:weaponId/attacks", ataques.listarAtaques);
aplicacao.put("/api/characters/:id/weapons/:weaponId", armas.atualizarArma);
aplicacao.delete("/api/characters/:id/weapons/:weaponId", armas.excluirArma);
aplicacao.put("/api/weapons/:weaponId/attacks/:attackId", ataques.atualizarAtaque);
aplicacao.delete("/api/weapons/:weaponId/attacks/:attackId", ataques.excluirAtaque);

aplicacao.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
