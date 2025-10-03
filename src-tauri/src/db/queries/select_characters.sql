WITH stats_cte AS (
    SELECT
        entity_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', stat_id,
                'value', value
            )
        ) AS stats
    FROM entity_stats
    GROUP BY entity_id
),

skills_cte AS (
    SELECT
        entity_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', skill_id,
                'proficiency', proficiency
            )
        ) AS skills
    FROM entity_skills
    GROUP BY entity_id
),

saves_cte AS (
    SELECT
        entity_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', save_id,
                'proficiency', proficiency
            )
        ) AS saves
    FROM entity_saves
    GROUP BY entity_id
)

-- SELECT
--     c.id,
--     c.player,
--     c.name,
--     c.race,
--     c.class,
--     c.level,
--     c.background,
--     c.alignment,
--     c.max_hp,
--     c.current_hp,
--     c.temp_hp,
--     c.ac,
--     c.notes,
--     COALESCE(stats.stats, '[]') AS stats,
--     COALESCE(skills.skills, '[]') AS skills,
--     COALESCE(saves.saves, '[]') AS saves
-- FROM characters AS c
-- LEFT JOIN stats_cte AS stats ON c.id = stats.character_id
-- LEFT JOIN skills_cte AS skills ON c.id = skills.character_id
-- LEFT JOIN saves_cte AS saves ON c.id = saves.character_id
-- LIMIT 10;

SELECT
    e.id,
    c.player,
    e.name,
    c.race,
    c.class,
    c.level,
    c.background,
    c.alignment,
    c.max_hp,
    c.current_hp,
    c.temp_hp,
    c.ac,
    c.notes,
    COALESCE(stats.stats, '[]') AS stats,
    COALESCE(skills.skills, '[]') AS skills,
    COALESCE(saves.saves, '[]') AS saves
FROM entities AS e
LEFT JOIN characters AS c ON e.id = c.id
LEFT JOIN stats_cte AS stats ON e.id = stats.entity_id
LEFT JOIN skills_cte AS skills ON e.id = skills.entity_id
LEFT JOIN saves_cte AS saves ON e.id = saves.entity_id
WHERE e.type = 'character'
LIMIT 10;
