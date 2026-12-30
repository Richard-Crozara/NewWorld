-- New World RPG | Migração 001 - padronização do banco em português
-- Executar o arquivo inteiro em new_world_refatoracao, no Query Tool do pgAdmin.
-- Requer a estrutura original exportada do PostgreSQL 18 e backup completo.
-- Não executar no banco original. Não remove tabelas, colunas ou registros.
BEGIN;
SET LOCAL lock_timeout = '10s';

DO $$
BEGIN
    IF current_database() <> 'new_world_refatoracao' THEN
        RAISE EXCEPTION 'Banco incorreto: execute somente em new_world_refatoracao.';
    END IF;
    IF (SELECT count(*) FROM information_schema.tables
        WHERE table_schema = 'public' AND table_type = 'BASE TABLE') <> 14 THEN
        RAISE EXCEPTION 'Estrutura inesperada: esperadas 14 tabelas publicas.';
    END IF;
END $$;

-- Impede alterações concorrentes enquanto a migração é executada.
LOCK TABLE
    public.background_language_choices,
    public.background_skills,
    public.backgrounds,
    public.campaign_members,
    public.campaigns,
    public.character_attributes,
    public.character_resources,
    public.character_saving_throws,
    public.character_weapons,
    public.characters,
    public.languages,
    public.skills,
    public.users,
    public.weapon_attacks
IN ACCESS EXCLUSIVE MODE;

-- Recuperação de fichas antigas (idempotente: apenas registros ausentes).
-- O personagem Nagisa teste já foi recuperado na cópia; este trecho
-- torna a correção reproduzível em futuras cópias do banco.

INSERT INTO public.character_attributes (
    character_id, strength, dexterity, constitution, intelligence, wisdom, charisma
)
SELECT c.id, c.strength, c.dexterity, c.constitution, c.intelligence, c.wisdom, c.charisma
FROM public.characters c
WHERE NOT EXISTS (
    SELECT 1 FROM public.character_attributes existente WHERE existente.character_id = c.id
);

INSERT INTO public.character_resources (
    character_id, current_hp, max_hp, current_mana, max_mana, armor_class, proficiency_bonus, initiative_bonus, passive_perception
)
SELECT c.id, c.current_hp, c.max_hp, c.current_mana, c.max_mana, c.armor_class, c.proficiency_bonus, c.initiative_bonus, c.passive_perception
FROM public.characters c
WHERE NOT EXISTS (
    SELECT 1 FROM public.character_resources existente WHERE existente.character_id = c.id
);

INSERT INTO public.character_saving_throws (
    character_id, strength_proficient, dexterity_proficient, constitution_proficient, intelligence_proficient, wisdom_proficient, charisma_proficient
)
SELECT a.character_id, a.strength_proficient, a.dexterity_proficient, a.constitution_proficient, a.intelligence_proficient, a.wisdom_proficient, a.charisma_proficient
FROM public.character_attributes a
WHERE NOT EXISTS (
    SELECT 1 FROM public.character_saving_throws existente WHERE existente.character_id = a.character_id
);

-- Marca os totais depois da recuperação e antes dos renomes.
CREATE TEMP TABLE controle_migracao_new_world (
    tabela text PRIMARY KEY,
    quantidade bigint NOT NULL
) ON COMMIT DROP;
INSERT INTO controle_migracao_new_world (tabela, quantidade)
SELECT 'escolhas_idiomas_antecedentes', count(*) FROM public.background_language_choices
UNION ALL
SELECT 'pericias_antecedentes', count(*) FROM public.background_skills
UNION ALL
SELECT 'antecedentes', count(*) FROM public.backgrounds
UNION ALL
SELECT 'participantes_campanhas', count(*) FROM public.campaign_members
UNION ALL
SELECT 'campanhas', count(*) FROM public.campaigns
UNION ALL
SELECT 'atributos_personagens', count(*) FROM public.character_attributes
UNION ALL
SELECT 'recursos_personagens', count(*) FROM public.character_resources
UNION ALL
SELECT 'salvaguardas_personagens', count(*) FROM public.character_saving_throws
UNION ALL
SELECT 'armas_personagens', count(*) FROM public.character_weapons
UNION ALL
SELECT 'personagens', count(*) FROM public.characters
UNION ALL
SELECT 'idiomas', count(*) FROM public.languages
UNION ALL
SELECT 'pericias', count(*) FROM public.skills
UNION ALL
SELECT 'usuarios', count(*) FROM public.users
UNION ALL
SELECT 'ataques_armas', count(*) FROM public.weapon_attacks;

