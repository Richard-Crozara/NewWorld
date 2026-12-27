// Cadastro, consulta, atualização e exclusão dos ataques das armas.
// As rotas, campos da API e consultas SQL mantêm os contratos existentes.

const conexoesBanco = require("../banco-dados");
const obterUsuarioAutenticado = require("../autenticacao/verificar-token");

// POST /api/weapons/:weaponId/attacks
async function adicionarAtaque(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.weaponId);

        if (
            !Number.isInteger(idArma) ||
            idArma <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID da arma inválido."
            });
        }

        /* =========================
           VERIFICAR ARMA
           E PROPRIETÁRIO
        ========================= */

        const resultadoArma = await conexoesBanco.query(
                `SELECT cw.id

                     FROM character_weapons cw

                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE cw.id = $1
                     AND c.user_id = $2`,
                [
                    idArma,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultadoArma.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Arma não encontrada."
            });
        }

        const {
            name: nome,
            attack_type: tipoAtaque,
            attribute_rule: regraAtributo,

            damage_dice_count: quantidadeDadosDano,
            damage_dice_sides: facesDadosDano,

            damage_type: tipoDano,
            damage_bonus: bonusDano,

            is_proficient: possuiProficiencia,

            description: descricao,
            range_value: alcance,

            uses_attribute_for_damage: usaAtributoNoDano
        } = requisicao.body;

        if (
            !nome ||
            !nome.trim()
        ) {
            return resposta.status(400).json({
                erro: "O nome do ataque é obrigatório."
            });
        }

        const quantidadeDados = Number(quantidadeDadosDano);

        const facesDados = Number(facesDadosDano);

        if (
            !Number.isInteger(quantidadeDados) ||
            quantidadeDados <= 0
        ) {
            return resposta.status(400).json({
                erro: "Quantidade de dados inválida."
            });
        }

        if (
            !Number.isInteger(facesDados) ||
            facesDados <= 0
        ) {
            return resposta.status(400).json({
                erro: "Tipo de dado inválido."
            });
        }

        const resultado = await conexoesBanco.query(
                `INSERT INTO weapon_attacks (
                        weapon_id,
                        name,
                        attack_type,
                        attribute_rule,
                        damage_dice_count,
                        damage_dice_sides,
                        damage_type,
                        is_proficient,
                        description,
                        range_value,
                        damage_bonus,
                        uses_attribute_for_damage
                    )
                    VALUES (
                        $1, $2, $3, $4,
                        $5, $6, $7, $8,
                        $9, $10, $11, $12
                    )
                    RETURNING *`,
                [
                    idArma,

                    nome.trim(),

                    tipoAtaque?.trim() ||
                        null,

                    regraAtributo?.trim() ||
                        null,

                    quantidadeDados,

                    facesDados,

                    tipoDano?.trim() ||
                        null,

                    Boolean(possuiProficiencia),

                    descricao?.trim() ||
                        null,

                    Number(alcance) || 0,

                    Number(bonusDano) || 0,

                    Boolean(usaAtributoNoDano)
                ]
            );

        return resposta.status(201).json({
            mensagem: "Ataque adicionado com sucesso!",

            attack: resultado.rows[0]
        });
    } catch (erro) {
        console.error(
            "Erro ao adicionar ataque:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível adicionar o ataque."
        });
    }
}

// GET /api/weapons/:weaponId/attacks
async function listarAtaques(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.weaponId);

        if (
            !Number.isInteger(idArma) ||
            idArma <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID da arma inválido."
            });
        }

        const resultadoArma = await conexoesBanco.query(
                `SELECT cw.id

                     FROM character_weapons cw

                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE cw.id = $1
                     AND c.user_id = $2`,
                [
                    idArma,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultadoArma.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Arma não encontrada."
            });
        }

        const resultado = await conexoesBanco.query(
                `SELECT
                        id,
                        weapon_id,
                        name,
                        attack_type,
                        attribute_rule,
                        damage_dice_count,
                        damage_dice_sides,
                        damage_type,
                        is_proficient,
                        description,
                        range_value,
                        damage_bonus,
                        uses_attribute_for_damage

                     FROM weapon_attacks

                     WHERE weapon_id = $1

                     ORDER BY id ASC`,
                [
                    idArma
                ]
            );

        return resposta.status(200).json({
            attacks: resultado.rows
        });
    } catch (erro) {
        console.error(
            "Erro ao buscar ataques:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível buscar os ataques."
        });
    }
}

