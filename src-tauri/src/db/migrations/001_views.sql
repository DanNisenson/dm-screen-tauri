CREATE VIEW IF NOT EXISTS character_details AS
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
    ch.id,
    ch.player,
    cr.name,
    ch.race,
    ch.class,
    ch.level,
    ch.background,
    ch.alignment,
    cr.hp,
    cr.ac,
    ch.notes,
    COALESCE(stats.stats, '[]') AS stats,
    COALESCE(skills.skills, '[]') AS skills,
    COALESCE(saves.saves, '[]') AS saves
FROM creatures AS cr
LEFT JOIN characters AS ch ON cr.id = ch.id
LEFT JOIN stats_cte AS stats ON cr.id = stats.creature_id
LEFT JOIN skills_cte AS skills ON cr.id = skills.character_id
LEFT JOIN saves_cte AS saves ON cr.id = saves.creature_id
WHERE cr.type = 'character';

-- MONSTERS DETAILS
CREATE VIEW IF NOT EXISTS monster_details AS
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

senses_cte AS (
    SELECT
        creature_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', sense_id,
                'notes', notes
            )
        ) AS senses
    FROM creature_senses
    GROUP BY creature_id
),

skills_cte AS (
    SELECT
        monster_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', skill_id,
                'value', value
            )
        ) AS skills
    FROM monster_skills
    GROUP BY monster_id
),

languages_cte AS (
    SELECT
        creature_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', language_id
            )
        ) AS languages
    FROM creature_languages
    GROUP BY creature_id
),

movements_cte AS (
    SELECT
        creature_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', movement_id,
                'speed', speed,
                'notes', notes
            )
        ) AS movements
    FROM creature_movements
    GROUP BY creature_id
)

SELECT
    cr.name,
    m.id,
    m.condition_immunities_html,
    m.senses_html,
    m.skills_html,
    m.hp_dice_count,
    m.hp_dice_value,
    m.hp_dice_multiplier,
    cr.hp,
    m.initiative_bonus,
    m.alignment_id,
    m.size_id,
    m.type_id,
    cr.ac,
    m.armor_class_description,
    m.average_hit_points,
    m.passive_perception,
    m.is_homebrew,
    m.challenge_rating_id,
    m.source_id,
    m.source_page_number,
    m.is_legendary,
    m.is_mythic,
    m.has_lair,
    m.avatar_url,
    m.large_avatar_url,
    m.basic_avatar_url,
    m.special_traits_description,
    m.actions_description,
    m.reactions_description,
    m.legendary_actions_description,
    m.mythic_actions_description,
    m.bonus_actions_description,
    m.characteristics_description,
    m.lair_description,
    m.language_description,
    m.language_note,
    m.is_legacy,
    stats_cte.stats,
    -- COALESCE(stats_cte.stats, '[]') AS stats,
    COALESCE(senses_cte.senses, '[]') AS senses,
    COALESCE(skills_cte.skills, '[]') AS skills,
    COALESCE(languages_cte.languages, '[]') AS languages,
    COALESCE(movements_cte.movements, '[]') AS movements
FROM creatures AS cr
LEFT JOIN monsters AS m ON cr.id = m.id
LEFT JOIN stats_cte ON cr.id = stats_cte.creature_id
LEFT JOIN senses_cte ON cr.id = senses_cte.creature_id
LEFT JOIN skills_cte ON cr.id = skills_cte.monster_id
LEFT JOIN languages_cte ON cr.id = languages_cte.creature_id
LEFT JOIN movements_cte ON cr.id = movements_cte.creature_id
WHERE cr.type = 'monster';
