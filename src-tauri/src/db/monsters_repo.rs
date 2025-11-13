use rusqlite::{named_params, params, Connection, Row};

use crate::{
    db::entities::MonsterSeed,
    models::monster_models::{
        CreatureStat, Monster, MonsterHitPointDice, MonsterLanguage,
        MonsterMovement, MonsterSense, MonsterSkill,
    },
};

pub fn fetch_monsters(
    conn: &Connection,
    limit: i32,
    name_filter: Option<String>,
) -> Result<Vec<Monster>, String> {
    let sql = include_str!("./queries/select_monsters.sql");
    let mut stmt = conn.prepare(sql).map_err(|e| e.to_string())?;
    let pattern: Option<String> = name_filter.map(|s| format!("%{}%", s));

    let monsters = stmt
        .query_map(
            named_params! { ":limit": limit, ":name_filter": pattern },
            |row| map_monster_from_row(row),
        )
        .map_err(|e| e.to_string())?
        .collect::<Result<Vec<_>, _>>()
        .map_err(|e| e.to_string())?;

    #[cfg(debug_assertions)]
    println!("{} monsters fetched", monsters.len());

    Ok(monsters)
}

fn map_monster_from_row(row: &Row) -> Result<Monster, rusqlite::Error> {
    let hp_dice = MonsterHitPointDice {
        dice_count: row.get("hp_dice_count").unwrap(),
        dice_value: row.get("hp_dice_value").unwrap(),
        dice_multiplier: row.get("hp_dice_multiplier").unwrap(),
        fixed_value: row.get("hp").unwrap(),
        dice_string: get_dice_string(
            row.get("hp_dice_count").unwrap(),
            row.get("hp_dice_value").unwrap(),
            row.get("hp_dice_multiplier").unwrap(),
            row.get("hp").unwrap(),
        ),
    };
    let stats_json: String = row.get("stats").unwrap();
    let stats: Vec<CreatureStat> =
        serde_json::from_str(&stats_json).unwrap_or_default();
    let senses_json: String = row.get("senses").unwrap();
    let senses: Vec<MonsterSense> =
        serde_json::from_str(&senses_json).unwrap_or_default();
    let skills_json: String = row.get("skills").unwrap();
    let skills: Vec<MonsterSkill> =
        serde_json::from_str(&skills_json).unwrap_or_default();
    let languages_json: String = row.get("languages").unwrap();
    let languages: Vec<MonsterLanguage> =
        serde_json::from_str(&languages_json).unwrap_or_default();
    let movements_json: String = row.get("movements").unwrap();
    let movements: Vec<MonsterMovement> =
        serde_json::from_str(&movements_json).unwrap_or_default();

    let monster = Monster {
        hit_point_dice: Some(hp_dice),
        stats,
        senses,
        skills,
        languages,
        movements,
        id: row.get("id").unwrap(),
        name: row.get("name").unwrap(),
        condition_immunities_html: row
            .get("condition_immunities_html")
            .unwrap(),
        senses_html: row.get("senses_html").unwrap(),
        skills_html: row.get("skills_html").unwrap(),
        initiative_bonus: row.get("initiative_bonus").unwrap(),
        alignment_id: row.get("alignment_id").unwrap(),
        size_id: row.get("size_id").unwrap(),
        type_id: row.get("type_id").unwrap(),
        armor_class: row.get("ac").unwrap(),
        armor_class_description: row.get("armor_class_description").unwrap(),
        average_hit_points: row.get("average_hit_points").unwrap(),
        passive_perception: row.get("passive_perception").unwrap(),
        is_homebrew: row.get("is_homebrew").unwrap(),
        challenge_rating_id: row.get("challenge_rating_id").unwrap(),
        source_id: row.get("source_id").unwrap(),
        source_page_number: row.get("source_page_number").unwrap(),
        is_legendary: row.get("is_legendary").unwrap(),
        is_mythic: row.get("is_mythic").unwrap(),
        has_lair: row.get("has_lair").unwrap(),
        avatar_url: row.get("avatar_url").unwrap(),
        large_avatar_url: row.get("large_avatar_url").unwrap(),
        basic_avatar_url: row.get("basic_avatar_url").unwrap(),
        special_traits_description: row
            .get("special_traits_description")
            .unwrap(),
        actions_description: row.get("actions_description").unwrap(),
        reactions_description: row.get("reactions_description").unwrap(),
        legendary_actions_description: row
            .get("legendary_actions_description")
            .unwrap(),
        mythic_actions_description: row
            .get("mythic_actions_description")
            .unwrap(),
        bonus_actions_description: row
            .get("bonus_actions_description")
            .unwrap(),
        characteristics_description: row
            .get("characteristics_description")
            .unwrap(),
        lair_description: row.get("lair_description").unwrap(),
        language_description: row.get("language_description").unwrap(),
        language_note: row.get("language_note").unwrap(),
        is_legacy: row.get("is_legacy").unwrap(),
    };
    Ok(monster)
}

