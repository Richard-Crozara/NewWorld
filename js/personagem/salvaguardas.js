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
            `${nomeAtributo}_proficient`
        ] === true;
    const bonusProficiencia = Number(personagemAtual.proficiency_bonus || 0);
    const modificador = calcularModificador(valorAtributo);
    const bonus = proficiente
            ? modificador + bonusProficiencia
            : modificador;
    const d20 = Math.floor(Math.random() * 20) + 1;
    const total = d20 + bonus;
    const nomesAtributos = {
        strength: "Força",
        dexterity: "Destreza",
        constitution: "Constituição",
        intelligence: "Inteligência",
        wisdom: "Sabedoria",
        charisma: "Carisma"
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
    const bonusProficiencia = Number(personagemAtual.proficiency_bonus || 0);
    const salvaguardas = {
        strength: {
            elemento: elementoSalvaguardaForca,
            proficiente: personagemAtual.strength_proficient
        },
        dexterity: {
            elemento: elementoSalvaguardaDestreza,
            proficiente: personagemAtual.dexterity_proficient
        },
        constitution: {
            elemento: elementoSalvaguardaConstituicao,
            proficiente: personagemAtual.constitution_proficient
        },
        intelligence: {
            elemento: elementoSalvaguardaInteligencia,
            proficiente: personagemAtual.intelligence_proficient
        },
        wisdom: {
            elemento: elementoSalvaguardaSabedoria,
            proficiente: personagemAtual.wisdom_proficient
        },
        charisma: {
            elemento: elementoSalvaguardaCarisma,
            proficiente: personagemAtual.charisma_proficient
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
