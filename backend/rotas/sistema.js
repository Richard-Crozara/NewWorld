// Diagnóstico da conexão do backend com o banco de dados.
// A API usa português; as consultas SQL mantêm o esquema atual.

const conexoesBanco = require("../banco-dados");

// GET /
async function verificarConexaoBanco(requisicao, resposta) {
    try {
        const resultado = await conexoesBanco.query(
                "SELECT NOW()"
            );

        return resposta.json({
            mensagem: "New World backend conectado ao PostgreSQL!",

            horario_do_banco: resultado.rows[0].now
        });
    } catch (erro) {
        console.error(
            "Erro ao conectar ao banco:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível conectar ao banco de dados."
        });
    }
}

module.exports = {
    verificarConexaoBanco
};
