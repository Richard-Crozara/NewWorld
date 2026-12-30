// Cadastro, login e consulta do usuário autenticado.
// Consultas SQL adaptadas ao esquema em português.

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const conexoesBanco = require("../banco-dados");
const { serializarUsuario } = require("../contratos/api");
const obterUsuarioAutenticado = require("../autenticacao/verificar-token");

// POST /api/cadastro
async function cadastrarUsuario(requisicao, resposta) {
    try {
        const {
            nome_usuario: nomeUsuario,
            email,
            senha
        } = requisicao.body;

        if (
            !nomeUsuario ||
            !email ||
            !senha
        ) {
            return resposta.status(400).json({
                erro: "Preencha todos os campos."
            });
        }

        const nomeUsuarioNormalizado = nomeUsuario.trim();

        const emailNormalizado = email.trim().toLowerCase();

        if (
            nomeUsuarioNormalizado.length < 3
        ) {
            return resposta.status(400).json({
                erro: "O nome de usuário deve ter pelo menos 3 caracteres."
            });
        }

        if (
            senha.length < 6
        ) {
            return resposta.status(400).json({
                erro: "A senha deve ter pelo menos 6 caracteres."
            });
        }

        const hashSenha = await bcrypt.hash(
                senha,
                10
            );

        const resultado = await conexoesBanco.query(
                `INSERT INTO public.usuarios (
                    nome_usuario,
                    email,
                    senha_hash
                )
                VALUES ($1, $2, $3)
                RETURNING
                    id,
                    nome_usuario,
                    email,
                    criado_em`,
                [
                    nomeUsuarioNormalizado,
                    emailNormalizado,
                    hashSenha
                ]
            );

        return resposta.status(201).json({
            mensagem: "Usuário criado com sucesso!",

            usuario: serializarUsuario(resultado.rows[0])
        });
    } catch (erro) {
        console.error(
            "Erro ao criar usuário:",
            erro
        );

        if (
            erro.code === "23505"
        ) {
            return resposta.status(409).json({
                erro: "Este nome de usuário ou e-mail já está em uso."
            });
        }

        return resposta.status(500).json({
            erro: "Não foi possível criar o usuário."
        });
    }
}

// POST /api/login
async function realizarLogin(requisicao, resposta) {
    try {
        const {
            email,
            senha
        } = requisicao.body;

        if (
            !email ||
            !senha
        ) {
            return resposta.status(400).json({
                erro: "Preencha e-mail e senha."
            });
        }

        const emailNormalizado = email.trim().toLowerCase();

        const resultado = await conexoesBanco.query(
                `SELECT
                    id,
                    nome_usuario,
                    email,
                    senha_hash
                 FROM public.usuarios
                 WHERE email = $1`,
                [
                    emailNormalizado
                ]
            );

        if (
            resultado.rows.length === 0
        ) {
            return resposta.status(401).json({
                erro: "E-mail ou senha incorretos."
            });
        }

        const usuario = resultado.rows[0];

        const senhaCorresponde = await bcrypt.compare(
                senha,
                usuario.senha_hash
            );

        if (!senhaCorresponde) {
            return resposta.status(401).json({
                erro: "E-mail ou senha incorretos."
            });
        }

        // Mantém a claim username para sessões já emitidas.
        const token = jwt.sign(
                {
                    id: usuario.id,
                    username: usuario.nome_usuario
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "7d"
                }
            );

        return resposta.status(200).json({
            mensagem: "Login realizado com sucesso!",

            token,

            usuario: serializarUsuario({
                id: usuario.id,
                nome_usuario: usuario.nome_usuario,
                email: usuario.email
            })
        });
    } catch (erro) {
        console.error(
            "Erro ao fazer login:",
            erro
        );

        return resposta.status(500).json({
            erro: "Não foi possível realizar o login."
        });
    }
}

// GET /api/usuario-logado
function consultarUsuarioLogado(requisicao, resposta) {
    try {
        const usuarioAutenticado = obterUsuarioAutenticado(requisicao);

        return resposta.status(200).json({
            usuario: serializarUsuario({
                id: usuarioAutenticado.id,
                nome_usuario: usuarioAutenticado.username
            })
        });
    } catch (erro) {
        return resposta.status(401).json({
            erro: "Token inválido, expirado ou não fornecido."
        });
    }
}

module.exports = {
    cadastrarUsuario,
    realizarLogin,
    consultarUsuarioLogado
};
