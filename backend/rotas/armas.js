// Cadastro, consulta, atualização e exclusão de armas.
// Consultas SQL adaptadas ao esquema em português.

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
                `INSERT INTO public.armas_personagens (
                    personagem_id,
                    nome,
                    descricao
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
            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        /* Consulta as armas e os ataques vinculados ao personagem. */

        const resultado = await conexoesBanco.query(
                `SELECT
                        cw.id AS arma_id,
                        cw.nome AS nome_arma,
                        cw.descricao AS descricao_arma,

                        wa.id AS ataque_id,
                        wa.nome AS nome_ataque,
                        wa.tipo_ataque,
                        wa.regra_atributo,
                        wa.quantidade_dados,
                        wa.faces_dados,
                        wa.tipo_dano,
                        wa.possui_proficiencia,
                        wa.descricao AS descricao_ataque,
                        wa.alcance,
                        wa.bonus_dano,
                        wa.usa_atributo_no_dano

                     FROM public.armas_personagens cw

                     LEFT JOIN public.ataques_armas wa
                        ON wa.arma_id = cw.id

                     WHERE cw.personagem_id = $1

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
            return resposta.status(404).json({
                erro: "Personagem não encontrado."
            });
        }

        const resultado = await conexoesBanco.query(
                `UPDATE public.armas_personagens

                     SET
                        nome = $1,
                        descricao = $2

                     WHERE id = $3
                     AND personagem_id = $4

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

                     FROM public.armas_personagens cw

                     INNER JOIN public.personagens c
                        ON c.id = cw.personagem_id

                     WHERE cw.id = $1
                     AND cw.personagem_id = $2
                     AND c.usuario_id = $3`,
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
            `DELETE FROM public.ataques_armas
                 WHERE arma_id = $1`,
            [
                idArma
            ]
        );

        /* Depois remove a arma */

        await cliente.query(
            `DELETE FROM public.armas_personagens
                 WHERE id = $1
                 AND personagem_id = $2`,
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
