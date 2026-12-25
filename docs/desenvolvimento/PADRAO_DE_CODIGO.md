
# New World RPG — Padrão de Código

## 1. Objetivo

Estabelecer convenções de programação, nomenclatura e organização para o projeto New World RPG.

Estas convenções possuem como objetivos:

- Facilitar a leitura do código.
- Facilitar a manutenção.
- Reduzir inconsistências.
- Facilitar a identificação de erros.
- Aproximar o código das regras oficiais.
- Facilitar a participação de novos colaboradores.
- Preservar a identidade do projeto.

---

## 2. Idioma Oficial

O idioma oficial do código próprio do projeto será o português brasileiro.

A nomenclatura deverá utilizar, sempre que possível, os mesmos conceitos presentes na documentação oficial do New World.

A padronização deverá ser aplicada às diferentes camadas do sistema.

---

## 3. Escopo da Padronização

Deverão utilizar nomenclatura em português:

- Variáveis próprias.
- Constantes próprias.
- Funções próprias.
- Classes próprias.
- Propriedades de objetos próprios.
- Arquivos próprios.
- Pastas próprias.
- Tabelas do banco de dados.
- Colunas do banco de dados.
- Rotas próprias da API.
- Identificadores HTML.
- Classes CSS próprias.
- Valores internos definidos pelo sistema.
- Comentários.
- Documentação.
- Mensagens próprias de erro.

---

## 4. Exceções

Não deverão ser traduzidos:

- Palavras reservadas das linguagens.
- Métodos nativos.
- Nomes de bibliotecas externas.
- Interfaces obrigatórias de bibliotecas.
- Propriedades exigidas por protocolos.
- Arquivos obrigatórios das tecnologias.
- Comandos de ferramentas.
- Configurações cujo nome seja exigido externamente.

Exemplos:

- function
- return
- const
- let
- async
- await
- Math.floor
- document.getElementById
- package.json
- package-lock.json
- node_modules
- Authorization
- Bearer
- GET
- POST
- PUT
- PATCH
- DELETE

Termos técnicos consolidados poderão ser preservados quando sua tradução comprometer a clareza ou a compatibilidade.

Exceções deverão ser utilizadas de maneira consistente.

---

## 5. Acentuação

Identificadores técnicos deverão evitar:

- Acentos.
- Cedilhas.
- Espaços.
- Caracteres especiais desnecessários.

Exemplos:

| Conceito | Identificador |
|---|---|
| Força | forca |
| Constituição | constituicao |
| Inteligência | inteligencia |
| Proficiência | proficiencia |
| Concentração | concentracao |
| Sustentação | sustentacao |

Textos apresentados ao usuário deverão utilizar a ortografia correta do português brasileiro.

Comentários e documentos também deverão utilizar acentuação normalmente.

---

## 6. Convenções de Nomenclatura

| Contexto | Convenção | Exemplo |
|---|---|---|
| Variáveis JavaScript | camelCase | vigorAtual |
| Funções JavaScript | camelCase | calcularDano |
| Classes JavaScript | PascalCase | MotorCombate |
| Constantes fixas | UPPER_SNAKE_CASE | NIVEL_MAXIMO |
| Tabelas PostgreSQL | snake_case | armas_personagens |
| Colunas PostgreSQL | snake_case | vigor_atual |
| Propriedades da API | snake_case | bonus_proficiencia |
| Arquivos de código | kebab-case | motor-combate.js |
| Pastas | kebab-case | regras-combate |
| IDs HTML | kebab-case | vigor-atual |
| Classes CSS | kebab-case | painel-atributos |
| Rotas da API | kebab-case | /api/personagens |
| Documentos Markdown | UPPER_SNAKE_CASE | PADRAO_DE_CODIGO.md |

As convenções deverão respeitar os requisitos específicos de cada tecnologia.

---

## 7. Variáveis e Funções

Nomes deverão representar claramente a finalidade do elemento.

Exemplos recomendados:

- personagem
- nivelPersonagem
- vigorAtual
- manaMaxima
- modificadorForca
- bonusProficiencia
- calcularModificador
- calcularClasseArmadura
- rolarAtaque
- aplicarDano
- consumirMana
- verificarRequisitos

Abreviações deverão ser evitadas quando dificultarem a compreensão.

Funções deverão utilizar nomes que representem suas operações.

Exemplo:

    function calcularModificador(atributo) {
        return Math.floor((atributo - 10) / 2);
    }

Variáveis booleanas deverão possuir nomes que indiquem claramente sua condição.

Exemplos:

- possuiProficiencia
- estaConcentrando
- exigeSustentacao
- podeConjurar
- estaIncapacitado

---

## 8. Banco de Dados

Tabelas e colunas próprias deverão utilizar português e snake_case.

Exemplos de nomenclatura:

- usuarios
- campanhas
- personagens
- armas
- armas_personagens
- magias_conhecidas
- efeitos_ativos
- vinculos_transcendentais

Exemplos de colunas:

- id
- personagem_id
- nome
- nivel
- forca
- destreza
- vigor_atual
- vigor_maximo
- mana_atual
- mana_maxima
- criado_em
- atualizado_em

