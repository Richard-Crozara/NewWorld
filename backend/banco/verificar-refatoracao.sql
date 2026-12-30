-- Consulta somente de leitura, para conferir o banco após a migração.
SELECT current_database() AS banco, count(*) AS total_tabelas
FROM information_schema.tables
WHERE table_schema = 'public' AND table_type = 'BASE TABLE';

SELECT 'escolhas_idiomas_antecedentes' AS tabela, count(*) AS registros FROM public.escolhas_idiomas_antecedentes
UNION ALL
SELECT 'pericias_antecedentes' AS tabela, count(*) AS registros FROM public.pericias_antecedentes
UNION ALL
SELECT 'antecedentes' AS tabela, count(*) AS registros FROM public.antecedentes
UNION ALL
SELECT 'participantes_campanhas' AS tabela, count(*) AS registros FROM public.participantes_campanhas
UNION ALL
SELECT 'campanhas' AS tabela, count(*) AS registros FROM public.campanhas
UNION ALL
SELECT 'atributos_personagens' AS tabela, count(*) AS registros FROM public.atributos_personagens
UNION ALL
SELECT 'recursos_personagens' AS tabela, count(*) AS registros FROM public.recursos_personagens
UNION ALL
SELECT 'salvaguardas_personagens' AS tabela, count(*) AS registros FROM public.salvaguardas_personagens
UNION ALL
SELECT 'armas_personagens' AS tabela, count(*) AS registros FROM public.armas_personagens
UNION ALL
SELECT 'personagens' AS tabela, count(*) AS registros FROM public.personagens
UNION ALL
SELECT 'idiomas' AS tabela, count(*) AS registros FROM public.idiomas
UNION ALL
SELECT 'pericias' AS tabela, count(*) AS registros FROM public.pericias
UNION ALL
SELECT 'usuarios' AS tabela, count(*) AS registros FROM public.usuarios
UNION ALL
SELECT 'ataques_armas' AS tabela, count(*) AS registros FROM public.ataques_armas
ORDER BY tabela;

SELECT
    p.id AS personagem_id,
    a.personagem_id IS NOT NULL AS possui_atributos,
    r.personagem_id IS NOT NULL AS possui_recursos,
    s.personagem_id IS NOT NULL AS possui_salvaguardas
FROM public.personagens p
LEFT JOIN public.atributos_personagens a ON a.personagem_id = p.id
LEFT JOIN public.recursos_personagens r ON r.personagem_id = p.id
LEFT JOIN public.salvaguardas_personagens s ON s.personagem_id = p.id
ORDER BY p.id;
