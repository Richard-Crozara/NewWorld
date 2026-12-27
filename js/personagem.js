import { token, idPersonagem } from "./personagem/estado.js";
import { configurarFicha, carregarPersonagem } from "./personagem/ficha.js";
import { configurarSalvaguardas } from "./personagem/salvaguardas.js";
import { configurarListaArmas } from "./personagem/lista-armas.js";

function iniciarPersonagem() {
    // Impede consultas sem sessão válida ou sem personagem selecionado.
    if (!token) {
        window.location.href = "login.html";
        return;
    }
    if (!idPersonagem) {
        window.location.href = "personagens.html";
        return;
    }

    const botaoVoltar = document.getElementById("voltar-personagens");
    if (botaoVoltar) {
        botaoVoltar.addEventListener("click", () => {
            window.location.href = "personagens.html";
        });
    }

    configurarSalvaguardas();
    configurarFicha();
    const carregarArmas = configurarListaArmas();
    carregarPersonagem();
    carregarArmas();
}

iniciarPersonagem();