Chaves estrangeiras deverão identificar claramente a entidade relacionada.

Alterações em tabelas e colunas existentes deverão utilizar migrações controladas.

Dados existentes não deverão ser descartados exclusivamente para realizar alterações de nomenclatura.

Os exemplos deste documento não constituem uma definição definitiva do esquema do banco de dados.

---

## 9. API

Rotas próprias deverão utilizar português.

Exemplos:

- GET /api/personagens
- GET /api/personagens/:id
- POST /api/personagens
- PUT /api/personagens/:id
- GET /api/campanhas
- GET /api/personagens/:id/armas

Propriedades próprias dos dados transmitidos deverão utilizar a nomenclatura estabelecida.

Exemplo:

    {
        "nome": "Personagem",
        "nivel": 5,
        "forca": 16,
        "destreza": 14,
        "vigor_atual": 30,
        "mana_atual": 12
    }

A estrutura das respostas e mensagens de erro deverá ser consistente.

Métodos HTTP, cabeçalhos e demais elementos definidos por protocolos deverão ser preservados.

---

## 10. HTML e CSS

Identificadores e classes próprias deverão possuir nomes descritivos.

Exemplos:

- ficha-personagem
- painel-atributos
- valor-forca
- modificador-destreza
- barra-vigor
- barra-mana
- botao-editar
- formulario-personagem

Alterações de identificadores deverão considerar todas as referências existentes no HTML, CSS e JavaScript.

Classes pertencentes a bibliotecas externas deverão respeitar as convenções exigidas por essas bibliotecas.

---

## 11. Arquivos e Pastas

Arquivos e pastas próprios deverão utilizar nomes relacionados às suas responsabilidades.

Exemplos:

- personagem.html
- personagens.html
- campanha.html
- cadastro.html
- personagem.js
- motor-combate.js
- calculos-atributos.js
- regras-magia.js
- banco-dados.js
- servidor.js

A alteração de nomes deverá considerar:

- Importações.
- Referências de arquivos.
- Caminhos de navegação.
- Configurações.
- Scripts de execução.
- Dependências.
- Recursos estáticos.

Arquivos com nomes obrigatórios deverão ser preservados.

---

## 12. Glossário Oficial

### 12.1. Personagens e Atributos

| Conceito | Identificador de referência |
|---|---|
| Personagem | personagem |
| Raça | raca |
| Classe | classe |
| Arquétipo | arquetipo |
| Antecedente | antecedente |
| Nível | nivel |
| Experiência | experiencia |
| Força | forca |
| Destreza | destreza |
| Constituição | constituicao |
| Inteligência | inteligencia |
| Sabedoria | sabedoria |
| Carisma | carisma |
| Modificador | modificador |
| Proficiência | proficiencia |
| Bônus de Proficiência | bonus_proficiencia |
| Especialização | especializacao |
| Perícia | pericia |
| Salvaguarda | salvaguarda |
| Percepção Passiva | percepcao_passiva |

### 12.2. Recursos

| Conceito | Identificador de referência |
|---|---|
| Vigor | vigor |
| Vigor atual | vigor_atual |
| Vigor máximo | vigor_maximo |
| Pontos de Vida Temporários | vigor_temporario |
| Mana | mana |
| Mana atual | mana_atual |
| Mana máxima | mana_maxima |
| Carga | carga |
| Utilizações restantes | utilizacoes_restantes |
| Descanso Curto | descanso_curto |
| Descanso Longo | descanso_longo |
| Exaustão | exaustao |

O identificador técnico `vigor_temporario` representa os Pontos de Vida Temporários estabelecidos pelas regras oficiais do sistema.

Essa nomenclatura técnica não representa um recurso distinto e não modifica sua denominação oficial nas regras ou na interface apresentada ao usuário.

### 12.3. Combate

| Conceito | Identificador de referência |
|---|---|
| Classe de Armadura | classe_armadura |
| Classe de Dificuldade | classe_dificuldade |
| Iniciativa | iniciativa |
| Deslocamento | deslocamento |
| Ataque | ataque |
| Jogada de ataque | jogada_ataque |
| Bônus de ataque | bonus_ataque |
| Dano | dano |
| Tipo de dano | tipo_dano |
| Cura | cura |
| Acerto crítico | acerto_critico |
| Falha crítica | falha_critica |
| Vantagem | vantagem |
| Desvantagem | desvantagem |
| Resistência a dano | resistencia_dano |
| Vulnerabilidade | vulnerabilidade |
| Imunidade | imunidade |
| Ação | acao |
| Ação bônus | acao_bonus |
| Reação | reacao |
| Interação Livre | interacao_livre |
| Turno | turno |
| Rodada | rodada |
| Alvo | alvo |
| Condição | condicao |
| Efeito ativo | efeito_ativo |

### 12.4. Equipamentos

