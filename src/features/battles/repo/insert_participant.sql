INSERT INTO battle_participants (
    battle_id,
    creature_id,
    total_damage,
    ac_mod,
    initiative,
    condition,
    concentration
) VALUES (
    $1,
    $2,
    0,
    0,
    0,
    null,
    0
);
