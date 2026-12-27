// Exibição, cálculos e rolagens de salvaguardas.

import { personagemAtual } from "./estado.js";
import { calcularModificador, calcularSalvaguarda, formatarBonus } from "./utilitarios.js";

const elementoSalvaguardaForca = document.getElementById("forca-salvaguarda");
const elementoSalvaguardaDestreza = document.getElementById("destreza-salvaguarda");
const elementoSalvaguardaConstituicao = document.getElementById("constituicao-salvaguarda");
const elementoSalvaguardaInteligencia = document.getElementById("inteligencia-salvaguarda");
const elementoSalvaguardaSabedoria = document.getElementById("sabedoria-salvaguarda");
const elementoSalvaguardaCarisma = document.getElementById("carisma-salvaguarda");

function rolarSalvaguarda(nomeAtributo) {
    if (!personagemAtual) {
        return;
    }
    const valorAtributo = Number(personagemAtual[nomeAtributo] || 0);
    const proficiente = personagemAtual[
            `${nomeAtributo}_proficiente`
        ] === true;
    const bonusProficiencia = Number(personagemAtual.bonus_proficiencia || 0);
    const modificador = calcularModificador(valorAtributo);
    const bonus = proficiente
            ? modificador + bonusProficiencia
            : modificador;
    const d20 = Math.floor(Math.random() * 20) + 1;
    const total = d20 + bonus;
    const nomesAtributos = {
        forca: "Força",
        destreza: "Destreza",
        constituicao: "Constituição",
        inteligencia: "Inteligência",
        sabedoria: "Sabedoria",
        carisma: "Carisma"
    };
    let mensagem = `${nomesAtributos[nomeAtributo] || nomeAtributo}\n\n`;
    if (d20 === 20) {
        mensagem += "CRÍTICO!\n\n";
    } else if (d20 === 1) {
        mensagem += "FALHA CRÍTICA!\n\n";
    }
    mensagem +=
        `D20: ${d20}\n` +
        `Bônus da salvaguarda: ${formatarBonus(bonus)}\n`;
    if (proficiente) {
        mensagem +=
            `Proficiência: ${formatarBonus(bonusProficiencia)}\n`;
    }
    mensagem +=
        `\nTOTAL: ${total}`;
    alert(mensagem);
}

export function atualizarSalvaguardas() {
    if (!personagemAtual) {
        return;
    }
    const bonusProficiencia = Number(personagemAtual.bonus_proficiencia || 0);
    const salvaguardas = {
        forca: {
            elemento: elementoSalvaguardaForca,
            proficiente: personagemAtual.forca_proficiente
        },
        destreza: {
            elemento: elementoSalvaguardaDestreza,
            proficiente: personagemAtual.destreza_proficiente
        },
        constituicao: {
            elemento: elementoSalvaguardaConstituicao,
            proficiente: personagemAtual.constituicao_proficiente
        },
        inteligencia: {
            elemento: elementoSalvaguardaInteligencia,
            proficiente: personagemAtual.inteligencia_proficiente
        },
        sabedoria: {
            elemento: elementoSalvaguardaSabedoria,
            proficiente: personagemAtual.sabedoria_proficiente
        },
        carisma: {
            elemento: elementoSalvaguardaCarisma,
            proficiente: personagemAtual.carisma_proficiente
        }
    };
    Object.entries(salvaguardas)
        .forEach(
            ([atributo, dados]) => {
                if (!dados.elemento) {
                    return;
                }
                const modificador = calcularSalvaguarda(
                        personagemAtual[atributo],
                        dados.proficiente,
                        bonusProficiencia
                    );
                dados.elemento.textContent =
                    formatarBonus(modificador);
            }
        );
}

export function configurarSalvaguardas() {
    document
        .querySelectorAll(".botao-salvaguarda")
        .forEach(botao => {
            botao.addEventListener("click", () => {
                const nomeAtributo = botao.dataset.atributo;
                if (!nomeAtributo) {
                    return;
                }
                rolarSalvaguarda(nomeAtributo);
            });
        });
}