| Conceito | Identificador de referência |
|---|---|
| Equipamento | equipamento |
| Inventário | inventario |
| Arma | arma |
| Armadura | armadura |
| Escudo | escudo |
| Munição | municao |
| Recarga | recarga |
| Recarregável | recarregavel |
| Acuidade | acuidade |
| Arremesso | arremesso |
| Versátil | versatil |
| Empunhadura | empunhadura |
| Encantamento | encantamento |
| Integração | integracao |
| Consumível | consumivel |

### 12.5. Magia

| Conceito | Identificador de referência |
|---|---|
| Magia | magia |
| Elemento | elemento |
| Afinidade elemental | afinidade_elemental |
| Círculo de Magia | circulo_magia |
| Magia conhecida | magia_conhecida |
| Conjuração | conjuracao |
| Conjurador | conjurador |
| Manifestação | manifestacao |
| Amplificação | amplificacao |
| Concentração | concentracao |
| Sustentação | sustentacao |
| Efeito Convencional | efeito_convencional |
| Efeito Maior | efeito_maior |
| Custo de Mana | custo_mana |
| Duração | duracao |
| Alcance | alcance |
| Evolução | evolucao |

### 12.6. Artefatos

| Conceito | Identificador de referência |
|---|---|
| Artefato | artefato |
| Entidade | entidade |
| Portador | portador |
| Contrato de Transcendência | contrato_transcendencia |
| Vínculo Transcendental | vinculo_transcendental |
| Símbolo da Entidade | simbolo_entidade |
| Poder concedido | poder_concedido |
| Limite Transcendental | limite_transcendental |

Os identificadores de referência deverão ser adaptados à convenção de cada contexto.

Por exemplo, bonus_proficiencia poderá ser representado como bonusProficiencia em uma variável JavaScript.

O glossário deverá ser ampliado conforme novos conceitos forem implementados.

---

## 13. Comentários e Documentação

Comentários deverão explicar informações relevantes para a compreensão do código.

Deverão priorizar:

- Motivos de decisões técnicas.
- Regras específicas do RPG.
- Exceções importantes.
- Dependências.
- Comportamentos que não sejam imediatamente evidentes.
- Referências à documentação oficial.

Comentários não deverão apenas repetir operações evidentes.

Quando necessário, funções complexas deverão indicar o documento e a seção da regra implementada.

Referências deverão ser atualizadas quando a documentação for reorganizada.

---

## 14. Organização e Responsabilidades

Cada arquivo ou módulo deverá possuir responsabilidades identificáveis.

Sempre que possível, deverão ser separadas:

- Interface visual.
- Comunicação com a API.
- Validação de dados.
- Acesso ao banco de dados.
- Cálculos mecânicos.
- Regras de negócio.
- Gerenciamento de permissões.
- Tratamento de erros.

Fórmulas reutilizadas em diferentes funcionalidades deverão possuir uma implementação centralizada.

A duplicação desnecessária de regras deverá ser evitada.

---

## 15. Tratamento de Erros

Mensagens próprias deverão ser claras e utilizar português brasileiro.

O tratamento de erros deverá distinguir:

- Dados inválidos.
- Recursos insuficientes.
- Requisitos não atendidos.
- Falta de autorização.
- Elementos inexistentes.
- Falhas internas.

Mensagens apresentadas ao usuário não deverão expor informações sensíveis ou detalhes internos desnecessários.

Informações técnicas relevantes poderão ser registradas nos mecanismos apropriados de diagnóstico.

---

## 16. Versionamento

Alterações deverão ser registradas através de commits com mensagens descritivas.

Prefixos recomendados:

- feat: nova funcionalidade.
- fix: correção de comportamento.
- refactor: reorganização sem alteração intencional de comportamento.
- docs: documentação.
- test: testes.
- style: alterações de formatação.
- chore: manutenção técnica.

Exemplos:

    refactor: padroniza atributos dos personagens em portugues
    feat: implementa calculo automatico de salvaguardas
    fix: corrige consumo de Mana durante conjuracoes
    test: adiciona testes de modificadores de atributos

Alterações independentes deverão ser separadas sempre que possível.

---

## 17. Refatoração da Nomenclatura Existente

A tradução do código existente deverá ser realizada de maneira controlada.

Antes de alterar um identificador, deverão ser verificadas suas referências.

Alterações relacionadas ao banco de dados, API e interface deverão ser coordenadas.

Deverão ser preservados:

- Dados existentes.
- Comportamentos válidos.
- Permissões.
- Integridade das referências.
- Compatibilidade entre as camadas.

Substituições automáticas indiscriminadas deverão ser evitadas.

A tradução não deverá modificar palavras reservadas, interfaces externas ou outros elementos cuja nomenclatura seja obrigatória.

---

## 18. Manutenção das Convenções

Estas convenções deverão orientar o desenvolvimento futuro do projeto.

Novos identificadores deverão respeitar o glossário e os padrões estabelecidos.

Quando um conceito ainda não possuir nomenclatura definida, deverá ser escolhida uma denominação clara e compatível com as regras oficiais.

Decisões excepcionais deverão ser documentadas.

O objetivo da padronização é facilitar a manutenção do projeto, e não criar complexidade desnecessária.
