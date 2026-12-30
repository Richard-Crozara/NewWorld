// Criação, consulta, ingresso e participantes de campanhas.
// Consultas SQL adaptadas ao esquema em português.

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
                `INSERT INTO public.campanhas (
                    nome,
                    descricao,
                    codigo_convite
                )
                VALUES ($1, $2, $3)
                RETURNING
                    id,
                    nome,
                    descricao,
                    codigo_convite,
                    criado_em`,
                [
                    nomeNormalizado,
                    descricaoNormalizada,
                    codigoConvite
                ]
            );

        const campanha = resultadoCampanha.rows[0];

        await cliente.query(
            `INSERT INTO public.participantes_campanhas (
                campanha_id,
                usuario_id,
                papel
            )
            VALUES ($1, $2, 'MESTRE')`,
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
                    campanhas.id,
                    campanhas.nome,
                    campanhas.descricao,
                    campanhas.codigo_convite,
                    campanhas.criado_em,
                    participantes_campanhas.papel

                 FROM public.campanhas

                 INNER JOIN public.participantes_campanhas
                    ON campanhas.id =
                    participantes_campanhas.campanha_id

                 WHERE participantes_campanhas.usuario_id = $1

                 ORDER BY campanhas.criado_em DESC`,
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
                    campanhas.id,
                    campanhas.nome,
                    campanhas.descricao,
                    campanhas.codigo_convite,
                    campanhas.criado_em,
                    participantes_campanhas.papel

                 FROM public.campanhas

                 INNER JOIN public.participantes_campanhas
                    ON campanhas.id =
                    participantes_campanhas.campanha_id

                 WHERE campanhas.id = $1

                 AND participantes_campanhas.usuario_id = $2`,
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
                    nome
                 FROM public.campanhas
                 WHERE codigo_convite = $1`,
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
                `SELECT 1
                 FROM public.participantes_campanhas
                 WHERE campanha_id = $1
                 AND usuario_id = $2`,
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
            `INSERT INTO public.participantes_campanhas (
                campanha_id,
                usuario_id,
                papel
            )
            VALUES ($1, $2, 'JOGADOR')`,
            [
                campanha.id,
                usuarioAutenticado.id
            ]
        );

        return resposta.status(200).json({
            mensagem: "Você entrou na campanha com sucesso!",

            campanha: serializarCampanha({
                id: campanha.id,
                nome: campanha.nome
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
                `SELECT 1
                     FROM public.participantes_campanhas
                     WHERE campanha_id = $1
                     AND usuario_id = $2`,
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
                        usuarios.id,
                        usuarios.nome_usuario,
                        participantes_campanhas.papel

                     FROM public.participantes_campanhas

                     INNER JOIN public.usuarios
                        ON usuarios.id =
                        participantes_campanhas.usuario_id

                     WHERE participantes_campanhas.campanha_id = $1

                     ORDER BY
                        CASE participantes_campanhas.papel
                            WHEN 'MESTRE' THEN 1
                            ELSE 2
                        END,

                        usuarios.nome_usuario ASC`,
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