// PUT /api/weapons/:weaponId/attacks/:attackId
async function atualizarAtaque(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.weaponId);

        const idAtaque = parseInt(requisicao.params.attackId);

        if (
            !Number.isInteger(idArma) ||
            idArma <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID da arma inválido."
            });
        }

        if (
            !Number.isInteger(idAtaque) ||
            idAtaque <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID do ataque inválido."
            });
        }

        const {
            name: nome,
            attack_type: tipoAtaque,
            attribute_rule: regraAtributo,
            damage_dice_count: quantidadeDadosDano,
            damage_dice_sides: facesDadosDano,
            damage_type: tipoDano,
            is_proficient: possuiProficiencia,
            description: descricao,
            range_value: alcance,
            damage_bonus: bonusDano,
            uses_attribute_for_damage: usaAtributoNoDano
        } = requisicao.body;

        if (
            !nome ||
            !nome.trim()
        ) {
            return resposta.status(400).json({
                erro: "O nome do ataque é obrigatório."
            });
        }

        const resultado = await conexoesBanco.query(
                `UPDATE weapon_attacks wa

                     SET
                        name = $1,
                        attack_type = $2,
                        attribute_rule = $3,
                        damage_dice_count = $4,
                        damage_dice_sides = $5,
                        damage_type = $6,
                        is_proficient = $7,
                        description = $8,
                        range_value = $9,
                        damage_bonus = $10,
                        uses_attribute_for_damage = $11

                     FROM character_weapons cw
                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE wa.id = $12
                     AND wa.weapon_id = cw.id
                     AND cw.id = $13
                     AND c.user_id = $14

                     RETURNING wa.*`,
                [
                    nome.trim(),

                    tipoAtaque?.trim() ||
                        null,

                    regraAtributo?.trim() ||
                        null,

                    Number(quantidadeDadosDano),

                    Number(facesDadosDano),

                    tipoDano?.trim() ||
                        null,

                    Boolean(possuiProficiencia),

                    descricao?.trim() ||
                        null,

                    Number(alcance) || 0,

                    Number(bonusDano) || 0,

                    Boolean(usaAtributoNoDano),

                    idAtaque,
                    idArma,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultado.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Ataque não encontrado."
            });
        }

        return resposta.status(200).json({
            mensagem: "Ataque atualizado com sucesso!",

            attack: resultado.rows[0]
        });
    } catch (erro) {
        console.error(
            "Erro ao atualizar ataque:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível atualizar o ataque."
        });
    }
}

// DELETE /api/weapons/:weaponId/attacks/:attackId
async function excluirAtaque(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.weaponId);

        const idAtaque = parseInt(requisicao.params.attackId);

        const resultado = await conexoesBanco.query(
                `DELETE FROM weapon_attacks wa

                     USING character_weapons cw,
                           characters c

                     WHERE wa.id = $1
                     AND wa.weapon_id = $2

                     AND cw.id = wa.weapon_id
                     AND c.id = cw.character_id
                     AND c.user_id = $3

                     RETURNING wa.*`,
                [
                    idAtaque,
                    idArma,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultado.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Ataque não encontrado."
            });
        }

        return resposta.status(200).json({
            mensagem: "Ataque removido com sucesso!"
        });
    } catch (erro) {
        console.error(
            "Erro ao remover ataque:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível remover o ataque."
        });
    }
}

module.exports = {
    adicionarAtaque,
    listarAtaques,
    atualizarAtaque,
    excluirAtaque
};
