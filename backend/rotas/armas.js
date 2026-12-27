// Cadastro, consulta, atualização e exclusão de armas.
// A API usa português; as consultas SQL mantêm o esquema atual.

const conexoesBanco = require("../banco-dados");
const { serializarArma, serializarLinhaArmaAtaque, serializarAtaque } = require("../contratos/api");
const { validarDadosAtaque, inserirAtaque } = require("../servicos/ataques");
const obterUsuarioAutenticado = require("../autenticacao/verificar-token");

// POST /api/personagens/:id/armas
async function adicionarArma(requisicao, resposta) {
    let cliente;
    let transacaoAberta = false;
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
            nome,
            descricao,
            ataque_inicial: ataqueInicial
        } = requisicao.body;

        if (
            !nome ||
            !nome.trim()
        ) {
            return resposta.status(400).json({
                erro: "O nome da arma é obrigatório."
            });
        }

        // O ataque inicial é opcional para a API; quando enviado, é gravado junto à arma.
        if (ataqueInicial != null) {
            const erroValidacao = validarDadosAtaque(ataqueInicial);
            if (erroValidacao) return resposta.status(400).json({ erro: erroValidacao });

            cliente = await conexoesBanco.connect();
            await cliente.query("BEGIN");
            transacaoAberta = true;
        }
        const conexao = cliente || conexoesBanco;

        /* =========================
           VERIFICAR PERSONAGEM
           E PROPRIETÁRIO
        ========================= */

        const resultadoPersonagem = await conexao.query(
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
            if (transacaoAberta) {
                await cliente.query("ROLLBACK");
                transacaoAberta = false;
            }
            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        /* =========================
           CRIAR ARMA
        ========================= */

        const resultadoArma = await conexao.query(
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

        let ataqueCriado;
        if (transacaoAberta) {
            const resultadoAtaque = await inserirAtaque(cliente, resultadoArma.rows[0].id, ataqueInicial);
            if (!resultadoAtaque.rows[0]) throw new Error("O ataque inicial não foi gravado.");
            ataqueCriado = serializarAtaque(resultadoAtaque.rows[0]);
            await cliente.query("COMMIT");
            transacaoAberta = false;
        }

        return resposta.status(201).json({
            mensagem: "Arma adicionada com sucesso!",

            arma: serializarArma(resultadoArma.rows[0]),
            ...(ataqueCriado ? { ataque_inicial: ataqueCriado } : {})
        });
    } catch (erro) {
        if (transacaoAberta) {
            try { await cliente.query("ROLLBACK"); }
            catch (erroRollback) { console.error("Erro ao desfazer a criação da arma:", erroRollback); }
        }
        console.error(
            "Erro ao adicionar arma:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível adicionar a arma."
        });
    } finally {
        if (cliente) cliente.release();
    }
}

// GET /api/personagens/:id/armas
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
            armas: resultado.rows.map(serializarLinhaArmaAtaque)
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

// PUT /api/personagens/:id/armas/:idArma
async function atualizarArma(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idPersonagem = parseInt(requisicao.params.id);

        const idArma = parseInt(requisicao.params.idArma);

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
            nome,
            descricao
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

            arma: serializarArma(resultado.rows[0])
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

// DELETE /api/personagens/:id/armas/:idArma
async function excluirArma(requisicao, resposta) {
    let cliente;

    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idPersonagem = parseInt(requisicao.params.id);

        const idArma = parseInt(requisicao.params.idArma);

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