-- A restrição antiga aceita apenas MASTER/PLAYER; será substituída
-- por outra equivalente, com os valores traduzidos, nesta transação.
ALTER TABLE public.campaign_members
    DROP CONSTRAINT campaign_members_role_check;

-- Renomear tabelas, sem recriar objetos.

ALTER TABLE public.background_language_choices RENAME TO escolhas_idiomas_antecedentes;
ALTER TABLE public.background_skills RENAME TO pericias_antecedentes;
ALTER TABLE public.backgrounds RENAME TO antecedentes;
ALTER TABLE public.campaign_members RENAME TO participantes_campanhas;
ALTER TABLE public.campaigns RENAME TO campanhas;
ALTER TABLE public.character_attributes RENAME TO atributos_personagens;
ALTER TABLE public.character_resources RENAME TO recursos_personagens;
ALTER TABLE public.character_saving_throws RENAME TO salvaguardas_personagens;
ALTER TABLE public.character_weapons RENAME TO armas_personagens;
ALTER TABLE public.characters RENAME TO personagens;
ALTER TABLE public.languages RENAME TO idiomas;
ALTER TABLE public.skills RENAME TO pericias;
ALTER TABLE public.users RENAME TO usuarios;
ALTER TABLE public.weapon_attacks RENAME TO ataques_armas;

-- Renomear colunas. Campos duplicados de fichas continuam preservados.

-- escolhas_idiomas_antecedentes
ALTER TABLE public.escolhas_idiomas_antecedentes RENAME COLUMN background_id TO antecedente_id;
ALTER TABLE public.escolhas_idiomas_antecedentes RENAME COLUMN quantity TO quantidade;

-- pericias_antecedentes
ALTER TABLE public.pericias_antecedentes RENAME COLUMN background_id TO antecedente_id;
ALTER TABLE public.pericias_antecedentes RENAME COLUMN skill_id TO pericia_id;

-- antecedentes
ALTER TABLE public.antecedentes RENAME COLUMN name TO nome;
ALTER TABLE public.antecedentes RENAME COLUMN description TO descricao;

-- participantes_campanhas
ALTER TABLE public.participantes_campanhas RENAME COLUMN campaign_id TO campanha_id;
ALTER TABLE public.participantes_campanhas RENAME COLUMN user_id TO usuario_id;
ALTER TABLE public.participantes_campanhas RENAME COLUMN role TO papel;
ALTER TABLE public.participantes_campanhas RENAME COLUMN joined_at TO ingressou_em;

-- campanhas
ALTER TABLE public.campanhas RENAME COLUMN name TO nome;
ALTER TABLE public.campanhas RENAME COLUMN description TO descricao;
ALTER TABLE public.campanhas RENAME COLUMN invite_code TO codigo_convite;
ALTER TABLE public.campanhas RENAME COLUMN created_at TO criado_em;

-- atributos_personagens
ALTER TABLE public.atributos_personagens RENAME COLUMN character_id TO personagem_id;
ALTER TABLE public.atributos_personagens RENAME COLUMN strength TO forca;
ALTER TABLE public.atributos_personagens RENAME COLUMN dexterity TO destreza;
ALTER TABLE public.atributos_personagens RENAME COLUMN constitution TO constituicao;
ALTER TABLE public.atributos_personagens RENAME COLUMN intelligence TO inteligencia;
ALTER TABLE public.atributos_personagens RENAME COLUMN wisdom TO sabedoria;
ALTER TABLE public.atributos_personagens RENAME COLUMN charisma TO carisma;
ALTER TABLE public.atributos_personagens RENAME COLUMN strength_proficient TO forca_proficiente;
ALTER TABLE public.atributos_personagens RENAME COLUMN dexterity_proficient TO destreza_proficiente;
ALTER TABLE public.atributos_personagens RENAME COLUMN constitution_proficient TO constituicao_proficiente;
ALTER TABLE public.atributos_personagens RENAME COLUMN intelligence_proficient TO inteligencia_proficiente;
ALTER TABLE public.atributos_personagens RENAME COLUMN wisdom_proficient TO sabedoria_proficiente;
ALTER TABLE public.atributos_personagens RENAME COLUMN charisma_proficient TO carisma_proficiente;

