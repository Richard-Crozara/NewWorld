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
                arma.arma_id;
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
                    nome: obterValor("adicionar-ataque-nome"),
                    tipo_ataque: obterValor("adicionar-ataque-tipo"),
                    regra_atributo: obterValor("adicionar-ataque-regra-atributo"),
                    quantidade_dados: Number(
                            obterValor("adicionar-ataque-quantidade-dados")
                        ),
                    faces_dados: Number(
                            obterValor("adicionar-ataque-faces-dados")
                        ),
                    bonus_dano: Number(
                            obterValor("adicionar-ataque-bonus-dano") || 0
                        ),
                    tipo_dano: obterValor("adicionar-ataque-tipo-dano"),
                    alcance: obterValor("adicionar-ataque-alcance")
                            ? Number(
                                obterValor("adicionar-ataque-alcance")
                            )
                            : null,
                    possui_proficiencia: obterMarcacao("adicionar-ataque-proficiente"),
                    usa_atributo_no_dano: obterMarcacao("adicionar-ataque-usa-atributo-no-dano"),
                    descricao: obterValor("adicionar-ataque-descricao")
                };
                try {
                    await requisitarApi(
                        `/api/armas/${idArma}/ataques`,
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
            arma.arma_id
        );
        definirValor(
            "id-editar-ataque",
            ataque.ataque_id ||
            ataque.id
        );
        definirValor(
            "editar-ataque-nome",
            ataque.nome_ataque ||
            ataque.nome
        );
        definirValor(
            "editar-ataque-tipo",
            ataque.tipo_ataque
        );
        definirValor(
            "editar-ataque-regra-atributo",
            ataque.regra_atributo
        );
        definirValor(
            "editar-ataque-quantidade-dados",
            ataque.quantidade_dados
        );
        definirValor(
            "editar-ataque-faces-dados",
            ataque.faces_dados
        );
        definirValor(
            "editar-ataque-bonus-dano",
            ataque.bonus_dano ?? 0
        );
        definirValor(
            "editar-ataque-tipo-dano",
            ataque.tipo_dano
        );
        definirValor(
            "editar-ataque-alcance",
            ataque.alcance ?? ""
        );
        definirMarcacao(
            "editar-ataque-proficiente",
            ataque.possui_proficiencia
        );
        definirMarcacao(
            "editar-ataque-usa-atributo-no-dano",
            ataque.usa_atributo_no_dano
        );
        definirValor(
            "editar-ataque-descricao",
            ataque.descricao_ataque ||
            ataque.descricao ||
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
                    nome: obterValor("editar-ataque-nome"),
                    tipo_ataque: obterValor("editar-ataque-tipo"),
                    regra_atributo: obterValor("editar-ataque-regra-atributo"),
                    quantidade_dados: Number(
                            obterValor("editar-ataque-quantidade-dados")
                        ),
                    faces_dados: Number(
                            obterValor("editar-ataque-faces-dados")
                        ),
                    bonus_dano: Number(
                            obterValor("editar-ataque-bonus-dano") || 0
                        ),
                    tipo_dano: obterValor("editar-ataque-tipo-dano"),
                    alcance: obterValor("editar-ataque-alcance")
                            ? Number(
                                obterValor("editar-ataque-alcance")
                            )
                            : null,
                    possui_proficiencia: obterMarcacao("editar-ataque-proficiente"),
                    usa_atributo_no_dano: obterMarcacao("editar-ataque-usa-atributo-no-dano"),
                    descricao: obterValor("editar-ataque-descricao")
                };
                try {
                    await requisitarApi(
                        `/api/armas/${idArma}/ataques/${idAtaque}`,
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
        const idAtaque = ataque.ataque_id ||
            ataque.id;
        const confirmado = confirm(`Deseja realmente excluir o ataque "${ataque.nome_ataque || ataque.nome}"?`);
        if (!confirmado) {
            return;
        }
        try {
            await requisitarApi(
                `/api/armas/${arma.arma_id}/ataques/${idAtaque}`,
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
            CORPO_A_CORPO: "Corpo a corpo",
            A_DISTANCIA: "À distância",
            ARREMESSO: "Arremesso"
        };
        const rotulosAtributos = {
            FORCA: "Força",
            DESTREZA: "Destreza",
            ACUIDADE: "Acuidade",
            NENHUM: "Nenhum"
        };
        elementoAtaque.innerHTML = `

            <div class="cabecalho-ataque-arma">

                <h4>
                    ${escaparHtml(
                        ataque.nome_ataque ||
                        ataque.nome ||
                        "Ataque"
                    )}
                </h4>

            </div>


            <div class="informacoes-ataque-arma">

                <p>
                    <strong>Tipo:</strong>
                    ${escaparHtml(
                        rotulosTiposAtaque[
                            ataque.tipo_ataque
                        ] ||
                        ataque.tipo_ataque ||
                        "—"
                    )}
                </p>


                <p>
                    <strong>Atributo:</strong>
                    ${escaparHtml(
                        rotulosAtributos[
                            ataque.regra_atributo
                        ] ||
                        ataque.regra_atributo ||
                        "—"
                    )}
                </p>


                <p>
                    <strong>Dano:</strong>
                    ${ataque.quantidade_dados || 1}d${ataque.faces_dados || 1}
                    ${formatarBonus(
                        ataque.bonus_dano || 0
                    )}
                    ${
                        ataque.tipo_dano
                            ? ` ${escaparHtml(
                                ataque.tipo_dano
                            )}`
                            : ""
                    }
                </p>


                <p>
                    <strong>Alcance:</strong>
                    ${
                        ataque.alcance !== null &&
                        ataque.alcance !== undefined
                            ? `${ataque.alcance}`
                            : "—"
                    }
                </p>


                <p>
                    <strong>Proficiência:</strong>
                    ${
                        ataque.possui_proficiencia
                            ? "Sim"
                            : "Não"
                    }
                </p>


                ${
                    ataque.descricao_ataque
                        ? `
                            <p>
                                <strong>Descrição:</strong>
                                ${escaparHtml(
                                    ataque.descricao_ataque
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
