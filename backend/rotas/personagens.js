// Criação, consulta e atualização de fichas de personagem.
// A API usa português; as consultas SQL mantêm o esquema atual.

const conexoesBanco = require("../banco-dados");
const { serializarPersonagem } = require("../contratos/api");
const obterUsuarioAutenticado = require("../autenticacao/verificar-token");

// GET /api/personagens
async function listarPersonagens(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const resultado = await conexoesBanco.query(
                `SELECT
                    id,
                    name,
                    created_at,
                    updated_at

                 FROM characters

                 WHERE user_id = $1

                 ORDER BY created_at DESC`,
                [
                    usuarioAutenticado.id
                ]
            );

        return resposta.status(200).json({
            personagens: resultado.rows.map(serializarPersonagem)
        });
    } catch (erro) {
        console.error(
            "Erro ao buscar personagens:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível buscar os personagens."
        });
    }
}

// POST /api/personagens
async function criarPersonagem(requisicao, resposta) {
    let cliente;

    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const {
            nome
        } = requisicao.body;

        if (
            !nome ||
            !nome.trim()
        ) {
            return resposta.status(400).json({
                erro: "O nome do personagem é obrigatório."
            });
        }

        const nomeNormalizado = nome.trim();

        cliente =
            await conexoesBanco.connect();

        await cliente.query("BEGIN");

        const resultadoPersonagem = await cliente.query(
                `INSERT INTO characters (
                    user_id,
                    name
                )
                VALUES ($1, $2)

                RETURNING
                    id,
                    user_id,
                    name,
                    character_class,
                    background,
                    level,
                    experience,
                    description,
                    image_url,
                    created_at,
                    updated_at`,
                [
                    usuarioAutenticado.id,
                    nomeNormalizado
                ]
            );

        const personagem = resultadoPersonagem.rows[0];

        await cliente.query(
            `INSERT INTO character_attributes (
                character_id
            )
            VALUES ($1)`,
            [
                personagem.id
            ]
        );

        await cliente.query(
            `INSERT INTO character_resources (
                character_id
            )
            VALUES ($1)`,
            [
                personagem.id
            ]
        );

        await cliente.query(
            `INSERT INTO character_saving_throws (
                character_id
            )
            VALUES ($1)`,
            [
                personagem.id
            ]
        );

        await cliente.query("COMMIT");

        return resposta.status(201).json({
            mensagem: "Personagem criado com sucesso!",

            personagem: serializarPersonagem(personagem)
        });
    } catch (erro) {
        if (cliente) {
            await cliente.query("ROLLBACK");
        }

        console.error(
            "Erro ao criar personagem:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível criar o personagem."
        });
    } finally {
        if (cliente) {
            cliente.release();
        }
    }
}

// GET /api/personagens/:id
async function buscarPersonagem(requisicao, resposta) {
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

        const resultado = await conexoesBanco.query(
                `SELECT

                    c.id,
                    c.user_id,
                    c.name,

                    c.character_class,
                    c.background,
                    c.level,
                    c.experience,
                    c.description,
                    c.image_url,

                    ca.strength,
                    ca.dexterity,
                    ca.constitution,
                    ca.intelligence,
                    ca.wisdom,
                    ca.charisma,

                    cr.current_hp,
                    cr.max_hp,

                    cr.current_mana,
                    cr.max_mana,

                    cr.armor_class,
                    cr.proficiency_bonus,
                    cr.initiative_bonus,
                    cr.passive_perception,

                    COALESCE(
                        cs.strength_proficient,
                        false
                    ) AS strength_proficient,

                    COALESCE(
                        cs.dexterity_proficient,
                        false
                    ) AS dexterity_proficient,

                    COALESCE(
                        cs.constitution_proficient,
                        false
                    ) AS constitution_proficient,

                    COALESCE(
                        cs.intelligence_proficient,
                        false
                    ) AS intelligence_proficient,

                    COALESCE(
                        cs.wisdom_proficient,
                        false
                    ) AS wisdom_proficient,

                    COALESCE(
                        cs.charisma_proficient,
                        false
                    ) AS charisma_proficient,

                    c.created_at,
                    c.updated_at

                 FROM characters c

                 LEFT JOIN character_attributes ca
                    ON ca.character_id = c.id

                 LEFT JOIN character_resources cr
                    ON cr.character_id = c.id

                 LEFT JOIN character_saving_throws cs
                    ON cs.character_id = c.id

                 WHERE c.id = $1
                 AND c.user_id = $2`,
                [
                    idPersonagem,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultado.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        return resposta.status(200).json({
            personagem: serializarPersonagem(resultado.rows[0])
        });
    } catch (erro) {
        console.error(
            "Erro ao buscar personagem:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível buscar o personagem."
        });
    }
}

