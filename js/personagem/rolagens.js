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
        regra === "STRENGTH" ||
        regra === "FORÇA"
    ) {
        return calcularModificador(personagem.strength);
    }
    if (
        regra === "DEXTERITY" ||
        regra === "DESTREZA"
    ) {
        return calcularModificador(personagem.dexterity);
    }
    if (regra === "FINESSE") {
        const modificadorForca = calcularModificador(personagem.strength);
        const modificadorDestreza = calcularModificador(personagem.dexterity);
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
            ataque.attribute_rule,
            personagemAtual
        );
    const proficiencia = ataque.is_proficient
            ? Number(personagemAtual.proficiency_bonus || 0)
            : 0;
    const total = d20 +
        modificadorAtributo +
        proficiencia;
    alert(
        `${ataque.attack_name}\n\n` +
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
    const quantidadeDados = Number(ataque.damage_dice_count || 1);
    const facesDados = Number(ataque.damage_dice_sides || 1);
    let totalDados = 0;
    for (
        let i = 0;
        i < quantidadeDados;
        i++
    ) {
        totalDados +=
            rolarDado(facesDados);
    }
    const bonusDano = Number(ataque.damage_bonus || 0);
    let modificadorAtributo = 0;
    if (
        ataque.uses_attribute_for_damage
    ) {
        modificadorAtributo =
            obterModificadorAtributoArma(
                ataque.attribute_rule,
                personagemAtual
            );
    }
    const total = totalDados +
        bonusDano +
        modificadorAtributo;
    const tipoDano = ataque.damage_type
            ? ` ${ataque.damage_type}`
            : "";
    alert(
        `${ataque.attack_name}\n\n` +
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
