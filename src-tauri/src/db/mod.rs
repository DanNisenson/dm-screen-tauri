use rusqlite::{params, Connection};
use serde_json::Value;
use std::path::PathBuf;

pub fn get_conn(db_path: &PathBuf) -> Result<Connection, String> {
    // In development, start from a clean DB each run
    if cfg!(debug_assertions) {
        let _ = std::fs::remove_file(&db_path);
        let _ = std::fs::remove_file(db_path.with_extension("db-wal"));
        let _ = std::fs::remove_file(db_path.with_extension("db-shm"));

        #[cfg(debug_assertions)]
        println!("Cleared dev DB");
    }

    let conn = Connection::open(db_path).map_err(|e| e.to_string())?;
    // Recommended toggles
    conn.execute("PRAGMA foreign_keys = ON;", [])
        .map_err(|e| e.to_string())?;
    // PRAGMA journal_mode returns a row; use query_row to avoid 'Execute returned results'
    conn.query_row("PRAGMA journal_mode = WAL;", [], |_row| Ok(()))
        .map_err(|e| e.to_string())?;
    Ok(conn)
}

pub fn init_db(conn: &mut Connection) -> Result<(), String> {
    // Read current version
    let current: i64 = conn
        .query_row("PRAGMA user_version;", [], |row| row.get(0))
        .map_err(|e| e.to_string())?;

    // Migration 1
    if current < 1 {
        #[cfg(debug_assertions)]
        println!("Running migration 1");

        conn.execute_batch(include_str!("./migrations/001_init.sql"))
            .map_err(|e| e.to_string())?;
        conn.execute("PRAGMA user_version = 1;", [])
            .map_err(|e| e.to_string())?;
    }

    // Seed data for v1
    seed_rules(conn)?;
    seed_mock_character(conn)?;

    Ok(())
}

fn seed_rules(conn: &mut Connection) -> Result<(), String> {
    let rules = include_str!("./seed/rules.json");
    let v = serde_json::from_str(rules).map_err(|e| e.to_string())?;

    seed_stats(conn, &v)?;
    seed_skills(conn, &v)?;

    #[cfg(debug_assertions)]
    println!("Seeded rules");

    Ok(())
}

fn seed_stats(conn: &mut Connection, rules: &Value) -> Result<(), String> {
    if is_seeded(conn, "stats")? {
        return Ok(());
    }

    let stats = rules
        .get("stats")
        .and_then(|x| x.as_array())
        .ok_or_else(|| "Seed stats: missing or invalid 'stats'".to_string())?;

    let tx = conn.transaction().map_err(|e| e.to_string())?;

    for stat in stats {
        let id = stat
            .get("id")
            .and_then(|x| x.as_i64())
            .ok_or_else(|| "Seed stats: missing or invalid 'id'".to_string())?;
        let key =
            stat.get("key").and_then(|x| x.as_str()).ok_or_else(|| {
                "Seed stats: missing or invalid 'key'".to_string()
            })?;
        let name =
            stat.get("name").and_then(|x| x.as_str()).ok_or_else(|| {
                "Seed stats: missing or invalid 'name'".to_string()
            })?;
        let description = stat
            .get("compendiumText")
            .and_then(|x| x.as_str())
            .ok_or_else(|| {
            "Seed stats: missing or invalid 'description'".to_string()
        })?;

        tx.execute(
            "INSERT INTO stats (id, key, name, description) \
            VALUES (?1, ?2, ?3, ?4)",
            params![id, key, name, description],
        )
        .map_err(|e| e.to_string())?;
    }

    tx.commit().map_err(|e| e.to_string())
}