// PUT /api/personagens/:id
async function atualizarPersonagem(requisicao, resposta) {
    let cliente;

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
            classe: classePersonagem,
            nivel,
            antecedente,
            experiencia,

            forca,
            destreza,
            constituicao,
            inteligencia,
            sabedoria,
            carisma,

            forca_proficiente: forcaProficiente,
            destreza_proficiente: destrezaProficiente,
            constituicao_proficiente: constituicaoProficiente,
            inteligencia_proficiente: inteligenciaProficiente,
            sabedoria_proficiente: sabedoriaProficiente,
            carisma_proficiente: carismaProficiente,

            vigor_atual: vigorAtual,
            vigor_maximo: vigorMaximo,

            mana_atual: manaAtual,
            mana_maxima: manaMaxima,

            classe_armadura: classeArmadura,
            bonus_proficiencia: bonusProficiencia,
            bonus_iniciativa: bonusIniciativa,
            percepcao_passiva: percepcaoPassiva
        } = requisicao.body;

        cliente =
            await conexoesBanco.connect();

        await cliente.query("BEGIN");

        const resultadoPersonagem = await cliente.query(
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
            await cliente.query("ROLLBACK");

            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        await cliente.query(
            `UPDATE characters

             SET
                character_class = $1,
                level = $2,
                background = $3,
                experience = $4,
                updated_at = CURRENT_TIMESTAMP

             WHERE id = $5
             AND user_id = $6`,
            [
                classePersonagem,
                nivel,
                antecedente,
                experiencia,

                idPersonagem,
                usuarioAutenticado.id
            ]
        );

        await cliente.query(
            `UPDATE character_attributes

             SET
                strength = $1,
                dexterity = $2,
                constitution = $3,
                intelligence = $4,
                wisdom = $5,
                charisma = $6

             WHERE character_id = $7`,
            [
                forca,
                destreza,
                constituicao,
                inteligencia,
                sabedoria,
                carisma,

                idPersonagem
            ]
        );

        await cliente.query(
            `UPDATE character_saving_throws

             SET
                strength_proficient = $1,
                dexterity_proficient = $2,
                constitution_proficient = $3,
                intelligence_proficient = $4,
                wisdom_proficient = $5,
                charisma_proficient = $6

             WHERE character_id = $7`,
            [
                forcaProficiente,
                destrezaProficiente,
                constituicaoProficiente,
                inteligenciaProficiente,
                sabedoriaProficiente,
                carismaProficiente,

                idPersonagem
            ]
        );

        await cliente.query(
            `UPDATE character_resources

             SET
                current_hp = $1,
                max_hp = $2,

                current_mana = $3,
                max_mana = $4,

                armor_class = $5,
                proficiency_bonus = $6,
                initiative_bonus = $7,
                passive_perception = $8

             WHERE character_id = $9`,
            [
                vigorAtual,
                vigorMaximo,

                manaAtual,
                manaMaxima,

                classeArmadura,
                bonusProficiencia,
                bonusIniciativa,
                percepcaoPassiva,

                idPersonagem
            ]
        );

        await cliente.query("COMMIT");

        return resposta.status(200).json({
            mensagem: "Personagem atualizado com sucesso!"
        });
    } catch (erro) {
        if (cliente) {
            await cliente.query("ROLLBACK");
        }

        console.error(
            "Erro ao atualizar personagem:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível atualizar o personagem."
        });
    } finally {
        if (cliente) {
            cliente.release();
        }
    }
}

module.exports = {
    listarPersonagens,
    criarPersonagem,
    buscarPersonagem,
    atualizarPersonagem
};
