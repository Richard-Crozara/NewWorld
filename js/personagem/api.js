// Comunicação com o backend. Rotas e campos da API ainda usam o contrato original.

import { token } from "./estado.js";

// Ponto único de comunicação da ficha com o backend. Contrato atual preservado.
const URL_API = "http://localhost:3000";

export async function requisitarApi(caminho, opcoes, mensagemPadrao) {
    const cabecalhos = { Authorization: `Bearer ${token}` };
    if (opcoes.body !== undefined) {
        cabecalhos["Content-Type"] = "application/json";
    }
    const resposta = await fetch(URL_API + caminho, {
        ...opcoes,
        headers: cabecalhos
    });
    const dados = await resposta.json();
    if (!resposta.ok) {
        throw new Error(dados.erro || dados.mensagem || dados.message || mensagemPadrao);
    }
    return dados;
}
