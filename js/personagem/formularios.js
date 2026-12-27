// Leitura, preenchimento e fechamento de formulários.

// Acesso aos campos e fechamento dos formulários de armas e ataques.
export function obterValor(id) {
    const elemento = document.getElementById(id);
    return elemento ? elemento.value : "";
}

export function obterMarcacao(id) {
    const elemento = document.getElementById(id);
    return elemento ? elemento.checked : false;
}

export function definirValor(id, valor) {
    const elemento = document.getElementById(id);
    if (elemento) {
        elemento.value = valor ?? "";
    }
}

export function definirMarcacao(id, valor) {
    const elemento = document.getElementById(id);
    if (elemento) {
        elemento.checked = Boolean(valor);
    }
}

export function fecharFormulariosArmas() {
    const idsSecoes = ["secao-adicionar-arma", "secao-editar-arma", "secao-adicionar-ataque", "secao-editar-ataque"];
    idsSecoes.forEach(id => {
        const secao = document.getElementById(id);
        if (secao) {
            secao.style.display = "none";
        }
    });
}