-- recursos_personagens
ALTER TABLE public.recursos_personagens RENAME COLUMN character_id TO personagem_id;
ALTER TABLE public.recursos_personagens RENAME COLUMN current_hp TO vigor_atual;
ALTER TABLE public.recursos_personagens RENAME COLUMN max_hp TO vigor_maximo;
ALTER TABLE public.recursos_personagens RENAME COLUMN current_mana TO mana_atual;
ALTER TABLE public.recursos_personagens RENAME COLUMN max_mana TO mana_maxima;
ALTER TABLE public.recursos_personagens RENAME COLUMN armor_class TO classe_armadura;
ALTER TABLE public.recursos_personagens RENAME COLUMN proficiency_bonus TO bonus_proficiencia;
ALTER TABLE public.recursos_personagens RENAME COLUMN initiative_bonus TO bonus_iniciativa;
ALTER TABLE public.recursos_personagens RENAME COLUMN passive_perception TO percepcao_passiva;

-- salvaguardas_personagens
ALTER TABLE public.salvaguardas_personagens RENAME COLUMN character_id TO personagem_id;
ALTER TABLE public.salvaguardas_personagens RENAME COLUMN strength_proficient TO forca_proficiente;
ALTER TABLE public.salvaguardas_personagens RENAME COLUMN dexterity_proficient TO destreza_proficiente;
ALTER TABLE public.salvaguardas_personagens RENAME COLUMN constitution_proficient TO constituicao_proficiente;
ALTER TABLE public.salvaguardas_personagens RENAME COLUMN intelligence_proficient TO inteligencia_proficiente;
ALTER TABLE public.salvaguardas_personagens RENAME COLUMN wisdom_proficient TO sabedoria_proficiente;
ALTER TABLE public.salvaguardas_personagens RENAME COLUMN charisma_proficient TO carisma_proficiente;

-- armas_personagens
ALTER TABLE public.armas_personagens RENAME COLUMN character_id TO personagem_id;
ALTER TABLE public.armas_personagens RENAME COLUMN name TO nome;
ALTER TABLE public.armas_personagens RENAME COLUMN created_at TO criado_em;
ALTER TABLE public.armas_personagens RENAME COLUMN description TO descricao;

-- personagens
ALTER TABLE public.personagens RENAME COLUMN user_id TO usuario_id;
ALTER TABLE public.personagens RENAME COLUMN name TO nome;
ALTER TABLE public.personagens RENAME COLUMN created_at TO criado_em;
ALTER TABLE public.personagens RENAME COLUMN updated_at TO atualizado_em;
ALTER TABLE public.personagens RENAME COLUMN character_class TO classe;
ALTER TABLE public.personagens RENAME COLUMN background TO antecedente;
ALTER TABLE public.personagens RENAME COLUMN level TO nivel;
ALTER TABLE public.personagens RENAME COLUMN experience TO experiencia;
ALTER TABLE public.personagens RENAME COLUMN description TO descricao;
ALTER TABLE public.personagens RENAME COLUMN image_url TO url_imagem;
ALTER TABLE public.personagens RENAME COLUMN strength TO forca;
ALTER TABLE public.personagens RENAME COLUMN dexterity TO destreza;
ALTER TABLE public.personagens RENAME COLUMN constitution TO constituicao;
ALTER TABLE public.personagens RENAME COLUMN intelligence TO inteligencia;
ALTER TABLE public.personagens RENAME COLUMN wisdom TO sabedoria;
ALTER TABLE public.personagens RENAME COLUMN charisma TO carisma;
ALTER TABLE public.personagens RENAME COLUMN current_hp TO vigor_atual;
ALTER TABLE public.personagens RENAME COLUMN max_hp TO vigor_maximo;
ALTER TABLE public.personagens RENAME COLUMN current_mana TO mana_atual;
ALTER TABLE public.personagens RENAME COLUMN max_mana TO mana_maxima;
ALTER TABLE public.personagens RENAME COLUMN armor_class TO classe_armadura;
ALTER TABLE public.personagens RENAME COLUMN proficiency_bonus TO bonus_proficiencia;
ALTER TABLE public.personagens RENAME COLUMN initiative_bonus TO bonus_iniciativa;
ALTER TABLE public.personagens RENAME COLUMN passive_perception TO percepcao_passiva;

