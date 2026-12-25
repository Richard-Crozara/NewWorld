
# New World RPG — Roadmap de Implementação

## 1. Objetivo

Desenvolver uma plataforma digital integrada ao sistema de RPG New World, permitindo a criação, gerenciamento e utilização de personagens em campanhas.

A prioridade inicial é desenvolver uma ficha de personagem automatizada, capaz de representar as regras oficiais do sistema e auxiliar jogadores e Mestres durante as sessões.

A plataforma deverá preservar a liberdade narrativa e mecânica do RPG, sem substituir as decisões que competem ao Mestre.

---

## 2. Fonte Oficial das Regras

Os documentos disponíveis em `docs/regras/` constituem a referência oficial para a implementação das regras do New World.

O código deverá representar essas regras, respeitando suas condições, limitações e exceções.

Quando houver divergências entre o código e a documentação oficial, a inconsistência deverá ser identificada e analisada antes da implementação de novas funcionalidades.

Decisões técnicas não deverão modificar silenciosamente as regras do RPG.

---

## 3. Arquitetura do Projeto

A arquitetura inicial utiliza:

- HTML.
- CSS.
- JavaScript.
- Node.js.
- Express.
- PostgreSQL.
- Autenticação através de JWT.
- Comunicação através de API REST.
- Git e GitHub para versionamento.

A estrutura existente deverá ser aproveitada sempre que possível.

Alterações arquiteturais deverão possuir justificativa técnica e considerar seus impactos sobre as funcionalidades existentes.

---

## 4. Estado Inicial do Desenvolvimento

O projeto possui uma estrutura inicial de desenvolvimento envolvendo:

- Autenticação de usuários.
- Gerenciamento de campanhas.
- Gerenciamento de personagens.
- Visualização e edição de fichas.
- Atributos.
- Salvaguardas.
- Recursos dos personagens.
- Armas e rolagens.

Essas funcionalidades deverão ser verificadas individualmente antes de serem consideradas concluídas.

A existência de uma funcionalidade no código não representa automaticamente sua compatibilidade integral com as regras oficiais.

---

## 5. Etapa 0 — Padronização e Refatoração

Antes da implementação de novas funcionalidades, deverá ser realizada a padronização da nomenclatura do projeto.

O código próprio deverá utilizar português brasileiro, conforme as convenções estabelecidas no documento `PADRAO_DE_CODIGO.md`.

### 5.1. Escopo

A padronização deverá considerar:

- Arquivos e pastas.
- Variáveis e constantes.
- Funções e classes.
- Propriedades de objetos.
- Identificadores HTML.
- Classes CSS.
- Rotas da API.
- Tabelas e colunas do banco de dados.
- Valores internos definidos pelo sistema.
- Comentários e documentação.
- Mensagens próprias de erro e validação.

Palavras reservadas, métodos nativos e interfaces obrigatórias de tecnologias externas deverão ser preservados.

### 5.2. Procedimento

1. Registrar um ponto de restauração no Git.
2. Realizar backup do banco de dados.
3. Mapear os identificadores existentes.
4. Definir suas nomenclaturas oficiais.
5. Identificar dependências entre arquivos e sistemas.
6. Preparar as migrações necessárias.
7. Atualizar as referências relacionadas.
8. Validar as funcionalidades existentes.
9. Registrar as alterações através de commits.

A refatoração deverá ocorrer em etapas controladas.

Não deverão ser misturadas alterações de nomenclatura com a implementação de novas mecânicas, salvo correções indispensáveis e devidamente registradas.

### 5.3. Critérios de Conclusão

A etapa será considerada concluída quando:

- A nomenclatura própria estiver padronizada.
- As referências entre as camadas estiverem consistentes.
- Os dados existentes estiverem preservados.
- As funcionalidades anteriores continuarem operacionais.
- As exceções de nomenclatura estiverem documentadas.

---

## 6. Motor de Regras

O projeto deverá desenvolver uma estrutura centralizada para a aplicação das regras do New World.

O motor de regras será responsável por operações como:

- Cálculo de modificadores de atributos.
- Cálculo do Bônus de Proficiência.
- Cálculo de perícias e salvaguardas.
- Cálculo de Classe de Armadura.
- Resolução de ataques.
- Cálculo e aplicação de dano.
- Consumo e recuperação de recursos.
- Aplicação de modificadores.
- Validação de requisitos.
- Gerenciamento de efeitos ativos.
- Resolução de manifestações mágicas.

