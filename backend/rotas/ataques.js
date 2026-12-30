// Cadastro, consulta, atualização e exclusão dos ataques das armas.
// Consultas SQL adaptadas ao esquema em português.

const conexoesBanco = require("../banco-dados");
const { serializarAtaque, tipoAtaqueParaBanco, regraAtributoParaBanco } = require("../contratos/api");
const { validarDadosAtaque, inserirAtaque } = require("../servicos/ataques");
const obterUsuarioAutenticado = require("../autenticacao/verificar-token");

// POST /api/armas/:idArma/ataques
async function adicionarAtaque(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.idArma);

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

                     FROM public.armas_personagens cw

                     INNER JOIN public.personagens c
                        ON c.id = cw.personagem_id

                     WHERE cw.id = $1
                     AND c.usuario_id = $2`,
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

        const erroValidacao = validarDadosAtaque(requisicao.body);
        if (erroValidacao) {
            return resposta.status(400).json({ erro: erroValidacao });
        }

        const resultado = await inserirAtaque(conexoesBanco, idArma, requisicao.body);

        return resposta.status(201).json({
            mensagem: "Ataque adicionado com sucesso!",

            ataque: serializarAtaque(resultado.rows[0])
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

// GET /api/armas/:idArma/ataques
async function listarAtaques(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.idArma);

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

                     FROM public.armas_personagens cw

                     INNER JOIN public.personagens c
                        ON c.id = cw.personagem_id

                     WHERE cw.id = $1
                     AND c.usuario_id = $2`,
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
                        arma_id,
                        nome,
                        tipo_ataque,
                        regra_atributo,
                        quantidade_dados,
                        faces_dados,
                        tipo_dano,
                        possui_proficiencia,
                        descricao,
                        alcance,
                        bonus_dano,
                        usa_atributo_no_dano

                     FROM public.ataques_armas

                     WHERE arma_id = $1

                     ORDER BY id ASC`,
                [
                    idArma
                ]
            );

        return resposta.status(200).json({
            ataques: resultado.rows.map(serializarAtaque)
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

// PUT /api/armas/:idArma/ataques/:idAtaque
async function atualizarAtaque(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.idArma);

        const idAtaque = parseInt(requisicao.params.idAtaque);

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
            nome,
            tipo_ataque: tipoAtaque,
            regra_atributo: regraAtributo,
            quantidade_dados: quantidadeDadosDano,
            faces_dados: facesDadosDano,
            tipo_dano: tipoDano,
            possui_proficiencia: possuiProficiencia,
            descricao,
            alcance,
            bonus_dano: bonusDano,
            usa_atributo_no_dano: usaAtributoNoDano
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
                `UPDATE public.ataques_armas wa

                     SET
                        nome = $1,
                        tipo_ataque = $2,
                        regra_atributo = $3,
                        quantidade_dados = $4,
                        faces_dados = $5,
                        tipo_dano = $6,
                        possui_proficiencia = $7,
                        descricao = $8,
                        alcance = $9,
                        bonus_dano = $10,
                        usa_atributo_no_dano = $11

                     FROM public.armas_personagens cw
                     INNER JOIN public.personagens c
                        ON c.id = cw.personagem_id

                     WHERE wa.id = $12
                     AND wa.arma_id = cw.id
                     AND cw.id = $13
                     AND c.usuario_id = $14

                     RETURNING wa.*`,
                [
                    nome.trim(),

                    tipoAtaqueParaBanco(tipoAtaque),

                    regraAtributoParaBanco(regraAtributo),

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

            ataque: serializarAtaque(resultado.rows[0])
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

// DELETE /api/armas/:idArma/ataques/:idAtaque
async function excluirAtaque(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        const idArma = parseInt(requisicao.params.idArma);

        const idAtaque = parseInt(requisicao.params.idAtaque);

        const resultado = await conexoesBanco.query(
                `DELETE FROM public.ataques_armas wa

                     USING public.armas_personagens cw,
                           public.personagens c

                     WHERE wa.id = $1
                     AND wa.arma_id = $2

                     AND cw.id = wa.arma_id
                     AND c.id = cw.personagem_id
                     AND c.usuario_id = $3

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
