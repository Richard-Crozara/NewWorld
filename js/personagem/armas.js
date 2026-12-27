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
                    name: obterValor("nome-arma"),
                    description: obterValor("descricao-arma"),
                    attack_name: obterValor("nome-ataque-arma"),
                    attack_type: obterValor("tipo-ataque-arma"),
                    attribute_rule: obterValor("regra-atributo-arma"),
                    damage_dice_count: Number(
                            obterValor("quantidade-dados-arma")
                        ),
                    damage_dice_sides: Number(
                            obterValor("faces-dados-arma")
                        ),
                    damage_bonus: Number(
                            obterValor("bonus-dano-arma") || 0
                        ),
                    damage_type: obterValor("tipo-dano-arma"),
                    range_value: obterValor("alcance-arma")
                            ? Number(
                                obterValor("alcance-arma")
                            )
                            : null,
                    is_proficient: obterMarcacao("arma-proficiente"),
                    uses_attribute_for_damage: obterMarcacao("arma-usa-atributo-no-dano"),
                    attack_description: obterValor("descricao-ataque-arma")
                };
                try {
                    await requisitarApi(
                        `/api/characters/${idPersonagem}/weapons`,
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
            arma.weapon_id
        );
        definirValor(
            "editar-nome-arma",
            arma.weapon_name
        );
        definirValor(
            "editar-descricao-arma",
            arma.weapon_description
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
                    name: obterValor("editar-nome-arma"),
                    description: obterValor("editar-descricao-arma")
                };
                try {
                    await requisitarApi(
                        `/api/characters/${idPersonagem}/weapons/${idArma}`,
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
        const confirmado = confirm(`Deseja realmente excluir a arma "${arma.weapon_name}"?`);
        if (!confirmado) {
            return;
        }
        try {
            await requisitarApi(
                `/api/characters/${idPersonagem}/weapons/${arma.weapon_id}`,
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