As fórmulas deverão ser reutilizáveis e independentes da interface visual.

O back-end deverá validar as operações que alterem o estado persistente do personagem.

O front-end poderá apresentar resultados e prévias, mas não deverá constituir a única autoridade de validação.

---

## 7. Dados Armazenados e Calculados

O sistema deverá distinguir informações persistentes de resultados derivados.

### 7.1. Informações Persistentes

Entre as informações que deverão ser registradas estão:

- Identidade do personagem.
- Raça, classe e arquétipo.
- Nível e experiência.
- Valores base dos atributos.
- Proficiências adquiridas.
- Especializações adquiridas.
- Resultados permanentes da progressão.
- Vigor atual.
- Mana atual.
- Equipamentos pertencentes ao personagem.
- Magias conhecidas.
- Características adquiridas.
- Recursos e utilizações restantes.
- Efeitos ativos.
- Vínculos transcendentais.
- Modificadores adicionais autorizados.

### 7.2. Informações Calculadas

Entre as informações que deverão ser derivadas das fontes registradas estão:

- Modificadores de atributos.
- Bônus de Proficiência.
- Bônus de perícias.
- Bônus de salvaguardas.
- Vigor máximo.
- Mana máxima.
- Classe de Armadura.
- Bônus de ataque.
- Fórmulas de dano.
- Classes de Dificuldade.
- Deslocamentos efetivos.

Resultados permanentes obtidos através de rolagens deverão ser registrados.

O recálculo de uma característica não deverá gerar novamente resultados aleatórios que já tenham sido definidos.

### 7.3. Modificações Excepcionais

Alterações autorizadas pelo Mestre deverão possuir origem identificável.

Sempre que possível, modificações adicionais deverão ser representadas como fontes de alteração, em vez de substituir diretamente resultados calculados.

Valores substitutivos deverão ser utilizados quando a própria regra estabelecer uma substituição de fórmula ou resultado.

---

## 8. Sistema de Modificadores

O projeto deverá utilizar uma estrutura reutilizável para representar modificadores mecânicos.

Cada modificador poderá possuir:

- Identificação.
- Origem.
- Característica afetada.
- Tipo de operação.
- Valor ou fórmula.
- Requisitos.
- Alvos.
- Duração.
- Condições de ativação.
- Regras de acumulação.
- Prioridade de aplicação.
- Condições de encerramento.

Modificadores poderão representar:

- Bônus.
- Penalidades.
- Multiplicadores.
- Limites.
- Substituições de fórmula.
- Vantagem.
- Desvantagem.
- Resistência.
- Vulnerabilidade.
- Imunidade.
- Outras alterações previstas pelas regras.

A estrutura deverá respeitar a natureza de cada operação.

Nem todos os modificadores poderão ser tratados como simples somas numéricas.

---

## 9. Níveis de Automação

### 9.1. Automação Completa

Aplicável a regras objetivas que possam ser resolvidas através de dados e fórmulas conhecidas.

Exemplos:

- Modificadores de atributos.
- Bônus de Proficiência.
- Cálculos de perícias.
- Cálculos de salvaguardas.
- Classe de Armadura.
- Rolagens de dados.
- Consumo de recursos.
- Recuperação de recursos.

### 9.2. Automação Assistida

Aplicável a regras que dependam de escolhas, informações contextuais ou confirmação.

Exemplos:

- Ataque Furtivo.
- Reações defensivas.
- Amplificações mágicas.
- Substituição de efeitos ativos.
- Vantagens circunstanciais.
- Seleção de alvos.
- Utilização de habilidades condicionais.

### 9.3. Decisão do Mestre

Aplicável a situações que dependam de interpretação narrativa ou autorização específica.

Exemplos:

- Criação de magias.
- Aprovação de técnicas personalizadas.
- Evolução de Artefatos.
- Concessões excepcionais.
- Interações ambientais complexas.

O sistema deverá permitir registrar essas decisões sem tentar substituir a autoridade do Mestre.

---

## 10. Ordem de Implementação

### 10.1. Fundamentos da Ficha

