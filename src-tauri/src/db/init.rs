use rusqlite::Connection;
use std::path::PathBuf;
use std::sync::Mutex;

use crate::db::characters_repo;
use crate::db::monsters_repo;

// App state wrapper for sharing the DB connection safely across commands
pub struct Db {
    pub conn: Mutex<Connection>,
}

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
        conn.execute_batch(include_str!("./migrations/001_views.sql"))
            .map_err(|e| e.to_string())?;
        conn.execute("PRAGMA user_version = 1;", [])
            .map_err(|e| e.to_string())?;

        #[cfg(debug_assertions)]
        println!("Migration 1 completed");
    }

    // Seed data for v1
    monsters_repo::seed_monsters(conn)?;
    if cfg!(debug_assertions) {
        characters_repo::seed_mock_character(conn)?;
    }

    Ok(())
}
