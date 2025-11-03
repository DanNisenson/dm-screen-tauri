UPDATE battle_participants
SET
    total_damage = $1,
    ac_mod = $2,
    initiative = $3,
    condition = $4,
    concentration = $5
WHERE id = $6;