- Identificação do personagem.
- Nível e experiência.
- Atributos e modificadores.
- Bônus de Proficiência.
- Estrutura inicial dos recursos.
- Validação dos dados.

### 10.2. Perícias e Salvaguardas

- Catálogo de perícias.
- Atributos associados.
- Proficiências.
- Especializações.
- Modificadores adicionais.
- Percepção Passiva.
- Rolagens.
- Vantagem e Desvantagem.

### 10.3. Raças e Classes

- Catálogo de raças.
- Características raciais.
- Catálogo de classes.
- Arquétipos.
- Progressão por nível.
- Proficiências concedidas.
- Características adquiridas.
- Progressão de Vigor e Mana.

### 10.4. Inventário e Equipamentos

- Catálogo de equipamentos.
- Inventário individual.
- Equipamentos empunhados e vestidos.
- Armas e modalidades de ataque.
- Armaduras e escudos.
- Propriedades de equipamentos.
- Munições e recargas.
- Consumíveis.
- Encantamentos e integrações.
- Peso e riqueza.

### 10.5. Motor de Combate

- Jogadas de ataque.
- Rolagens de dano.
- Acertos e falhas críticas.
- Testes de resistência.
- Reações defensivas.
- Bloqueio e demais defesas.
- Resistências.
- Vulnerabilidades.
- Imunidades.
- Aplicação de dano e cura.
- Registro das resoluções.

### 10.6. Recursos e Descansos

- Vigor.
- Pontos de Vida Temporários.
- Mana.
- Cargas.
- Utilizações limitadas.
- Descanso Curto.
- Descanso Longo.
- Recuperações específicas.
- Exaustão.

### 10.7. Habilidades e Efeitos Ativos

- Características raciais.
- Características de classe.
- Características de arquétipo.
- Habilidades passivas.
- Habilidades ativáveis.
- Modificadores temporários.
- Condições universais.
- Duração de efeitos.
- Requisitos de manutenção.
- Limites de coexistência.

### 10.8. Sistema de Magia

- Afinidades elementais.
- Círculos de Magia.
- Magias Conhecidas.
- Criação e aprendizado.
- Substituição e evolução.
- Custos de Mana.
- Amplificações.
- Concentração.
- Sustentação.
- Efeitos Maiores.
- Resolução de manifestações.
- Encerramento e substituição.

### 10.9. Artefatos e Vínculos

- Registro de Artefatos.
- Entidades transcendentais.
- Contratos de Transcendência.
- Portadores.
- Propriedades físicas.
- Poderes concedidos.
- Recursos próprios.
- Evolução dos vínculos.
- Histórico de concessões.
- Informações exclusivas do Mestre.

### 10.10. Integração e Validação

- Integração entre os sistemas.
- Permissões de usuários.
- Ferramentas do Mestre.
- Testes automatizados.
- Testes de integração.
- Validação das regras.
- Usabilidade.
- Correção de inconsistências.

---

## 11. Dependências entre Sistemas

A ordem de implementação representa uma prioridade de desenvolvimento, não uma separação absoluta entre funcionalidades.

Determinadas estruturas fundamentais poderão ser desenvolvidas antecipadamente quando forem necessárias para etapas posteriores.

Exemplos:

- O sistema de modificadores deverá existir antes da implementação completa das características de classe.
- A estrutura de recursos deverá existir antes da resolução de habilidades que consumam Mana.
- A estrutura de efeitos ativos deverá existir antes da implementação completa das manifestações mágicas.
- O controle de ações e eventos deverá ser desenvolvido conforme as necessidades do combate.
- O sistema de permissões deverá acompanhar todas as funcionalidades que alterem dados de campanhas e personagens.

Dependências deverão ser identificadas antes da implementação de cada módulo.

---

## 12. Catálogos e Instâncias

O projeto deverá distinguir definições gerais de elementos individuais.

Catálogos representam modelos e informações compartilhadas.

Instâncias representam elementos pertencentes a personagens, campanhas ou outras entidades específicas.

Por exemplo:

- Uma espada longa do catálogo representa um modelo de arma.
- Uma espada longa pertencente a um personagem representa uma instância individual.
- Encantar essa instância não deverá modificar automaticamente o catálogo.

