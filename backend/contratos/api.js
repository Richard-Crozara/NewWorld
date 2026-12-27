// Fronteira entre a API em português e o esquema atual do PostgreSQL.
// Só os campos públicos conhecidos são enviados ao navegador.

const papeis = { MASTER: "MESTRE", PLAYER: "JOGADOR" };
const tiposAtaque = { MELEE: "CORPO_A_CORPO", RANGED: "A_DISTANCIA", THROWN: "ARREMESSO" };
const regrasAtributo = { STRENGTH: "FORCA", "FORÇA": "FORCA", FORCA: "FORCA", DEXTERITY: "DESTREZA", FINESSE: "ACUIDADE", NONE: "NENHUM" };

function converterValor(valor, mapa) {
    return Object.prototype.hasOwnProperty.call(mapa, valor) ? mapa[valor] : valor;
}

function tipoAtaqueParaBanco(valor) {
    return converterValor(valor?.trim() || null, {
        CORPO_A_CORPO: "MELEE", A_DISTANCIA: "RANGED", ARREMESSO: "THROWN"
    });
}

function regraAtributoParaBanco(valor) {
    return converterValor(valor?.trim() || null, {
        FORCA: "STRENGTH", "FORÇA": "STRENGTH", DESTREZA: "DEXTERITY",
        ACUIDADE: "FINESSE", NENHUM: "NONE"
    });
}

function serializarCampos(registro, campos) {
    if (registro == null) return registro;
    const dados = {};
    for (const [origem, destino] of Object.entries(campos)) {
        if (!Object.prototype.hasOwnProperty.call(registro, origem)) continue;
        const valor = registro[origem];
        if (destino === "papel") dados[destino] = converterValor(valor, papeis);
        else if (destino === "tipo_ataque") dados[destino] = converterValor(valor, tiposAtaque);
        else if (destino === "regra_atributo") dados[destino] = converterValor(valor, regrasAtributo);
        else dados[destino] = valor;
    }
    return dados;
}

function serializarUsuario(registro) {
    return serializarCampos(registro, {
        id: "id",
        username: "nome_usuario",
        email: "email",
        created_at: "criado_em",
        updated_at: "atualizado_em"
    });
}

function serializarCampanha(registro) {
    return serializarCampos(registro, {
        id: "id",
        name: "nome",
        description: "descricao",
        invite_code: "codigo_convite",
        created_at: "criado_em",
        updated_at: "atualizado_em",
        role: "papel"
    });
}

function serializarParticipante(registro) {
    return serializarCampos(registro, {
        id: "id",
        username: "nome_usuario",
        role: "papel"
    });
}

function serializarPersonagem(registro) {
    return serializarCampos(registro, {
        id: "id",
        user_id: "usuario_id",
        name: "nome",
        character_class: "classe",
        background: "antecedente",
        level: "nivel",
        experience: "experiencia",
        description: "descricao",
        image_url: "url_imagem",
        created_at: "criado_em",
        updated_at: "atualizado_em",
        strength: "forca",
        dexterity: "destreza",
        constitution: "constituicao",
        intelligence: "inteligencia",
        wisdom: "sabedoria",
        charisma: "carisma",
        strength_proficient: "forca_proficiente",
        dexterity_proficient: "destreza_proficiente",
        constitution_proficient: "constituicao_proficiente",
        intelligence_proficient: "inteligencia_proficiente",
        wisdom_proficient: "sabedoria_proficiente",
        charisma_proficient: "carisma_proficiente",
        current_hp: "vigor_atual",
        max_hp: "vigor_maximo",
        current_mana: "mana_atual",
        max_mana: "mana_maxima",
        armor_class: "classe_armadura",
        proficiency_bonus: "bonus_proficiencia",
        initiative_bonus: "bonus_iniciativa",
        passive_perception: "percepcao_passiva"
    });
}

function serializarArma(registro) {
    return serializarCampos(registro, {
        id: "id",
        character_id: "personagem_id",
        name: "nome",
        description: "descricao",
        created_at: "criado_em",
        updated_at: "atualizado_em"
    });
}

function serializarAtaque(registro) {
    return serializarCampos(registro, {
        id: "id",
        weapon_id: "arma_id",
        name: "nome",
        attack_type: "tipo_ataque",
        attribute_rule: "regra_atributo",
        damage_dice_count: "quantidade_dados",
        damage_dice_sides: "faces_dados",
        damage_type: "tipo_dano",
        damage_bonus: "bonus_dano",
        is_proficient: "possui_proficiencia",
        description: "descricao",
        range_value: "alcance",
        uses_attribute_for_damage: "usa_atributo_no_dano",
        created_at: "criado_em",
        updated_at: "atualizado_em"
    });
}

function serializarLinhaArmaAtaque(registro) {
    return serializarCampos(registro, {
        weapon_id: "arma_id",
        weapon_name: "nome_arma",
        weapon_description: "descricao_arma",
        attack_id: "ataque_id",
        attack_name: "nome_ataque",
        attack_description: "descricao_ataque",
        attack_type: "tipo_ataque",
        attribute_rule: "regra_atributo",
        damage_dice_count: "quantidade_dados",
        damage_dice_sides: "faces_dados",
        damage_type: "tipo_dano",
        damage_bonus: "bonus_dano",
        is_proficient: "possui_proficiencia",
        range_value: "alcance",
        uses_attribute_for_damage: "usa_atributo_no_dano"
    });
}

module.exports = {
    serializarUsuario,
    serializarCampanha,
    serializarParticipante,
    serializarPersonagem,
    serializarArma,
    serializarAtaque,
    serializarLinhaArmaAtaque,
    tipoAtaqueParaBanco,
    regraAtributoParaBanco
};
