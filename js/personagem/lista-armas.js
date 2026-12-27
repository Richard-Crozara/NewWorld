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
                `/api/personagens/${idPersonagem}/armas`,
                {},
                "Erro ao carregar armas."
            );
            const linhas = dados.armas || [];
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

            // AGRUPA AS LINHAS PELO arma_id
            const mapaArmas = new Map();
            linhas.forEach(linha => {
                if (
                    !mapaArmas.has(linha.arma_id)
                ) {
                    mapaArmas.set(
                        linha.arma_id,
                        {
                            arma_id: linha.arma_id,
                            nome_arma: linha.nome_arma,
                            descricao_arma: linha.descricao_arma,
                            ataques: []
                        }
                    );
                }
                if (
                    linha.ataque_id !== null
                ) {
                    mapaArmas
                        .get(linha.arma_id)
                        .ataques
                        .push({
                            ataque_id: linha.ataque_id,
                            nome_ataque: linha.nome_ataque,
                            tipo_ataque: linha.tipo_ataque,
                            regra_atributo: linha.regra_atributo,
                            quantidade_dados: linha.quantidade_dados,
                            faces_dados: linha.faces_dados,
                            tipo_dano: linha.tipo_dano,
                            possui_proficiencia: linha.possui_proficiencia,
                            descricao_ataque: linha.descricao_ataque,
                            alcance: linha.alcance,
                            bonus_dano: linha.bonus_dano,
                            usa_atributo_no_dano: linha.usa_atributo_no_dano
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
                                        arma.nome_arma
                                    )}
                                </h3>


                                ${
                                    arma.descricao_arma
                                        ? `
                                            <p>
                                                ${escaparHtml(
                                                    arma.descricao_arma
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