-- idiomas
ALTER TABLE public.idiomas RENAME COLUMN name TO nome;
ALTER TABLE public.idiomas RENAME COLUMN category TO categoria;
ALTER TABLE public.idiomas RENAME COLUMN spoken_by TO falado_por;
ALTER TABLE public.idiomas RENAME COLUMN alphabet TO alfabeto;

-- pericias
ALTER TABLE public.pericias RENAME COLUMN name TO nome;
ALTER TABLE public.pericias RENAME COLUMN attribute_rule TO regra_atributo;

-- usuarios
ALTER TABLE public.usuarios RENAME COLUMN username TO nome_usuario;
ALTER TABLE public.usuarios RENAME COLUMN password TO senha_hash;
ALTER TABLE public.usuarios RENAME COLUMN created_at TO criado_em;

-- ataques_armas
ALTER TABLE public.ataques_armas RENAME COLUMN weapon_id TO arma_id;
ALTER TABLE public.ataques_armas RENAME COLUMN name TO nome;
ALTER TABLE public.ataques_armas RENAME COLUMN attack_type TO tipo_ataque;
ALTER TABLE public.ataques_armas RENAME COLUMN attribute_rule TO regra_atributo;
ALTER TABLE public.ataques_armas RENAME COLUMN damage_dice_count TO quantidade_dados;
ALTER TABLE public.ataques_armas RENAME COLUMN damage_dice_sides TO faces_dados;
ALTER TABLE public.ataques_armas RENAME COLUMN damage_type TO tipo_dano;
ALTER TABLE public.ataques_armas RENAME COLUMN is_proficient TO possui_proficiencia;
ALTER TABLE public.ataques_armas RENAME COLUMN description TO descricao;
ALTER TABLE public.ataques_armas RENAME COLUMN range_value TO alcance;
ALTER TABLE public.ataques_armas RENAME COLUMN damage_bonus TO bonus_dano;
ALTER TABLE public.ataques_armas RENAME COLUMN uses_attribute_for_damage TO usa_atributo_no_dano;

-- Renomear sequências sem reiniciá-las; o vínculo por OID permanece.
ALTER SEQUENCE public.backgrounds_id_seq RENAME TO antecedentes_id_seq;
ALTER SEQUENCE public.campaigns_id_seq RENAME TO campanhas_id_seq;
ALTER SEQUENCE public.character_attributes_id_seq RENAME TO atributos_personagens_id_seq;
ALTER SEQUENCE public.character_resources_id_seq RENAME TO recursos_personagens_id_seq;
ALTER SEQUENCE public.character_weapons_id_seq RENAME TO armas_personagens_id_seq;
ALTER SEQUENCE public.characters_id_seq RENAME TO personagens_id_seq;
ALTER SEQUENCE public.languages_id_seq RENAME TO idiomas_id_seq;
ALTER SEQUENCE public.skills_id_seq RENAME TO pericias_id_seq;
ALTER SEQUENCE public.users_id_seq RENAME TO usuarios_id_seq;
ALTER SEQUENCE public.weapon_attacks_id_seq RENAME TO ataques_armas_id_seq;

