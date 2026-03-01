WITH participants_cte AS (
    SELECT
        bp.battle_id,
        JSON_GROUP_ARRAY(
            JSON_OBJECT(
                'id', bp.id,
                'creature_id', bp.creature_id,
                'total_damage', bp.total_damage,
                'ac_mod', bp.ac_mod,
                'initiative', bp.initiative,
                'condition', bp.condition,
                'concentration', bp.concentration,
                'notes', bp.notes,
                'name', c.name,
                'hp', c.hp,
                'ac', c.ac,
                'type', c.type
            )
        ) AS participants
    FROM battle_participants AS bp
    LEFT JOIN creatures AS c ON bp.creature_id = c.id
    GROUP BY bp.battle_id
)

SELECT
    b.id,
    b.name,
    b.notes,
    COALESCE(p.participants, '[]') AS participants
FROM battles AS b
LEFT JOIN participants_cte AS p ON b.id = p.battle_id
WHERE b.id = $1;
