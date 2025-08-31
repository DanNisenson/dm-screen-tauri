use crate::models;
use rusqlite::Connection;
use serde_json;
use std::sync::Mutex;
use tauri::State;

#[tauri::command]
pub fn get_characters(
    db: State<'_, Mutex<Connection>>,
) -> Result<Vec<models::Character>, String> {
    let conn = db
        .lock()
        .map_err(|_| "DB connection poisoned".to_string())?;
    let mut stmt = conn
        .prepare(
            "
        SELECT \
            c.id, c.name, c.race, c.class, c.level, \
            c.hp, c.current_hp, c.armor_class, \
            c.saves, c.equipment, c.notes, \
            c.created_at, c.updated_at, c.background, \
            (
                SELECT
                    JSON_GROUP_ARRAY(
                        JSON_OBJECT(
                            'id', s.id,
                            'name', s.name,
                            'value', cs2.value
                        )
                    )
                FROM character_stats cs2
                JOIN stats s ON s.id = cs2.stat_id
                WHERE cs2.character_id = c.id
            ) AS stats_json,
              (
                SELECT 
                    JSON_GROUP_ARRAY(
                        JSON_OBJECT(
                            'id', s.id,
            		      'name', s.name
                        )
                    )
                FROM character_skills cs2
                JOIN skills s ON s.id = cs2.skill_id
                WHERE cs2.character_id = c.id
            ) AS skills_json
        FROM characters c
        LIMIT 10;
        ",
        )
        .map_err(|e| e.to_string())?;
    let iter = stmt
        .query_map([], |row| {
            // Parse aggregated skills JSON into Vec<Skill>
            let stats_json: String = row.get(14)?;
            let stats: Vec<models::CharacterStat> =
                serde_json::from_str(&stats_json).unwrap_or_default();
            let skills_json: String = row.get(15)?;
            let skills: Vec<models::CharacterSkill> =
                serde_json::from_str(&skills_json).unwrap_or_default();

            #[cfg(debug_assertions)]
            println!("Stats: {}", &stats_json);
            println!("Skills: {}", &skills_json);

            Ok(models::Character {
                id: row.get(0)?,
                name: row.get(1)?,
                race: row.get(2)?,
                class: row.get(3)?,
                level: row.get(4)?,
                hp: row.get(5)?,
                current_hp: row.get(6)?,
                armor_class: row.get(7)?,
                saves: row.get(8)?,
                equipment: row.get(9)?,
                notes: row.get(10)?,
                created_at: row.get(11)?,
                updated_at: row.get(12)?,
                background: row.get(13)?,
                skills,
                stats,
            })
        })
        .map_err(|e| e.to_string())?;

    let mut out = Vec::new();
    for r in iter {
        let char = r.map_err(|e| e.to_string())?;
        println!("{:#?}", &char);
        out.push(char);
    }
    Ok(out)
}