fn get_dice_string(
    dice_count: i32,
    dice_value: i32,
    dice_multiplier: i32,
    fixed_value: i32,
) -> String {
    let mut str: String = format!("{}d{}", dice_count, dice_value);
    if dice_multiplier > 0 {
        str.push_str(format!("x{}", dice_multiplier).as_str());
    }
    if fixed_value > 0 {
        str.push_str(format!(" + {}", fixed_value).as_str());
    } else if fixed_value < 0 {
        str.push_str(format!(" - {}", fixed_value).as_str());
    }
    str
}

pub fn seed_monsters(conn: &mut Connection) -> Result<(), String> {
    let monster_count: i64 = conn.query_row("SELECT COUNT(*) FROM monsters LIMIT 1", [], |row| row.get(0)).unwrap_or_default();

    if monster_count != 0 {
        println!("Monsters already seeded, skipping...");
        return Ok(());
    }

    #[cfg(debug_assertions)]
    println!("Seeding monsters");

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

    for (i, monster_value) in monsters_array.iter().enumerate() {
        // Try to deserialize into the Monster struct
        match serde_json::from_value::<MonsterSeed>(monster_value.clone()) {
            Ok(monster) => {
                monsters_parsed.push(monster);
            }
            Err(e) => {
                // Log the error but continue with other monsters
                println!("\n=== SKIPPING MONSTER AT INDEX {} ===", i);
                println!("Error: {}", e);

                // Print identifying information
                if let Some(name) = monster_value.get("name") {
                    println!("Name: {}", name);
                } else {
                    println!("Name: [MISSING]");
                }

                if let Some(id) = monster_value.get("id") {
                    println!("ID: {}", id);
                } else {
                    println!("ID: [MISSING]");
                }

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
        // if monster.is_legacy {
        //     continue;
        // }

        conn.execute(
            "INSERT INTO creatures (
                type,
                name,
                hp,
                ac,
                created_at,
                updated_at
            ) VALUES (
                'monster',
                :name,
                :hp,
                :ac,
                CURRENT_TIMESTAMP,
                CURRENT_TIMESTAMP
            )",
            named_params! {
                ":name": monster.name,
                ":hp": monster.hit_point_dice.as_ref().map_or(0, |d| d.fixed_value),
                ":ac": monster.armor_class,
            },
        )
        .map_err(|e| e.to_string())?;

        let creature_id = conn.last_insert_rowid();

        conn.execute(
            "INSERT INTO monsters (
                    id,
                    condition_immunities_html,
                    senses_html,
                    skills_html,
                    hp_dice_count,
                    hp_dice_value,
                    hp_dice_multiplier,
                    initiative_bonus,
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
                    :id,
                    :condition_immunities_html,
                    :senses_html,
                    :skills_html,
                    :hp_dice_count,
                    :hp_dice_value,
                    :hp_dice_multiplier,
                    :initiative_bonus,
                    :alignment_id,
                    :size_id,
                    :type_id,
                    :armor_class,
                    :armor_class_description,
                    :average_hit_points,
                    :passive_perception,
                    :is_homebrew,
                    :challenge_rating_id,
                    :source_id,
                    :source_page_number,
                    :is_legendary,
                    :is_mythic,
                    :has_lair,
                    :avatar_url,
                    :large_avatar_url,
                    :basic_avatar_url,
                    :special_traits_description,
                    :actions_description,
                    :reactions_description,
                    :legendary_actions_description,
                    :mythic_actions_description,
                    :bonus_actions_description,
                    :characteristics_description,
                    :lair_description,
                    :language_description,
                    :language_note,
                    :is_legacy
                )",
            named_params! {
                ":id": creature_id,
                ":condition_immunities_html": monster.condition_immunities_html.unwrap_or_default(),
                ":senses_html": monster.senses_html.unwrap_or_default(),
                ":skills_html": monster.skills_html.unwrap_or_default(),
                ":hp_dice_count": monster.hit_point_dice.as_ref().map_or(0, |d| d.dice_count),
                ":hp_dice_value": monster.hit_point_dice.as_ref().map_or(0, |d| d.dice_value),
                ":hp_dice_multiplier": monster
                    .hit_point_dice
                    .as_ref()
                    .map_or(0, |d| d.dice_multiplier),
                ":initiative_bonus": monster.initiative_bonus.unwrap_or(0),
                ":alignment_id": monster.alignment_id,
                ":size_id": monster.size_id,
                ":type_id": monster.type_id,
                ":armor_class": monster.armor_class,
                ":armor_class_description": monster.armor_class_description.unwrap_or_default(),
                ":average_hit_points": monster.average_hit_points,
                ":passive_perception": monster.passive_perception,
                ":is_homebrew": monster.is_homebrew,
                ":challenge_rating_id": monster.challenge_rating_id,
                ":source_id": monster.source_id,
                ":source_page_number": monster.source_page_number,
                ":is_legendary": monster.is_legendary,
                ":is_mythic": monster.is_mythic,
                ":has_lair": monster.has_lair,
                ":avatar_url": monster.avatar_url.unwrap_or_default(),
                ":large_avatar_url": monster.large_avatar_url.unwrap_or_default(),
                ":basic_avatar_url": monster.basic_avatar_url.unwrap_or_default(),
                ":special_traits_description": monster.special_traits_description.unwrap_or_default(),
                ":actions_description": monster.actions_description.unwrap_or_default(),
                ":reactions_description": monster.reactions_description.unwrap_or_default(),
                ":legendary_actions_description": monster.legendary_actions_description.unwrap_or_default(),
                ":mythic_actions_description": monster.mythic_actions_description.unwrap_or_default(),
                ":bonus_actions_description": monster.bonus_actions_description.unwrap_or_default(),
                ":characteristics_description": monster.characteristics_description.unwrap_or_default(),
                ":lair_description": monster.lair_description.unwrap_or_default(),
                ":language_description": monster.language_description.unwrap_or_default(),
                ":language_note": monster.language_note.unwrap_or_default(),
                ":is_legacy": monster.is_legacy,
            },
        )
        .map_err(|e| e.to_string())?;

        conn.execute("
        INSERT INTO creature_stats (creature_id, stat_id, value) 
        VALUES (?1, ?2, ?3), (?1, ?4, ?5), (?1, ?6, ?7), (?1, ?8, ?9), (?1, ?10, ?11), (?1, ?12, ?13)", 
        params![
            creature_id, 
            monster.stats.get(0).unwrap().stat_id, 
            monster.stats.get(0).unwrap().value,
            monster.stats.get(1).unwrap().stat_id,
            monster.stats.get(1).unwrap().value,
            monster.stats.get(2).unwrap().stat_id,
            monster.stats.get(2).unwrap().value,
            monster.stats.get(3).unwrap().stat_id,
            monster.stats.get(3).unwrap().value,   
            monster.stats.get(4).unwrap().stat_id,
            monster.stats.get(4).unwrap().value,
            monster.stats.get(5).unwrap().stat_id,
            monster.stats.get(5).unwrap().value,
        ])
        .map_err(|e| e.to_string())?;

        for skill in monster.skills {
            conn.execute(
                "INSERT INTO monster_skills (monster_id, skill_id, value) VALUES (?1, ?2, ?3)",
                params![creature_id, skill.skill_id, skill.value],
            )
            .map_err(|e| e.to_string())?;
        }

        for sense in monster.senses {
            conn.execute(
                "INSERT INTO creature_senses (creature_id, sense_id, notes) VALUES (?1, ?2, ?3)",
                params![creature_id, sense.sense_id, sense.notes],
            )
            .map_err(|e| e.to_string())?;
        }

        for language in monster.languages {
            conn.execute(
                "INSERT INTO creature_languages (creature_id, language_id) VALUES (?1, ?2)",
                params![creature_id, language.language_id],
            )
            .map_err(|e| e.to_string())?;
        }

        for movement in monster.movements {
            conn.execute(
                "INSERT INTO creature_movements (creature_id, movement_id, speed) VALUES (?1, ?2, ?3)",
                params![creature_id, movement.movement_id, movement.speed],
            )
            .map_err(|e| e.to_string())?;
        }
    }

    Ok(())
}
