// Rolagens de ataque e dano de armas.

import { personagemAtual } from "./estado.js";
import { calcularModificador, formatarBonus, rolarDado } from "./utilitarios.js";

function obterModificadorAtributoArma(
    regraAtributo,
    personagem
) {
    if (!regraAtributo) {
        return 0;
    }
    const regra = String(regraAtributo).toUpperCase();
    if (
        regra === "FORCA" ||
        regra === "FORÇA"
    ) {
        return calcularModificador(personagem.forca);
    }
    if (regra === "DESTREZA") {
        return calcularModificador(personagem.destreza);
    }
    if (regra === "ACUIDADE") {
        const modificadorForca = calcularModificador(personagem.forca);
        const modificadorDestreza = calcularModificador(personagem.destreza);
        return Math.max(
            modificadorForca,
            modificadorDestreza
        );
    }
    return 0;
}

export function rolarAtaqueArma(
    arma,
    ataque
) {
    if (!personagemAtual) {
        return;
    }
    const d20 = rolarDado(20);
    const modificadorAtributo = obterModificadorAtributoArma(
            ataque.regra_atributo,
            personagemAtual
        );
    const proficiencia = ataque.possui_proficiencia
            ? Number(personagemAtual.bonus_proficiencia || 0)
            : 0;
    const total = d20 +
        modificadorAtributo +
        proficiencia;
    alert(
        `${ataque.nome_ataque}\n\n` +
        `D20: ${d20}\n` +
        `Modificador: ${formatarBonus(
            modificadorAtributo
        )}\n` +
        `Proficiência: ${formatarBonus(
            proficiencia
        )}\n\n` +
        `Total: ${formatarBonus(total)}`
    );
}

// ROLAGEM DE DANO
export function rolarDanoArma(
    arma,
    ataque
) {
    if (!personagemAtual) {
        return;
    }
    const quantidadeDados = Number(ataque.quantidade_dados || 1);
    const facesDados = Number(ataque.faces_dados || 1);
    let totalDados = 0;
    for (
        let i = 0;
        i < quantidadeDados;
        i++
    ) {
        totalDados +=
            rolarDado(facesDados);
    }
    const bonusDano = Number(ataque.bonus_dano || 0);
    let modificadorAtributo = 0;
    if (
        ataque.usa_atributo_no_dano
    ) {
        modificadorAtributo =
            obterModificadorAtributoArma(
                ataque.regra_atributo,
                personagemAtual
            );
    }
    const total = totalDados +
        bonusDano +
        modificadorAtributo;
    const tipoDano = ataque.tipo_dano
            ? ` ${ataque.tipo_dano}`
            : "";
    alert(
        `${ataque.nome_ataque}\n\n` +
        `Dados: ${quantidadeDados}d${facesDados}\n` +
        `Resultado dos dados: ${totalDados}\n` +
        `Bônus: ${formatarBonus(
            bonusDano
        )}\n` +
        `Atributo: ${formatarBonus(
            modificadorAtributo
        )}\n\n` +
        `Dano${tipoDano}: ${total}`
    );
}
