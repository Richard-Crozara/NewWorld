// Informações básicas, atributos, recursos e edição do personagem.

import { personagemAtual, idPersonagem, definirPersonagemAtual } from "./estado.js";
import { requisitarApi } from "./api.js";
import { calcularModificador, formatarBonus } from "./utilitarios.js";
import { obterValor, obterMarcacao, definirValor, definirMarcacao } from "./formularios.js";
import { atualizarSalvaguardas } from "./salvaguardas.js";

const elementoNomePersonagem = document.getElementById("nome-personagem");
const elementoClassePersonagem = document.getElementById("classe-personagem");
const elementoNivelPersonagem = document.getElementById("nivel-personagem");
const elementoAntecedentePersonagem = document.getElementById("antecedente-personagem");
const elementoExperienciaPersonagem = document.getElementById("experiencia-personagem");
const elementoValorForca = document.getElementById("forca-valor");
const elementoValorDestreza = document.getElementById("destreza-valor");
const elementoValorConstituicao = document.getElementById("constituicao-valor");
const elementoValorInteligencia = document.getElementById("inteligencia-valor");
const elementoValorSabedoria = document.getElementById("sabedoria-valor");
const elementoValorCarisma = document.getElementById("carisma-valor");
const elementoModificadorForca = document.getElementById("forca-modificador");
const elementoModificadorDestreza = document.getElementById("destreza-modificador");
const elementoModificadorConstituicao = document.getElementById("constituicao-modificador");
const elementoModificadorInteligencia = document.getElementById("inteligencia-modificador");
const elementoModificadorSabedoria = document.getElementById("sabedoria-modificador");
const elementoModificadorCarisma = document.getElementById("carisma-modificador");
const elementoVigorAtual = document.getElementById("vigor-atual");
const elementoVigorMaximo = document.getElementById("vigor-maximo");
const elementoManaAtual = document.getElementById("mana-atual");
const elementoManaMaxima = document.getElementById("mana-maxima");
const elementoClasseArmadura = document.getElementById("classe-armadura");
const elementoBonusProficiencia = document.getElementById("bonus-proficiencia");
const elementoBonusIniciativa = document.getElementById("bonus-iniciativa");
const elementoPercepcaoPassiva = document.getElementById("percepcao-passiva");
const secaoEditarPersonagem = document.getElementById("secao-editar-personagem");
const formularioEditarPersonagem = document.getElementById("formulario-editar-personagem");
const botaoCancelarEdicaoPersonagem = document.getElementById("cancelar-edicao-personagem");
const botaoEditarPersonagem = document.getElementById("botao-editar-personagem");

