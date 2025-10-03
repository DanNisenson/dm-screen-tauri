use rusqlite::{params, Connection};

use crate::db::entities;

pub fn seed_monsters(conn: &mut Connection) -> Result<(), String> {
    let monsters = include_str!("../../resources/monsters.json");

    // Parse the JSON into a Value first
    let monsters_value: serde_json::Value = serde_json::from_str(monsters)
        .map_err(|e| format!("Failed to parse JSON: {}", e))?;

    // Get the array of monsters
    let monsters_array = monsters_value
        .as_array()
        .ok_or_else(|| "Expected a JSON array of monsters".to_string())?;

    if monsters_array.is_empty() {
        return Err("No monsters found in the JSON array".to_string());
    }

    // Try to deserialize each monster one by one
    let mut monsters_parsed = Vec::new();
    let mut skipped_count = 0;

    for (_, monster_value) in monsters_array.iter().enumerate() {
        // Try to deserialize into the Monster struct
        match serde_json::from_value::<entities::Monster>(monster_value.clone())
        {
            Ok(monster) => {
                monsters_parsed.push(monster);
            }
            Err(_) => {
                // Log the error but continue with other monsters
                // println!("\n=== SKIPPING MONSTER AT INDEX {} ===", i);
                // println!("Error: {}", e);

                // // Print identifying information
                // if let Some(name) = monster_value.get("name") {
                //     println!("Name: {}", name);
                // } else {
                //     println!("Name: [MISSING]");
                // }

                // if let Some(id) = monster_value.get("id") {
                //     println!("ID: {}", id);
                // } else {
                //     println!("ID: [MISSING]");
                // }

                skipped_count += 1;
                continue;
            }
        }
    }

    println!(
        "Successfully parsed {} monsters (skipped {} due to errors)",
        monsters_parsed.len(),
        skipped_count
    );

    // Use the parsed monsters
    let monsters_json = monsters_parsed;

    println!("Inserted {} monsters", monsters_json.len());

    for monster in monsters_json {
        conn.execute(
            "INSERT INTO entities (
                type,
                name,
                created_at,
                updated_at
            ) VALUES (
                'monster',
                ?1,
                CURRENT_TIMESTAMP,
                CURRENT_TIMESTAMP
            )",
            params![monster.name],
        )
        .map_err(|e| e.to_string())?;

        conn.execute(
            "INSERT INTO monsters (
                entity_id,
                condition_immunities_html,
                senses_html,
                skills_html,
                hp_dice_count,
                hp_dice_value,
                hp_dice_multiplier,
                hp_fixed_value,
                swarm,
                initiative_bonus,
                id,
                alignment_id,
                size_id,
                type_id,
                armor_class,
                armor_class_description,
                average_hit_points,
                passive_perception,
                is_homebrew,
                challenge_rating_id,
                source_id,
                source_page_number,
                is_legendary,
                is_mythic,
                has_lair,
                avatar_url,
                large_avatar_url,
                basic_avatar_url,
                special_traits_description,
                actions_description,
                reactions_description,
                legendary_actions_description,
                mythic_actions_description,
                bonus_actions_description,
                characteristics_description,
                lair_description,
                language_description,
                language_note,
                is_legacy
            ) VALUES (
                $1,
                $2,
                $3,
                $4,
                $5,
                $6,
                $7,
                $8,
                $9,
                $10,
                $11,
                $12,
                $13,
                $14,
                $15,
                $16,
                $17,
                $18,
                $19,
                $20,
                $21,
                $22,
                $23,
                $24,
                $25,
                $26,
                $27,
                $28,
                $29,
                $30,
                $31,
                $32,
                $33,
                $34,
                $35,
                $36,
                $37,
                $38,
                $39
            )",
            params![
                conn.last_insert_rowid(),
                monster.condition_immunities_html.unwrap_or_default(),
                monster.senses_html.unwrap_or_default(),
                monster.skills_html.unwrap_or_default(),
                monster.hit_point_dice.as_ref().map_or(0, |d| d.dice_count),
                monster.hit_point_dice.as_ref().map_or(0, |d| d.dice_value),
                monster
                    .hit_point_dice
                    .as_ref()
                    .map_or(0, |d| d.dice_multiplier),
                monster.hit_point_dice.as_ref().map_or(0, |d| d.fixed_value),
                monster.swarm,
                monster.initiative_bonus.unwrap_or(0),
                monster.id,
                monster.alignment_id,
                monster.size_id,
                monster.type_id,
                monster.armor_class,
                monster.armor_class_description.unwrap_or_default(),
                monster.average_hit_points,
                monster.passive_perception,
                monster.is_homebrew,
                monster.challenge_rating_id,
                monster.source_id,
                monster.source_page_number,
                monster.is_legendary,
                monster.is_mythic,
                monster.has_lair,
                monster.avatar_url.unwrap_or_default(),
                monster.large_avatar_url.unwrap_or_default(),
                monster.basic_avatar_url.unwrap_or_default(),
                monster.special_traits_description.unwrap_or_default(),
                monster.actions_description.unwrap_or_default(),
                monster.reactions_description.unwrap_or_default(),
                monster.legendary_actions_description.unwrap_or_default(),
                monster.mythic_actions_description.unwrap_or_default(),
                monster.bonus_actions_description.unwrap_or_default(),
                monster.characteristics_description.unwrap_or_default(),
                monster.lair_description.unwrap_or_default(),
                monster.language_description.unwrap_or_default(),
                monster.language_note.unwrap_or_default(),
                monster.is_legacy,
            ],
        )
        .map_err(|e| e.to_string())?;
    }

    Ok(())
}
