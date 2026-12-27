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
            `/api/personagens/${idPersonagem}`,
            {},
            "Erro ao carregar personagem."
        );
        definirPersonagemAtual(dados.personagem || dados);

        // INFORMAÇÕES BÁSICAS
        if (elementoNomePersonagem) {
            elementoNomePersonagem.textContent =
                personagemAtual.nome || "—";
        }
        if (elementoClassePersonagem) {
            elementoClassePersonagem.textContent =
                personagemAtual.classe || "—";
        }
        if (elementoNivelPersonagem) {
            elementoNivelPersonagem.textContent =
                personagemAtual.nivel ?? 1;
        }
        if (elementoAntecedentePersonagem) {
            elementoAntecedentePersonagem.textContent =
                personagemAtual.antecedente || "—";
        }
        if (elementoExperienciaPersonagem) {
            elementoExperienciaPersonagem.textContent =
                personagemAtual.experiencia ?? 0;
        }

        // ATRIBUTOS
        const atributos = {
            forca: {
                valor: elementoValorForca,
                modificador: elementoModificadorForca
            },
            destreza: {
                valor: elementoValorDestreza,
                modificador: elementoModificadorDestreza
            },
            constituicao: {
                valor: elementoValorConstituicao,
                modificador: elementoModificadorConstituicao
            },
            inteligencia: {
                valor: elementoValorInteligencia,
                modificador: elementoModificadorInteligencia
            },
            sabedoria: {
                valor: elementoValorSabedoria,
                modificador: elementoModificadorSabedoria
            },
            carisma: {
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
                personagemAtual.vigor_atual ?? 0;
        }
        if (elementoVigorMaximo) {
            elementoVigorMaximo.textContent =
                personagemAtual.vigor_maximo ?? 0;
        }
        if (elementoManaAtual) {
            elementoManaAtual.textContent =
                personagemAtual.mana_atual ?? 0;
        }
        if (elementoManaMaxima) {
            elementoManaMaxima.textContent =
                personagemAtual.mana_maxima ?? 0;
        }
        if (elementoClasseArmadura) {
            elementoClasseArmadura.textContent =
                personagemAtual.classe_armadura ?? 0;
        }
        if (elementoBonusProficiencia) {
            elementoBonusProficiencia.textContent =
                formatarBonus(personagemAtual.bonus_proficiencia);
        }
        if (elementoBonusIniciativa) {
            elementoBonusIniciativa.textContent =
                formatarBonus(personagemAtual.bonus_iniciativa);
        }
        if (elementoPercepcaoPassiva) {
            elementoPercepcaoPassiva.textContent =
                personagemAtual.percepcao_passiva ?? 0;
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
        personagemAtual.classe
    );
    definirValor(
        "editar-nivel-personagem",
        personagemAtual.nivel
    );
    definirValor(
        "editar-antecedente-personagem",
        personagemAtual.antecedente
    );
    definirValor(
        "editar-experiencia-personagem",
        personagemAtual.experiencia
    );

    // ATRIBUTOS
    definirValor(
        "editar-forca",
        personagemAtual.forca
    );
    definirValor(
        "editar-destreza",
        personagemAtual.destreza
    );
    definirValor(
        "editar-constituicao",
        personagemAtual.constituicao
    );
    definirValor(
        "editar-inteligencia",
        personagemAtual.inteligencia
    );
    definirValor(
        "editar-sabedoria",
        personagemAtual.sabedoria
    );
    definirValor(
        "editar-carisma",
        personagemAtual.carisma
    );

    // PROFICIÊNCIAS
    definirMarcacao(
        "editar-forca-proficiente",
        personagemAtual.forca_proficiente
    );
    definirMarcacao(
        "editar-destreza-proficiente",
        personagemAtual.destreza_proficiente
    );
    definirMarcacao(
        "editar-constituicao-proficiente",
        personagemAtual.constituicao_proficiente
    );
    definirMarcacao(
        "editar-inteligencia-proficiente",
        personagemAtual.inteligencia_proficiente
    );
    definirMarcacao(
        "editar-sabedoria-proficiente",
        personagemAtual.sabedoria_proficiente
    );
    definirMarcacao(
        "editar-carisma-proficiente",
        personagemAtual.carisma_proficiente
    );

    // RECURSOS
    definirValor(
        "editar-vigor-atual",
        personagemAtual.vigor_atual
    );
    definirValor(
        "editar-vigor-maximo",
        personagemAtual.vigor_maximo
    );
    definirValor(
        "editar-mana-atual",
        personagemAtual.mana_atual
    );
    definirValor(
        "editar-mana-maxima",
        personagemAtual.mana_maxima
    );
    definirValor(
        "editar-classe-armadura",
        personagemAtual.classe_armadura
    );
    definirValor(
        "editar-bonus-proficiencia",
        personagemAtual.bonus_proficiencia
    );
    definirValor(
        "editar-bonus-iniciativa",
        personagemAtual.bonus_iniciativa
    );
    definirValor(
        "editar-percepcao-passiva",
        personagemAtual.percepcao_passiva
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
                    classe: obterValor("editar-classe-personagem"),
                    nivel: Number(
                            obterValor("editar-nivel-personagem")
                        ),
                    antecedente: obterValor("editar-antecedente-personagem"),
                    experiencia: Number(
                            obterValor("editar-experiencia-personagem")
                        ),
                    forca: Number(
                            obterValor("editar-forca")
                        ),
                    destreza: Number(
                            obterValor("editar-destreza")
                        ),
                    constituicao: Number(
                            obterValor("editar-constituicao")
                        ),
                    inteligencia: Number(
                            obterValor("editar-inteligencia")
                        ),
                    sabedoria: Number(
                            obterValor("editar-sabedoria")
                        ),
                    carisma: Number(
                            obterValor("editar-carisma")
                        ),
                    forca_proficiente: obterMarcacao("editar-forca-proficiente"),
                    destreza_proficiente: obterMarcacao("editar-destreza-proficiente"),
                    constituicao_proficiente: obterMarcacao("editar-constituicao-proficiente"),
                    inteligencia_proficiente: obterMarcacao("editar-inteligencia-proficiente"),
                    sabedoria_proficiente: obterMarcacao("editar-sabedoria-proficiente"),
                    carisma_proficiente: obterMarcacao("editar-carisma-proficiente"),
                    vigor_atual: Number(
                            obterValor("editar-vigor-atual")
                        ),
                    vigor_maximo: Number(
                            obterValor("editar-vigor-maximo")
                        ),
                    mana_atual: Number(
                            obterValor("editar-mana-atual")
                        ),
                    mana_maxima: Number(
                            obterValor("editar-mana-maxima")
                        ),
                    classe_armadura: Number(
                            obterValor("editar-classe-armadura")
                        ),
                    bonus_proficiencia: Number(
                            obterValor("editar-bonus-proficiencia")
                        ),
                    bonus_iniciativa: Number(
                            obterValor("editar-bonus-iniciativa")
                        ),
                    percepcao_passiva: Number(
                            obterValor("editar-percepcao-passiva")
                        )
                };
                try {
                    await requisitarApi(
                        `/api/personagens/${idPersonagem}`,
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