fn seed_skills(conn: &mut Connection, rules: &Value) -> Result<(), String> {
    if is_seeded(conn, "skills")? {
        return Ok(());
    }

    let Some(skills) = rules.get("abilitySkills").and_then(|x| x.as_array())
    else {
        // Nothing to seed
        return Ok(());
    };

    let tx = conn.transaction().map_err(|e| e.to_string())?;

    for item in skills {
        let id = item.get("id").and_then(|x| x.as_i64()).ok_or_else(|| {
            "Seed skills: missing or invalid 'id'".to_string()
        })?;
        let name =
            item.get("name").and_then(|x| x.as_str()).ok_or_else(|| {
                "Seed skills: missing or invalid 'name'".to_string()
            })?;
        let description = item
            .get("description")
            .and_then(|x| x.as_str())
            .ok_or_else(|| {
                "Seed skills: missing or invalid 'description'".to_string()
            })?;
        let stat_id =
            item.get("stat").and_then(|x| x.as_i64()).ok_or_else(|| {
                "Seed skills: missing or invalid 'stat'".to_string()
            })?;

        tx.execute(
            "INSERT INTO skills (id, stat_id, name, description)
             VALUES (?1, ?2, ?3, ?4)
             ON CONFLICT(id) DO NOTHING",
            params![id, stat_id, name, description],
        )
        .map_err(|e| e.to_string())?;
    }

    tx.commit().map_err(|e| e.to_string())
}

fn is_seeded(conn: &Connection, table: &str) -> Result<bool, String> {
    let sql = format!("SELECT COUNT(1) FROM {}", table);
    let existing: i64 = conn
        .query_row(&sql, [], |row| row.get(0))
        .map_err(|e| e.to_string())?;

    Ok(existing > 0)
}

//

fn seed_mock_character(conn: &mut Connection) -> Result<(), String> {
    // Avoid duplicate seeding
    let existing: i64 = conn
        .query_row("SELECT COUNT(1) FROM characters;", [], |row| row.get(0))
        .map_err(|e| e.to_string())?;
    if existing > 0 {
        return Ok(());
    }

    let tx = conn.transaction().map_err(|e| e.to_string())?;

    // Insert mock character and get its id
    let char_id: i64 = tx
        .query_row(
            "INSERT INTO characters (
                name, race, class, level,
                hp, current_hp, armor_class,
                stats, saves, equipment,
                notes, created_at, updated_at, background
            ) VALUES (
                ?1, ?2, ?3, ?4,
                ?5, ?6, ?7,
                ?8, ?9, ?10,
                ?11, datetime('now'), datetime('now'), ?12
            ) RETURNING id",
            params![
                "Aria Nightbreeze",
                "Elf",
                "Rogue",
                3_i64,
                24_i64,
                21_i64,
                14_i64,
                // JSON fields stored as TEXT
                "{\"str\":8,\"dex\":16,\"con\":12,\"int\":14,\"wis\":10,\"cha\":13}",
                "[2,5]",
                "[\"Shortsword\",\"Dagger\",\"Thieves' Tools\",\"Leather Armor\"]",
                "Light-footed scout from the northern woods.",
                "Grew up in a ranger enclave; freelances for coin.",
            ],
            |row| row.get(0),
        )
        .map_err(|e| e.to_string())?;

    #[cfg(debug_assertions)]
    println!("Seeded mock character");

    tx.execute(
        "INSERT INTO character_stats (character_id, stat_id, value) VALUES (?1, ?2, ?3)",
        params![char_id, 1_i64, 18_i64],
    )
    .map_err(|e| e.to_string())?;
    tx.execute(
        "INSERT INTO character_stats (character_id, stat_id, value) VALUES (?1, ?2, ?3)",
        params![char_id, 2_i64, 20_i64],
    )
    .map_err(|e| e.to_string())?;
    tx.execute(
        "INSERT INTO character_skills (character_id, skill_id, proficiency) VALUES (?1, ?2, ?3)",
        params![char_id, 3_i64, 1_i64],
    )
    .map_err(|e| e.to_string())?;
    tx.execute(
        "INSERT INTO character_skills (character_id, skill_id, proficiency) VALUES (?1, ?2, ?3)",
        params![char_id, 4_i64, 1_i64],
    )
    .map_err(|e| e.to_string())?;

    #[cfg(debug_assertions)]
    println!("Added related data to mock character");

    tx.commit().map_err(|e| e.to_string())
}
