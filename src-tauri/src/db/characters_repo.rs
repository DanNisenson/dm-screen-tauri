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
    let character = models::NewCharacter {
        ac: 10,
        alignment: "Neutral".to_string(),
        background: "Adventurer".to_string(),
        class: "Wizard".to_string(),
        current_hp: 10,
        id: (),
        level: 1,
        max_hp: 10,
        name: "Mock Character".to_string(),
        notes: "Mock character for testing".to_string(),
        player: "Mock Player".to_string(),
        race: "Human".to_string(),
        saves: Vec::new(),
        skills: Vec::new(),
        stats: Vec::new(),
        temp_hp: 0,
    };

    conn.execute(
        "INSERT INTO participants (name, type) \
        VALUES (?1, ?2)",
        params![character.name, "character".to_string()],
    )
    .map_err(|e| e.to_string())?;

    let participant_id = conn.last_insert_rowid();

    conn.execute(
        "INSERT INTO characters (id, player, race, class, level, background, alignment, max_hp, current_hp, temp_hp, ac, notes) \
        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
        params![
            participant_id,
            character.player,
            character.race,
            character.class,
            character.level,
            character.background,
            character.alignment,
            character.max_hp,
            character.current_hp,
            character.temp_hp,
            character.ac,
            character.notes,
        ],
    )
    .map_err(|e| e.to_string())?;

    conn.execute("
        INSERT INTO participant_stats (participant_id, stat_id, value) \
        VALUES (?1, 1, ?2), (?1, 2, ?3), (?1, 3, ?4), (?1, 4, ?5), (?1, 5, ?6),  (?1, 6, ?7)
    ", params![participant_id, 11, 10, 12, 14, 16, 18])
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO character_skills (character_id, skill_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![participant_id, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO participant_saves (participant_id, save_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![participant_id, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    let character2 = models::NewCharacter {
        ac: 10,
        alignment: "Neutral".to_string(),
        background: "Adventurer".to_string(),
        class: "Wizard2".to_string(),
        current_hp: 10,
        id: (),
        level: 1,
        max_hp: 10,
        name: "Mock Character".to_string(),
        notes: "Mock character for testing".to_string(),
        player: "Mock Player".to_string(),
        race: "Human".to_string(),
        temp_hp: 0,
        stats: Vec::new(),
        skills: Vec::new(),
        saves: Vec::new(),
    };

    conn.execute(
        "INSERT INTO participants (name, type) \
        VALUES (?1, ?2)",
        params![character2.name, "character".to_string(),],
    )
    .map_err(|e| e.to_string())?;

    let participant_id2 = conn.last_insert_rowid();

    conn.execute(
        "INSERT INTO characters (id, player, race, class, level, background, alignment, max_hp, current_hp, temp_hp, ac, notes) \
        VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)",
        params![
            participant_id2,
            character2.player,
            character2.race,
            character2.class,
            character2.level,
            character2.background,
            character2.alignment,
            character2.max_hp,
            character2.current_hp,
            character2.temp_hp,
            character2.ac,
            character2.notes,
        ],
    )
    .map_err(|e| e.to_string())?;

    conn.execute("
        INSERT INTO participant_stats (participant_id, stat_id, value) \
        VALUES (?1, 1, ?2), (?1, 2, ?3), (?1, 3, ?4), (?1, 4, ?5), (?1, 5, ?6),  (?1, 6, ?7)
    ", params![participant_id2, 11, 10, 12, 14, 16, 18])
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO character_skills (character_id, skill_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![participant_id2, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    conn.execute(
        "
        INSERT INTO participant_saves (participant_id, save_id, proficiency) \
        VALUES (?1, 2, ?2), (?1, 3, ?3)
    ",
        params![participant_id2, 1, 0],
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}
