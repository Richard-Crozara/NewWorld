// Criação, consulta, ingresso e participantes de campanhas.
// A API usa português; as consultas SQL mantêm o esquema atual.

const conexoesBanco = require("../banco-dados");
const { serializarCampanha, serializarParticipante } = require("../contratos/api");
const obterUsuarioAutenticado = require("../autenticacao/verificar-token");

// POST /api/campanhas
async function criarCampanha(requisicao, resposta) {
    let cliente;

    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const {
            nome,
            descricao
        } = requisicao.body;

        if (
            !nome ||
            !nome.trim()
        ) {
            return resposta.status(400).json({
                erro: "O nome da campanha é obrigatório."
            });
        }

        const nomeNormalizado = nome.trim();

        const descricaoNormalizada = descricao
                ? descricao.trim()
                : null;

        const codigoConvite = Math.random()
                .toString(36)
                .substring(2, 10)
                .toUpperCase();

        cliente =
            await conexoesBanco.connect();

        await cliente.query("BEGIN");

        const resultadoCampanha = await cliente.query(
                `INSERT INTO campaigns (
                    name,
                    description,
                    invite_code
                )
                VALUES ($1, $2, $3)
                RETURNING
                    id,
                    name,
                    description,
                    invite_code,
                    created_at`,
                [
                    nomeNormalizado,
                    descricaoNormalizada,
                    codigoConvite
                ]
            );

        const campanha = resultadoCampanha.rows[0];

        await cliente.query(
            `INSERT INTO campaign_members (
                campaign_id,
                user_id,
                role
            )
            VALUES ($1, $2, 'MASTER')`,
            [
                campanha.id,
                usuarioAutenticado.id
            ]
        );

        await cliente.query("COMMIT");

        return resposta.status(201).json({
            mensagem: "Campanha criada com sucesso!",

            campanha: serializarCampanha(campanha)
        });
    } catch (erro) {
        if (cliente) {
            await cliente.query("ROLLBACK");
        }

        console.error(
            "Erro ao criar campanha:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível criar a campanha."
        });
    } finally {
        if (cliente) {
            cliente.release();
        }
    }
}

// GET /api/campanhas
async function listarCampanhas(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const resultado = await conexoesBanco.query(
                `SELECT
                    campaigns.id,
                    campaigns.name,
                    campaigns.description,
                    campaigns.invite_code,
                    campaigns.created_at,
                    campaign_members.role

                 FROM campaigns

                 INNER JOIN campaign_members
                    ON campaigns.id =
                    campaign_members.campaign_id

                 WHERE campaign_members.user_id = $1

                 ORDER BY campaigns.created_at DESC`,
                [
                    usuarioAutenticado.id
                ]
            );

        return resposta.status(200).json({
            campanhas: resultado.rows.map(serializarCampanha)
        });
    } catch (erro) {
        console.error(
            "Erro ao buscar campanhas:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível buscar as campanhas."
        });
    }
}

// GET /api/campanhas/:id
async function buscarCampanha(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idCampanha = parseInt(requisicao.params.id);

        if (
            !Number.isInteger(idCampanha) ||
            idCampanha <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID da campanha inválido."
            });
        }

        const resultado = await conexoesBanco.query(
                `SELECT
                    campaigns.id,
                    campaigns.name,
                    campaigns.description,
                    campaigns.invite_code,
                    campaigns.created_at,
                    campaign_members.role

                 FROM campaigns

                 INNER JOIN campaign_members
                    ON campaigns.id =
                    campaign_members.campaign_id

                 WHERE campaigns.id = $1

                 AND campaign_members.user_id = $2`,
                [
                    idCampanha,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultado.rows.length === 0
        ) {
            return resposta.status(403).json({
                erro: "Você não possui acesso a esta campanha."
            });
        }

        return resposta.status(200).json({
            campanha: serializarCampanha(resultado.rows[0])
        });
    } catch (erro) {
        console.error(
            "Erro ao acessar campanha:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível acessar a campanha."
        });
    }
}

// POST /api/campanhas/entrar
async function entrarCampanha(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const {
            codigo_convite: codigoConvite
        } = requisicao.body;

        if (
            !codigoConvite ||
            !codigoConvite.trim()
        ) {
            return resposta.status(400).json({
                erro: "Digite um código de convite."
            });
        }

        const codigoConviteNormalizado = codigoConvite
                .trim()
                .toUpperCase();

        const resultadoCampanha = await conexoesBanco.query(
                `SELECT
                    id,
                    name
                 FROM campaigns
                 WHERE invite_code = $1`,
                [
                    codigoConviteNormalizado
                ]
            );

        if (
            resultadoCampanha.rows.length === 0
        ) {
            return resposta.status(404).json({
                erro: "Código de convite inválido."
            });
        }

        const campanha = resultadoCampanha.rows[0];

        const participanteExistente = await conexoesBanco.query(
                `SELECT id
                 FROM campaign_members
                 WHERE campaign_id = $1
                 AND user_id = $2`,
                [
                    campanha.id,
                    usuarioAutenticado.id
                ]
            );

        if (
            participanteExistente.rows.length > 0
        ) {
            return resposta.status(409).json({
                erro: "Você já participa desta campanha."
            });
        }

        await conexoesBanco.query(
            `INSERT INTO campaign_members (
                campaign_id,
                user_id,
                role
            )
            VALUES ($1, $2, 'PLAYER')`,
            [
                campanha.id,
                usuarioAutenticado.id
            ]
        );

        return resposta.status(200).json({
            mensagem: "Você entrou na campanha com sucesso!",

            campanha: serializarCampanha({
                id: campanha.id,
                name: campanha.name
            })
        });
    } catch (erro) {
        console.error(
            "Erro ao entrar na campanha:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível entrar na campanha."
        });
    }
}

// GET /api/campanhas/:id/participantes
async function listarParticipantes(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idCampanha = parseInt(requisicao.params.id);

        if (
            !Number.isInteger(idCampanha) ||
            idCampanha <= 0
        ) {
            return resposta.status(400).json({
                erro: "ID da campanha inválido."
            });
        }

        const resultadoAcesso = await conexoesBanco.query(
                `SELECT id
                     FROM campaign_members
                     WHERE campaign_id = $1
                     AND user_id = $2`,
                [
                    idCampanha,
                    usuarioAutenticado.id
                ]
            );

        if (
            resultadoAcesso.rows.length === 0
        ) {
            return resposta.status(403).json({
                erro: "Você não possui acesso a esta campanha."
            });
        }

        const resultadoParticipantes = await conexoesBanco.query(
                `SELECT
                        users.id,
                        users.username,
                        campaign_members.role

                     FROM campaign_members

                     INNER JOIN users
                        ON users.id =
                        campaign_members.user_id

                     WHERE campaign_members.campaign_id = $1

                     ORDER BY
                        CASE campaign_members.role
                            WHEN 'MASTER' THEN 1
                            ELSE 2
                        END,

                        users.username ASC`,
                [
                    idCampanha
                ]
            );

        return resposta.status(200).json({
            participantes: resultadoParticipantes.rows.map(serializarParticipante)
        });
    } catch (erro) {
        console.error(
            "Erro ao buscar participantes:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível buscar os participantes."
        });
    }
}

module.exports = {
    criarCampanha,
    listarCampanhas,
    buscarCampanha,
    entrarCampanha,
    listarParticipantes
};
