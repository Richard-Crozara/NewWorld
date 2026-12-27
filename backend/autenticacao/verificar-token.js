// Valida o token Bearer com a chave já configurada no ambiente.
const jwt = require("jsonwebtoken");

function obterUsuarioAutenticado(requisicao) {
    const cabecalhoAutorizacao = requisicao.headers.authorization;

    if (
        !cabecalhoAutorizacao ||
        !cabecalhoAutorizacao.startsWith("Bearer ")
    ) {
        throw new Error("TOKEN_NOT_PROVIDED");
    }

    const token = cabecalhoAutorizacao.split(" ")[1];

    return jwt.verify(
        token,
        process.env.JWT_SECRET
    );
}

module.exports = obterUsuarioAutenticado;
