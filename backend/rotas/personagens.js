// Criação, consulta e atualização de fichas de personagem.
// Consultas SQL adaptadas ao esquema em português.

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
                    nome,
                    criado_em,
                    atualizado_em

                 FROM public.personagens

                 WHERE usuario_id = $1

                 ORDER BY criado_em DESC`,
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
                `INSERT INTO public.personagens (
                    usuario_id,
                    nome
                )
                VALUES ($1, $2)

                RETURNING
                    id,
                    usuario_id,
                    nome,
                    classe,
                    antecedente,
                    nivel,
                    experiencia,
                    descricao,
                    url_imagem,
                    criado_em,
                    atualizado_em`,
                [
                    usuarioAutenticado.id,
                    nomeNormalizado
                ]
            );

        const personagem = resultadoPersonagem.rows[0];

        await cliente.query(
            `INSERT INTO public.atributos_personagens (
                personagem_id
            )
            VALUES ($1)`,
            [
                personagem.id
            ]
        );

        await cliente.query(
            `INSERT INTO public.recursos_personagens (
                personagem_id
            )
            VALUES ($1)`,
            [
                personagem.id
            ]
        );

        await cliente.query(
            `INSERT INTO public.salvaguardas_personagens (
                personagem_id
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
                    c.usuario_id,
                    c.nome,

                    c.classe,
                    c.antecedente,
                    c.nivel,
                    c.experiencia,
                    c.descricao,
                    c.url_imagem,

                    ca.forca,
                    ca.destreza,
                    ca.constituicao,
                    ca.inteligencia,
                    ca.sabedoria,
                    ca.carisma,

                    cr.vigor_atual,
                    cr.vigor_maximo,

                    cr.mana_atual,
                    cr.mana_maxima,

                    cr.classe_armadura,
                    cr.bonus_proficiencia,
                    cr.bonus_iniciativa,
                    cr.percepcao_passiva,

                    COALESCE(
                        cs.forca_proficiente,
                        false
                    ) AS forca_proficiente,

                    COALESCE(
                        cs.destreza_proficiente,
                        false
                    ) AS destreza_proficiente,

                    COALESCE(
                        cs.constituicao_proficiente,
                        false
                    ) AS constituicao_proficiente,

                    COALESCE(
                        cs.inteligencia_proficiente,
                        false
                    ) AS inteligencia_proficiente,

                    COALESCE(
                        cs.sabedoria_proficiente,
                        false
                    ) AS sabedoria_proficiente,

                    COALESCE(
                        cs.carisma_proficiente,
                        false
                    ) AS carisma_proficiente,

                    c.criado_em,
                    c.atualizado_em

                 FROM public.personagens c

                 LEFT JOIN public.atributos_personagens ca
                    ON ca.personagem_id = c.id

                 LEFT JOIN public.recursos_personagens cr
                    ON cr.personagem_id = c.id

                 LEFT JOIN public.salvaguardas_personagens cs
                    ON cs.personagem_id = c.id

                 WHERE c.id = $1
                 AND c.usuario_id = $2`,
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
                 FROM public.personagens
                 WHERE id = $1
                 AND usuario_id = $2`,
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
            `UPDATE public.personagens

             SET
                classe = $1,
                nivel = $2,
                antecedente = $3,
                experiencia = $4,
                atualizado_em = CURRENT_TIMESTAMP

             WHERE id = $5
             AND usuario_id = $6`,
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
            `UPDATE public.atributos_personagens

             SET
                forca = $1,
                destreza = $2,
                constituicao = $3,
                inteligencia = $4,
                sabedoria = $5,
                carisma = $6

             WHERE personagem_id = $7`,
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
            `UPDATE public.salvaguardas_personagens

             SET
                forca_proficiente = $1,
                destreza_proficiente = $2,
                constituicao_proficiente = $3,
                inteligencia_proficiente = $4,
                sabedoria_proficiente = $5,
                carisma_proficiente = $6

             WHERE personagem_id = $7`,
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
            `UPDATE public.recursos_personagens

             SET
                vigor_atual = $1,
                vigor_maximo = $2,

                mana_atual = $3,
                mana_maxima = $4,

                classe_armadura = $5,
                bonus_proficiencia = $6,
                bonus_iniciativa = $7,
                percepcao_passiva = $8

             WHERE personagem_id = $9`,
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