-- Renomear restrições e seus índices associados (PK e UNIQUE).
ALTER TABLE public.escolhas_idiomas_antecedentes RENAME CONSTRAINT background_language_choices_pkey TO escolhas_idiomas_antecedentes_pk;
ALTER TABLE public.pericias_antecedentes RENAME CONSTRAINT background_skills_pkey TO pericias_antecedentes_pk;
ALTER TABLE public.antecedentes RENAME CONSTRAINT backgrounds_pkey TO antecedentes_pk;
ALTER TABLE public.participantes_campanhas RENAME CONSTRAINT campaign_members_pkey TO participantes_campanhas_pk;
ALTER TABLE public.campanhas RENAME CONSTRAINT campaigns_invite_code_key TO campanhas_codigo_convite_unico;
ALTER TABLE public.campanhas RENAME CONSTRAINT campaigns_pkey TO campanhas_pk;
ALTER TABLE public.atributos_personagens RENAME CONSTRAINT character_attributes_character_id_key TO atributos_personagens_personagem_id_unico;
ALTER TABLE public.atributos_personagens RENAME CONSTRAINT character_attributes_pkey TO atributos_personagens_pk;
ALTER TABLE public.recursos_personagens RENAME CONSTRAINT character_resources_character_id_key TO recursos_personagens_personagem_id_unico;
ALTER TABLE public.recursos_personagens RENAME CONSTRAINT character_resources_pkey TO recursos_personagens_pk;
ALTER TABLE public.salvaguardas_personagens RENAME CONSTRAINT character_saving_throws_pkey TO salvaguardas_personagens_pk;
ALTER TABLE public.armas_personagens RENAME CONSTRAINT character_weapons_pkey TO armas_personagens_pk;
ALTER TABLE public.personagens RENAME CONSTRAINT characters_pkey TO personagens_pk;
ALTER TABLE public.idiomas RENAME CONSTRAINT languages_pkey TO idiomas_pk;
ALTER TABLE public.pericias RENAME CONSTRAINT skills_pkey TO pericias_pk;
ALTER TABLE public.usuarios RENAME CONSTRAINT users_email_key TO usuarios_email_unico;
ALTER TABLE public.usuarios RENAME CONSTRAINT users_pkey TO usuarios_pk;
ALTER TABLE public.usuarios RENAME CONSTRAINT users_username_key TO usuarios_nome_usuario_unico;
ALTER TABLE public.ataques_armas RENAME CONSTRAINT weapon_attacks_pkey TO ataques_armas_pk;
ALTER TABLE public.escolhas_idiomas_antecedentes RENAME CONSTRAINT background_language_choices_background_id_fkey TO escolhas_idiomas_antecedentes_antecedente_id_fk;
ALTER TABLE public.pericias_antecedentes RENAME CONSTRAINT background_skills_background_id_fkey TO pericias_antecedentes_antecedente_id_fk;
ALTER TABLE public.pericias_antecedentes RENAME CONSTRAINT background_skills_skill_id_fkey TO pericias_antecedentes_pericia_id_fk;
ALTER TABLE public.participantes_campanhas RENAME CONSTRAINT campaign_members_campaign_id_fkey TO participantes_campanhas_campanha_id_fk;
ALTER TABLE public.participantes_campanhas RENAME CONSTRAINT campaign_members_user_id_fkey TO participantes_campanhas_usuario_id_fk;
ALTER TABLE public.salvaguardas_personagens RENAME CONSTRAINT character_saving_throws_character_id_fkey TO salvaguardas_personagens_personagem_id_fk;
ALTER TABLE public.armas_personagens RENAME CONSTRAINT character_weapons_character_id_fkey TO armas_personagens_personagem_id_fk;
ALTER TABLE public.personagens RENAME CONSTRAINT characters_user_id_fkey TO personagens_usuario_id_fk;
ALTER TABLE public.atributos_personagens RENAME CONSTRAINT fk_character_attributes_character TO atributos_personagens_personagem_id_fk;
ALTER TABLE public.recursos_personagens RENAME CONSTRAINT fk_character_resources_character TO recursos_personagens_personagem_id_fk;
ALTER TABLE public.ataques_armas RENAME CONSTRAINT fk_weapon_attacks_weapon TO ataques_armas_arma_id_fk;

-- Traduzir somente códigos conhecidos, preservando nomes, textos e demais dados.
UPDATE public.participantes_campanhas
SET papel = CASE papel
    WHEN 'MASTER' THEN 'MESTRE'
    WHEN 'PLAYER' THEN 'JOGADOR'
    ELSE papel
END
WHERE papel IN ('MASTER', 'PLAYER');

UPDATE public.ataques_armas
SET tipo_ataque = CASE tipo_ataque
    WHEN 'MELEE' THEN 'CORPO_A_CORPO'
    WHEN 'RANGED' THEN 'A_DISTANCIA'
    WHEN 'THROWN' THEN 'ARREMESSO'
    ELSE tipo_ataque
END
WHERE tipo_ataque IN ('MELEE', 'RANGED', 'THROWN');

UPDATE public.ataques_armas
SET regra_atributo = CASE regra_atributo
    WHEN 'STRENGTH' THEN 'FORCA'
    WHEN 'FORÇA' THEN 'FORCA'
    WHEN 'DEXTERITY' THEN 'DESTREZA'
    WHEN 'FINESSE' THEN 'ACUIDADE'
    WHEN 'NONE' THEN 'NENHUM'
    ELSE regra_atributo
END
WHERE regra_atributo IN ('STRENGTH', 'FORÇA', 'DEXTERITY', 'FINESSE', 'NONE');

