// Inclusão, edição, exclusão e exibição de ataques.

import { requisitarApi } from "./api.js";
import { obterValor, obterMarcacao, definirValor, definirMarcacao, fecharFormulariosArmas } from "./formularios.js";
import { rolarAtaqueArma, rolarDanoArma } from "./rolagens.js";
import { escaparHtml, formatarBonus } from "./utilitarios.js";

export function configurarAtaques(carregarArmas) {
    const secaoAdicionarAtaque = document.getElementById("secao-adicionar-ataque");
    const formularioAdicionarAtaque = document.getElementById("formulario-adicionar-ataque");
    const botaoCancelarAdicaoAtaque = document.getElementById("cancelar-adicao-ataque");
    const secaoEditarAtaque = document.getElementById("secao-editar-ataque");
    const formularioEditarAtaque = document.getElementById("formulario-editar-ataque");
    const botaoCancelarEdicaoAtaque = document.getElementById("cancelar-edicao-ataque");

    function abrirAdicaoAtaque(arma) {
        if (!secaoAdicionarAtaque) {
            return;
        }
        fecharFormulariosArmas();
        const elementoIdArma = document.getElementById("adicionar-ataque-id-arma");
        if (elementoIdArma) {
            elementoIdArma.value =
                arma.weapon_id;
        }
        secaoAdicionarAtaque.style.display =
            "block";
        secaoAdicionarAtaque.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function fecharAdicaoAtaque() {
        if (secaoAdicionarAtaque) {
            secaoAdicionarAtaque.style.display =
                "none";
        }
        if (formularioAdicionarAtaque) {
            formularioAdicionarAtaque.reset();
        }
    }
    if (botaoCancelarAdicaoAtaque) {
        botaoCancelarAdicaoAtaque.addEventListener(
            "click",
            fecharAdicaoAtaque
        );
    }
    if (formularioAdicionarAtaque) {
        formularioAdicionarAtaque.addEventListener(
            "submit",
            async evento => {
                evento.preventDefault();
                const idArma = obterValor("adicionar-ataque-id-arma");
                if (!idArma) {
                    alert("Não foi possível identificar a arma.");
                    return;
                }
                const corpo = {
                    name: obterValor("adicionar-ataque-nome"),
                    attack_type: obterValor("adicionar-ataque-tipo"),
                    attribute_rule: obterValor("adicionar-ataque-regra-atributo"),
                    damage_dice_count: Number(
                            obterValor("adicionar-ataque-quantidade-dados")
                        ),
                    damage_dice_sides: Number(
                            obterValor("adicionar-ataque-faces-dados")
                        ),
                    damage_bonus: Number(
                            obterValor("adicionar-ataque-bonus-dano") || 0
                        ),
                    damage_type: obterValor("adicionar-ataque-tipo-dano"),
                    range_value: obterValor("adicionar-ataque-alcance")
                            ? Number(
                                obterValor("adicionar-ataque-alcance")
                            )
                            : null,
                    is_proficient: obterMarcacao("adicionar-ataque-proficiente"),
                    uses_attribute_for_damage: obterMarcacao("adicionar-ataque-usa-atributo-no-dano"),
                    description: obterValor("adicionar-ataque-descricao")
                };
                try {
                    await requisitarApi(
                        `/api/weapons/${idArma}/attacks`,
                        { method: "POST", body: JSON.stringify(corpo) },
                        "Erro ao adicionar ataque."
                    );
                    alert("Ataque adicionado com sucesso!");
                    fecharAdicaoAtaque();
                    await carregarArmas();
                } catch (erro) {
                    console.error(
                        "Erro ao adicionar ataque:",
                        erro
                    );
                    alert(erro.message);
                }
            }
        );
    }

    // EDITAR ATAQUE
    function abrirEdicaoAtaque(
        arma,
        ataque
    ) {
        if (!secaoEditarAtaque) {
            return;
        }
        fecharFormulariosArmas();
        definirValor(
            "editar-ataque-id-arma",
            arma.weapon_id
        );
        definirValor(
            "id-editar-ataque",
            ataque.attack_id ||
            ataque.id
        );
        definirValor(
            "editar-ataque-nome",
            ataque.attack_name ||
            ataque.name
        );
        definirValor(
            "editar-ataque-tipo",
            ataque.attack_type
        );
        definirValor(
            "editar-ataque-regra-atributo",
            ataque.attribute_rule
        );
        definirValor(
            "editar-ataque-quantidade-dados",
            ataque.damage_dice_count
        );
        definirValor(
            "editar-ataque-faces-dados",
            ataque.damage_dice_sides
        );
        definirValor(
            "editar-ataque-bonus-dano",
            ataque.damage_bonus ?? 0
        );
        definirValor(
            "editar-ataque-tipo-dano",
            ataque.damage_type
        );
        definirValor(
            "editar-ataque-alcance",
            ataque.range_value ?? ""
        );
        definirMarcacao(
            "editar-ataque-proficiente",
            ataque.is_proficient
        );
        definirMarcacao(
            "editar-ataque-usa-atributo-no-dano",
            ataque.uses_attribute_for_damage
        );
        definirValor(
            "editar-ataque-descricao",
            ataque.attack_description ||
            ataque.description ||
            ""
        );
        secaoEditarAtaque.style.display =
            "block";
        secaoEditarAtaque.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function fecharEdicaoAtaque() {
        if (secaoEditarAtaque) {
            secaoEditarAtaque.style.display =
                "none";
        }
        if (formularioEditarAtaque) {
            formularioEditarAtaque.reset();
        }
    }
    if (botaoCancelarEdicaoAtaque) {
        botaoCancelarEdicaoAtaque.addEventListener(
            "click",
            fecharEdicaoAtaque
        );
    }
    if (formularioEditarAtaque) {
        formularioEditarAtaque.addEventListener(
            "submit",
            async evento => {
                evento.preventDefault();
                const idArma = obterValor("editar-ataque-id-arma");
                const idAtaque = obterValor("id-editar-ataque");
                if (
                    !idArma ||
                    !idAtaque
                ) {
                    alert("Não foi possível identificar o ataque.");
                    return;
                }
                const corpo = {
                    name: obterValor("editar-ataque-nome"),
                    attack_type: obterValor("editar-ataque-tipo"),
                    attribute_rule: obterValor("editar-ataque-regra-atributo"),
                    damage_dice_count: Number(
                            obterValor("editar-ataque-quantidade-dados")
                        ),
                    damage_dice_sides: Number(
                            obterValor("editar-ataque-faces-dados")
                        ),
                    damage_bonus: Number(
                            obterValor("editar-ataque-bonus-dano") || 0
                        ),
                    damage_type: obterValor("editar-ataque-tipo-dano"),
                    range_value: obterValor("editar-ataque-alcance")
                            ? Number(
                                obterValor("editar-ataque-alcance")
                            )
                            : null,
                    is_proficient: obterMarcacao("editar-ataque-proficiente"),
                    uses_attribute_for_damage: obterMarcacao("editar-ataque-usa-atributo-no-dano"),
                    description: obterValor("editar-ataque-descricao")
                };
                try {
                    await requisitarApi(
                        `/api/weapons/${idArma}/attacks/${idAtaque}`,
                        { method: "PUT", body: JSON.stringify(corpo) },
                        "Erro ao editar ataque."
                    );
                    alert("Ataque atualizado com sucesso!");
                    fecharEdicaoAtaque();
                    await carregarArmas();
                } catch (erro) {
                    console.error(
                        "Erro ao editar ataque:",
                        erro
                    );
                    alert(erro.message);
                }
            }
        );
    }

    // EXCLUIR ATAQUE
    async function excluirAtaque(
        arma,
        ataque
    ) {
        const idAtaque = ataque.attack_id ||
            ataque.id;
        const confirmado = confirm(`Deseja realmente excluir o ataque "${ataque.attack_name || ataque.name}"?`);
        if (!confirmado) {
            return;
        }
        try {
            await requisitarApi(
                `/api/weapons/${arma.weapon_id}/attacks/${idAtaque}`,
                { method: "DELETE" },
                "Erro ao excluir ataque."
            );
            alert("Ataque excluído com sucesso!");
            await carregarArmas();
        } catch (erro) {
            console.error(
                "Erro ao excluir ataque:",
                erro
            );
            alert(erro.message);
        }
    }

    // CRIAR ELEMENTO DE ATAQUE
    function criarElementoAtaque(
        arma,
        ataque
    ) {
        const elementoAtaque = document.createElement("div");
        elementoAtaque.className =
            "ataque-arma";
        const rotulosTiposAtaque = {
            MELEE: "Corpo a corpo",
            RANGED: "À distância",
            THROWN: "Arremesso"
        };
        const rotulosAtributos = {
            STRENGTH: "Força",
            DEXTERITY: "Destreza",
            FINESSE: "Acuidade",
            NONE: "Nenhum"
        };
        elementoAtaque.innerHTML = `

            <div class="cabecalho-ataque-arma">

                <h4>
                    ${escaparHtml(
                        ataque.attack_name ||
                        ataque.name ||
                        "Ataque"
                    )}
                </h4>

            </div>


            <div class="informacoes-ataque-arma">

                <p>
                    <strong>Tipo:</strong>
                    ${escaparHtml(
                        rotulosTiposAtaque[
                            ataque.attack_type
                        ] ||
                        ataque.attack_type ||
                        "—"
                    )}
                </p>


                <p>
                    <strong>Atributo:</strong>
                    ${escaparHtml(
                        rotulosAtributos[
                            ataque.attribute_rule
                        ] ||
                        ataque.attribute_rule ||
                        "—"
                    )}
                </p>


                <p>
                    <strong>Dano:</strong>
                    ${ataque.damage_dice_count || 1}d${ataque.damage_dice_sides || 1}
                    ${formatarBonus(
                        ataque.damage_bonus || 0
                    )}
                    ${
                        ataque.damage_type
                            ? ` ${escaparHtml(
                                ataque.damage_type
                            )}`
                            : ""
                    }
                </p>


                <p>
                    <strong>Alcance:</strong>
                    ${
                        ataque.range_value !== null &&
                        ataque.range_value !== undefined
                            ? `${ataque.range_value}`
                            : "—"
                    }
                </p>


                <p>
                    <strong>Proficiência:</strong>
                    ${
                        ataque.is_proficient
                            ? "Sim"
                            : "Não"
                    }
                </p>


                ${
                    ataque.attack_description
                        ? `
                            <p>
                                <strong>Descrição:</strong>
                                ${escaparHtml(
                                    ataque.attack_description
                                )}
                            </p>
                        `
                        : ""
                }

            </div>


            <div class="acoes-ataque-arma">

                <button
                    type="button"
                    class="botao-rolar-ataque"
                >
                    Rolar ataque
                </button>


                <button
                    type="button"
                    class="botao-rolar-dano"
                >
                    Rolar dano
                </button>


                <button
                    type="button"
                    class="botao-editar-ataque"
                >
                    Editar ataque
                </button>


                <button
                    type="button"
                    class="botao-excluir-ataque"
                >
                    Excluir ataque
                </button>

            </div>

        `;
        elementoAtaque
            .querySelector(".botao-rolar-ataque")
            .addEventListener(
                "click",
                () => {
                    rolarAtaqueArma(
                        arma,
                        ataque
                    );
                }
            );
        elementoAtaque
            .querySelector(".botao-rolar-dano")
            .addEventListener(
                "click",
                () => {
                    rolarDanoArma(
                        arma,
                        ataque
                    );
                }
            );
        elementoAtaque
            .querySelector(".botao-editar-ataque")
            .addEventListener(
                "click",
                () => {
                    abrirEdicaoAtaque(
                        arma,
                        ataque
                    );
                }
            );
        elementoAtaque
            .querySelector(".botao-excluir-ataque")
            .addEventListener(
                "click",
                () => {
                    excluirAtaque(
                        arma,
                        ataque
                    );
                }
            );
        return elementoAtaque;
    }
    return { abrirAdicaoAtaque, criarElementoAtaque };
}
