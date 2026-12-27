// Carregamento e renderização de armas e seus ataques.

import { idPersonagem } from "./estado.js";
import { requisitarApi } from "./api.js";
import { escaparHtml } from "./utilitarios.js";
import { configurarArmas } from "./armas.js";
import { configurarAtaques } from "./ataques.js";

export function configurarListaArmas() {
    const { abrirEdicaoArma, excluirArma } = configurarArmas(carregarArmas);
    const { abrirAdicaoAtaque, criarElementoAtaque } = configurarAtaques(carregarArmas);
    const listaArmas = document.getElementById("lista-armas");

    async function carregarArmas() {
        if (!listaArmas) {
            return;
        }
        try {
            const dados = await requisitarApi(
                `/api/characters/${idPersonagem}/weapons`,
                {},
                "Erro ao carregar armas."
            );
            const linhas = dados.weapons || [];
            listaArmas.innerHTML =
                "";
            if (linhas.length === 0) {
                listaArmas.innerHTML = `

                    <p class="mensagem-armas-vazias">
                        Nenhuma arma cadastrada.
                    </p>

                `;
                return;
            }

            // AGRUPA AS LINHAS PELO weapon_id
            const mapaArmas = new Map();
            linhas.forEach(linha => {
                if (
                    !mapaArmas.has(linha.weapon_id)
                ) {
                    mapaArmas.set(
                        linha.weapon_id,
                        {
                            weapon_id: linha.weapon_id,
                            weapon_name: linha.weapon_name,
                            weapon_description: linha.weapon_description,
                            ataques: []
                        }
                    );
                }
                if (
                    linha.attack_id !== null
                ) {
                    mapaArmas
                        .get(linha.weapon_id)
                        .ataques
                        .push({
                            attack_id: linha.attack_id,
                            attack_name: linha.attack_name,
                            attack_type: linha.attack_type,
                            attribute_rule: linha.attribute_rule,
                            damage_dice_count: linha.damage_dice_count,
                            damage_dice_sides: linha.damage_dice_sides,
                            damage_type: linha.damage_type,
                            is_proficient: linha.is_proficient,
                            attack_description: linha.attack_description,
                            range_value: linha.range_value,
                            damage_bonus: linha.damage_bonus,
                            uses_attribute_for_damage: linha.uses_attribute_for_damage
                        });
                }
            });

            // CRIA AS ARMAS
            mapaArmas.forEach(
                arma => {
                    const elementoArma = document.createElement("div");
                    elementoArma.className =
                        "cartao-arma";
                    elementoArma.innerHTML = `

                        <div class="cabecalho-arma">

                            <div>

                                <h3>
                                    ${escaparHtml(
                                        arma.weapon_name
                                    )}
                                </h3>


                                ${
                                    arma.weapon_description
                                        ? `
                                            <p>
                                                ${escaparHtml(
                                                    arma.weapon_description
                                                )}
                                            </p>
                                        `
                                        : ""
                                }

                            </div>


                            <div class="acoes-arma">

                                <button
                                    type="button"
                                    class="botao-editar-arma"
                                >
                                    Editar arma
                                </button>


                                <button
                                    type="button"
                                    class="botao-adicionar-ataque"
                                >
                                    Adicionar ataque
                                </button>


                                <button
                                    type="button"
                                    class="botao-excluir-arma"
                                >
                                    Excluir arma
                                </button>

                            </div>

                        </div>


                        <div class="lista-ataques-arma"></div>

                    `;
                    const listaAtaques = elementoArma.querySelector(".lista-ataques-arma");
                    if (
                        arma.ataques.length === 0
                    ) {
                        listaAtaques.innerHTML = `

                            <p>
                                Nenhum ataque cadastrado para esta arma.
                            </p>

                        `;
                    } else {
                        arma.ataques.forEach(
                            ataque => {
                                listaAtaques.appendChild(
                                    criarElementoAtaque(
                                        arma,
                                        ataque
                                    )
                                );
                            }
                        );
                    }
                    elementoArma
                        .querySelector(".botao-editar-arma")
                        .addEventListener(
                            "click",
                            () => {
                                abrirEdicaoArma(arma);
                            }
                        );
                    elementoArma
                        .querySelector(".botao-adicionar-ataque")
                        .addEventListener(
                            "click",
                            () => {
                                abrirAdicaoAtaque(arma);
                            }
                        );
                    elementoArma
                        .querySelector(".botao-excluir-arma")
                        .addEventListener(
                            "click",
                            () => {
                                excluirArma(arma);
                            }
                        );
                    listaArmas.appendChild(elementoArma);
                }
            );
        } catch (erro) {
            console.error(
                "Erro ao carregar armas:",
                erro
            );
            listaArmas.innerHTML = `

                <p>
                    Não foi possível carregar as armas.
                </p>

            `;
        }
    }
    return carregarArmas;
}
