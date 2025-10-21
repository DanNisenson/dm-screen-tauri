WITH stats_cte AS (
    SELECT
        participant_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', stat_id,
                'value', value
            )
        ) AS stats
    FROM participant_stats
    GROUP BY participant_id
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
        participant_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', save_id,
                'proficiency', proficiency
            )
        ) AS saves
    FROM participant_saves
    GROUP BY participant_id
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
FROM participants AS p
LEFT JOIN characters AS c ON p.id = c.id
LEFT JOIN stats_cte AS stats ON p.id = stats.participant_id
LEFT JOIN skills_cte AS skills ON p.id = skills.character_id
LEFT JOIN saves_cte AS saves ON p.id = saves.participant_id
WHERE p.type = 'character'
LIMIT 10;
