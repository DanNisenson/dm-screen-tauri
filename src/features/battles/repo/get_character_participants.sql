SELECT
    cr.*,
    ch.*,
    bp.*
FROM battle_participants AS bp
LEFT JOIN creatures AS cr ON bp.creature_id = cr.id
LEFT JOIN characters AS ch ON cr.id = ch.id
WHERE bp.battle_id = $1;
