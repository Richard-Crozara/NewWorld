// Contrato público da API: banco e API agora usam identificadores em português.
// Listas explícitas impedem que campos internos (por exemplo, senha_hash)
// sejam enviados ao navegador.

const tiposAtaque = { MELEE: "CORPO_A_CORPO", RANGED: "A_DISTANCIA", THROWN: "ARREMESSO" };
const regrasAtributo = { STRENGTH: "FORCA", "FORÇA": "FORCA", DEXTERITY: "DESTREZA", FINESSE: "ACUIDADE", NONE: "NENHUM" };

function converterValor(valor, mapa) {
    return Object.prototype.hasOwnProperty.call(mapa, valor) ? mapa[valor] : valor;
}

// Aceita aliases antigos conhecidos, mas grava os códigos em português.
function tipoAtaqueParaBanco(valor) {
    return converterValor(valor?.trim() || null, tiposAtaque);
}

function regraAtributoParaBanco(valor) {
    return converterValor(valor?.trim() || null, regrasAtributo);
}

function serializarCampos(registro, campos) {
    if (registro == null) return registro;
    const dados = {};
    for (const campo of campos) {
        if (Object.prototype.hasOwnProperty.call(registro, campo)) {
            dados[campo] = registro[campo];
        }
    }
    return dados;
}

function serializarUsuario(registro) {
    return serializarCampos(registro, [
        "id",
        "nome_usuario",
        "email",
        "criado_em",
        "atualizado_em"
    ]);
}

function serializarCampanha(registro) {
    return serializarCampos(registro, [
        "id",
        "nome",
        "descricao",
        "codigo_convite",
        "criado_em",
        "atualizado_em",
        "papel"
    ]);
}

function serializarParticipante(registro) {
    return serializarCampos(registro, [
        "id",
        "nome_usuario",
        "papel"
    ]);
}

function serializarPersonagem(registro) {
    return serializarCampos(registro, [
        "id",
        "usuario_id",
        "nome",
        "classe",
        "antecedente",
        "nivel",
        "experiencia",
        "descricao",
        "url_imagem",
        "criado_em",
        "atualizado_em",
        "forca",
        "destreza",
        "constituicao",
        "inteligencia",
        "sabedoria",
        "carisma",
        "forca_proficiente",
        "destreza_proficiente",
        "constituicao_proficiente",
        "inteligencia_proficiente",
        "sabedoria_proficiente",
        "carisma_proficiente",
        "vigor_atual",
        "vigor_maximo",
        "mana_atual",
        "mana_maxima",
        "classe_armadura",
        "bonus_proficiencia",
        "bonus_iniciativa",
        "percepcao_passiva"
    ]);
}

function serializarArma(registro) {
    return serializarCampos(registro, [
        "id",
        "personagem_id",
        "nome",
        "descricao",
        "criado_em",
        "atualizado_em"
    ]);
}

function serializarAtaque(registro) {
    return serializarCampos(registro, [
        "id",
        "arma_id",
        "nome",
        "tipo_ataque",
        "regra_atributo",
        "quantidade_dados",
        "faces_dados",
        "tipo_dano",
        "bonus_dano",
        "possui_proficiencia",
        "descricao",
        "alcance",
        "usa_atributo_no_dano",
        "criado_em",
        "atualizado_em"
    ]);
}

function serializarLinhaArmaAtaque(registro) {
    return serializarCampos(registro, [
        "arma_id",
        "nome_arma",
        "descricao_arma",
        "ataque_id",
        "nome_ataque",
        "descricao_ataque",
        "tipo_ataque",
        "regra_atributo",
        "quantidade_dados",
        "faces_dados",
        "tipo_dano",
        "bonus_dano",
        "possui_proficiencia",
        "alcance",
        "usa_atributo_no_dano"
    ]);
}

module.exports = {
    serializarUsuario,
    serializarCampanha,
    serializarParticipante,
    serializarPersonagem,
    serializarArma,
    serializarAtaque,
    serializarLinhaArmaAtaque,
    tipoAtaqueParaBanco,
    regraAtributoParaBanco
};