UPDATE public.pericias
SET regra_atributo = CASE regra_atributo
    WHEN 'STRENGTH' THEN 'FORCA'
    WHEN 'DEXTERITY' THEN 'DESTREZA'
    WHEN 'CONSTITUTION' THEN 'CONSTITUICAO'
    WHEN 'INTELLIGENCE' THEN 'INTELIGENCIA'
    WHEN 'WISDOM' THEN 'SABEDORIA'
    WHEN 'CHARISMA' THEN 'CARISMA'
    WHEN 'DEXTERITY_OR_WISDOM' THEN 'DESTREZA_OU_SABEDORIA'
    ELSE regra_atributo
END
WHERE regra_atributo IN ('STRENGTH', 'DEXTERITY', 'CONSTITUTION', 'INTELLIGENCE', 'WISDOM', 'CHARISMA', 'DEXTERITY_OR_WISDOM');

UPDATE public.idiomas
SET categoria = CASE categoria
    WHEN 'STANDARD' THEN 'PADRAO'
    WHEN 'EXOTIC' THEN 'EXOTICO'
    ELSE categoria
END
WHERE categoria IN ('STANDARD', 'EXOTIC');

ALTER TABLE public.participantes_campanhas
    ADD CONSTRAINT participantes_campanhas_papel_valido
    CHECK (papel IN ('MESTRE', 'JOGADOR'));

-- Validação final. Qualquer erro desfaz a transação inteira.
DO $$
DECLARE
    registro record;
    total_atual bigint;
BEGIN
    FOR registro IN SELECT * FROM controle_migracao_new_world LOOP
        EXECUTE format('SELECT count(*) FROM public.%I', registro.tabela)
            INTO total_atual;
        IF total_atual <> registro.quantidade THEN
            RAISE EXCEPTION 'Quantidade de registros alterada na tabela %.', registro.tabela;
        END IF;
    END LOOP;
    IF EXISTS (
        SELECT 1 FROM public.personagens p
        LEFT JOIN public.atributos_personagens a ON a.personagem_id = p.id
        LEFT JOIN public.recursos_personagens r ON r.personagem_id = p.id
        LEFT JOIN public.salvaguardas_personagens s ON s.personagem_id = p.id
        WHERE a.personagem_id IS NULL OR r.personagem_id IS NULL OR s.personagem_id IS NULL
    ) THEN
        RAISE EXCEPTION 'Personagem com ficha incompleta.';
    END IF;

    IF EXISTS (SELECT 1 FROM public.participantes_campanhas WHERE papel IS NULL OR papel NOT IN ('JOGADOR', 'MESTRE')) THEN
        RAISE EXCEPTION 'Codigo nao previsto em participantes_campanhas.papel; revisar antes de migrar.';
    END IF;
    IF EXISTS (SELECT 1 FROM public.ataques_armas WHERE tipo_ataque IS NULL OR tipo_ataque NOT IN ('ARREMESSO', 'A_DISTANCIA', 'CORPO_A_CORPO')) THEN
        RAISE EXCEPTION 'Codigo nao previsto em ataques_armas.tipo_ataque; revisar antes de migrar.';
    END IF;
    IF EXISTS (SELECT 1 FROM public.ataques_armas WHERE regra_atributo IS NULL OR regra_atributo NOT IN ('ACUIDADE', 'DESTREZA', 'FORCA', 'NENHUM')) THEN
        RAISE EXCEPTION 'Codigo nao previsto em ataques_armas.regra_atributo; revisar antes de migrar.';
    END IF;
    IF EXISTS (SELECT 1 FROM public.pericias WHERE regra_atributo IS NULL OR regra_atributo NOT IN ('CARISMA', 'CONSTITUICAO', 'DESTREZA', 'DESTREZA_OU_SABEDORIA', 'FORCA', 'INTELIGENCIA', 'SABEDORIA')) THEN
        RAISE EXCEPTION 'Codigo nao previsto em pericias.regra_atributo; revisar antes de migrar.';
    END IF;
    IF EXISTS (SELECT 1 FROM public.idiomas WHERE categoria IS NULL OR categoria NOT IN ('EXOTICO', 'PADRAO')) THEN
        RAISE EXCEPTION 'Codigo nao previsto em idiomas.categoria; revisar antes de migrar.';
    END IF;
END $$;

COMMIT;

-- Resultado esperado: new_world_refatoracao, 14 tabelas.
SELECT current_database() AS banco, count(*) AS total_tabelas
FROM information_schema.tables
WHERE table_schema = 'public' AND table_type = 'BASE TABLE';
