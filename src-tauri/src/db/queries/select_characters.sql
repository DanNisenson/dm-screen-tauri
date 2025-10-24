WITH stats_cte AS (
    SELECT
        creature_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', stat_id,
                'value', value
            )
        ) AS stats
    FROM creature_stats
    GROUP BY creature_id
),

skills_cte AS (
    SELECT
        character_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', skill_id,
                'proficiency', proficiency
            )
        ) AS skills
    FROM character_skills
    GROUP BY character_id
),

saves_cte AS (
    SELECT
        creature_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', save_id,
                'proficiency', proficiency
            )
        ) AS saves
    FROM creature_saves
    GROUP BY creature_id
)

SELECT
    c.id,
    c.player,
    p.name,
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
FROM creatures AS p
LEFT JOIN characters AS c ON p.id = c.id
LEFT JOIN stats_cte AS stats ON p.id = stats.creature_id
LEFT JOIN skills_cte AS skills ON p.id = skills.character_id
LEFT JOIN saves_cte AS saves ON p.id = saves.creature_id
WHERE p.type = 'character'
LIMIT 10;