O mesmo princípio deverá ser considerado para magias, equipamentos, habilidades e outros elementos reutilizáveis.

Alterações em catálogos deverão possuir comportamento definido em relação às instâncias existentes.

---

## 13. Banco de Dados

O banco de dados deverá representar as informações necessárias ao funcionamento do sistema.

Seus principais domínios incluem:

- Usuários.
- Campanhas.
- Participantes e permissões.
- Personagens.
- Catálogos.
- Inventários.
- Habilidades.
- Magias.
- Efeitos ativos.
- Recursos.
- Artefatos.
- Histórico de operações.

As tabelas deverão ser definidas progressivamente, conforme as necessidades reais de implementação.

Alterações estruturais deverão utilizar migrações versionadas.

Operações relacionadas que precisem ocorrer conjuntamente deverão utilizar transações quando necessário.

O consumo de recursos e a aplicação de efeitos deverão possuir mecanismos de prevenção contra duplicação e inconsistências.

---

## 14. Segurança e Permissões

A plataforma deverá validar:

- Identidade do usuário.
- Participação na campanha.
- Permissões sobre o personagem.
- Permissões administrativas.
- Acesso a informações exclusivas do Mestre.
- Integridade dos dados enviados.
- Requisitos das operações realizadas.

Dados enviados pelo front-end não deverão ser considerados automaticamente confiáveis.

Informações secretas do Mestre não deverão ser enviadas a usuários sem autorização, mesmo quando estiverem visualmente ocultas na interface.

Credenciais e informações sensíveis não deverão ser armazenadas diretamente no código versionado.

---

## 15. Testes e Validação

Cada módulo deverá possuir critérios verificáveis de funcionamento.

Os testes deverão considerar:

- Situações convencionais.
- Valores mínimos e máximos.
- Modificadores negativos.
- Requisitos não atendidos.
- Recursos insuficientes.
- Exceções específicas.
- Acumulação de efeitos.
- Interrupção de operações.
- Permissões insuficientes.
- Interações entre sistemas.
- Preservação dos dados existentes.

As fórmulas e regras objetivas deverão possuir testes automatizados sempre que possível.

Rolagens deverão permitir testes com resultados controlados.

Alterações de código não deverão ser consideradas concluídas exclusivamente por funcionarem em um único cenário.

---

## 16. Critérios de Conclusão de Funcionalidades

Uma funcionalidade deverá ser considerada concluída quando:

- Estiver compatível com as regras oficiais.
- Possuir validação adequada.
- Estiver integrada aos sistemas necessários.
- Possuir tratamento de erros.
- Respeitar as permissões aplicáveis.
- Tiver sido testada em situações relevantes.
- Não comprometer funcionalidades existentes.
- Possuir documentação quando necessária.

Funcionalidades parcialmente implementadas deverão permanecer identificadas como pendentes.

---

## 17. Futuras Expansões

Após a consolidação da ficha automática, poderão ser desenvolvidas funcionalidades adicionais.

### 17.1. Virtual Tabletop

A plataforma poderá possuir um ambiente virtual para utilização de mapas durante as sessões.

Entre as funcionalidades futuras estão:

- Importação de mapas.
- Grades de movimentação.
- Tokens de personagens e criaturas.
- Vinculação de tokens às fichas.
- Visualização de recursos.
- Controle de iniciativa.
- Medição de distâncias.
- Movimentação.
- Rolagens integradas.
- Aplicação de efeitos.
- Ferramentas exclusivas do Mestre.
- Sincronização entre participantes.

O Virtual Tabletop deverá reutilizar o motor de regras e os dados existentes dos personagens.

Não deverá existir uma implementação independente das mesmas fórmulas para cada interface.

O desenvolvimento do Virtual Tabletop não constitui prioridade anterior à conclusão da ficha automática.

---

## 18. Manutenção do Roadmap

Este documento representa o planejamento técnico inicial do projeto.

As etapas poderão ser ajustadas conforme:

- Dependências identificadas.
- Necessidades técnicas.
- Resultados de testes.
- Limitações da arquitetura.
- Novas funcionalidades aprovadas.

Alterações no planejamento não deverão modificar automaticamente as regras oficiais do RPG.

O desenvolvimento deverá priorizar consistência, manutenção, segurança e possibilidade de expansão.
