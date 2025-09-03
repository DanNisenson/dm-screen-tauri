use rusqlite::Row;

use crate::models::{Character, CharacterSave, CharacterSkill, CharacterStat};

pub fn row_to_character(row: &Row) -> rusqlite::Result<Character> {
    println!("{:#?}", row);

    let stats_json: String = row.get("stats")?;
    let stats: Vec<CharacterStat> =
        serde_json::from_str(&stats_json).unwrap_or_default();

    #[derive(serde::Deserialize)]
    struct Skill {
        id: i32,
        proficiency: i32,
    }
    let skills_json: String = row.get("skills")?;
    let skills_int: Vec<Skill> =
        serde_json::from_str(&skills_json).unwrap_or_default();
    let skills = skills_int
        .into_iter()
        .map(|s| CharacterSkill {
            id: s.id,
            proficiency: s.proficiency == 1,
        })
        .collect();

    let saves_json: String = row.get("saves")?;
    let saves_int: Vec<Skill> =
        serde_json::from_str(&saves_json).unwrap_or_default();
    let saves = saves_int
        .into_iter()
        .map(|s| CharacterSave {
            id: s.id,
            proficiency: s.proficiency == 1,
        })
        .collect();

    Ok(Character {
        ac: row.get("ac")?,
        alignment: row.get("alignment")?,
        background: row.get("background")?,
        class: row.get("class")?,
        current_hp: row.get("current_hp")?,
        id: row.get("id")?,
        level: row.get("level")?,
        max_hp: row.get("max_hp")?,
        name: row.get("name")?,
        notes: row.get("notes")?,
        player: row.get("player")?,
        race: row.get("race")?,
        temp_hp: row.get("temp_hp")?,
        stats,
        skills,
        saves,
    })
}