export async function carregarPersonagem() {
    try {
        const dados = await requisitarApi(
            `/api/characters/${idPersonagem}`,
            {},
            "Erro ao carregar personagem."
        );
        definirPersonagemAtual(dados.character || dados);

        // INFORMAÇÕES BÁSICAS
        if (elementoNomePersonagem) {
            elementoNomePersonagem.textContent =
                personagemAtual.name || "—";
        }
        if (elementoClassePersonagem) {
            elementoClassePersonagem.textContent =
                personagemAtual.character_class || "—";
        }
        if (elementoNivelPersonagem) {
            elementoNivelPersonagem.textContent =
                personagemAtual.level ?? 1;
        }
        if (elementoAntecedentePersonagem) {
            elementoAntecedentePersonagem.textContent =
                personagemAtual.background || "—";
        }
        if (elementoExperienciaPersonagem) {
            elementoExperienciaPersonagem.textContent =
                personagemAtual.experience ?? 0;
        }

        // ATRIBUTOS
        const atributos = {
            strength: {
                valor: elementoValorForca,
                modificador: elementoModificadorForca
            },
            dexterity: {
                valor: elementoValorDestreza,
                modificador: elementoModificadorDestreza
            },
            constitution: {
                valor: elementoValorConstituicao,
                modificador: elementoModificadorConstituicao
            },
            intelligence: {
                valor: elementoValorInteligencia,
                modificador: elementoModificadorInteligencia
            },
            wisdom: {
                valor: elementoValorSabedoria,
                modificador: elementoModificadorSabedoria
            },
            charisma: {
                valor: elementoValorCarisma,
                modificador: elementoModificadorCarisma
            }
        };
        Object.entries(atributos)
            .forEach(
                ([atributo, elementos]) => {
                    const valor = Number(personagemAtual[atributo] ?? 10);
                    const modificador = calcularModificador(valor);
                    if (elementos.valor) {
                        elementos.valor.textContent =
                            valor;
                    }
                    if (elementos.modificador) {
                        elementos.modificador.textContent =
                            formatarBonus(modificador);
                    }
                }
            );

        // RECURSOS
        if (elementoVigorAtual) {
            elementoVigorAtual.textContent =
                personagemAtual.current_hp ?? 0;
        }
        if (elementoVigorMaximo) {
            elementoVigorMaximo.textContent =
                personagemAtual.max_hp ?? 0;
        }
        if (elementoManaAtual) {
            elementoManaAtual.textContent =
                personagemAtual.current_mana ?? 0;
        }
        if (elementoManaMaxima) {
            elementoManaMaxima.textContent =
                personagemAtual.max_mana ?? 0;
        }
        if (elementoClasseArmadura) {
            elementoClasseArmadura.textContent =
                personagemAtual.armor_class ?? 0;
        }
        if (elementoBonusProficiencia) {
            elementoBonusProficiencia.textContent =
                formatarBonus(personagemAtual.proficiency_bonus);
        }
        if (elementoBonusIniciativa) {
            elementoBonusIniciativa.textContent =
                formatarBonus(personagemAtual.initiative_bonus);
        }
        if (elementoPercepcaoPassiva) {
            elementoPercepcaoPassiva.textContent =
                personagemAtual.passive_perception ?? 0;
        }

        // SALVAGUARDAS
        atualizarSalvaguardas();
    } catch (erro) {
        console.error(
            "Erro ao carregar personagem:",
            erro
        );
        alert(erro.message);
    }
}

