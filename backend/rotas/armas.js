// Cadastro, consulta, atualização e exclusão de armas.
// As rotas, campos da API e consultas SQL mantêm os contratos existentes.

const conexoesBanco = require("../banco-dados");
const obterUsuarioAutenticado = require("../autenticacao/verificar-token");

// POST /api/characters/:id/weapons
async function adicionarArma(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idPersonagem = parseInt(requisicao.params.id);

        if (
            !Number.isInteger(idPersonagem) ||
            idPersonagem <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID do personagem inválido."
            });
        }

        const {
            name: nome,
            description: descricao
        } = requisicao.body;

        if (
            !nome ||
            !nome.trim()
        ) {
            return resposta.status(400).json({
                erro: "O nome da arma é obrigatório."
            });
        }

        /* =========================
           VERIFICAR PERSONAGEM
           E PROPRIETÁRIO
        ========================= */

        const resultadoPersonagem = await conexoesBanco.query(
                `SELECT id
                 FROM characters
                 WHERE id = $1
                 AND user_id = $2`,
                [
                    idPersonagem,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultadoPersonagem.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        /* =========================
           CRIAR ARMA
        ========================= */

        const resultadoArma = await conexoesBanco.query(
                `INSERT INTO character_weapons (
                    character_id,
                    name,
                    description
                )
                VALUES ($1, $2, $3)
                RETURNING *`,
                [
                    idPersonagem,

                    nome.trim(),

                    descricao?.trim() ||
                        null
                ]
            );

        return resposta.status(201).json({
            mensagem: "Arma adicionada com sucesso!",

            weapon: resultadoArma.rows[0]
        });
    } catch (erro) {
        console.error(
            "Erro ao adicionar arma:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível adicionar a arma."
        });
    }
}

// GET /api/characters/:id/weapons
async function listarArmas(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idPersonagem = parseInt(requisicao.params.id);

        if (
            !Number.isInteger(idPersonagem) ||
            idPersonagem <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID do personagem inválido."
            });
        }

        const resultadoPersonagem = await conexoesBanco.query(
                `SELECT id
                     FROM characters
                     WHERE id = $1
                     AND user_id = $2`,
                [
                    idPersonagem,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultadoPersonagem.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        /* CORREÇÃO:
           FROM character_weapons
           e não FROM weapons
        */

        const resultado = await conexoesBanco.query(
                `SELECT
                        cw.id AS weapon_id,
                        cw.name AS weapon_name,
                        cw.description AS weapon_description,

                        wa.id AS attack_id,
                        wa.name AS attack_name,
                        wa.attack_type,
                        wa.attribute_rule,
                        wa.damage_dice_count,
                        wa.damage_dice_sides,
                        wa.damage_type,
                        wa.is_proficient,
                        wa.description AS attack_description,
                        wa.range_value,
                        wa.damage_bonus,
                        wa.uses_attribute_for_damage

                     FROM character_weapons cw

                     LEFT JOIN weapon_attacks wa
                        ON wa.weapon_id = cw.id

                     WHERE cw.character_id = $1

                     ORDER BY
                        cw.id ASC,
                        wa.id ASC`,
                [
                    idPersonagem
                ]
            );

        return resposta.status(200).json({
            weapons: resultado.rows
        });
    } catch (erro) {
        console.error(
            "Erro ao buscar armas:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível buscar as armas."
        });
    }
}

// PUT /api/characters/:id/weapons/:weaponId
async function atualizarArma(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idPersonagem = parseInt(requisicao.params.id);

        const idArma = parseInt(requisicao.params.weaponId);

        if (
            !Number.isInteger(idPersonagem) ||
            idPersonagem <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID do personagem inválido."
            });
        }

        if (
            !Number.isInteger(idArma) ||
            idArma <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID da arma inválido."
            });
        }

        const {
            name: nome,
            description: descricao
        } = requisicao.body;

        if (
            !nome ||
            !nome.trim()
        ) {
            return resposta.status(400).json({
                erro: "O nome da arma é obrigatório."
            });
        }

        const resultadoPersonagem = await conexoesBanco.query(
                `SELECT id
                     FROM characters
                     WHERE id = $1
                     AND user_id = $2`,
                [
                    idPersonagem,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultadoPersonagem.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        const resultado = await conexoesBanco.query(
                `UPDATE character_weapons

                     SET
                        name = $1,
                        description = $2

                     WHERE id = $3
                     AND character_id = $4

                     RETURNING *`,
                [
                    nome.trim(),

                    descricao?.trim() ||
                        null,

                    idArma,

                    idPersonagem
                ]
            );

        if (
            resultado.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Arma não encontrada."
            });
        }

        return resposta.status(200).json({
            mensagem: "Arma atualizada com sucesso!",

            weapon: resultado.rows[0]
        });
    } catch (erro) {
        console.error(
            "Erro ao atualizar arma:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível atualizar a arma."
        });
    }
}

// DELETE /api/characters/:id/weapons/:weaponId
async function excluirArma(requisicao, resposta) {
    let cliente;

    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idPersonagem = parseInt(requisicao.params.id);

        const idArma = parseInt(requisicao.params.weaponId);

        if (
            !Number.isInteger(idPersonagem) ||
            idPersonagem <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID do personagem inválido."
            });
        }

        if (
            !Number.isInteger(idArma) ||
            idArma <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID da arma inválido."
            });
        }

        cliente =
            await conexoesBanco.connect();

        await cliente.query("BEGIN");

        const resultadoArma = await cliente.query(
                `SELECT cw.id

                     FROM character_weapons cw

                     INNER JOIN characters c
                        ON c.id = cw.character_id

                     WHERE cw.id = $1
                     AND cw.character_id = $2
                     AND c.user_id = $3`,
                [
                    idArma,
                    idPersonagem,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultadoArma.rows.length === 0
        ) {
            await cliente.query("ROLLBACK");

            return resposta.status(404).json({
                erro: "Arma não encontrada."
            });
        }

        /* Remove primeiro os ataques */

        await cliente.query(
            `DELETE FROM weapon_attacks
                 WHERE weapon_id = $1`,
            [
                idArma
            ]
        );

        /* Depois remove a arma */

        await cliente.query(
            `DELETE FROM character_weapons
                 WHERE id = $1
                 AND character_id = $2`,
            [
                idArma,
                idPersonagem
            ]
        );

        await cliente.query("COMMIT");

        return resposta.status(200).json({
            mensagem: "Arma removida com sucesso!"
        });
    } catch (erro) {
        if (cliente) {
            await cliente.query("ROLLBACK");
        }

        console.error(
            "Erro ao remover arma:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível remover a arma."
        });
    } finally {
        if (cliente) {
            cliente.release();
        }
    }
}

module.exports = {
    adicionarArma,
    listarArmas,
    atualizarArma,
    excluirArma
};
