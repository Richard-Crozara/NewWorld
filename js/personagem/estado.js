// Identificação da sessão e estado compartilhado da ficha.

export const token = localStorage.getItem("newworld_token");
export let personagemAtual = null;
export const idPersonagem = new URLSearchParams(window.location.search).get("id");

export function definirPersonagemAtual(personagem) {
    personagemAtual = personagem;
}
