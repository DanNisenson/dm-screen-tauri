use rusqlite::named_params;
use rusqlite::{params, Connection};

use crate::mappers;
use crate::models;

pub fn fetch_characters(
    conn: &Connection,
) -> Result<Vec<models::Character>, String> {
    let mut stmt = conn
        .prepare(include_str!("./queries/select_characters.sql"))
        .map_err(|e| e.to_string())?;

    let iter = stmt
        .query_map([], |row| mappers::character_map::row_to_character(row))
        .map_err(|e| e.to_string())?;

    let mut out = Vec::new();
    for r in iter {
        let character = r.map_err(|e| e.to_string())?;
        #[cfg(debug_assertions)]
        // println!("{:#?}", &character);
        out.push(character);
    }
    Ok(out)
}

// MOCK

pub fn seed_mock_character(conn: &mut Connection) -> Result<(), String> {
    #[cfg(debug_assertions)]
    println!("Seeding mock characters");

    let character = models::NewCharacter {
        ac: 10,
        alignment: "Neutral".to_string(),
        background: "Adventurer".to_string(),
        class: "Wizard".to_string(),
        id: (),
        level: 1,
        hp: 10,
        name: "Mock Character".to_string(),
        notes: "Mock character for testing".to_string(),
        player: "Mock Player".to_string(),
        race: "Human".to_string(),
        saves: Vec::new(),
        skills: Vec::new(),
        stats: Vec::new(),
    };

    conn.execute(
        "INSERT INTO creatures (name, hp, ac, type) \
        VALUES (:name, :hp, :ac, 'character')",
        params![character.name, character.hp, character.ac],
    )
    .map_err(|e| e.to_string())?;

    let creature_id = conn.last_insert_rowid();

    conn.execute(
        "INSERT INTO characters (id, player, race, class, level, background, alignment, notes) \
        VALUES (:id, :player, :race, :class, :level, :background, :alignment, :notes)",
        named_params!{
            ":id": creature_id,
            ":player": character.player,
            ":race": character.race,
            ":class": character.class,
            ":level": character.level,
            ":background": character.background,
            ":alignment": character.alignment,
            ":notes": character.notes,
        }   ,
    )
    .map_err(|e| e.to_string())?;

    conn.execute("
        INSERT INTO creature_stats (creature_id, stat_id, value) \
        VALUES (?1, 1, ?2), (?1, 2, ?3), (?1, 3, ?4), (?1, 4, ?5), (?1, 5, ?6),  (?1, 6, ?7)
    ", params![creature_id, 11, 10, 12, 14, 16, 18])
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO character_skills (character_id, skill_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![creature_id, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO creature_saves (creature_id, save_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![creature_id, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    let character2 = models::NewCharacter {
        ac: 10,
        alignment: "Neutral".to_string(),
        background: "Adventurer".to_string(),
        class: "Wizard2".to_string(),
        id: (),
        level: 1,
        hp: 10,
        name: "Mock Character".to_string(),
        notes: "Mock character for testing".to_string(),
        player: "Mock Player".to_string(),
        race: "Human".to_string(),
        stats: Vec::new(),
        skills: Vec::new(),
        saves: Vec::new(),
    };

    conn.execute(
        "INSERT INTO creatures (name, hp, ac, type) \
        VALUES (:name, :hp, :ac, 'character')",
        named_params! {
            ":name": character2.name,
            ":hp": character2.hp,
            ":ac": character2.ac,
        },
    )
    .map_err(|e| e.to_string())?;

    let creature_id2 = conn.last_insert_rowid();

    conn.execute(
        "INSERT INTO characters (id, player, race, class, level, background, alignment, notes) \
        VALUES (:id, :player, :race, :class, :level, :background, :alignment, :notes)",
        named_params!{
            ":id": creature_id2,
            ":player": character2.player,
            ":race": character2.race,
            ":class": character2.class,
            ":level": character2.level,
            ":background": character2.background,
            ":alignment": character2.alignment,
            ":notes": character2.notes,
        },
    )
    .map_err(|e| e.to_string())?;

    conn.execute("
        INSERT INTO creature_stats (creature_id, stat_id, value) \
        VALUES (?1, 1, ?2), (?1, 2, ?3), (?1, 3, ?4), (?1, 4, ?5), (?1, 5, ?6),  (?1, 6, ?7)
    ", params![creature_id2, 11, 10, 12, 14, 16, 18])
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO character_skills (character_id, skill_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![creature_id2, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO creature_saves (creature_id, save_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![creature_id2, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}
