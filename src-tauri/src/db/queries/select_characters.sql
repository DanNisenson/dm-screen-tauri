WITH stats_cte AS (
    SELECT
        character_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', stat_id,
                'value', value
            )
        ) AS stats
    FROM character_stats
    GROUP BY character_id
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
        character_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', save_id,
                'proficiency', proficiency
            )
        ) AS saves
    FROM character_saves
    GROUP BY character_id
)

SELECT
    c.id,
    c.player,
    c.name,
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
FROM characters AS c
LEFT JOIN stats_cte AS stats ON c.id = stats.character_id
LEFT JOIN skills_cte AS skills ON c.id = skills.character_id
LEFT JOIN saves_cte AS saves ON c.id = saves.character_id
LIMIT 10;
