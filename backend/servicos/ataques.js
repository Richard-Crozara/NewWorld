// Validação e gravação compartilhadas entre a arma inicial e os ataques avulsos.
const { tipoAtaqueParaBanco, regraAtributoParaBanco } = require("../contratos/api");

function validarDadosAtaque(dados) {
    if (!dados || typeof dados !== "object" || Array.isArray(dados)) return "Dados do ataque inválidos.";
    if (typeof dados.nome !== "string" || !dados.nome.trim()) return "O nome do ataque é obrigatório.";
    const quantidade = Number(dados.quantidade_dados);
    const faces = Number(dados.faces_dados);
    if (!Number.isInteger(quantidade) || quantidade <= 0) return "Quantidade de dados inválida.";
    if (!Number.isInteger(faces) || faces <= 0) return "Tipo de dado inválido.";
    return null;
}

async function inserirAtaque(conexao, idArma, dados) {
    const {
        nome,
        tipo_ataque: tipoAtaque,
        regra_atributo: regraAtributo,

        quantidade_dados: quantidadeDadosDano,
        faces_dados: facesDadosDano,

        tipo_dano: tipoDano,
        bonus_dano: bonusDano,

        possui_proficiencia: possuiProficiencia,

        descricao,
        alcance,

        usa_atributo_no_dano: usaAtributoNoDano
    } = dados;

    const quantidadeDados = Number(quantidadeDadosDano);
    const facesDados = Number(facesDadosDano);
    return conexao.query(
                `INSERT INTO weapon_attacks (
                        weapon_id,
                        name,
                        attack_type,
                        attribute_rule,
                        damage_dice_count,
                        damage_dice_sides,
                        damage_type,
                        is_proficient,
                        description,
                        range_value,
                        damage_bonus,
                        uses_attribute_for_damage
                    )
                    VALUES (
                        $1, $2, $3, $4,
                        $5, $6, $7, $8,
                        $9, $10, $11, $12
                    )
                    RETURNING *`,
                [
                    idArma,

                    nome.trim(),

                    tipoAtaqueParaBanco(tipoAtaque),

                    regraAtributoParaBanco(regraAtributo),

                    quantidadeDados,

                    facesDados,

                    tipoDano?.trim() ||
                        null,

                    Boolean(possuiProficiencia),

                    descricao?.trim() ||
                        null,

                    Number(alcance) || 0,

                    Number(bonusDano) || 0,

                    Boolean(usaAtributoNoDano)
                ]
            );
}

module.exports = { validarDadosAtaque, inserirAtaque };
