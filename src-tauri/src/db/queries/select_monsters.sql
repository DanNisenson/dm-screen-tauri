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
    p.name,
    m.id,
    m.condition_immunities_html,
    m.senses_html,
    m.skills_html,
    m.hp_dice_count,
    m.hp_dice_value,
    m.hp_dice_multiplier,
    m.hp_fixed_value,
    m.initiative_bonus,
    m.alignment_id,
    m.size_id,
    m.type_id,
    m.armor_class,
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
FROM creatures AS p
LEFT JOIN monsters AS m ON p.id = m.id
LEFT JOIN stats_cte ON p.id = stats_cte.creature_id
LEFT JOIN senses_cte ON p.id = senses_cte.creature_id
LEFT JOIN skills_cte ON p.id = skills_cte.monster_id
LEFT JOIN languages_cte ON p.id = languages_cte.creature_id
LEFT JOIN movements_cte ON p.id = movements_cte.creature_id
WHERE
    p.type = 'monster'
    AND (:name_filter IS NULL OR p.name LIKE :name_filter)
LIMIT :limit;