function abrirEdicaoPersonagem() {
    if (
        !secaoEditarPersonagem ||
        !personagemAtual
    ) {
        return;
    }

    // INFORMAÇÕES BÁSICAS
    definirValor(
        "editar-classe-personagem",
        personagemAtual.character_class
    );
    definirValor(
        "editar-nivel-personagem",
        personagemAtual.level
    );
    definirValor(
        "editar-antecedente-personagem",
        personagemAtual.background
    );
    definirValor(
        "editar-experiencia-personagem",
        personagemAtual.experience
    );

    // ATRIBUTOS
    definirValor(
        "editar-forca",
        personagemAtual.strength
    );
    definirValor(
        "editar-destreza",
        personagemAtual.dexterity
    );
    definirValor(
        "editar-constituicao",
        personagemAtual.constitution
    );
    definirValor(
        "editar-inteligencia",
        personagemAtual.intelligence
    );
    definirValor(
        "editar-sabedoria",
        personagemAtual.wisdom
    );
    definirValor(
        "editar-carisma",
        personagemAtual.charisma
    );

    // PROFICIÊNCIAS
    definirMarcacao(
        "editar-forca-proficiente",
        personagemAtual.strength_proficient
    );
    definirMarcacao(
        "editar-destreza-proficiente",
        personagemAtual.dexterity_proficient
    );
    definirMarcacao(
        "editar-constituicao-proficiente",
        personagemAtual.constitution_proficient
    );
    definirMarcacao(
        "editar-inteligencia-proficiente",
        personagemAtual.intelligence_proficient
    );
    definirMarcacao(
        "editar-sabedoria-proficiente",
        personagemAtual.wisdom_proficient
    );
    definirMarcacao(
        "editar-carisma-proficiente",
        personagemAtual.charisma_proficient
    );

    // RECURSOS
    definirValor(
        "editar-vigor-atual",
        personagemAtual.current_hp
    );
    definirValor(
        "editar-vigor-maximo",
        personagemAtual.max_hp
    );
    definirValor(
        "editar-mana-atual",
        personagemAtual.current_mana
    );
    definirValor(
        "editar-mana-maxima",
        personagemAtual.max_mana
    );
    definirValor(
        "editar-classe-armadura",
        personagemAtual.armor_class
    );
    definirValor(
        "editar-bonus-proficiencia",
        personagemAtual.proficiency_bonus
    );
    definirValor(
        "editar-bonus-iniciativa",
        personagemAtual.initiative_bonus
    );
    definirValor(
        "editar-percepcao-passiva",
        personagemAtual.passive_perception
    );
    secaoEditarPersonagem.style.display =
        "block";
    secaoEditarPersonagem.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// CANCELAR EDIÇÃO DO PERSONAGEM
function fecharEdicaoPersonagem() {
    if (secaoEditarPersonagem) {
        secaoEditarPersonagem.style.display =
            "none";
    }
}

export function configurarFicha() {
    if (botaoEditarPersonagem) {
        botaoEditarPersonagem.addEventListener(
            "click",
            abrirEdicaoPersonagem
        );
    }
    if (botaoCancelarEdicaoPersonagem) {
        botaoCancelarEdicaoPersonagem.addEventListener(
            "click",
            fecharEdicaoPersonagem
        );
    }

    // SALVAR EDIÇÃO DO PERSONAGEM
    if (formularioEditarPersonagem) {
        formularioEditarPersonagem.addEventListener(
            "submit",
            async evento => {
                evento.preventDefault();

                // CORPO EXATAMENTE COMPATÍVEL COM O PUT DO BACKEND
                const corpo = {
                    character_class: obterValor("editar-classe-personagem"),
                    level: Number(
                            obterValor("editar-nivel-personagem")
                        ),
                    background: obterValor("editar-antecedente-personagem"),
                    experience: Number(
                            obterValor("editar-experiencia-personagem")
                        ),
                    strength: Number(
                            obterValor("editar-forca")
                        ),
                    dexterity: Number(
                            obterValor("editar-destreza")
                        ),
                    constitution: Number(
                            obterValor("editar-constituicao")
                        ),
                    intelligence: Number(
                            obterValor("editar-inteligencia")
                        ),
                    wisdom: Number(
                            obterValor("editar-sabedoria")
                        ),
                    charisma: Number(
                            obterValor("editar-carisma")
                        ),
                    strength_proficient: obterMarcacao("editar-forca-proficiente"),
                    dexterity_proficient: obterMarcacao("editar-destreza-proficiente"),
                    constitution_proficient: obterMarcacao("editar-constituicao-proficiente"),
                    intelligence_proficient: obterMarcacao("editar-inteligencia-proficiente"),
                    wisdom_proficient: obterMarcacao("editar-sabedoria-proficiente"),
                    charisma_proficient: obterMarcacao("editar-carisma-proficiente"),
                    current_hp: Number(
                            obterValor("editar-vigor-atual")
                        ),
                    max_hp: Number(
                            obterValor("editar-vigor-maximo")
                        ),
                    current_mana: Number(
                            obterValor("editar-mana-atual")
                        ),
                    max_mana: Number(
                            obterValor("editar-mana-maxima")
                        ),
                    armor_class: Number(
                            obterValor("editar-classe-armadura")
                        ),
                    proficiency_bonus: Number(
                            obterValor("editar-bonus-proficiencia")
                        ),
                    initiative_bonus: Number(
                            obterValor("editar-bonus-iniciativa")
                        ),
                    passive_perception: Number(
                            obterValor("editar-percepcao-passiva")
                        )
                };
                try {
                    await requisitarApi(
                        `/api/characters/${idPersonagem}`,
                        { method: "PUT", body: JSON.stringify(corpo) },
                        "Erro ao atualizar personagem."
                    );
                    alert("Personagem atualizado com sucesso!");
                    fecharEdicaoPersonagem();
                    await carregarPersonagem();
                } catch (erro) {
                    console.error(
                        "Erro ao atualizar personagem:",
                        erro
                    );
                    alert(erro.message);
                }
            }
        );
    }
}
