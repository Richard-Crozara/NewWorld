# Apêndice A — Referência Rápida de Regras

Este apêndice reúne as principais mecânicas do sistema para consulta rápida durante as sessões.

---

## Índice

- [1. Ordem do Combate](#1-ordem-do-combate)
- [2. Iniciativa](#2-iniciativa)
- [3. O Turno](#3-o-turno)
- [4. Movimento](#4-movimento)
- [5. Ação](#5-ação)
- [6. Ação Bônus](#6-ação-bônus)
- [7. Reação](#7-reação)
- [8. Interação Livre](#8-interação-livre)
- [9. Ataque Físico](#9-ataque-físico)
- [10. Ataque Mágico](#10-ataque-mágico)
- [11. Classe de Armadura](#11-classe-de-armadura)
- [12. Esquiva](#12-esquiva)
- [13. Bloqueio](#13-bloqueio)
- [14. Ataque de Oportunidade](#14-ataque-de-oportunidade)
- [15. Ação: Esquivar-se](#15-ação-esquivar-se)
- [16. Vantagem e Desvantagem](#16-vantagem-e-desvantagem)
- [17. Acerto Crítico](#17-acerto-crítico)
- [18. Falha Crítica](#18-falha-crítica)
- [19. Testes Resistidos](#19-testes-resistidos)
- [20. Magias](#20-magias)
- [21. Testes de Resistência](#21-testes-de-resistência)
- [22. CD das Habilidades](#22-cd-das-habilidades)
- [23. Concentração](#23-concentração)
- [24. Descanso Curto](#24-descanso-curto)
- [25. Descanso Longo](#25-descanso-longo)
- [26. Resumo das Fórmulas](#26-resumo-das-fórmulas)
- [27. Pontos de Vida Temporários](#27-pontos-de-vida-temporários)
- [28. Morrendo e Testes de Sobrevivência](#28-morrendo-e-testes-de-sobrevivência)
- [29. Dano Não Letal](#29-dano-não-letal)
- [30. Captura e Rendição](#30-captura-e-rendição)
- [31. Iluminação, Visibilidade e Percepção](#31-iluminação-visibilidade-e-percepção)
- [32. Quedas e Aterrissagem](#32-quedas-e-aterrissagem)

---

## 1. Ordem do Combate

Todo combate segue a seguinte ordem:

1. Todos rolam Iniciativa.
2. Os turnos acontecem do maior resultado para o menor.
3. Ao final da rodada, uma nova rodada se inicia seguindo a mesma ordem.

---

## 2. Iniciativa

**Rolagem:**

`1d20 + Modificador de Destreza`

O maior resultado age primeiro.

Em caso de empate, age primeiro quem possuir o maior valor inteiro do atributo Destreza, e não seu modificador.

Persistindo o empate, o Mestre determina a ordem entre os participantes empatados.

---

## 3. O Turno

Durante seu turno, um personagem pode realizar:

- Movimento;
- 1 Ação;
- 1 Ação Bônus (caso possua alguma habilidade que utilize);
- Interação Livre;
- Reações disponíveis, dentro ou fora do próprio turno, quando seus respectivos gatilhos permitirem.

### Turnos e Rodadas

- Turno: período individual de atuação de uma criatura.
- Rodada: ciclo completo da ordem de iniciativa.
- Cada rodada representa aproximadamente 6 segundos.
- A quantidade de participantes não altera a duração de uma rodada.

| Tempo | Rodadas |
|---|---|
| 6 segundos | 1 rodada |
| 12 segundos | 2 rodadas |
| 30 segundos | 5 rodadas |
| 1 minuto | 10 rodadas |
| 10 minutos | 100 rodadas |

### Ordem de Resolução do Turno

| Etapa | Resolução |
|---|---|
| 1 | Encerramento dos efeitos que expiram no início do turno |
| 2 | Recuperação dos recursos aplicáveis |
| 3 | Verificação do saldo temporal, pagamentos de Sustentação exigidos e resolução dos demais efeitos de início do turno |
| 4 | Atuação da criatura |
| 5 | Resolução dos efeitos de final do turno |
| 6 | Atualização das durações e encerramento dos efeitos expirados |

Os pagamentos de Sustentação ocorrem após a recuperação dos recursos aplicáveis e antes dos demais efeitos de início do turno.

Efeitos cujos custos não forem pagos são encerrados antes da resolução dos demais efeitos de início do turno.

Criaturas impedidas de agir continuam possuindo seus turnos.

Criaturas na condição Morrendo que não estejam estabilizadas realizam seus Testes de Sobrevivência durante a resolução dos demais efeitos de início do turno.

A recuperação de Vigor nessa etapa permite a atuação posterior da criatura, respeitando suas demais condições e limitações.

Efeitos simultâneos sem ordem específica são resolvidos na sequência determinada pelo Mestre.

### Contagem das Durações

- Condições com duração genérica em turnos utilizam os turnos completos da criatura afetada.
- A duração é reduzida ao final de cada turno completo.
- O turno que já estava em andamento no momento da aplicação não é contabilizado como completo.
- Durações em rodadas utilizam ciclos completos da ordem de iniciativa.
- Efeitos periódicos respeitam seus próprios gatilhos.
- Momentos explícitos de encerramento possuem prioridade.

As regras completas estão disponíveis nos capítulos 6 e 7.

---

## 4. Movimento

Cada criatura possui um deslocamento definido.

O deslocamento pode ser dividido antes e depois de uma ação.

### 4.1. Ordem de Aplicação

1. Determinar o deslocamento base.
2. Aplicar substituições do deslocamento base.
3. Aplicar bônus e penalidades numéricas.
4. Aplicar modificadores proporcionais.
5. Aplicar restrições absolutas.
6. Garantir um resultado mínimo de 0.

### 4.2. Acúmulo de Modificadores

- Modificadores numéricos seguem as regras gerais de acúmulo.
- Reduções proporcionais equivalentes não se acumulam automaticamente.
- Entre reduções equivalentes, aplica-se a mais intensa.
- Modificadores proporcionais distintos e cumulativos são aplicados sucessivamente.
- Restrições absolutas prevalecem sobre os demais modificadores.
- Valores fracionários são preservados.

### 4.3. Acelerado e Lento

Acelerado concede +3 metros de deslocamento.

Lento reduz o deslocamento resultante pela metade.

As duas condições podem coexistir.

| Condição | Exemplo com Deslocamento Base de 9 m |
|---|---|
| Nenhuma | 9 m |
| Acelerado | 12 m |
| Lento | 4,5 m |
| Acelerado e Lento | 6 m |
| Lento e Exaustão de nível 2 | 4,5 m |
| Restrição absoluta de deslocamento | 0 m |

### 4.4. Deslocamento Restante

Deslocamento Restante = máximo(0, Deslocamento Máximo Atual - Deslocamento Gasto)

Alterações de deslocamento durante o turno recalculam o valor máximo atual sem reiniciar o valor gasto.

O deslocamento gasto é reiniciado no início do próprio turno.

### 4.5. Levantar-se da Condição Caído

- Consome metade do deslocamento máximo atual.
- Exige deslocamento restante suficiente.
- Não é permitido normalmente quando o deslocamento é igual a 0.
- Acelerado elimina o custo, mas não ignora impedimentos ou restrições absolutas.

### 4.6. Movimento Voluntário e Forçado

| Movimento | Consome Deslocamento Próprio | Provoca Ataques de Oportunidade |
|---|---|---|
| Voluntário convencional | Sim | Conforme os requisitos |
| Voluntário concedido por habilidade | Não, salvo regra específica | Conforme os requisitos |
| Forçado | Não | Não |
| Teletransporte | Não automaticamente | Não |

Deslocamento igual a 0 não impede automaticamente deslocamento forçado ou teletransporte.

#### 4.6.1. Movimentação Concedida por Habilidades

- É independente do deslocamento convencional, salvo indicação contrária.
- Pode ocorrer durante ou fora do próprio turno, conforme a habilidade.
- Não exige deslocamento convencional restante.
- Não consome antecipadamente o deslocamento do próximo turno.
- Não aumenta o deslocamento máximo atual.
- Não reinicia o deslocamento gasto.
- Respeita os custos e requisitos da habilidade responsável.

#### 4.6.2. Cálculo da Movimentação Concedida

| Descrição | Funcionamento |
|---|---|
| Recebe +3 metros de deslocamento | Modifica o deslocamento máximo atual |
| Pode mover-se até 3 metros | Concede movimentação independente de até 3 metros |
| Pode mover-se até metade do deslocamento | Utiliza metade do deslocamento máximo atual |

Distâncias proporcionais consideram todos os modificadores aplicáveis ao deslocamento máximo atual.

Distâncias fixas não são automaticamente modificadas por bônus ou penalidades de deslocamento.

Restrições absolutas continuam impedindo movimentações voluntárias concedidas.

#### 4.6.3. Limitações da Movimentação Concedida

- Distâncias não utilizadas são descartadas.
- Não podem ser armazenadas, salvo indicação contrária.
- Podem provocar Ataques de Oportunidade.
- Proteções contra Ataques de Oportunidade respeitam os limites da habilidade.
- Não permitem automaticamente levantar-se da condição Caído.
- Incapacitado impede habilidades que exijam Ações, Ações Bônus ou Reações, mas não impede movimentação isoladamente.
- Regras específicas podem estabelecer exceções.

As regras completas de movimentação concedida estão disponíveis no Capítulo 7.

### 4.7. Regras Específicas

Habilidades e outros efeitos podem estabelecer exceções.

As regras completas de deslocamento estão disponíveis no Capítulo 7.

---

## 5. Ação

Algumas das ações mais comuns são:

- Atacar;
- Conjurar uma magia;
- Usar uma habilidade;
- Usar um item;
- Ajudar um aliado;
- Esquivar-se;
- Correr;
- Preparar uma ação.

### Ação Preparar

Permite reservar uma atividade para executá-la posteriormente em resposta a um gatilho previamente declarado.

| Propriedade | Regra convencional |
| --- | --- |
| Custo da preparação | Ação |
| Custo da execução | Reação |
| Gatilho | Objetivo, identificável e perceptível |
| Validade | Até o início do próximo turno próprio |
| Quantidade de execuções | Uma |
| Ataques preparados | Um único ataque |
| Deslocamento preparado | Até o deslocamento máximo atual |

#### Preparação e Execução

- Declare a atividade, o gatilho e o alvo ou critério de seleção, quando aplicável.
- Verifique os requisitos necessários para estabelecer a preparação.
- Utilize uma Ação e consuma os recursos exigidos durante a preparação.
- Aguarde a ocorrência do gatilho.
- Verifique os requisitos aplicáveis à execução e à continuidade da preparação.
- Utilize uma Reação para executar validamente a atividade preparada.

Os requisitos de alcance, visibilidade, acessibilidade e validade do alvo relacionados exclusivamente à execução não precisam ser satisfeitos durante a preparação.

Uma tentativa inválida de execução não consome a Reação nem devolve os recursos anteriormente consumidos.

A criatura poderá ignorar uma ocorrência do gatilho e aguardar outra enquanto a preparação permanecer válida.

Ataque Extra não aumenta convencionalmente a quantidade de ataques preparados.

O deslocamento preparado é independente do deslocamento convencional e permanece sujeito às regras de movimentação concedida.

#### Preparação de Magias

- Consome o custo inicial de Mana durante a preparação.
- Exige Concentração durante a espera.
- Respeita as regras de substituição da Concentração.
- Não produz efeitos antes da liberação.
- Exige uma Reação para liberar a magia.
- Não cobra novamente o custo inicial de Mana durante a liberação.
- Inicia a duração da magia somente após sua manifestação.
- Não devolve Mana caso a preparação seja cancelada ou expire.

##### Requisitos por Etapa

| Requisito | Preparação | Liberação |
| --- | --- | --- |
| Conhecimento e acesso à magia | Sim | Sim |
| Ação disponível | Sim | Não |
| Mana inicial suficiente | Sim | Não |
| Capacidade de estabelecer Concentração | Sim | Não |
| Concentração mantida | Não | Sim |
| Alcance da manifestação | Não | Sim |
| Visibilidade exigida pela magia | Não | Sim |
| Acessibilidade e validade do alvo | Não | Sim |
| Ocorrência do gatilho | Não | Sim |
| Reação disponível | Não | Sim |

Regras específicas poderão exigir a validação de determinados requisitos em ambas as etapas.

A impossibilidade temporária de liberar a magia não encerra automaticamente sua preparação, desde que sejam mantidos seus requisitos de continuidade e respeitado seu prazo de validade.

#### Consumo de Recursos

| Recurso | Momento de consumo |
| --- | --- |
| Ação | Preparação |
| Reação | Execução |
| Custo inicial de Mana de uma magia | Preparação |
| Munições | Execução |
| Itens consumíveis | Execução |
| Usos limitados de habilidades não mágicas | Execução |

#### Encerramento da Preparação

A preparação é encerrada quando:

- A atividade for executada.
- O próximo turno da criatura começar.
- A criatura cancelar voluntariamente a preparação.
- A criatura ficar Incapacitada.
- A criatura perder definitivamente os requisitos da atividade.
- A criatura perder a Concentração necessária para manter uma magia preparada.

Recursos anteriormente consumidos não são devolvidos.

Regras específicas poderão modificar os custos, requisitos e limitações da Ação Preparar.

As regras completas estão disponíveis no Capítulo 7, na subseção 4.1, e no Capítulo 5, na subseção 16.1.

---

## 6. Ação Bônus

Algumas habilidades, magias ou características permitem realizar uma ação bônus.

Caso nenhuma habilidade conceda uma ação bônus, ela simplesmente não pode ser utilizada.

---

## 7. Reação

Cada personagem inicia o combate com uma Reação disponível por padrão.

A Reação pode ser utilizada dentro ou fora do próprio turno, desde que o personagem possua uma Reação disponível e atenda ao gatilho exigido pela habilidade, efeito ou situação.

### Exemplos

- Ataque de Oportunidade;
- Esquiva;
- Bloqueio;
- Habilidades específicas.

### Recuperação

A Reação padrão é recuperada no início do próprio turno do personagem, independentemente da rodada de combate.

Reações padrão não utilizadas não são acumuladas.

### Reações Adicionais

Habilidades, características ou efeitos específicos podem conceder Reações adicionais, respeitando suas próprias condições, duração e limitações.

### Momento de Ativação

O momento de ativação de uma habilidade reativa depende do gatilho descrito em suas regras.

| Gatilho | Momento |
|---|---|
| Quando uma criatura realizar um ataque | Antes da confirmação do acerto |
| Quando você for atingido | Após o acerto, antes da rolagem de dano |
| Quando o dano for determinado | Após a rolagem de dano, antes de sua aplicação |
| Após sofrer dano | Após a aplicação efetiva do dano |

Esquiva e Bloqueio convencionais são declarados antes da rolagem de dano.

Habilidades que expressamente permitem reagir ao dano determinado podem ser utilizadas após conhecer seu valor, mas antes de sua aplicação.

Proteções passivas são aplicadas automaticamente.

Habilidades ativadas após sofrer dano não reduzem retroativamente esse mesmo dano, salvo exceção explícita.

Regras específicas podem estabelecer momentos de ativação diferentes.

### Etapas de Resolução de um Ataque

1. Declaração do ataque.
2. Rolagem de ataque e confirmação do acerto ou erro.
3. Defesas anteriores à rolagem de dano.
4. Rolagem de dano.
5. Defesas posteriores à rolagem de dano.
6. Cálculo do dano final.
7. Aplicação do dano.
8. Consequências posteriores ao dano.

Ataques errados ou completamente evitados por Esquiva não prosseguem para a resolução do dano.

---

## 8. Interação Livre

Cada criatura possui convencionalmente uma Interação Livre com objetos durante seu próprio turno.

- Não consome Ação, Ação Bônus ou Reação.
- Sua disponibilidade é recuperada no início do próprio turno.
- Não poderá ser acumulada para turnos posteriores.
- Não poderá ser utilizada fora do próprio turno, salvo regra específica.
- Respeita o alcance, a acessibilidade dos objetos e as limitações físicas da criatura.

### Interações Simples

São exemplos de Interações Livres:

- Sacar uma arma.
- Guardar uma arma.
- Abrir ou fechar uma porta destrancada.
- Pegar um objeto próximo e acessível.
- Retirar uma poção do cinto.
- Acionar uma alavanca simples.
- Entregar um objeto a uma criatura próxima.

Cada atividade representa uma interação distinta, salvo regra específica.

### Interações Adicionais e Complexas

Após utilizar sua Interação Livre, a criatura poderá gastar uma Ação para realizar outra interação simples.

A utilização de uma Ação Bônus ou Reação para interagir com objetos depende de uma regra específica.

Interações complexas poderão exigir uma Ação, testes apropriados ou períodos adicionais de tempo.

### Atividades Incidentais

Atividades incidentais não consomem Ação, Ação Bônus, Reação ou Interação Livre em circunstâncias convencionais.

São exemplos:

- Falar brevemente.
- Alertar verbalmente uma criatura próxima.
- Realizar um gesto simples.
- Soltar voluntariamente um objeto.
- Encerrar voluntariamente a concentração, conforme suas regras específicas.

Essas atividades respeitam o tempo narrativo disponível, as condições da criatura e as circunstâncias da situação.

Soltar um objeto não equivale a guardá-lo, entregá-lo, arremessá-lo ou utilizá-lo.

### Custos Convencionais

| Atividade | Custo convencional |
| --- | --- |
| Primeira interação simples do turno | Interação Livre |
| Interação simples adicional | Ação |
| Sacar uma arma acessível | Interação Livre ou Ação |
| Guardar uma arma | Interação Livre ou Ação |
| Soltar uma arma | Nenhum |
| Retirar uma poção acessível | Interação Livre ou Ação |
| Consumir uma poção | Ação |
| Falar brevemente | Nenhum |
| Interação complexa | Conforme seus requisitos |
| Recarregar uma arma | Conforme a arma |
| Colocar ou remover armaduras e escudos | Conforme o equipamento |

Regras específicas poderão modificar esses custos.

### Limitações Gerais

- Criaturas Incapacitadas não poderão realizar Interações Livres.
- Atividades incidentais respeitam as limitações específicas das condições.
- Pegar um objeto não equivale automaticamente à sua utilização.
- Sacar e guardar armas são interações distintas.
- Fora do combate, as interações poderão ser administradas narrativamente pelo Mestre.
- Características e habilidades específicas poderão modificar os custos e a disponibilidade das interações.

As regras completas estão disponíveis no Capítulo 7, na seção 7.

---

## 9. Ataque Físico

### Ataque Corpo a Corpo

`1d20 + Força + Bônus de Proficiência (quando proficiente)`

Armas com Acuidade podem utilizar Destreza no lugar de Força.

### Ataque à Distância

`1d20 + Destreza + Bônus de Proficiência (quando proficiente)`

### Progressão do Bônus de Proficiência

| Nível do Personagem | Bônus de Proficiência |
|---|---:|
| 1–4 | +2 |
| 5–8 | +3 |
| 9–12 | +4 |
| 13–16 | +5 |
| 17–20 | +6 |

- Determinado pelo nível total efetivo do personagem.
- Progressão universal para todas as classes.
- Atualizado automaticamente após a conclusão da progressão de nível, conforme a tabela.
- O cumprimento dos requisitos de progressão não modifica o bônus antes da conclusão da evolução.
- Proficiências concedidas por múltiplas fontes não acumulam o bônus.
- A Especialização duplica o bônus nos testes correspondentes.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 1, na subseção Bônus de Proficiência.

### Concessão e Seleção de Proficiências

- Proficiências duplicadas não acumulam o Bônus de Proficiência.
- Proficiências obrigatórias duplicadas não concedem substituições automáticas.
- Proficiências à escolha devem ser selecionadas entre as opções autorizadas que o personagem ainda não possui.
- Proficiências já adquiridas não consomem escolhas disponíveis.
- As escolhas não podem ultrapassar os limites da lista autorizada.
- Na ausência de opções válidas suficientes, as escolhas excedentes são perdidas.
- Durante a criação, as proficiências obrigatórias são identificadas antes das proficiências à escolha.
- Proficiências duplicadas não concedem Especialização automaticamente.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 1, na subseção Acúmulo de Proficiências.

### Aplicação da Proficiência

O Bônus de Proficiência é aplicado apenas quando o personagem possui proficiência com a arma utilizada.

Regras específicas de armas, habilidades ou características podem estabelecer exceções.

Se o resultado igualar ou superar a Classe de Armadura do alvo, o ataque acerta, respeitando as regras de acerto e falha crítica.

### Dano dos Ataques Físicos

**Dano = Dados de dano base + Modificador do atributo + Bônus fixos + Dados adicionais**

Ataques convencionais com armas adicionam, por padrão, o modificador do atributo utilizado na jogada de ataque.

| Tipo de Ataque | Modificador de Dano |
|---|---|
| Arma corpo a corpo | Força |
| Arma com Acuidade | Força ou Destreza, conforme escolhido para o ataque |
| Arma à distância | Destreza |
| Arma de fogo | Destreza |
| Ataque desarmado | Conforme suas regras específicas |
| Ataque natural | Conforme suas regras específicas |

O Bônus de Proficiência não é adicionado automaticamente ao dano.

Modificadores negativos são aplicados normalmente.

O dano original nunca pode ser inferior a zero.

Regras específicas podem estabelecer exceções.

### Ataques Naturais

- São ataques físicos corpo a corpo.
- Ataques naturais raciais possuem alcance convencional de 1,5 metro, salvo regra específica.
- Ataques naturais provenientes de outras fontes possuem alcance determinado por suas respectivas descrições.
- Ataques naturais raciais concedem proficiência automática.
- Utilizam o atributo determinado pela descrição da característica.
- Quando permitirem Força ou Destreza, o atributo deverá ser escolhido antes da jogada de ataque.
- Utilizam o mesmo atributo na jogada de ataque e no cálculo do dano.
- Não acrescentam automaticamente o Bônus de Proficiência ao dano.
- São considerados não mágicos por padrão.
- Não consomem Mana nem possuem limite de utilizações por descanso, salvo regra específica.
- São compatíveis com Ataque Extra e ataques de oportunidade, respeitando seus requisitos.
- Não concedem ataques adicionais automaticamente.

**Ataque = 1d20 + Modificador do Atributo Aplicável + BP**

**Dano = Dados de Dano Base + Modificador do Atributo Aplicável + Bônus e Dados Adicionais Aplicáveis**

#### Ataques Naturais Raciais

| Característica | Atributo | Dano Base |
|---|---|---|
| Presas Afiadas | Força | 1d6 perfurante |
| Garras Afiadas | Força ou Destreza | 1d4 perfurante |
| Garras Poderosas | Força | 1d6 perfurante |
| Mordida Afiada | Força | 1d4 perfurante |
| Mordida Venenosa | Força ou Destreza | 1d4 perfurante + 1d4 veneno |

Quando existirem múltiplos componentes de dano, o modificador do atributo será acrescentado somente ao componente físico principal, salvo regra específica.

#### Interação com Ataques Desarmados

- Ataques naturais são compatíveis com características aplicáveis a ataques desarmados.
- Fórmulas raciais e fórmulas alternativas de dano desarmado não são somadas automaticamente.
- A fórmula deverá ser escolhida antes da jogada de ataque.
- Componentes exclusivos da fórmula substituída não serão preservados automaticamente.
- Ataques naturais não equivalem automaticamente a empunhar uma arma.
- Um mesmo ataque natural não satisfaz simultaneamente requisitos de ataques desarmados e ataques com armas empunhadas.

As regras completas estão disponíveis no Capítulo 2, na seção Características Raciais Compartilhadas.

### Alcance dos Ataques Físicos

| Tipo de Ataque | Alcance Padrão |
|---|---|
| Ataque desarmado | 1,5 metro |
| Arma corpo a corpo | 1,5 metro |
| Arma com a propriedade Alcance | 3 metros |
| Ataque natural racial | 1,5 metro, salvo regra específica |
| Outros ataques naturais | Conforme sua descrição |
| Habilidade especial | Conforme descrição |

#### Ataques à Distância

O primeiro valor de alcance de uma arma representa seu alcance normal.

O segundo valor representa seu alcance máximo.

| Distância | Efeito |
|---|---|
| Até o alcance normal | Sem penalidade por distância |
| Acima do normal e até o máximo | Desvantagem |
| Acima do alcance máximo | Ataque impossível |

Vantagem e acertos críticos não permitem ultrapassar o alcance máximo.

#### Ataques à Distância em Combate Próximo

Ataques à distância sofrem Desvantagem quando existir uma criatura hostil a até 1,5 metro do atacante que:

- Possa percebê-lo.
- Não esteja incapacitada.

A criatura hostil não precisa ser o alvo do ataque.

Múltiplas fontes de Desvantagem não se acumulam.

Regras específicas podem estabelecer exceções.

---

## 10. Ataque Mágico

**Rolagem:**

`1d20 + Atributo Mágico + Bônus de Proficiência`

O atributo mágico utilizado é definido pela classe do personagem.

O Bônus de Proficiência é aplicado automaticamente aos ataques mágicos.

Se o resultado da jogada de ataque igualar ou superar a Classe de Armadura (CA) do alvo, o ataque é bem-sucedido.

Caso uma habilidade possua uma regra específica para determinar o atributo utilizado, essa regra prevalece sobre a regra geral.

### Dano dos Ataques Mágicos

Magias e habilidades especiais utilizam as fórmulas de dano estabelecidas em suas respectivas descrições.

Modificadores de atributos, bônus fixos e dados adicionais são incluídos quando previstos pelas regras aplicáveis.

O Bônus de Proficiência não é adicionado automaticamente ao dano.

O dano original nunca pode ser inferior a zero.

### Alcance dos Ataques Mágicos

Magias utilizam o alcance estabelecido em suas respectivas descrições.

Alcance e área de efeito são medidas distintas.

Ataques mágicos à distância seguem as regras de Desvantagem por ameaças próximas.

Magias que exigem apenas Testes de Resistência não recebem automaticamente essa penalidade.

A divisão entre alcance normal e alcance máximo não é aplicada automaticamente às magias.

Regras específicas podem estabelecer exceções.

---

## 11. Classe de Armadura

A Classe de Armadura (CA) representa a dificuldade para acertar um personagem.

Uma jogada de ataque é bem-sucedida quando seu resultado iguala ou supera a Classe de Armadura (CA) do alvo, respeitando as regras de Acerto Crítico e Falha Crítica.

Uma jogada de ataque bem-sucedida ainda pode ser evitada por meio de uma Esquiva, conforme suas respectivas regras.

---

## 12. Esquiva

A Esquiva utiliza a Reação do personagem.

A Esquiva deve ser declarada após a confirmação do acerto do ataque, mas antes da rolagem de dano.

O defensor deve conhecer o resultado total do ataque e saber se ocorreu um acerto crítico antes de decidir se utilizará sua Reação.

Ataques que erram naturalmente não exigem uma tentativa de Esquiva.

**Rolagem:**

`1d20 + Destreza + Bônus de Proficiência`

Se o resultado da Esquiva for igual ou superior à rolagem de ataque do inimigo, o ataque é completamente evitado.

Uma Esquiva bem-sucedida evita todo o dano.

Acertos críticos também podem ser esquivados, seguindo os mesmos critérios de uma Esquiva convencional.

Cada personagem pode realizar apenas uma tentativa de Esquiva contra um mesmo ataque.

Caso a Esquiva seja malsucedida, o defensor poderá utilizar outra Reação disponível para Bloquear o ataque, antes da rolagem de dano e desde que o ataque possa ser bloqueado.

Regras específicas podem estabelecer exceções.

### Interação com Habilidades Reativas

Uma Esquiva bem-sucedida evita o ataque, mas não transforma a jogada de ataque original em uma falha.

Para fins de ativação de habilidades reativas do defensor, um ataque evitado por Esquiva é considerado equivalente a um ataque que errou.

Habilidades do atacante destinadas a repetir ou corrigir jogadas de ataque malsucedidas não são ativadas exclusivamente pelo sucesso da Esquiva do defensor.

Todos os demais requisitos, custos e limitações das habilidades continuam aplicáveis.

Regras específicas podem estabelecer exceções.

---

## 13. Bloqueio

O Bloqueio consome uma Reação disponível.

Deve ser declarado após a confirmação do acerto do ataque, mas antes da rolagem de dano.

O defensor deve conhecer o resultado total do ataque e saber se ocorreu um acerto crítico antes de decidir se utilizará sua Reação.

Após a declaração do Bloqueio, a Reação é consumida, o dano é rolado e a redução correspondente é aplicada.

Ataques que erram naturalmente não exigem um Bloqueio.

O dano recebido é reduzido em:

`Constituição + bônus concedidos por escudos ou habilidades`

Algumas habilidades podem melhorar essa redução.

O Bloqueio pode reduzir o dano recebido a zero, mas nunca a um valor negativo.

Quando houver Resistência ao tipo de dano recebido, o Bloqueio é aplicado antes da Resistência.

O dano final é arredondado para baixo quando possuir um valor fracionário.

Modificadores negativos de Constituição são considerados normalmente, mas a redução total do Bloqueio nunca pode ser inferior a zero.

Quando atingido por um ataque direto que possa ser fisicamente interceptado, o personagem pode utilizar sua Reação para bloquear parte do impacto.

Isso inclui ataques corpo a corpo, projéteis físicos, disparos de armas de fogo e projéteis mágicos.

Efeitos em área, ataques exclusivamente mentais e danos contínuos não podem ser bloqueados, salvo quando uma regra específica permitir.

### Combinação de Defesas

Contra um mesmo ataque, o defensor pode realizar, no máximo, uma tentativa de Esquiva e um Bloqueio.

O Bloqueio pode ser utilizado após uma Esquiva malsucedida, consumindo outra Reação disponível.

Não é permitido repetir a mesma defesa ou tentar Esquivar após declarar um Bloqueio.

Ambas as defesas devem ser declaradas antes da rolagem de dano.

Esse limite aplica-se exclusivamente à Esquiva e ao Bloqueio. Outras habilidades reativas seguem seus próprios gatilhos, custos e limitações.

Regras específicas podem estabelecer exceções.

### Bloqueio contra Acertos Críticos

Acertos críticos podem ser bloqueados normalmente, desde que o ataque possa ser bloqueado.

A ocorrência de um acerto crítico não altera a capacidade de redução do Bloqueio.

A redução é aplicada após o cálculo do dano crítico e antes da aplicação de Resistências.

O Bloqueio pode reduzir o dano crítico a zero.

Regras específicas podem estabelecer exceções.

### Acúmulo de Reduções de Dano

Reduções de dano provenientes de fontes distintas podem ser combinadas, desde que seus requisitos, custos, gatilhos e limitações sejam respeitados.

A mesma fonte não pode ser aplicada repetidamente ao mesmo dano, salvo exceção explícita.

A ordem de aplicação é:

1. Cálculo do dano original.
2. Reduções numéricas específicas.
3. Reduções numéricas gerais.
4. Reduções proporcionais.
5. Resistência, Vulnerabilidade e Imunidade.
6. Soma dos componentes de dano restantes.
7. Arredondamento para baixo e aplicação do dano final.

Reduções proporcionais são aplicadas sucessivamente, e não somadas.

Resistências podem ser combinadas com outras formas de redução de dano.

O dano final nunca pode ser inferior a zero.

Regras específicas podem estabelecer exceções.

### Distribuição de Reduções em Danos Mistos

Cada tipo de dano mantém seu próprio valor durante a resolução.

Reduções numéricas específicas são aplicadas primeiro e afetam exclusivamente os componentes permitidos por suas regras.

#### Prioridade das Reduções Específicas

Reduções específicas são aplicadas da mais restritiva para a mais abrangente.

A prioridade é determinada pela quantidade de tipos de dano que cada redução pode afetar.

Em caso de empate, o defensor determina a ordem de aplicação.

Essa escolha não permite a ativação retroativa de habilidades.

#### Distribuição Proporcional

Reduções numéricas específicas que afetam múltiplos componentes são distribuídas proporcionalmente entre os componentes elegíveis restantes.

Reduções numéricas gerais são distribuídas proporcionalmente entre os componentes aplicáveis restantes após as reduções específicas.

A redução não é multiplicada pela quantidade de tipos de dano presentes no ataque.

A redução efetivamente aplicada não pode superar o dano total aplicável.

Valores excedentes não podem ser transferidos para componentes incompatíveis.

Reduções proporcionais são aplicadas individualmente aos componentes que podem afetar.

#### Exemplo

Um ataque causa 12 pontos de dano cortante e 8 pontos de dano de Fogo.

Uma redução numérica geral reduz 5 pontos do dano total.

| Componente | Dano Original | Redução | Dano Restante |
|---|---|---|---|
| Cortante | 12 | 3 | 9 |
| Fogo | 8 | 2 | 6 |
| Total | 20 | 5 | 15 |

#### Arredondamento

Valores fracionários são preservados durante todas as etapas do cálculo.

O arredondamento para baixo ocorre somente após a soma dos componentes finais.

Nenhum componente pode possuir dano negativo.

Regras específicas podem estabelecer exceções.

### Resistência, Vulnerabilidade e Imunidade

| Mecânica | Efeito |
|---|---|
| Resistência | Dano reduzido pela metade |
| Vulnerabilidade | Dano dobrado |
| Imunidade | Dano reduzido a zero |

Resistências ao mesmo tipo de dano não se acumulam.

Vulnerabilidades ao mesmo tipo de dano também não se acumulam.

Resistência e Vulnerabilidade simultaneamente aplicáveis ao mesmo dano se anulam.

A Imunidade prevalece sobre ambas.

#### Múltiplos Tipos de Dano

Cada tipo de dano deve ser considerado individualmente para a aplicação de Resistência, Vulnerabilidade e Imunidade.

Uma proteção ou fraqueza relacionada a um tipo de dano não modifica automaticamente os demais.

#### Efeitos que Ignoram Proteções

Ignorar Resistência não significa ignorar Imunidade ou remover Vulnerabilidade.

Regras específicas podem estabelecer exceções.

---

## 14. Ataque de Oportunidade

Quando uma criatura sai voluntariamente do alcance corpo a corpo de um inimigo, este pode utilizar sua Reação para realizar um ataque corpo a corpo, salvo quando uma regra permitir evitar esse ataque.

O alcance considerado corresponde ao alcance do ataque corpo a corpo utilizado.

O ataque ocorre imediatamente antes de a criatura sair desse alcance.

Movimentos forçados e teletransportes não provocam Ataques de Oportunidade.

Movimentos voluntários concedidos por habilidades podem provocar Ataques de Oportunidade, salvo indicação contrária.

Entrar no alcance de um inimigo não provoca automaticamente um Ataque de Oportunidade.

Cada Ataque de Oportunidade consome uma Reação disponível.

Regras específicas podem estabelecer exceções.

---

## 15. Ação: Esquivar-se

Ao utilizar sua Ação para Esquivar-se, o personagem concentra toda sua atenção na defesa.

Até o início do próximo turno:

- Ataques contra ele possuem Desvantagem;
- Possui Vantagem em testes de Destreza para evitar efeitos.

---

## 16. Vantagem e Desvantagem

### 16.1. Vantagem

Role 2d20 e utilize o maior resultado.

### 16.2. Desvantagem

Role 2d20 e utilize o menor resultado.

### 16.3. Acúmulo e Anulação

Vantagens não se acumulam entre si.

Desvantagens não se acumulam entre si.

Caso uma mesma rolagem possua pelo menos uma fonte de Vantagem e uma fonte de Desvantagem, ambas as mecânicas são anuladas.

Nesse caso, utiliza-se apenas 1d20, independentemente da quantidade de fontes.

Apenas fontes aplicáveis à rolagem são consideradas.

### 16.4. Bônus e Penalidades Numéricas

Bônus e penalidades numéricas são independentes das mecânicas de Vantagem e Desvantagem.

O cancelamento de Vantagem e Desvantagem não remove os bônus ou penalidades numéricas aplicáveis.

#### Acúmulo de Modificadores

Bônus e penalidades provenientes de efeitos distintos podem ser acumulados.

Aplicações repetidas de um mesmo efeito ou de efeitos equivalentes não se acumulam automaticamente, mesmo quando provenientes de personagens diferentes.

Entre bônus não cumulativos, prevalece o maior.

Entre penalidades não cumulativas, prevalece a mais intensa.

Os modificadores aplicáveis são somados algebricamente.

#### Exemplos

| Modificadores | Resultado |
|---|---|
| Bônus distintos de +2 e +3 | +5 |
| Bônus equivalentes de +2 e +3 | +3 |
| Penalidades distintas de -2 e -3 | -5 |
| Penalidades equivalentes de -2 e -3 | -3 |
| Bônus de +3 e penalidade de -2 | +1 |

#### Duração dos Efeitos

Efeitos não cumulativos continuam seguindo suas durações e condições originais.

Quando o efeito mais intenso terminar, outro efeito não cumulativo que ainda esteja ativo poderá voltar a contribuir para o valor final.

Regras específicas de acúmulo prevalecem sobre as regras gerais.

#### Acúmulo de Efeitos Mágicos

Efeitos mágicos seguem as regras gerais de acúmulo de efeitos.

- Efeitos distintos podem acumular conforme seus requisitos.
- Efeitos equivalentes não acumulam automaticamente.
- Entre efeitos equivalentes, prevalece o mais intenso.
- Efeitos equivalentes de mesma intensidade são aplicados uma única vez.
- A aplicação mais recente não substitui automaticamente a mais intensa.
- Cada aplicação mantém sua própria duração e requisitos.
- Durações independentes não são somadas.

#### Supressão de Efeitos Mágicos

Efeitos equivalentes menos intensos permanecem suprimidos enquanto outro efeito mais intenso prevalecer.

Durante a supressão:

- A duração continua sendo contabilizada.
- A Concentração continua sendo exigida, quando aplicável.
- Os custos de Sustentação continuam sendo cobrados.
- Os requisitos de manutenção permanecem aplicáveis.
- As regras de encerramento e remoção continuam válidas.

Quando o efeito mais intenso terminar, outro efeito equivalente ainda ativo poderá voltar a produzir seus efeitos.

#### Magias com Múltiplos Efeitos

A supressão de um componente equivalente não encerra automaticamente toda a magia.

Componentes distintos que não estejam suprimidos continuam aplicáveis.

#### Dano e Condições

- Ocorrências independentes de dano instantâneo são resolvidas normalmente.
- Efeitos equivalentes de dano periódico seguem as regras de não acúmulo por ocorrência, considerando apenas aqueles com ativações válidas.
- Efeitos periódicos distintos podem produzir dano independentemente.
- Condições aplicadas por magias seguem as regras do Capítulo 6.
- Condições com regras próprias de acúmulo preservam suas definições.

As regras completas de acúmulo de efeitos mágicos estão disponíveis no Capítulo 5 — Magia.

#### Sobreposição de Áreas Persistentes

Áreas persistentes podem ocupar simultaneamente uma mesma região.

- A sobreposição pode ser parcial ou completa.
- Efeitos equivalentes não acumulam automaticamente.
- Entre efeitos equivalentes aplicáveis ao mesmo acontecimento, prevalece o mais intenso.
- A comparação entre efeitos ativados por gatilhos considera apenas aqueles com ativações válidas na mesma ocorrência.
- Um efeito mais intenso sem ativação válida não impede a aplicação de um efeito equivalente menos intenso.
- Efeitos ativados em ocorrências diferentes podem ser resolvidos independentemente.
- Efeitos contínuos equivalentes seguem as regras gerais de intensidade e supressão.
- Efeitos distintos podem coexistir.
- Cada área mantém sua própria duração e requisitos de manutenção.
- A supressão é determinada individualmente para cada criatura e efeito aplicável.
- A sobreposição não cria automaticamente novos gatilhos de ativação.
- As regras de Concentração, Sustentação e Cobertura continuam aplicáveis.

#### Interações Elementais

Áreas de natureza elemental podem interagir quando seus efeitos entram em contato.

| Interação | Resultado Possível |
|---|---|
| Amplificação | Intensificação de efeitos. |
| Neutralização | Enfraquecimento ou cancelamento. |
| Transformação | Formação de novos efeitos. |
| Propagação | Expansão ou transmissão. |
| Alteração Ambiental | Modificação do ambiente. |
| Coexistência | Ausência de reação relevante. |

A ocorrência e a intensidade das interações dependem dos elementos, círculos, características dos efeitos, ambiente e regras específicas.

Interações não previstas por regras específicas são avaliadas pelo Mestre.

A sobreposição elemental não garante automaticamente dano adicional, condições, ampliação de área ou cancelamento de efeitos.

As regras completas estão disponíveis no Capítulo 6, na seção Área Persistente.

### 16.5. Percepção Passiva

| Circunstância | Modificador |
|---|---|
| Uma ou mais Vantagens, sem Desvantagem | +5 |
| Uma ou mais Desvantagens, sem Vantagem | -5 |
| Vantagem e Desvantagem simultâneas | 0 |
| Nenhuma das duas | 0 |

Os demais modificadores aplicáveis são preservados.

### 16.6. Regras Específicas

Regras específicas podem estabelecer exceções às regras gerais de Vantagem e Desvantagem.

---

## 17. Acerto Crítico

Ao obter um resultado natural dentro da margem de acerto crítico aplicável:

- O ataque acerta automaticamente, independentemente da Classe de Armadura (CA);
- A quantidade de dados de dano integrantes do ataque é dobrada.

A margem convencional de acerto crítico corresponde ao resultado natural 20 no d20.

### Margem de Acerto Crítico Aprimorada

Habilidades e outros efeitos podem ampliar a margem de acerto crítico.

| Margem | Resultados Naturais | Probabilidade Base |
|---|---|---|
| Convencional | 20 | 5% |
| Aprimorada | 19–20 | 10% |
| Superior | 18–20 | 15% |

As probabilidades consideram uma rolagem convencional, sem Vantagem ou Desvantagem.

Quando múltiplas fontes estabelecerem margens diferentes, prevalece a margem mais abrangente aplicável ao ataque.

Margens de acerto crítico não se acumulam automaticamente.

Acertos críticos aprimorados seguem as mesmas regras de dano e defesa dos acertos críticos convencionais.

O acerto automático contra a CA não elimina os demais requisitos necessários para realizar um ataque válido.

Regras específicas podem estabelecer exceções.

### Cálculo do Dano Crítico

Dados de dano base e dados adicionais integrantes do ataque são dobrados.

Modificadores de atributos e bônus fixos não são duplicados.

Dados concedidos exclusivamente pela ocorrência de um acerto crítico são acrescentados após a duplicação dos dados convencionais, sem serem dobrados novamente.

Danos independentes, periódicos ou secundários não são automaticamente dobrados.

### Exemplos

| Dano Normal | Dano Crítico |
|---|---|
| 1d8 + 4 | 2d8 + 4 |
| 1d8 + 1d6 + 4 | 2d8 + 2d6 + 4 |
| 1d12 + 4, com 1d12 adicional exclusivo do crítico | 3d12 + 4 |

### Interação com Defesas

Acertos críticos podem ser evitados por Esquiva ou ter seu dano reduzido por Bloqueio, respeitando as regras de cada defesa.

O dano crítico é calculado antes da aplicação das reduções de dano.

Regras específicas podem estabelecer exceções.

---

## 18. Falha Crítica

Ao obter um resultado natural 1 no d20 em uma jogada de ataque:

- O ataque falha automaticamente, independentemente
  dos modificadores, bônus e da CA do alvo.

O Mestre pode narrar pequenas consequências apropriadas à situação, sem causar punições excessivas ao personagem.

Essas consequências são opcionais.

### Resultados Naturais em Outros Testes

As regras gerais de acerto e falha crítica aplicam-se exclusivamente às jogadas de ataque.

Nos demais testes e rolagens, resultados naturais de 1 e 20 não representam automaticamente falha ou sucesso.

Cada rolagem segue suas respectivas regras e considera os modificadores aplicáveis.

Regras específicas podem estabelecer exceções.

---

## 19. Testes Resistidos

Quando dois personagens disputam diretamente uma ação, ambos realizam uma rolagem utilizando o atributo indicado.

Quem obtiver o maior resultado vence a disputa.

Em caso de empate, a situação permanece como estava antes da realização do teste.

Regras específicas de habilidades ou mecânicas prevalecem sobre essa regra geral.

### 19.1. Furtividade e Percepção

A Furtividade é utilizada para se esconder e evitar a detecção.

A Percepção pode ser Ativa ou Passiva.

- Percepção Ativa: utilizada quando o personagem procura intencionalmente por algo.
- Percepção Passiva: utilizada quando não existe uma busca intencional.

A Percepção Passiva é igual a 10 + Modificador Total de Percepção.

Vantagem concede +5 à Percepção Passiva, enquanto Desvantagem aplica -5, quando relevantes para a situação.

Em disputas entre Furtividade e Percepção, um empate preserva o estado atual.

### 19.2. Estados de Percepção

| Estado | Descrição |
|---|---|
| Visível | Pode ser enxergado normalmente |
| Invisível | Não pode ser enxergado por meios visuais convencionais |
| Escondido | Evitou a detecção do observador |
| Detectado | Teve sua presença ou localização identificada |

Esses estados são considerados individualmente para cada observador.

Uma criatura Invisível não está automaticamente Escondida.

### 19.3. Localização e Percepção Efetiva

| Estado | Informação Disponível |
|---|---|
| Localização desconhecida | Posição desconhecida |
| Localização aproximada | Região onde a criatura se encontra |
| Localização exata | Posição atual da criatura |
| Percepção efetiva | Percepção suficiente para combater normalmente |

Conhecer a localização de uma criatura não concede automaticamente percepção efetiva.

### 19.4. Invisibilidade em Combate

| Percepção do Observador | Ataques contra o Invisível | Ataques do Invisível contra o Observador |
|---|---|---|
| Localização desconhecida | Desvantagem, caso o ataque possa ser direcionado | Vantagem |
| Localização aproximada | Desvantagem | Vantagem |
| Localização exata | Desvantagem | Vantagem |
| Percepção efetiva | Normal | Normal |

Os resultados da tabela consideram exclusivamente os modificadores provenientes da Invisibilidade.

Outras fontes de Vantagem e Desvantagem continuam aplicáveis.

### 19.5. Ataques contra Posições Presumidas

- Uma criatura pode atacar uma posição presumida.
- A posição deve respeitar os requisitos do ataque.
- Caso o alvo não esteja na posição escolhida, o ataque erra automaticamente.
- Caso esteja na posição escolhida, o ataque segue suas regras convencionais.
- Acertos Críticos não atingem alvos ausentes da posição atacada.
- Os recursos utilizados são consumidos normalmente.

### 19.6. Regras Complementares

- Invisibilidade não concede Furtividade automática.
- Criaturas Invisíveis podem ser detectadas por sons, rastros e sentidos especiais.
- Conhecer a localização do alvo não equivale a enxergá-lo.
- Marcado não neutraliza automaticamente Invisibilidade.
- Compartilhar a localização não concede automaticamente percepção efetiva.
- Invisibilidade não protege automaticamente contra efeitos em área.
- Ser detectado não encerra automaticamente Invisibilidade.
- Regras específicas possuem prioridade.

As regras completas estão disponíveis nos capítulos 6 e 7.

---

## 20. Magias

Magias podem exigir:

- Teste de ataque;
- Teste de resistência;
- Ativação automática.

Cada magia informa exatamente qual mecânica utiliza.

### 20.1. Afinidades Elementais

| Elemento Principal | Elemento Derivado |
|---|---|
| Fogo | Raio |
| Água | Gelo |
| Terra | Metal |
| Vento | Etéreo |
| Luz | Cura |
| Escuridão | Umbra |

- Cada indivíduo nasce com apenas uma afinidade elemental.
- Elementos principais e derivados são independentes.
- Umbra e Etéreo não estão disponíveis para seleção pelos jogadores.
- A afinidade elemental não determina a moralidade do indivíduo.
- Transformações físicas não concedem novas afinidades.

### 20.2. Itens Mágicos

- Itens mágicos podem manifestar elementos diferentes da afinidade do portador.
- A manifestação é proveniente da energia arcana imbuída no item.
- A utilização não concede uma nova afinidade.
- O consumo da energia imbuída provoca desgaste.
- Ao atingir seu limite de desgaste, o item se quebra.
- A afinidade do portador não provoca automaticamente desgaste adicional.
- Artefatos seguem suas próprias regras.

### 20.3. Interações Elementais

Interações podem ocorrer entre magias, habilidades, itens, artefatos e manifestações naturais.

- A simples afinidade elemental não provoca uma reação.
- A relação entre elementos principais e derivados não garante amplificação.
- Reações naturais não exigem Mana adicional por padrão.
- Reações manipuladas podem exigir recursos adicionais.
- Os círculos das magias não são somados automaticamente.
- Não existe multiplicador universal de dano.
- Resistências, Vulnerabilidades e Imunidades continuam aplicáveis.
- Reações em cadeia não podem reiniciar indefinidamente a ocorrência original.
- Uma mesma ocorrência não pode atingir repetidamente uma criatura através da mesma reação em cadeia.

As regras completas estão disponíveis nos Capítulos 5 e 6.

### 20.4. Gatilhos de Áreas Persistentes

| Gatilho | Ativação |
|---|---|
| Criação | Área criada sobre a criatura. |
| Entrada | Criatura entra na área existente. |
| Início do Turno | Criatura inicia seu turno na área. |
| Final do Turno | Criatura termina seu turno na área. |
| Deslocamento da Área | Área móvel alcança a criatura. |
| Específico | Circunstância definida pelo efeito. |

- Cada área possui seus próprios gatilhos.
- Movimentações voluntárias e forçadas podem ativar gatilhos de entrada.
- Teletransportar-se para dentro da área pode ativar o gatilho de entrada.
- Teletransportar-se entre pontos externos não ativa áreas intermediárias.
- Criar ou deslocar uma área sobre uma criatura não representa automaticamente uma entrada.

### 20.5. Frequência de Ativação

Salvo descrição contrária:

- Uma ativação do mesmo efeito persistente por criatura, a cada turno.
- O limite considera o turno atualmente em andamento.
- Uma criatura pode sofrer múltiplas ativações durante uma rodada, desde que ocorram em turnos diferentes.
- Múltiplos gatilhos do mesmo efeito compartilham o limite de ativação.
- Ativações válidas consomem sua disponibilidade mesmo quando suas consequências são suprimidas por efeitos equivalentes.
- Gatilhos cujos requisitos não foram atendidos não consomem a disponibilidade.
- A supressão não devolve a disponibilidade de ativação consumida.
- A disponibilidade é restabelecida conforme as regras de frequência do próprio efeito.
- Sair e entrar novamente na área não reinicia o limite.
- A frequência é controlada individualmente para cada criatura.
- Efeitos contínuos não estão sujeitos a esse limite.
- Efeitos equivalentes ativados por gatilhos são comparados por ocorrência.
- Apenas efeitos com ativações válidas participam dessa comparação.
- A comparação por ocorrência não modifica os limites de frequência individuais.
- Sobreposição e interações elementais não reiniciam automaticamente o limite.
- Regras específicas podem estabelecer frequências diferentes.

As regras completas estão disponíveis no Capítulo 6.

#### 20.5.1. Frequência Fora de Combate

Salvo descrição contrária:

- Cada seis segundos correspondem a um intervalo de frequência de ativação.
- Cada criatura pode sofrer uma ativação do mesmo efeito persistente por intervalo.
- O início de um novo intervalo restabelece a disponibilidade.
- Gatilhos de início do turno são resolvidos no início do intervalo.
- Gatilhos de encerramento do turno são resolvidos ao final do intervalo.
- Os demais gatilhos dependem de suas respectivas condições de ativação.
- Ativações válidas suprimidas consomem sua disponibilidade.
- Sair e entrar novamente não reinicia o limite.
- Efeitos contínuos não dependem desses intervalos.
- As regras de equivalência, acúmulo e supressão continuam aplicáveis.

#### 20.5.2. Transição e Controle do Tempo

O início ou encerramento de um combate não reinicia automaticamente a duração ou os limites de frequência dos efeitos persistentes.

O Mestre pode utilizar uma ordem de iniciativa quando a situação exigir maior precisão.

Os intervalos de seis segundos não concedem automaticamente ações, reações, deslocamento adicional ou recuperação de recursos.

Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 6, subseção 10.6.7.

#### 20.5.3. Ordem de Resolução dos Intervalos

| Etapa | Resolução |
|---|---|
| 1 | Gatilhos de encerramento do intervalo anterior. |
| 2 | Encerramento dos efeitos cuja duração terminou. |
| 3 | Pagamento dos custos de Sustentação aplicáveis. |
| 4 | Restabelecimento da frequência de ativação. |
| 5 | Gatilhos de início do novo intervalo. |

- Gatilhos de encerramento utilizam a disponibilidade do intervalo anterior.
- Efeitos encerrados não participam das etapas seguintes.
- Mana insuficiente encerra a manifestação antes dos gatilhos de início.
- Ativações de intervalos diferentes são consideradas ocorrências distintas.
- Ativações consecutivas podem ocorrer no mesmo instante narrativo.
- A disponibilidade de um intervalo não pode ser utilizada em outro.
- Não ocorre recuperação automática de ações, reações ou recursos.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 6, subseção 10.6.7.7.

#### 20.5.4. Sincronização dos Intervalos Temporais

| Mecanismo | Contagem |
|---|---|
| Referência temporal | Compartilhada. |
| Frequência de ativação | Intervalos gerais de seis segundos. |
| Sustentação | Individual por manifestação. |
| Duração | Individual por manifestação. |

- O Mestre estabelece uma referência temporal comum para a situação.
- A criação de uma manifestação não reinicia os intervalos gerais.
- Uma manifestação criada durante um intervalo utiliza a disponibilidade daquele intervalo, respeitando seus gatilhos.
- A criação da manifestação não constitui automaticamente um gatilho de início de intervalo.
- Cada efeito mantém sua própria disponibilidade de ativação para cada criatura.
- A Sustentação e a duração não são reiniciadas pelos intervalos gerais.
- Pagamentos de Sustentação e encerramentos podem ocorrer entre os limites dos intervalos gerais.
- Ocorrências entre intervalos não restabelecem automaticamente a frequência de ativação.
- Ocorrências coincidentes com os limites dos intervalos respeitam a ordem de resolução estabelecida.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 6, subseção 10.6.7.8.

#### 20.5.5. Conversão Temporal entre Exploração e Combate

**Entrada em Combate**

- O tempo transcorrido e a duração restante são preservados.
- Pagamentos de Sustentação já exigidos são resolvidos antes do início do combate.
- O saldo temporal da Sustentação é verificado no início de cada turno do responsável.
- Saldo temporal positivo dispensa novos pagamentos.
- Saldo temporal igual ou inferior a zero exige regularização.
- A disponibilidade de ativação do intervalo anterior é preservada durante o primeiro turno do combate.
- A partir do turno seguinte da iniciativa, a frequência segue normalmente as regras de combate.
- O início da iniciativa não constitui automaticamente um gatilho de ativação.

**Conversão da Duração**

- Cada rodada representa aproximadamente seis segundos.
- Turnos individuais não representam seis segundos independentes.
- Manifestações anteriores ao combate com durações restantes fracionárias são encerradas no primeiro limite de rodada que alcance ou ultrapasse seu término.
- Manifestações criadas durante o combate utilizam referências temporais individuais.
- A aproximação não modifica a duração original da manifestação.
- Durações com regras específicas seguem seus respectivos requisitos.

**Retorno à Exploração**

- O progresso temporal e os pagamentos realizados são preservados.
- O período de Sustentação ainda coberto é preservado.
- A disponibilidade do último turno é preservada durante o primeiro intervalo de exploração.
- A frequência retorna ao funcionamento normal no intervalo seguinte.
- O encerramento da iniciativa não constitui automaticamente um gatilho de ativação.

**Limitações**

- Transições sucessivas não renovam gratuitamente a Sustentação.
- A conversão não reinicia automaticamente a frequência de ativação.
- Aproximações temporais não são acumuladas como extensões permanentes da duração.
- Manifestações encerradas não são restauradas.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 6, subseção 10.6.7.9.

#### 20.5.6. Contabilização de Rodadas Parcialmente Concluídas

- Cada rodada completa contabiliza seis segundos.
- Uma rodada parcialmente concluída com atuação efetiva contabiliza seis segundos.
- Ataques, magias, deslocamentos, habilidades, reações, efeitos periódicos e turnos efetivamente resolvidos constituem atuação efetiva.
- Um turno resolvido conta mesmo quando a criatura estiver impedida de agir.
- A iniciativa cancelada sem atuação efetiva não acrescenta automaticamente tempo.
- Uma mesma rodada não pode ser contabilizada mais de uma vez.
- O tempo contabilizado deve ser considerado nas durações determinadas em unidades de tempo e na Sustentação.
- Durações determinadas por turnos específicos seguem suas respectivas regras.
- Manifestações que atingirem sua duração máxima são encerradas antes de uma nova cobrança de Sustentação.
- A contabilização não resolve retroativamente turnos ou gatilhos que não ocorreram.
- A disponibilidade de ativação do último turno permanece preservada durante a transição.
- Transições sucessivas não recuperam duração ou períodos de Sustentação anteriormente consumidos.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 7, subseção 2.1.2, e no Capítulo 6, subseção 10.6.7.9.

#### 20.5.7. Saldo Temporal da Sustentação

- Cada manifestação sustentada possui seu próprio saldo temporal.
- O saldo representa o período de manutenção anteriormente coberto.
- O tempo transcorrido reduz o saldo existente.
- Cada pagamento acrescenta seu respectivo período de manutenção ao saldo anterior.
- Transições entre exploração e combate não reiniciam o saldo.
- O tempo excedente das aproximações temporais não é descartado.
- O saldo pode assumir temporariamente um valor negativo durante a resolução em combate.
- Um saldo temporal negativo não representa uma dívida de Mana.
- O saldo deve ser regularizado antes da continuidade da manifestação durante a exploração.
- A regularização não restabelece automaticamente a frequência de ativação.
- O saldo temporal não prolonga a duração máxima da manifestação.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 5, subseção 19.8.1.3.8.

#### 20.5.8. Referências Temporais Individuais

- Manifestações criadas durante o combate utilizam seu ponto de criação na iniciativa como referência temporal.
- Cada retorno ao ponto de referência contabiliza seis segundos.
- A referência temporal permanece vinculada ao ponto original da ordem de iniciativa.
- Alterações de iniciativa, entrada, morte ou remoção de criaturas não modificam automaticamente essa referência.
- O ponto de referência permanece válido enquanto existir uma manifestação ativa que dependa dele.
- Valores numéricos iguais de iniciativa não tornam automaticamente equivalentes os pontos de referência.
- Um ponto de referência temporal não constitui um turno de criatura.
- Sua resolução não concede ações, reações, deslocamento, recuperação de recursos ou ativações vinculadas a turnos.
- O encerramento da rodada de criação não contabiliza automaticamente seis segundos.
- A manifestação começa a produzir seus efeitos imediatamente, respeitando seus requisitos e gatilhos.
- O tempo contabilizado reduz a duração restante e o saldo temporal da Sustentação, quando aplicável.
- O encerramento por duração máxima precede novos pagamentos.
- O encerramento antecipado do combate contabiliza seis segundos caso exista atuação efetiva desde a última referência temporal.
- Na ausência de atuação efetiva, nenhum período adicional é contabilizado.
- Um mesmo período não pode ser contabilizado mais de uma vez.
- Manifestações anteriores ao combate seguem as regras de conversão temporal.
- Durações determinadas por turnos específicos, condições ou gatilhos seguem suas respectivas regras.
- A referência temporal não modifica automaticamente a frequência de ativação.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 6, subseção 10.6.7.9.15.

### 20.6. Classificação dos Efeitos Mágicos

| Classificação | Características |
|---|---|
| Convencional | Manifestação complementar de menor impacto. |
| Maior | Manifestação prolongada de grande impacto. |

Nem toda transformação, invocação ou área persistente é automaticamente classificada como um efeito maior.

A classificação deve ser estabelecida durante a criação e aprovação da manifestação.

### 20.7. Limites de Manutenção

| Mecânica | Limite Geral |
|---|---|
| Concentração | Um efeito simultâneo. |
| Sustentação | Conforme os recursos disponíveis e demais limitações. |
| Efeito Maior | Um efeito simultâneo. |
| Efeitos Convencionais | Sem limite universal de quantidade. |

- Os limites são independentes.
- Uma manifestação pode ocupar múltiplos limites simultaneamente.
- Possuir Mana suficiente não permite ignorar o limite de efeitos maiores.
- Manter um efeito maior não impede automaticamente a utilização de magias instantâneas ou convencionais.
- As regras de acúmulo e supressão continuam aplicáveis.

### 20.8. Substituição de Efeitos Maiores

- Um efeito maior pode ser substituído por outro.
- O efeito anterior é encerrado antes de o novo entrar em vigor.
- Recursos anteriormente utilizados não são recuperados.
- O efeito encerrado não pode ser retomado automaticamente.
- Caso a nova manifestação não possa ser realizada por falta de recursos ou requisitos, o efeito anterior permanece ativo, salvo outra regra de encerramento.

#### 20.8.1. Substituição Simultânea

| Nova Manifestação | Limites Considerados para Substituição |
|---|---|
| Convencional sem Concentração | Nenhum. |
| Convencional com Concentração | Concentração. |
| Maior sem Concentração | Efeitos maiores. |
| Maior com Concentração | Ambos. |

- A substituição ocorre somente quando necessária para respeitar os limites aplicáveis.
- Uma nova manifestação pode substituir múltiplos efeitos simultaneamente.
- Um efeito que ocupa ambos os limites é encerrado apenas uma vez.
- Recursos e requisitos devem ser verificados antes do encerramento.
- O responsável deve conhecer os efeitos que serão encerrados antes de confirmar a utilização.
- Magias instantâneas ou convencionais não encerram automaticamente transformações ou outros efeitos maiores.
- Regras específicas podem estabelecer exceções.

As regras completas de substituição estão disponíveis no Capítulo 5, subseções 5.3.3 e 17.5.6.

#### 20.8.2. Interrupção Durante a Substituição

- O início de uma conjuração não encerra automaticamente as manifestações anteriores.
- A substituição ocorre imediatamente antes de a nova manifestação entrar em vigor.
- Uma conjuração interrompida ou cancelada antes da substituição não encerra automaticamente as manifestações anteriores.
- As manifestações anteriores continuam sujeitas às suas regras de Concentração, Sustentação, duração e encerramento.
- Manifestações encerradas por outras regras não são restauradas.
- O encerramento da nova manifestação após a substituição não restaura as manifestações substituídas.
- A preservação das manifestações anteriores não implica automaticamente a recuperação dos recursos utilizados na nova conjuração.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 5, subseção 17.5.6.3.

### 20.9. Responsabilidade pela Manutenção

- O limite pertence à criatura responsável pela manutenção.
- Receber um efeito maior de um aliado não ocupa automaticamente o limite do beneficiário.
- Itens mágicos e Artefatos seguem suas regras específicas de manutenção.
- Manifestações naturais do ambiente não ocupam automaticamente o limite das criaturas presentes.
- Exceções devem estar expressamente previstas.
- Exceções ao limite de efeitos maiores não modificam automaticamente os limites de Concentração ou Sustentação.

As regras completas estão disponíveis no Capítulo 5, subseção 17.5.

---

## 21. Testes de Resistência

Sempre que uma habilidade exigir resistência, o alvo realiza:

`1d20 + atributo indicado + Bônus de Proficiência (quando proficiente)`

O Bônus de Proficiência é aplicado apenas quando o personagem possui proficiência no teste de resistência do atributo correspondente.

Se o resultado igualar ou superar a CD da habilidade, o teste é bem-sucedido.

O efeito pode ser reduzido ou anulado, conforme a descrição da habilidade utilizada.

### Classificação dos Testes

| Categoria | Atributos ou Testes Afetados |
|---|---|
| Testes físicos | Testes de atributo e perícia de FOR, DES e CON |
| Testes mentais | Testes de atributo e perícia de INT, SAB e CAR |
| Testes de determinado atributo | Testes de atributo, perícia e resistência correspondentes |
| Testes de Resistência | Apenas Testes de Resistência |
| Jogadas de ataque | Apenas jogadas de ataque |

Testes físicos e mentais não incluem automaticamente Testes de Resistência ou jogadas de ataque.

### Falhas Automáticas

Quando uma regra determinar falha automática:

- Não é necessário realizar a rolagem.
- Vantagem não anula a falha.
- Proficiência e bônus numéricos não anulam a falha.
- A falha não é considerada uma Falha Crítica.

As consequências seguem a descrição da habilidade ou efeito responsável.

### Interação com Condições

| Condição | Testes de Resistência | Penalidade |
|---|---|---|
| Amedrontado | SAB | Desvantagem |
| Atordoado | FOR e DES | Desvantagem |
| Restringido | DES | Desvantagem |
| Congelado | DES | Desvantagem |
| Paralisado | FOR e DES | Falha automática |
| Inconsciente | FOR e DES | Falha automática |
| Petrificado | FOR e DES | Falha automática |
| Exaustão nível 3 ou superior | Todos | Desvantagem |

Incapacitado, por si só, não provoca falhas automáticas em Testes de Resistência.

Cego e Surdo provocam falhas automáticas em testes que dependam necessariamente do sentido comprometido.

Regras específicas podem estabelecer exceções.

---

## 22. CD das Habilidades

Salvo indicação contrária:

`CD = 8 + Modificador do Atributo Principal + Bônus de Proficiência`

O atributo principal depende da habilidade utilizada.

---

## 23. Concentração

Uma criatura pode manter apenas um efeito que exija Concentração por vez.

Ao iniciar outro efeito que exija Concentração, o anterior termina imediatamente.

### 23.1. Teste de Concentração

**Teste = 1d20 + Modificador de Constituição + Bônus de Proficiência, se aplicável**

O Bônus de Proficiência somente é adicionado caso a criatura possua proficiência em Testes de Resistência de Constituição.

**CD = maior valor entre 10 e metade do dano final sofrido, arredondada para baixo.**

- Sofrer dano exige um teste.
- Dano final igual a 0 não exige um teste provocado por dano.
- A absorção por Pontos de Vida Temporários não reduz o dano considerado no cálculo da CD.
- A CD considera o dano final antes de sua distribuição entre Pontos de Vida Temporários e Vigor.
- Dano totalmente absorvido por Pontos de Vida Temporários continua exigindo um Teste de Concentração.
- Regras específicas podem estabelecer proteções adicionais à Concentração.
- Em uma transferência de dano, cada criatura considera individualmente o dano final que recebeu.
- Uma transferência integral que resulte em dano final igual a 0 não exige um teste provocado por dano da criatura originalmente atingida.
- A criatura receptora realiza seu próprio teste caso receba dano e esteja mantendo Concentração.
- A absorção do dano transferido por Pontos de Vida Temporários não reduz a CD.
- A transferência de dano depende de uma regra ou efeito que permita sua realização.
- Cada ocorrência independente de dano exige seu próprio teste.
- Múltiplos tipos de dano da mesma ocorrência exigem apenas um teste.
- Danos periódicos exigem um teste por ocorrência independente.
- O resultado deve igualar ou superar a CD.
- Falhar encerra imediatamente a Concentração.

Perturbações ambientais excepcionais também podem exigir testes, conforme determinação do Mestre.

### 23.2. Encerramento da Concentração

| Evento | Resultado |
|---|---|
| Falha no Teste de Concentração | Encerra |
| Início de outro efeito de Concentração | Encerra o anterior |
| Incapacitado | Encerra |
| Inconsciente | Encerra |
| Morte | Encerra |
| Encerramento voluntário | Encerra |
| Término da duração | Encerra |
| Requisito específico de encerramento | Conforme o efeito |

Encerrar voluntariamente a Concentração não consome Ação, Ação Bônus ou Reação.

O encerramento voluntário pode ocorrer durante ou fora do próprio turno.

Uma Concentração perdida não é restaurada automaticamente.

As regras completas estão disponíveis no Capítulo 5 — Magia.

### 23.3. Sustentação de Mana

A Sustentação representa o consumo contínuo de Mana necessário para manter determinados efeitos ativos.

Sustentação e Concentração são mecânicas independentes.

Uma magia pode exigir apenas uma delas, ambas ou nenhuma.

Quando ambas forem exigidas, a perda de qualquer uma encerra a magia.

#### 23.3.1. Pagamento

- O custo inicial é pago na conjuração.
- O custo inicial estabelece o primeiro período de manutenção.
- Durante o combate, o saldo temporal é verificado no início de cada turno do responsável.
- Saldo temporal positivo dispensa novos pagamentos.
- Saldo temporal igual ou inferior a zero exige regularização.
- Cada pagamento acrescenta seu respectivo período de manutenção ao saldo existente.
- A regularização deve restabelecer um saldo positivo.
- Os custos exigidos devem ser pagos integralmente.
- Não são permitidos pagamentos parciais ou Mana negativa.
- A ausência da regularização exigida encerra a manifestação.
- Atingir 0 PM após um pagamento válido não encerra automaticamente o efeito.
- Manifestações cuja duração tenha terminado não exigem novos pagamentos.

A verificação e o pagamento ocorrem após a recuperação dos recursos aplicáveis e antes dos demais efeitos de início do turno.

##### 23.3.1.1. Sustentação Fora de Combate

Salvo descrição contrária:

- Cada seis segundos correspondem a um intervalo de Sustentação.
- O custo inicial é pago durante a conjuração.
- O primeiro pagamento de Sustentação ocorre após seis segundos.
- Os pagamentos posteriores ocorrem a cada novo intervalo.
- Mana insuficiente encerra a manifestação.
- Uma manifestação cuja duração tenha terminado não exige novo pagamento.
- O Mestre pode calcular conjuntamente os custos de múltiplos intervalos, respeitando os requisitos de manutenção.

O pagamento ocorre após os gatilhos de encerramento do intervalo anterior e a verificação da duração dos efeitos.

O pagamento antecede o restabelecimento da frequência de ativação e os gatilhos de início do novo intervalo.

A ordem completa de resolução está disponível na subseção 20.5.3 deste apêndice.

Os pagamentos de Sustentação possuem contagens individuais por manifestação.

Os intervalos gerais de frequência de ativação não antecipam, adiam ou reiniciam automaticamente esses pagamentos.

Pagamentos podem ocorrer entre os limites dos intervalos gerais.

As regras de sincronização temporal estão disponíveis na subseção 20.5.4 deste apêndice.

##### 23.3.1.2. Transição entre Exploração e Combate

O início ou encerramento de um combate:

- Não reinicia a duração da manifestação.
- Não recupera recursos anteriormente utilizados.
- Não concede novos intervalos gratuitos de Sustentação.
- Não provoca cobranças duplicadas pelo mesmo intervalo.
- Não encerra automaticamente a manifestação.

Durante a entrada em combate:

- Pagamentos já exigidos são resolvidos antes do início da iniciativa.
- O saldo temporal da Sustentação é verificado no início de cada turno do responsável.
- Saldo temporal positivo dispensa novos pagamentos.
- Saldo temporal igual ou inferior a zero exige regularização.

Durante o retorno à exploração:

- Os pagamentos realizados permanecem válidos.
- O período de Sustentação ainda coberto é preservado.
- O encerramento do combate não concede automaticamente seis segundos adicionais de manutenção.

Transições sucessivas não renovam gratuitamente períodos de Sustentação anteriormente consumidos.

Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 5, subseção 19.8.1.3.3.

As regras gerais de conversão temporal estão disponíveis na subseção 20.5.5 deste apêndice.

A contabilização de rodadas parcialmente concluídas também deve ser considerada na Sustentação.

Caso o período anteriormente coberto tenha sido consumido, o pagamento aplicável deve ser resolvido antes da continuidade da manifestação durante a exploração.

O encerramento por duração máxima precede uma nova cobrança.

Pagamentos anteriormente realizados não são cobrados novamente pelo mesmo período de manutenção.

As regras completas estão disponíveis no Capítulo 5, subseção 19.8.1.3.7.

##### 23.3.1.3. Saldo Temporal da Sustentação

| Operação | Resultado |
|---|---|
| Conjuração | Saldo inicial de seis segundos, salvo regra específica. |
| Tempo transcorrido | Reduz o saldo existente. |
| Pagamento de Sustentação | Acrescenta seis segundos ao saldo existente, salvo regra específica. |
| Transição temporal | Preserva o saldo existente. |
| Mana insuficiente | Encerra a manifestação quando o pagamento for exigido. |
| Duração máxima atingida | Encerra a manifestação antes de uma nova cobrança. |

- O pagamento não substitui automaticamente o saldo anterior por seis segundos completos.
- O saldo temporal pode assumir temporariamente um valor negativo durante a resolução em combate.
- Mana negativa e pagamentos parciais não são permitidos.
- O saldo deve ser regularizado antes da continuidade da manifestação durante a exploração.
- Um mesmo período de manutenção não pode ser cobrado mais de uma vez.
- O saldo temporal não pode ser transferido entre manifestações.
- Regras específicas podem estabelecer exceções.

**Exemplo**

| Ocorrência | Saldo |
|---|---|
| Conjuração | 6 segundos |
| Exploração durante 4 segundos | 2 segundos |
| Combate de 6 segundos | -4 segundos |
| Pagamento de Sustentação | 2 segundos |

As regras completas estão disponíveis no Capítulo 5, subseção 19.8.1.3.8.

##### 23.3.1.4. Sincronização dos Pagamentos em Combate

| Saldo Temporal | Resultado |
|---|---|
| Superior a zero | Nenhum pagamento exigido. |
| Igual a zero | Regularização exigida. |
| Inferior a zero | Regularização exigida. |

- A verificação ocorre no início do turno do responsável.
- O encerramento por duração máxima precede a verificação.
- A recuperação dos recursos aplicáveis precede o pagamento.
- Cada pagamento acrescenta seu respectivo período ao saldo existente.
- A regularização deve restabelecer um saldo positivo.
- Pagamentos adicionais podem ser necessários para regularizar o saldo.
- A ausência da regularização exigida encerra a manifestação.
- As consequências anteriormente resolvidas não são desfeitas.
- A regularização não reinicia a duração ou a frequência de ativação.
- A mesma regra é aplicável ao primeiro turno e aos turnos posteriores.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 5, subseção 19.8.1.3.9.

##### 23.3.1.5. Manifestações Criadas Durante o Combate

- O custo inicial estabelece normalmente o primeiro período de manutenção.
- A manifestação utiliza seu ponto de criação na iniciativa como referência temporal.
- Cada retorno ao ponto de referência reduz o saldo temporal em seis segundos.
- Alterações de iniciativa, entrada, morte ou remoção de criaturas não modificam automaticamente a referência temporal.
- O saldo temporal anteriormente contabilizado é preservado.
- A resolução do ponto de referência não constitui um turno adicional nem exige automaticamente um novo pagamento.
- O encerramento da rodada de criação não consome automaticamente o saldo.
- Quando criada durante o turno do responsável, a primeira contabilização ocorre antes da verificação de Sustentação no início de seu próximo turno.
- Manifestações criadas fora do turno do responsável utilizam o ponto de sua criação.
- Os pagamentos continuam sendo verificados no início do turno do responsável.
- O encerramento antecipado do combate respeita as regras de atuação efetiva e contabilização individual.
- A duração máxima deve ser verificada antes de novos pagamentos.
- Um mesmo período não pode ser contabilizado ou cobrado mais de uma vez.
- Regras específicas podem estabelecer exceções.

As regras completas estão disponíveis no Capítulo 5, subseção 19.8.1.3.10.

#### 23.3.2. Múltiplos Efeitos Sustentados

A Sustentação não possui um limite universal próprio de efeitos simultâneos.

Continuam aplicáveis:

- O limite de Concentração.
- As restrições de efeitos de grande impacto.
- As regras de acúmulo de efeitos.
- Os requisitos individuais das magias.
- A quantidade de Mana disponível.

A criatura escolhe quais efeitos deseja manter e paga integralmente seus respectivos custos.

Efeitos não mantidos são encerrados.

#### 23.3.3. Interação com Condições

| Situação | Apenas Sustentação | Sustentação e Concentração |
|---|---|---|
| Sofrer dano | Não exige teste por si só | Exige Teste de Concentração |
| Falhar em Concentração | Não se aplica | Encerra |
| Incapacitado | Pode permanecer até o próximo pagamento | Encerra imediatamente |
| Inconsciente | Pode permanecer até o próximo pagamento | Encerra imediatamente |
| Morte | Encerra imediatamente | Encerra imediatamente |
| Sustentação não paga | Encerra | Encerra |

Uma criatura Incapacitada não pode realizar voluntariamente novos pagamentos de Sustentação.

#### 23.3.4. Encerramento e Duração

- O encerramento voluntário não consome Ação, Ação Bônus ou Reação.
- Pode ocorrer durante ou fora do próprio turno.
- Custos anteriormente pagos não são devolvidos.
- Uma magia encerrada não pode ser retomada apenas mediante um novo pagamento.
- A Sustentação não aumenta automaticamente a duração máxima do efeito.
- Regras específicas podem estabelecer exceções.

As regras completas de Sustentação estão disponíveis no Capítulo 5 — Magia.

---

## 24. Descanso Curto

Um Descanso Curto possui duração mínima convencional de 1 hora.

Características raciais, habilidades, magias, Artefatos e demais regras específicas poderão estabelecer durações diferentes para a realização de um Descanso Curto.

O Mestre poderá estabelecer uma duração diferente como regra personalizada da campanha.

### Requisitos e Atividades Permitidas

Um Descanso Curto representa um período de repouso e recuperação física e mental.

A criatura não precisa dormir nem permanecer completamente imóvel durante esse período.

São consideradas atividades compatíveis com um Descanso Curto:

- Sentar ou deitar.
- Dormir.
- Comer e beber.
- Conversar tranquilamente.
- Ler.
- Meditar.
- Organizar equipamentos sem esforço significativo.
- Realizar pequenos curativos.
- Permanecer em vigilância passiva.
- Realizar atividades expressamente permitidas por características, habilidades ou outras regras específicas.

Não são consideradas atividades compatíveis com um Descanso Curto:

- Participar de combates.
- Realizar treinamentos físicos intensos.
- Viajar ou marchar.
- Executar trabalhos fisicamente exaustivos.
- Realizar outras atividades que impeçam o repouso e a recuperação física ou mental.

O Mestre determina se atividades não previstas expressamente são compatíveis com o descanso, considerando o esforço necessário e as circunstâncias em que são realizadas.

Regras específicas poderão estabelecer exceções aos requisitos convencionais de um Descanso Curto.

### Interrupção do Descanso Curto

Um Descanso Curto exige um período contínuo de repouso, respeitando sua duração mínima e seus demais requisitos.

A realização de uma atividade incompatível com o descanso invalida todo o progresso acumulado.

Após o encerramento da atividade incompatível, a criatura deverá iniciar um novo Descanso Curto para receber seus benefícios.

Atividades permitidas durante um Descanso Curto não são consideradas interrupções.

A interrupção é avaliada individualmente para cada criatura. A interrupção do descanso de uma criatura não invalida automaticamente o descanso das demais.

Um Descanso Curto incompleto não concede automaticamente benefícios parciais.

Características, habilidades e demais regras específicas poderão estabelecer exceções às regras de interrupção do Descanso Curto.

### Elegibilidade e Conclusão do Descanso Curto

O cumprimento da duração mínima e dos demais requisitos de um Descanso Curto torna a criatura elegível para sua conclusão.

A elegibilidade não representa a conclusão automática do descanso nem concede antecipadamente seus benefícios.

A criatura poderá continuar repousando após atingir a duração mínima, mantendo o Descanso Curto em andamento.

A conclusão deverá ser confirmada pelo jogador ou estabelecida pelo Mestre durante a resolução narrativa do descanso, desde que todos os requisitos sejam satisfeitos.

Ao concluir validamente o descanso, a criatura recebe seus benefícios convencionais e encerra o período de repouso contabilizado para essa modalidade.

Enquanto não for concluído, o descanso permanece sujeito às regras de interrupção, invalidação e conversão entre modalidades, mesmo quando a criatura já estiver elegível para sua conclusão.

A elegibilidade não permite preservar automaticamente os benefícios de um descanso posteriormente invalidado.

Um mesmo descanso somente poderá conceder seus benefícios convencionais uma vez.

Características e regras específicas poderão estabelecer momentos diferentes de recuperação ou conclusão.

### Recuperação de Recursos

Ao concluir validamente um Descanso Curto, a criatura recupera os usos e recursos de características raciais, habilidades e demais efeitos cuja descrição estabeleça recuperação por Descanso Curto.

A recuperação respeita os limites máximos e as regras específicas de cada recurso.

Um Descanso Curto não recupera naturalmente:

- Pontos de Vigor.
- Pontos de Mana.
- Habilidades recuperáveis exclusivamente por Descanso Longo.
- Munições e itens consumíveis.
- Cargas de equipamentos e Artefatos que não estabeleçam recuperação por Descanso Curto.

Características, habilidades, magias, Artefatos e demais regras específicas poderão estabelecer métodos adicionais de recuperação.

Os benefícios convencionais são concedidos somente após a conclusão válida do Descanso Curto.

Efeitos e habilidades que estabeleçam expressamente recuperações durante o descanso seguem suas próprias regras.

### Recuperação de Exaustão

Um Descanso Curto não remove automaticamente níveis de Exaustão.

Habilidades e efeitos específicos podem estabelecer exceções.

### Frequência e Limitações

Não existe um limite convencional para a quantidade de Descansos Curtos que uma criatura poderá realizar.

Cada Descanso Curto deverá cumprir integralmente seus próprios requisitos de duração, repouso e atividades permitidas.

O tempo utilizado para concluir um Descanso Curto não poderá ser reutilizado para concluir outro Descanso Curto.

A realização de um Descanso Curto não altera o intervalo necessário entre as conclusões dos Descansos Longos.

O Mestre determina se as circunstâncias narrativas permitem que a criatura realize um descanso.

Características, habilidades e demais regras específicas poderão estabelecer limitações ou exceções à frequência dos Descansos Curtos.

### Interação com Outras Modalidades de Descanso

Uma criatura somente poderá realizar uma modalidade de descanso por vez.

Um Descanso Curto em andamento poderá ser convertido em um Descanso Longo, desde que os requisitos de conversão sejam cumpridos e seus benefícios convencionais ainda não tenham sido recebidos.

O período utilizado para concluir um Descanso Curto não poderá ser reutilizado para concluir um Descanso Longo.

As regras completas de interação e conversão entre modalidades de descanso estão disponíveis na seção 25 deste apêndice.

---

## 25. Descanso Longo

Um Descanso Longo possui duração mínima convencional de 8 horas.

Características raciais, habilidades, magias, Artefatos e demais regras específicas poderão estabelecer durações diferentes para a realização de um Descanso Longo.

O Mestre poderá estabelecer uma duração diferente como regra personalizada da campanha.

### Requisitos e Atividades Permitidas

Um Descanso Longo representa um período prolongado de repouso e recuperação física e mental.

Durante o período convencional de 8 horas de um Descanso Longo, a criatura deverá cumprir os seguintes requisitos:

- Dormir durante pelo menos 6 horas.
- Realizar, no máximo, 2 horas de atividades leves.
- Não realizar atividades incompatíveis com o repouso e a recuperação.

As atividades leves permitidas durante um Descanso Curto também são permitidas durante um Descanso Longo, respeitando seus respectivos requisitos de duração.

A criatura poderá dividir o período destinado às atividades leves em diferentes momentos do descanso.

A vigilância passiva é considerada uma atividade leve e poderá ser realizada durante o período destinado a essas atividades.

Combates, treinamentos intensos, viagens, marchas e demais atividades extenuantes não são considerados atividades compatíveis com um Descanso Longo.

O Mestre determina se atividades não previstas expressamente são compatíveis com o descanso.

#### Características e Regras Específicas

Características raciais, habilidades, magias, Artefatos e demais regras específicas poderão modificar os requisitos de sono, repouso e atividades permitidas durante um Descanso Longo.

Uma característica que substitua ou reduza a necessidade de sono não reduz automaticamente a duração total necessária para concluir um Descanso Longo.

A duração total somente será modificada quando uma regra específica estabelecer essa alteração.

Características e habilidades que permitam expressamente a realização de determinadas atividades durante um descanso deverão respeitar suas próprias regras.

#### Características Raciais de Sono e Repouso

Determinadas características raciais modificam a duração mínima e os requisitos de sono dos Descansos Longos.

| Raça | Duração mínima | Requisito obrigatório |
| --- | --- | --- |
| Raças convencionais | 8 horas | Pelo menos 6 horas de sono |
| Elfo | 4 horas | 4 horas de Transe |
| Ciborgue | 4 horas | 4 horas de Manutenção Autônoma |

Elfos e Ciborgues permanecem conscientes durante suas respectivas atividades de repouso, podendo utilizar Percepção Passiva e realizar vigilância passiva.

Atividades incompatíveis com o Transe ou com a Manutenção Autônoma suspendem a contabilização do tempo obrigatório dessas características.

Atividades leves realizadas fora desses estados não são contabilizadas nas 4 horas obrigatórias e permanecem sujeitas às limitações gerais de atividades leves durante um Descanso Longo.

As regras convencionais de interrupção, retomada e invalidação dos Descansos Longos permanecem aplicáveis.

A redução da duração mínima e a substituição do sono não modificam o intervalo mínimo de 24 horas entre as conclusões dos Descansos Longos.

A conclusão válida de um Descanso Longo por meio dessas características concede os mesmos benefícios convencionais de recuperação.

A imunidade a magias de sono não dispensa, por si só, a necessidade de sono natural.

As regras completas de Transe e Manutenção Autônoma estão disponíveis no Capítulo 2, nas respectivas características raciais.

### Interrupção e Retomada do Descanso Longo

A realização de uma atividade incompatível com um Descanso Longo suspende temporariamente seu progresso.

Diferentemente de um Descanso Curto, um Descanso Longo poderá ser retomado após interrupções, desde que a duração total acumulada dessas interrupções seja inferior a 1 hora.

#### Contabilização das Interrupções

Todas as interrupções ocorridas durante um mesmo Descanso Longo são acumuladas.

O tempo transcorrido durante uma interrupção não é contabilizado como tempo efetivo de descanso.

A retomada do descanso não reinicia a contagem das interrupções acumuladas.

Atividades permitidas durante um Descanso Longo não são consideradas interrupções.

#### Retomada do Descanso

Caso a duração total acumulada das interrupções seja inferior a 1 hora, a criatura poderá retomar o Descanso Longo, preservando o progresso anteriormente acumulado.

A criatura deverá completar integralmente a duração mínima e os demais requisitos de sono, repouso e atividades permitidas.

#### Invalidação do Descanso

Caso a duração total acumulada das interrupções seja igual ou superior a 1 hora, todo o progresso do Descanso Longo será invalidado.

Após o encerramento da atividade incompatível, a criatura deverá iniciar um novo Descanso Longo.

O início de um novo Descanso Longo estabelece uma nova contagem de tempo efetivo de descanso e de interrupções acumuladas.

Um Descanso Longo incompleto não concede automaticamente benefícios parciais.

#### Interrupções Individuais

A interrupção é avaliada individualmente para cada criatura.

A interrupção do descanso de uma criatura não suspende nem invalida automaticamente o descanso das demais.

Cada criatura deverá cumprir individualmente os requisitos necessários para concluir seu descanso.

#### Exemplos de Aplicação

Uma criatura que tenha completado 7 horas de descanso e seja interrompida durante 5 minutos poderá retomar o descanso, preservando as 7 horas anteriormente acumuladas.

Uma criatura que tenha sofrido três interrupções de 15, 20 e 25 minutos durante um mesmo Descanso Longo terá acumulado 1 hora de interrupções, invalidando todo o progresso desse descanso.

#### Regras Específicas

Características raciais, habilidades, magias, Artefatos e demais regras específicas poderão estabelecer exceções às regras de interrupção e retomada dos descansos.

A recuperação natural de criaturas estabilizadas segue suas próprias regras de suspensão e retomada, independentemente das regras convencionais de Descanso Curto e Descanso Longo.

### Elegibilidade e Conclusão do Descanso Longo

O cumprimento de todos os requisitos de um Descanso Longo torna a criatura elegível para sua conclusão.

Para tornar-se elegível, a criatura deverá satisfazer:

- A duração mínima aplicável ao descanso.
- Os requisitos de sono, repouso ou atividades raciais equivalentes.
- As limitações relativas às atividades permitidas.
- As regras de interrupção e retomada.
- O intervalo mínimo aplicável entre as conclusões dos Descansos Longos.
- Os demais requisitos específicos existentes.

#### Conclusão Voluntária

A elegibilidade não representa a conclusão automática do Descanso Longo nem concede antecipadamente seus benefícios.

A criatura poderá continuar repousando após tornar-se elegível, mantendo o descanso em andamento.

A conclusão deverá ser confirmada pelo jogador ou estabelecida pelo Mestre durante a resolução narrativa do descanso, desde que todos os requisitos sejam satisfeitos.

Ao concluir validamente o descanso, a criatura recebe seus benefícios convencionais e encerra o período de repouso contabilizado para essa modalidade.

O intervalo necessário para concluir um novo Descanso Longo começa a ser contabilizado a partir da conclusão efetiva do descanso anterior, e não do momento em que a criatura se tornou elegível.

#### Interrupções Após a Elegibilidade

Enquanto não for concluído, o Descanso Longo permanece sujeito às regras de interrupção, retomada e invalidação.

A elegibilidade não impede que interrupções posteriores suspendam ou invalidem o descanso.

Caso o descanso seja suspenso, sua conclusão somente poderá ocorrer após sua retomada válida e a verificação dos requisitos aplicáveis.

Caso o descanso seja invalidado, sua elegibilidade será perdida e nenhum benefício convencional será concedido.

#### Interação com Outras Modalidades de Descanso

Um Descanso Longo elegível para conclusão ainda poderá ser convertido em um Descanso Curto, desde que não tenha sido concluído e sejam satisfeitos os requisitos de conversão entre modalidades.

A elegibilidade não autoriza a reutilização de períodos de repouso anteriormente utilizados para concluir outros descansos.

Um mesmo descanso somente poderá conceder seus benefícios convencionais uma vez.

#### Características e Regras Específicas

As características raciais que modifiquem a duração ou os requisitos de um Descanso Longo também deverão respeitar a distinção entre elegibilidade e conclusão efetiva.

Características e regras específicas poderão estabelecer exceções aos requisitos, momentos de recuperação e formas de conclusão dos descansos.

### Recuperação de Recursos

Ao concluir validamente um Descanso Longo, a criatura recebe os seguintes benefícios convencionais:

- Recupera seus Pontos de Vigor até o máximo atual.
- Recupera seus Pontos de Mana até o máximo atual.
- Recupera os usos e recursos de características e habilidades recuperáveis por Descanso Curto.
- Recupera os usos e recursos de características e habilidades recuperáveis por Descanso Longo.
- Recupera a disponibilidade de sua Reação, respeitando as condições e demais efeitos que impeçam sua utilização.

#### Limites da Recuperação

A recuperação de recursos respeita seus valores máximos atuais e as regras específicas de cada recurso.

Um Descanso Longo não restaura automaticamente valores máximos reduzidos por condições, maldições, alterações de atributos ou outros efeitos.

A recuperação de usos de habilidades não concede usos adicionais além de seus respectivos limites.

A recuperação de recursos normalmente recuperáveis por Descanso Curto não representa a conclusão de um Descanso Curto adicional.

#### Condições e Efeitos Temporários

A conclusão de um Descanso Longo não remove automaticamente todas as condições e efeitos existentes sobre a criatura.

Cada condição ou efeito respeita suas próprias regras de duração, encerramento e remoção.

Condições e efeitos cuja duração termine após a conclusão de um Descanso Longo são encerrados nesse momento, respeitando suas regras específicas.

Pontos de Vida Temporários restantes expiram ao concluir um Descanso Longo, salvo quando sua fonte estabelecer uma regra diferente.

A recuperação de Exaustão segue seus próprios requisitos.

#### Equipamentos, Consumíveis e Artefatos

Um Descanso Longo não recupera automaticamente munições, itens consumíveis, cargas de equipamentos ou recursos de Artefatos.

Esses recursos somente são recuperados quando suas próprias regras ou outros efeitos específicos autorizarem essa recuperação.

#### Momento da Recuperação

Os benefícios convencionais são concedidos somente após a conclusão válida do Descanso Longo.

Descansos incompletos, suspensos ou invalidados não concedem automaticamente benefícios parciais.

Efeitos e habilidades que estabeleçam expressamente recuperações durante o descanso seguem suas próprias regras.

#### Regras Específicas

Características raciais, habilidades, magias, Artefatos e demais regras específicas poderão modificar os benefícios e os métodos de recuperação dos descansos.

As regras específicas prevalecem sobre as regras convencionais quando estabelecerem expressamente uma exceção.

### Recuperação de Exaustão

Um Descanso Longo adequado remove 1 nível de Exaustão.

A recuperação natural exige:

- Descanso Longo concluído.
- Alimentação adequada.
- Hidratação adequada.
- Condições ambientais favoráveis à recuperação.
- Ausência de fatores que impeçam a recuperação natural.

O Mestre determina se as condições do descanso permitem a recuperação da Exaustão.

Um Descanso Longo realizado em condições inadequadas pode recuperar outros recursos sem remover níveis de Exaustão.

A recuperação não pode reduzir a Exaustão abaixo do nível 0.

Regras específicas podem estabelecer outros métodos ou quantidades de recuperação.

As regras completas de Exaustão estão disponíveis no Capítulo 6.

### Frequência e Limitações

Uma criatura somente poderá concluir validamente um novo Descanso Longo após terem transcorrido pelo menos 24 horas desde a conclusão válida de seu Descanso Longo anterior.

#### Contabilização do Intervalo

O intervalo é contabilizado utilizando o tempo narrativo do RPG, independentemente do tempo transcorrido no mundo real.

A criatura poderá iniciar um novo Descanso Longo antes de completar o intervalo de 24 horas, desde que sua conclusão respeite esse intervalo e todos os demais requisitos do descanso.

Descansos incompletos, suspensos ou invalidados não reiniciam a contagem do intervalo.

A realização de Descansos Curtos também não altera essa contagem.

Caso a criatura não possua um Descanso Longo anterior registrado em seu histórico narrativo, não será necessário cumprir um intervalo prévio para concluir seu primeiro Descanso Longo.

#### Repouso Durante o Intervalo

A limitação de frequência dos Descansos Longos não impede que a criatura durma, medite ou permaneça em repouso durante o intervalo.

Esses períodos não concedem automaticamente os benefícios convencionais de um novo Descanso Longo.

A recuperação de recursos por características, habilidades, magias, eventos narrativos e demais efeitos específicos permanece independente dessa limitação, respeitando suas próprias regras.

#### Aplicação Individual

O intervalo entre as conclusões dos Descansos Longos é contabilizado individualmente para cada criatura.

Criaturas pertencentes ao mesmo grupo poderão possuir momentos diferentes de disponibilidade para concluir um novo Descanso Longo.

#### Independência dos Requisitos

A duração mínima do Descanso Longo, seus requisitos de sono e repouso e o intervalo entre suas conclusões são propriedades independentes.

Uma regra específica que modifique uma dessas propriedades não modifica automaticamente as demais.

#### Regras Específicas

Características raciais, habilidades, magias, Artefatos e demais regras específicas poderão estabelecer exceções à frequência convencional dos Descansos Longos.

O Mestre poderá estabelecer uma frequência diferente como regra personalizada da campanha.

### Interação entre Modalidades de Descanso

Uma criatura somente poderá realizar uma modalidade de descanso por vez.

Um mesmo período de repouso não poderá ser utilizado para concluir simultaneamente um Descanso Curto e um Descanso Longo.

A recuperação de habilidades normalmente recuperáveis por Descanso Curto ao concluir um Descanso Longo não representa a conclusão de um descanso adicional.

#### Conversão de Descanso Curto em Descanso Longo

Uma criatura poderá converter um Descanso Curto em andamento em um Descanso Longo, desde que:

- O Descanso Curto não tenha sido concluído.
- O Descanso Curto não tenha sido invalidado.
- Seus benefícios convencionais ainda não tenham sido recebidos.
- O período de repouso acumulado seja compatível com os requisitos do Descanso Longo.

O tempo de repouso válido anteriormente acumulado poderá ser aproveitado na nova modalidade.

A criatura deverá cumprir integralmente os requisitos restantes de duração, sono, atividades permitidas e frequência do Descanso Longo.

A conversão não concede automaticamente os benefícios do Descanso Curto.

#### Conversão de Descanso Longo em Descanso Curto

Uma criatura poderá converter um Descanso Longo em andamento em um Descanso Curto, desde que:

- O Descanso Longo não tenha sido concluído.
- O Descanso Longo não tenha sido invalidado.
- Seus benefícios convencionais ainda não tenham sido recebidos.
- A criatura tenha cumprido um período contínuo de repouso imediatamente anterior à conversão, suficiente para satisfazer a duração mínima e os demais requisitos do Descanso Curto.

Períodos de repouso separados por atividades incompatíveis com o Descanso Curto não poderão ser somados para cumprir seus requisitos.

Ao concluir o Descanso Curto resultante da conversão, a criatura recebe somente os benefícios correspondentes a essa modalidade.

#### Preservação das Interrupções

A conversão entre modalidades não permite recuperar o progresso de um descanso invalidado.

Interrupções anteriormente acumuladas não poderão ser eliminadas por conversões sucessivas entre modalidades.

O progresso aproveitado deverá respeitar as regras de interrupção e os demais requisitos da modalidade resultante.

A conversão não poderá ser utilizada para contornar as limitações de frequência dos descansos.

#### Descansos Concluídos

Após a conclusão válida de um descanso, seu período de repouso não poderá ser reutilizado para concluir outro descanso.

Caso a criatura deseje realizar um novo descanso, deverá iniciar uma nova contagem de tempo e cumprir integralmente seus respectivos requisitos.

#### Exemplos de Aplicação

Uma criatura que tenha realizado 30 minutos de atividades leves durante um Descanso Curto poderá convertê-lo em um Descanso Longo, aproveitando esse período como parte do tempo permitido para atividades leves.

Uma criatura que tenha realizado 3 horas contínuas de repouso durante um Descanso Longo poderá convertê-lo em um Descanso Curto e receber somente os benefícios dessa modalidade.

Uma criatura que tenha concluído um Descanso Curto de 1 hora deverá iniciar uma nova contagem de 8 horas caso deseje realizar um Descanso Longo, respeitando os demais requisitos convencionais.

#### Regras Específicas

Características raciais, habilidades, magias, Artefatos e demais regras específicas poderão estabelecer exceções às regras de interação e conversão entre modalidades de descanso.

---

## 26. Resumo das Fórmulas

Esta tabela reúne as fórmulas apresentadas neste apêndice.

| Mecânica | Fórmula |
|---|---|
| Iniciativa | 1d20 + Destreza |
| Ataque Corpo a Corpo | 1d20 + Força + BP (quando proficiente) |
| Ataque com Acuidade | 1d20 + (Força ou Destreza) + BP (quando proficiente) |
| Ataque à Distância | 1d20 + Destreza + BP (quando proficiente) |
| Ataque Mágico | 1d20 + Atributo Mágico + Bônus de Proficiência |
| Esquiva | 1d20 + Destreza + Bônus de Proficiência |
| Redução por Bloqueio | Constituição + bônus de escudos ou habilidades (mínimo 0) |
| Teste de Resistência | 1d20 + atributo indicado + BP (quando proficiente) |
| CD das Habilidades | 8 + Modificador do Atributo Principal + Bônus de Proficiência |
| Vantagem | Maior resultado de 2d20 |
| Desvantagem | Menor resultado de 2d20 |
| Acerto Crítico | Todos os dados de dano rolados duas vezes |
| Furtividade | 1d20 + Destreza + BP (quando proficiente) |
| Percepção Ativa | 1d20 + Sabedoria + BP (quando proficiente) |
| Percepção Passiva | 10 + Modificador Total de Percepção |
| Dano com Arma | Dados de dano + Modificador do atributo + Bônus fixos + Dados adicionais |
| Dano Mágico | Conforme a descrição da magia |
| Dano de Habilidade Especial | Conforme a descrição da habilidade |

---

## 27. Pontos de Vida Temporários

Os Pontos de Vida Temporários representam uma reserva adicional de proteção independente do Vigor atual e máximo.

### 27.1. Aplicação e Absorção

- Não representam cura.
- Não aumentam o Vigor atual ou máximo.
- São consumidos antes do Vigor.
- A absorção ocorre após a determinação do dano final.
- O dano excedente é aplicado ao Vigor.
- A reserva não pode assumir valores negativos.

### 27.2. Acúmulo e Substituição

- Cada criatura possui uma única reserva por padrão.
- Concessões independentes não são somadas automaticamente.
- A criatura escolhe entre manter sua reserva atual ou receber a nova concessão.
- A substituição descarta integralmente a reserva anterior.
- Reservas descartadas não retornam posteriormente.
- Manter a reserva atual não renova automaticamente sua duração.
- Modificações explicitamente autorizadas podem aumentar uma concessão ou reserva existente.

### 27.3. Duração e Encerramento

- A duração específica da fonte deve ser respeitada.
- Na ausência de duração específica, a reserva permanece até ser consumida ou até a conclusão do próximo Descanso Longo.
- O encerramento do combate não remove automaticamente a reserva.
- O Descanso Curto não remove automaticamente a reserva.
- O encerramento da fonte remove a reserva quando existir dependência.
- Reservas provenientes de fontes independentes preservam suas próprias regras de encerramento.

### 27.4. Interações

| Mecânica | Resultado |
|---|---|
| Cura convencional | Não recupera Pontos de Vida Temporários. |
| Vigor máximo | Não é aumentado pela reserva. |
| Concentração | Considera o dano final antes da absorção. |
| Morrendo | A concessão não estabiliza nem recupera Vigor. A absorção não impede fracassos provocados por dano final positivo. |
| Substituição | Descarta a reserva anterior. |
| Encerramento da reserva | Não reduz automaticamente o Vigor. |
| Morte instantânea | A absorção reduz o dano excedente utilizado para determinar a morte instantânea. |

### 27.5. Fórmulas de Absorção

Dano absorvido:

    Absorção = mínimo entre Dano Final e PV Temporários

Reserva restante:

    PV Temporários Restantes = PV Temporários - Absorção

Dano aplicado ao Vigor:

    Dano ao Vigor = Dano Final - Absorção

### 27.6. Exemplo

Uma criatura possui 45 pontos de Vigor e 15 Pontos de Vida Temporários.

Ela sofre 20 pontos de dano final.

| Recurso | Antes | Depois |
|---|---|---|
| Vigor | 45 | 40 |
| Pontos de Vida Temporários | 15 | 0 |

Caso esteja mantendo Concentração, o teste considera os 20 pontos de dano final.

As regras completas estão disponíveis no Capítulo 7, seção 19.

Regras específicas podem estabelecer exceções.

---

## 28. Morrendo e Testes de Sobrevivência

### 28.1. Aplicação

- A condição é aplicada quando o Vigor atinge 0.
- A criatura fica Inconsciente e Caída.
- As consequências de Inconsciente permanecem aplicáveis.
- Não existe limite fixo de três turnos.
- Não concede automaticamente Vulnerabilidade a tipos de dano.

### 28.2. Testes de Sobrevivência

O teste utiliza 1d20 puro e ocorre no início do turno da criatura não estabilizada durante o combate, respeitando as regras de sincronização temporal.

Fora de combate, os testes seguem a contabilização temporal individual da criatura.

| Resultado Natural | Consequência |
|---|---|
| 1 | Dois fracassos |
| 2 a 9 | Um fracasso |
| 10 a 19 | Um sucesso |
| 20 | Recupera 1 ponto de Vigor |

- Três sucessos estabilizam a criatura.
- Três fracassos provocam sua morte.
- Os resultados não precisam ser consecutivos.
- Não são acrescentados modificadores de atributos ou Bônus de Proficiência.

### 28.3. Estabilização por Medicina

**Teste:**

    1d20 + MOD INT + BP, quando aplicável

- Exige uma Ação.
- O alvo deve estar Morrendo e não estar estabilizado.
- Criaturas já estabilizadas não podem receber novas tentativas de estabilização convencional.
- Alcance de até 1,5 metro.
- Exige condições físicas para realizar a intervenção.
- O sucesso estabiliza a criatura.
- O fracasso não acrescenta automaticamente fracassos à criatura atendida.
- Não recupera Vigor.

| Ocorrência de Vigor 0 | CD |
|---|---|
| Primeira | 15 |
| Segunda | 20 |
| Terceira ou posterior | 25 |

O contador de ocorrências é reiniciado após a conclusão de um Descanso Longo.

### 28.4. Criatura Estabilizada

- Permanece com 0 de Vigor.
- Permanece Inconsciente.
- Deixa de realizar Testes de Sobrevivência.
- Seus sucessos e fracassos são zerados.
- Perde a estabilização ao sofrer dano final positivo.
- Recebe imediatamente os fracassos correspondentes ao dano recebido.

### 28.5. Dano Enquanto Morrendo

| Ocorrência | Consequência |
|---|---|
| Dano final igual a 0 | Nenhum fracasso |
| Dano final superior a 0 | Um fracasso |
| Dano final positivo proveniente de Acerto Crítico | Dois fracassos |

- Cada ocorrência independente é resolvida separadamente.
- Os dois fracassos do Acerto Crítico substituem o fracasso normal.
- A absorção por Pontos de Vida Temporários não impede esses fracassos.
- Três fracassos acumulados provocam a morte.

### 28.6. Recuperação

- Recuperar pelo menos 1 ponto de Vigor encerra Morrendo.
- A Inconsciência decorrente de Morrendo é encerrada.
- A criatura permanece Caída até restaurar sua postura.
- Condições provenientes de fontes independentes permanecem aplicáveis.
- Os sucessos e fracassos são zerados.
- O contador de ocorrências de Vigor 0 não é reiniciado pela cura.

### 28.7. Morte

- Três fracassos acumulados provocam a morte.
- A morte instantânea por dano massivo independe dos sucessos, fracassos e do estado de estabilização da criatura, conforme as regras da subseção 28.10.
- A cura convencional não recupera criaturas mortas.
- A estabilização médica não recupera criaturas mortas.
- Efeitos de ressurreição exigem autorização explícita.

As regras completas estão disponíveis no Capítulo 6, seção 1.

Regras específicas podem estabelecer exceções.

### 28.8. Recuperação Natural

- Uma criatura estabilizada recupera naturalmente 1 ponto de Vigor após 1d4 horas de repouso adequado.
- A rolagem é realizada uma única vez na transição do estado instável para o estado estabilizado.
- Cuidados médicos adicionais não renovam a estabilização nem alteram o resultado da rolagem.
- Uma criatura já estabilizada não pode realizar uma nova rolagem de recuperação natural, salvo mediante regra específica.
- O Mestre determina se as condições permitem a recuperação.
- A interrupção das condições adequadas de repouso suspende o progresso acumulado.
- O tempo transcorrido em condições inadequadas não é contabilizado.
- O progresso é preservado enquanto a criatura permanecer estabilizada.
- O retorno às condições adequadas permite retomar o progresso anteriormente acumulado.
- A interrupção do repouso não exige uma nova rolagem de recuperação natural.
- O transporte não interrompe automaticamente a recuperação natural, dependendo das condições determinadas pelo Mestre.
- A perda da estabilização descarta o progresso acumulado.
- Uma nova estabilização exige uma nova rolagem.
- Recuperar Vigor por outra fonte encerra o período de recuperação natural.
- A recuperação natural não equivale à conclusão de um descanso.
- Não recupera automaticamente outros recursos.
- Não reinicia o contador de ocorrências de Vigor 0.

### 28.9. Testes Fora de Combate

- Um Teste de Sobrevivência a cada seis segundos contabilizados.
- Cada criatura possui uma referência temporal individual.
- O primeiro período começa na entrada em Morrendo fora de combate.
- Outras criaturas podem intervir antes do próximo teste.
- A estabilização, recuperação de Vigor ou morte encerra a contagem temporal e elimina testes pendentes.

#### 28.9.1. Entrada em Combate

- Sucessos, fracassos e progresso temporal são preservados.
- Testes já exigíveis são resolvidos antes do início da iniciativa.
- O primeiro turno não concede automaticamente um teste adicional.
- Testes exigíveis durante o combate são resolvidos no início do turno da criatura.
- Criaturas que entram em Morrendo durante o combate realizam seu primeiro teste no início de seu próximo turno.
- Após o primeiro teste em combate, os testes posteriores seguem a frequência convencional de um teste por turno da criatura.

#### 28.9.2. Retorno à Exploração

- Cada Teste de Sobrevivência resolvido estabelece uma nova referência temporal individual, caso a criatura permaneça instável.
- A contabilização considera somente períodos ainda não contabilizados.
- Um período parcial com atuação efetiva posterior à última referência temporal contabiliza seis segundos.
- Sem atuação efetiva posterior à referência, nenhum período adicional é contabilizado.
- A resolução do próprio teste não constitui atuação efetiva posterior à referência.
- A resolução efetiva do restante de um turno pode constituir atuação efetiva, mesmo quando a criatura estiver impedida de agir.
- Testes exigíveis ainda não resolvidos devem ser realizados antes da continuação da exploração.
- A contabilização de um mesmo período não concede testes adicionais.
- Após a resolução de um teste exigível, uma nova contagem de seis segundos é iniciada caso a criatura permaneça instável.
- Caso não exista um teste exigível, a criatura deve completar o período restante.
- O progresso temporal anterior ainda não utilizado deve ser preservado.
- Períodos temporais e testes não podem ser contabilizados novamente.

#### 28.9.3. Perda da Estabilização

- Fora de combate, inicia uma nova contagem de seis segundos.
- Durante o combate, o próximo teste ocorre no início do próximo turno da criatura.
- Os fracassos provocados pelo dano são aplicados imediatamente.

#### 28.9.4. Transições Sucessivas

Transições sucessivas não reiniciam indevidamente o progresso temporal, não eliminam testes exigíveis, não repetem testes resolvidos e não reiniciam sucessos ou fracassos acumulados.

As regras completas estão disponíveis no Capítulo 6, subseção 1.11.

### 28.10. Morte Instantânea por Dano Massivo

Dano Excedente:

    Máximo entre 0 e:
    Dano Final - Dano Absorvido - Vigor Anterior

Morte Instantânea:

    Dano Excedente >= Vigor Máximo

- A absorção pelos Pontos de Vida Temporários reduz o dano excedente.
- A morte instantânea possui prioridade sobre Morrendo.
- Cada ocorrência independente de dano é verificada separadamente.
- A regra também se aplica a criaturas com 0 de Vigor.
- A morte instantânea não exige três fracassos.

### 28.11. Dano Inicial de Morrendo

- A ocorrência responsável por reduzir o Vigor a 0 não provoca automaticamente fracassos.
- Essa regra também se aplica a Acertos Críticos.
- A criatura inicia Morrendo com zero sucessos e zero fracassos.
- Ocorrências posteriores seguem as regras normais.
- A morte instantânea continua sendo verificada.

### 28.12. Aplicação a Criaturas

| Categoria | Comportamento Padrão |
|---|---|
| Personagens jogadores | Morrendo |
| NPCs aliados | Morrendo |
| NPCs importantes | Determinação do Mestre |
| Chefes | Determinação do Mestre |
| Inimigos comuns | Morte ao atingir 0 de Vigor |
| Criaturas com regras específicas | Conforme sua descrição |

O Mestre pode determinar a aplicação de Morrendo a outras criaturas.

Essa determinação não concede imunidade automática à morte instantânea.

As regras completas estão disponíveis no Capítulo 6, seção 1.

### 28.13. Nocaute por Dano Não Letal

- Uma ocorrência válida de dano não letal que reduza o Vigor positivo a 0 provoca Morrendo com estabilização imediata.
- A regra também se aplica às criaturas que normalmente morreriam ao atingir 0 de Vigor.
- A morte instantânea possui prioridade.
- A criatura permanece Inconsciente e Caída.
- A criatura não realiza Testes de Sobrevivência enquanto estabilizada.
- A recuperação natural exige 1d4 horas de repouso adequado.
- Dano posterior segue as regras gerais de Morrendo.
- A declaração não letal não estabiliza criaturas que já possuam 0 de Vigor.

As regras completas estão disponíveis no Capítulo 7, seção 21.

---

## 29. Dano Não Letal

### 29.1. Declaração

- Deve ocorrer antes da rolagem de ataque ou da resolução de um ataque que não exija essa rolagem.
- Não pode ser modificada retroativamente.
- Não constitui um tipo independente de dano.
- Não impõe automaticamente penalidades, Desvantagem ou redução de dano.
- Respeita as regras convencionais de ataques e dano.

### 29.2. Compatibilidade

| Tipo de Ataque | Permissão Padrão |
|---|---|
| Ataque desarmado | Permitido |
| Arma corpo a corpo contundente | Permitido |
| Arma corpo a corpo cortante | Permitido mediante uso controlado |
| Arma corpo a corpo perfurante | Permitido mediante uso controlado |
| Arma de fogo | Não permitido por padrão |
| Arco e besta | Não permitido por padrão |
| Explosões | Não permitido por padrão |
| Magias ofensivas | Conforme sua natureza |
| Dano periódico | Não permitido por padrão |
| Habilidades especificamente não letais | Permitido |

O Mestre determina a compatibilidade de ataques cuja natureza não permita classificação imediata.

As propriedades ofensivas de uma arma somente permanecem aplicáveis quando forem compatíveis com sua forma de utilização.

### 29.3. Resolução

| Situação | Consequência |
|---|---|
| Alvo permanece com Vigor positivo | Dano resolvido normalmente |
| Vigor positivo reduzido a 0 | Morrendo com estabilização imediata |
| Alvo já possui 0 de Vigor | Regras gerais de Morrendo |
| Dano excedente igual ou superior ao Vigor máximo | Morte instantânea |

A morte instantânea possui prioridade sobre o nocaute.

### 29.4. Nocaute

- Não constitui uma condição universal independente.
- O alvo permanece com 0 de Vigor.
- Fica Inconsciente e Caído.
- É imediatamente estabilizado.
- Não realiza Testes de Sobrevivência enquanto estabilizado.
- Inicia seu período de recuperação natural.
- Pode perder a estabilização ao sofrer dano final positivo.

As regras completas estão disponíveis no Capítulo 7, seção 21.

---

## 30. Captura e Rendição

### 30.1. Distinção

| Situação | Descrição |
|---|---|
| Nocauteada | Inconsciente e estabilizada |
| Capturada | Submetida a um meio adequado de contenção |
| Rendida | Interrompeu voluntariamente sua resistência |
| Restringida | Submetida à condição Restringido |

Essas situações podem coexistir.

### 30.2. Captura

- Exige um meio adequado de contenção.
- A contenção física convencional durante o combate exige uma Ação.
- A utilização da Ação não garante automaticamente o sucesso.
- A viabilidade depende da criatura, dos equipamentos e das circunstâncias.
- A captura não aplica automaticamente a condição Restringido.
- Os efeitos dependem do meio utilizado.
- A recuperação da consciência não remove automaticamente a contenção.

### 30.3. Fuga

- Respeita as regras do meio de contenção utilizado.
- Não possui uma Classe de Dificuldade universal.
- Custos, testes e requisitos dependem do meio utilizado.

### 30.4. Rendição

- Representa uma decisão narrativa.
- Não exige que a criatura atinja 0 de Vigor.
- Não reduz automaticamente o Vigor.
- Não aplica automaticamente condições universais.
- Não remove automaticamente armas ou equipamentos.
- Não impede mecanicamente que a criatura volte a agir.

A captura e a rendição não constituem condições universais independentes.

As regras completas estão disponíveis no Capítulo 7, seção 22.

---

## 31. Iluminação, Visibilidade e Percepção

### 31.1. Categorias de Iluminação

| Iluminação | Visão convencional | Visão no Escuro |
|---|---|---|
| Luz Plena | Normal | Normal |
| Penumbra | Desvantagem na Percepção visual | Normal |
| Escuridão | Percepção visual impossível | Desvantagem na Percepção visual |

Os benefícios da Visão no Escuro são aplicáveis somente dentro do alcance da característica.

Na Escuridão, a Visão no Escuro convencional permite enxergar apenas em tons de cinza.

### 31.2. Visibilidade e Ataques

- Não enxergar o alvo: desvantagem no ataque.
- Não ser enxergado pelo alvo: vantagem no ataque.
- Ambas as situações simultaneamente: aplicação das regras gerais de cancelamento de vantagem e desvantagem.
- Atacar uma localização incorreta: falha automática.
- Penumbra: não impõe desvantagem automática nos ataques.
- Conhecer a localização do alvo não equivale a enxergá-lo.
- Características que exijam expressamente enxergar o alvo não poderão ser utilizadas quando esse requisito não for cumprido.

### 31.3. Percepção Passiva

- Desvantagem na Percepção visual: penalidade de -5 na Percepção Passiva correspondente.
- Percepção visual impossível: não permite detectar visualmente o elemento observado.
- Outros sentidos: não sofrem penalidades automáticas decorrentes da iluminação.
- Vantagem e desvantagem simultâneas: aplicação das regras gerais de cancelamento.

### 31.4. Limitações Gerais

- A visibilidade é determinada individualmente para cada criatura.
- A Escuridão não aplica automaticamente a condição Cego.
- A Penumbra e a Escuridão não tornam uma criatura automaticamente escondida.
- A iluminação não concede automaticamente vantagem em testes de Furtividade.
- A Visão no Escuro não garante a capacidade de enxergar através de Escuridão Mágica.
- Regras específicas poderão modificar o funcionamento convencional dessas mecânicas.

### 31.5. Fontes de Iluminação

- Cada fonte luminosa possui alcance, formato de propagação, duração e requisitos próprios.
- Uma fonte poderá produzir Luz Plena, Penumbra ou ambas.
- O alcance adicional de Penumbra é medido a partir do limite da região de Luz Plena.
- Fontes luminosas sobrepostas não acumulam automaticamente seus alcances ou intensidades.
- Na sobreposição, prevalece a categoria de iluminação mais intensa disponível.
- Obstáculos poderão impedir total ou parcialmente a propagação da luz.
- Fontes luminosas poderão possuir formatos radiais, direcionais ou outros formatos específicos.
- A iluminação acompanha a posição e a orientação da fonte luminosa.
- A extinção de uma fonte encerra imediatamente a iluminação produzida por ela, salvo regra específica.
- A iluminação resultante deverá considerar as demais fontes luminosas e as características do ambiente.
- Capacidades visuais são aplicadas individualmente após a determinação da iluminação resultante.
- Fontes luminosas mágicas não dissipam automaticamente efeitos de Escuridão Mágica.
- Regras específicas poderão modificar o funcionamento convencional dessas mecânicas.

#### Exemplo de Alcance

| Distância de uma Tocha | Iluminação Produzida |
|---|---|
| Até 6 metros | Luz Plena |
| Acima de 6 até 12 metros | Penumbra |
| Acima de 12 metros | Nenhuma iluminação produzida pela fonte |

Neste exemplo, a tocha possui alcance de Luz Plena de 6 metros e alcance adicional de Penumbra de 6 metros.

### 31.6. Percepção por Diferentes Sentidos

- O Mestre determina quais sentidos são capazes de fornecer a informação procurada.
- Vantagens e desvantagens sensoriais são aplicadas somente aos testes nos quais os respectivos sentidos sejam relevantes.
- Vantagens e desvantagens relacionadas a sentidos diferentes não se anulam automaticamente.
- Quando múltiplos sentidos forem igualmente capazes de fornecer a mesma informação, utiliza-se o sentido mais favorável.
- A utilização de múltiplos sentidos não concede automaticamente testes adicionais para obter a mesma informação.
- Informações distintas ou complementares poderão exigir testes separados, conforme determinação do Mestre.
- Os jogadores poderão propor utilizações alternativas de seus sentidos, mediante justificativa coerente e autorização do Mestre.
- A existência de vantagem em determinado sentido não garante sua aplicabilidade ao teste.
- As informações obtidas deverão respeitar as capacidades e limitações do sentido utilizado.
- Perceber a presença ou localização de uma criatura por meios não visuais não equivale a enxergá-la.

#### 31.6.1. Percepção Passiva Sensorial

- Vantagem aplicável ao sentido utilizado: +5 na Percepção Passiva correspondente.
- Desvantagem aplicável ao sentido utilizado: -5 na Percepção Passiva correspondente.
- Vantagem e desvantagem aplicáveis ao mesmo teste: utilização das regras gerais de cancelamento.
- Múltiplos sentidos igualmente aplicáveis: utiliza-se o valor mais favorável.
- Os valores de Percepção Passiva de diferentes sentidos não são somados.
- Sentidos incapazes de fornecer a informação procurada não são considerados.

#### 31.6.2. Criatividade e Regras Específicas

O Mestre poderá autorizar soluções sensoriais alternativas propostas pelos jogadores, desde que respeitem a coerência narrativa, as capacidades do personagem e as características do ambiente.

Características específicas poderão modificar as regras convencionais de percepção sensorial.

### 31.7. Capacidades Sensoriais Especiais

- Respeitam seus próprios alcances, requisitos e limitações.
- Poderão substituir a visão convencional quando suas descrições estabelecerem expressamente essa possibilidade.
- Não permitem automaticamente obter informações exclusivamente visuais.
- Não revelam automaticamente criaturas escondidas.
- Não concedem automaticamente os benefícios de outras capacidades sensoriais.

#### 31.7.1. Ecolocalização dos Bestiais Marinhos

| Propriedade | Funcionamento |
|---|---|
| Alcance | 18 metros |
| Ambiente | Aquático |
| Funcionamento convencional | Passivo |
| Consumo de Mana | Nenhum |
| Dependência de iluminação | Nenhuma |
| Dependência da audição | Sim |
| Substituição da visão em combate | Sim, dentro de suas limitações |
| Detecção de criaturas Invisíveis | Possível |
| Detecção de criaturas escondidas | Regras convencionais de Percepção e Furtividade |
| Distinção de cores | Não |
| Propagação através de obstáculos | Depende da possibilidade de propagação dos sinais |

A Ecolocalização não concede automaticamente vantagem em testes de Percepção nem permite ignorar cobertura.

Impedimentos à emissão, propagação ou recepção dos sinais suspendem sua utilização.

A condição Surdo suspende a Ecolocalização dos Bestiais Marinhos enquanto permanecer ativa.

Quando a condição terminar, a característica voltará a funcionar automaticamente, desde que seus demais requisitos sejam cumpridos.

Regras específicas poderão permitir a utilização de capacidades de Ecolocalização independentes da audição.

As regras completas da Ecolocalização estão disponíveis no Capítulo 2, na seção Bestial Marinho.

As regras completas estão disponíveis no Capítulo 7, seção 23, e no Capítulo 2, na seção Características Raciais Compartilhadas.

---

## 32. Quedas e Aterrissagem

### 32.1. Altura Real e Altura Efetiva

| Tipo de Altura | Definição |
| --- | --- |
| Altura Real | Distância vertical total efetivamente percorrida durante a descida |
| Altura Controlada | Soma dos trechos controlados excluídos da contabilização do dano de queda |
| Altura Descontrolada | Soma dos trechos percorridos em queda descontrolada |
| Altura Efetiva | Altura descontrolada após a aplicação dos modificadores de altura |

**Altura Descontrolada = Altura Real − Altura Controlada**

Quando existirem apenas modificadores de redução de altura:

**Altura Efetiva = máximo entre 0 e (Altura Descontrolada − Reduções de Altura Aplicáveis)**

- Na ausência de trechos controlados, a altura descontrolada será igual à altura real.
- Na ausência de modificadores adicionais, a altura efetiva será igual à altura descontrolada.
- A altura efetiva nunca poderá ser inferior a zero.
- As reduções de altura respeitam as regras de interação entre proteções contra quedas.
- Os modificadores da altura efetiva não alteram automaticamente a distância realmente percorrida.

As regras completas estão disponíveis no Capítulo 7, na subseção 24.1.

### 32.2. Dano de Queda

- 1d6 de dano Contundente para cada 3 metros completos de altura efetiva.
- Limite convencional de 20d6 por queda.
- Frações inferiores a 3 metros não concedem dados adicionais.
- Altura efetiva inferior a 3 metros não causa dano de queda convencional.
- Não exige jogada de ataque.
- Não possui acerto crítico convencional.
- Não acrescenta automaticamente modificadores de atributo ou Bônus de Proficiência.

**Quantidade de Dados = mínimo entre 20 e o resultado de (Altura Efetiva ÷ 3), arredondado para baixo**

| Altura Efetiva | Dano |
|---|---|
| Inferior a 3 metros | Nenhum |
| 3 metros | 1d6 |
| 6 metros | 2d6 |
| 9 metros | 3d6 |
| 12 metros | 4d6 |
| 18 metros | 6d6 |
| 30 metros | 10d6 |
| 45 metros | 15d6 |
| 60 metros ou mais | 20d6 |

### 32.3. Ordem de Resolução

1. Verificar efeitos capazes de impedir, interromper ou controlar a descida.
2. Determinar a altura real, a altura controlada e a altura descontrolada.
3. Aplicar os modificadores de altura sobre a altura descontrolada.
4. Determinar a altura efetiva.
5. Verificar a anulação condicional do dano.
6. Calcular a quantidade de dados, caso o dano não tenha sido anulado.
7. Realizar a rolagem de dano, quando necessária.
8. Aplicar modificadores conforme a ordem geral de resolução de dano.
9. Aplicar o dano final e suas consequências.
10. Resolver a aterrissagem.

Quando o dano de queda for previamente anulado, as etapas de cálculo, rolagem, modificação e aplicação do dano de queda serão dispensadas.

Alturas efetivas inferiores a 3 metros não exigem rolagem de dano de queda convencional.

A ausência de dano não dispensa a resolução da aterrissagem quando esta ocorrer.

As regras completas de resolução das quedas estão disponíveis no Capítulo 7, seção 24.4.

### 32.4. Aterrissagem

- Dano final de queda superior a zero: aplica convencionalmente a condição Caído.
- Dano final de queda igual a zero: não aplica automaticamente Caído.
- A absorção por Pontos de Vida Temporários não impede automaticamente Caído.
- A ausência de dano não remove condições Caído provenientes de outras fontes.
- Características específicas poderão modificar as consequências da aterrissagem.

### 32.5. Interação com Outras Mecânicas

O dano de queda respeita as regras gerais de redução de dano, resistência, vulnerabilidade, imunidade, Pontos de Vida Temporários, Concentração, Morrendo e Morte Instantânea por Dano Massivo.

O dano convencional de queda é do tipo Contundente, mas não constitui um ataque.

Resistências, Vulnerabilidades e Imunidades a dano Contundente são aplicáveis às quedas, desde que suas descrições não estabeleçam restrições incompatíveis com a origem desse dano.

Proteções restritas ao dano proveniente de ataques não são aplicáveis ao dano convencional de queda.

O limite de 20d6 corresponde ao dano base de queda, antes da aplicação dos modificadores de dano.

Danos independentes provenientes de superfícies perigosas ou outros efeitos não são automaticamente reduzidos por características de proteção contra quedas.

### 32.6. Saltar com Destreza

Bestiais Felinos e Meio-Bestiais da linhagem Felina poderão reduzir em 6 metros a altura efetiva da queda, desde que cumpram os requisitos da característica.

**Altura Efetiva = máximo entre 0 e (Altura Real - 6 metros)**

A característica não modifica a distância realmente percorrida durante a queda.

### 32.7. Regras Específicas

Características específicas poderão impedir quedas, modificar sua altura efetiva, reduzir seus danos ou alterar as consequências da aterrissagem.

As regras completas estão disponíveis no Capítulo 7, seção 24.

### 32.8. Interação entre Proteções contra Quedas

Proteções de naturezas distintas poderão funcionar conjuntamente, desde que seus requisitos individuais sejam cumpridos.

#### 32.8.1. Categorias e Ordem de Aplicação

As proteções contra quedas são classificadas nas seguintes categorias:

- **Prevenção ou Interrupção da Queda:** impede ou interrompe a ocorrência da queda.
- **Controle da Descida:** exclui os trechos percorridos em descida controlada da contabilização da altura utilizada para determinar o dano de queda.
- **Redução da Altura Efetiva:** modifica a altura considerada para o cálculo do dano.
- **Anulação Condicional do Dano:** impede o dano de queda quando seus requisitos forem cumpridos.
- **Redução do Dano Recebido:** modifica o dano durante sua resolução.

Cada proteção deverá ser aplicada na etapa correspondente da sequência estabelecida na seção 32.3.

A redução da altura efetiva deverá ocorrer antes da verificação da anulação condicional do dano.

Os requisitos, custos e limitações individuais das proteções permanecem aplicáveis.

#### 32.8.2. Acúmulo de Proteções

- Proteções de naturezas distintas poderão funcionar conjuntamente.
- Proteções equivalentes respeitam as regras gerais de acúmulo de efeitos.
- Reduções equivalentes da altura efetiva não são somadas automaticamente.
- Entre reduções equivalentes não cumulativas, aplica-se a mais favorável entre aquelas cujos requisitos sejam cumpridos.
- Os requisitos, custos e limitações individuais de cada proteção permanecem aplicáveis.

#### 32.8.3. Anulação Condicional do Dano

Proteções que anulem o dano de quedas até determinada altura consideram a altura efetiva, salvo quando especificarem expressamente a altura real.

Caso o limite seja ultrapassado, a proteção não será aplicada.

O limite de anulação não constitui uma redução adicional da altura efetiva.

#### 32.8.4. Combinação entre Bestial Felino e Ladino

- Saltar com Destreza: reduz a altura efetiva em 6 metros.
- Proteção do Ladino: anula o dano quando a altura efetiva for igual ou inferior a 6 metros.
- Ambas as características poderão funcionar conjuntamente.

| Altura Real | Altura Efetiva | Dano Base Resultante |
|---|---|---|
| 6 metros | 0 metros | Nenhum |
| 9 metros | 3 metros | Nenhum |
| 12 metros | 6 metros | Nenhum |
| 15 metros | 9 metros | 3d6 |
| 18 metros | 12 metros | 4d6 |
| 30 metros | 24 metros | 8d6 |

Os exemplos pressupõem que o personagem cumpra os requisitos de ambas as características.

A combinação não concede uma redução de 12 metros à altura efetiva.

As regras completas estão disponíveis no Capítulo 7, seção 24.10.

### 32.9. Planagem e Controle da Descida

A planagem permite controlar a descida de uma criatura, respeitando os requisitos da característica que possibilita sua utilização.

- Não equivale automaticamente ao voo convencional.
- Não permite ganhar altitude por conta própria ou permanecer suspenso no ar.
- Trechos percorridos em planagem controlada não são contabilizados para determinar o dano de queda.
- Trechos de queda descontrolada pertencentes ao mesmo evento são contabilizados conjuntamente.
- A retomada da planagem não elimina alturas de queda descontrolada anteriormente acumuladas.
- Outras proteções contra quedas poderão ser aplicadas posteriormente.
- O deslocamento horizontal voluntário permanece sujeito às regras de Ataques de Oportunidade.
- Colisões e superfícies perigosas produzem suas consequências independentemente da proteção contra quedas.

#### 32.9.1. Voo Leve dos Bestiais Avianos

| Propriedade | Regra |
| --- | --- |
| Tipo | Característica passiva |
| Proporção | Até 5 metros horizontais para cada 3 metros de descida |
| Custo de ação | Nenhum |
| Custo de Mana | Nenhum |
| Consumo de deslocamento convencional | Não |
| Requisitos | Consciência, ausência de Incapacitado, liberdade física e espaço suficiente |
| Dano durante planagem controlada | Nenhum |
| Dano durante queda descontrolada | Conforme as regras universais de queda |

**Distância Horizontal Máxima = Altura Percorrida em Planagem × 5 ÷ 3**

A proporção é contínua e o deslocamento concedido não poderá ser acumulado para utilização posterior.

A aterrissagem controlada não aplica automaticamente a condição Caído, respeitando as regras gerais de resolução de quedas.

As regras completas estão disponíveis no Capítulo 2, na característica Voo Leve, e no Capítulo 7, na seção 24.11.

---

## Observações de Documentação

- Este apêndice possui finalidade de consulta rápida.
- Seu conteúdo deve permanecer atualizado conforme as regras estabelecidas nos capítulos principais.
- As fórmulas que utilizam atributos referem-se aos seus respectivos modificadores, salvo indicação contrária.
- Em caso de divergência, devem ser consultadas as regras completas dos capítulos correspondentes.
- Regras específicas de habilidades, magias, equipamentos e outros efeitos prevalecem sobre as regras gerais.

---

## Navegação

- [Índice Geral](../../INDICE.md)
- [Capítulo 1 — Criação de Personagens](../01_CRIACAO_DE_PERSONAGENS.md)
- [Capítulo 3 — Classes](../03_CLASSES.md)
- [Capítulo 5 — Magia](../05_MAGIA.md)
- [Capítulo 6 — Efeitos e Condições Universais](../06_EFEITOS_E_CONDICOES_UNIVERSAIS.md)
- [Capítulo 7 — Combate](../07_COMBATE.md)
- [Capítulo 8 — Equipamentos e Riqueza](../08_EQUIPAMENTOS_E_RIQUEZA.md)
- [Apêndice B — Referência Rápida de Condições](B_REFERENCIA_RAPIDA_DE_CONDICOES.md)
