// Inclusão, edição e exclusão de armas.

import { idPersonagem } from "./estado.js";
import { requisitarApi } from "./api.js";
import { obterValor, obterMarcacao, definirValor, fecharFormulariosArmas } from "./formularios.js";

export function configurarArmas(carregarArmas) {
    const botaoAdicionarArma = document.getElementById("botao-adicionar-arma");
    const secaoAdicionarArma = document.getElementById("secao-adicionar-arma");
    const formularioAdicionarArma = document.getElementById("formulario-adicionar-arma");
    const botaoCancelarAdicaoArma = document.getElementById("cancelar-adicao-arma");
    const secaoEditarArma = document.getElementById("secao-editar-arma");
    const formularioEditarArma = document.getElementById("formulario-editar-arma");
    const botaoCancelarEdicaoArma = document.getElementById("cancelar-edicao-arma");

    function abrirAdicaoArma() {
        if (!secaoAdicionarArma) {
            return;
        }
        fecharFormulariosArmas();
        secaoAdicionarArma.style.display =
            "block";
        secaoAdicionarArma.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function fecharAdicaoArma() {
        if (secaoAdicionarArma) {
            secaoAdicionarArma.style.display =
                "none";
        }
        if (formularioAdicionarArma) {
            formularioAdicionarArma.reset();
        }
    }
    if (botaoAdicionarArma) {
        botaoAdicionarArma.addEventListener(
            "click",
            abrirAdicaoArma
        );
    }
    if (botaoCancelarAdicaoArma) {
        botaoCancelarAdicaoArma.addEventListener(
            "click",
            fecharAdicaoArma
        );
    }
    if (formularioAdicionarArma) {
        formularioAdicionarArma.addEventListener(
            "submit",
            async evento => {
                evento.preventDefault();
                const corpo = {
                    nome: obterValor("nome-arma"),
                    descricao: obterValor("descricao-arma"),
                    ataque_inicial: {
                        nome: obterValor("nome-ataque-arma"),
                        tipo_ataque: obterValor("tipo-ataque-arma"),
                        regra_atributo: obterValor("regra-atributo-arma"),
                        quantidade_dados: Number(
                                obterValor("quantidade-dados-arma")
                            ),
                        faces_dados: Number(
                                obterValor("faces-dados-arma")
                            ),
                        bonus_dano: Number(
                                obterValor("bonus-dano-arma") || 0
                            ),
                        tipo_dano: obterValor("tipo-dano-arma"),
                        alcance: obterValor("alcance-arma")
                                ? Number(
                                    obterValor("alcance-arma")
                                )
                                : null,
                        possui_proficiencia: obterMarcacao("arma-proficiente"),
                        usa_atributo_no_dano: obterMarcacao("arma-usa-atributo-no-dano"),
                        descricao: obterValor("descricao-ataque-arma")
                    }
                };
                try {
                    await requisitarApi(
                        `/api/personagens/${idPersonagem}/armas`,
                        { method: "POST", body: JSON.stringify(corpo) },
                        "Erro ao adicionar arma."
                    );
                    alert("Arma adicionada com sucesso!");
                    fecharAdicaoArma();
                    await carregarArmas();
                } catch (erro) {
                    console.error(
                        "Erro ao adicionar arma:",
                        erro
                    );
                    alert(erro.message);
                }
            }
        );
    }

    // EDITAR ARMA
    function abrirEdicaoArma(arma) {
        if (!secaoEditarArma) {
            return;
        }
        fecharFormulariosArmas();
        definirValor(
            "id-editar-arma",
            arma.arma_id
        );
        definirValor(
            "editar-nome-arma",
            arma.nome_arma
        );
        definirValor(
            "editar-descricao-arma",
            arma.descricao_arma
        );
        secaoEditarArma.style.display =
            "block";
        secaoEditarArma.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function fecharEdicaoArma() {
        if (secaoEditarArma) {
            secaoEditarArma.style.display =
                "none";
        }
        if (formularioEditarArma) {
            formularioEditarArma.reset();
        }
    }
    if (botaoCancelarEdicaoArma) {
        botaoCancelarEdicaoArma.addEventListener(
            "click",
            fecharEdicaoArma
        );
    }
    if (formularioEditarArma) {
        formularioEditarArma.addEventListener(
            "submit",
            async evento => {
                evento.preventDefault();
                const idArma = obterValor("id-editar-arma");
                if (!idArma) {
                    alert("Não foi possível identificar a arma.");
                    return;
                }
                const corpo = {
                    nome: obterValor("editar-nome-arma"),
                    descricao: obterValor("editar-descricao-arma")
                };
                try {
                    await requisitarApi(
                        `/api/personagens/${idPersonagem}/armas/${idArma}`,
                        { method: "PUT", body: JSON.stringify(corpo) },
                        "Erro ao editar arma."
                    );
                    alert("Arma atualizada com sucesso!");
                    fecharEdicaoArma();
                    await carregarArmas();
                } catch (erro) {
                    console.error(
                        "Erro ao editar arma:",
                        erro
                    );
                    alert(erro.message);
                }
            }
        );
    }

    // EXCLUIR ARMA
    async function excluirArma(arma) {
        const confirmado = confirm(`Deseja realmente excluir a arma "${arma.nome_arma}"?`);
        if (!confirmado) {
            return;
        }
        try {
            await requisitarApi(
                `/api/personagens/${idPersonagem}/armas/${arma.arma_id}`,
                { method: "DELETE" },
                "Erro ao excluir arma."
            );
            alert("Arma excluída com sucesso!");
            await carregarArmas();
        } catch (erro) {
            console.error(
                "Erro ao excluir arma:",
                erro
            );
            alert(erro.message);
        }
    }
    return { abrirEdicaoArma, excluirArma };
}
