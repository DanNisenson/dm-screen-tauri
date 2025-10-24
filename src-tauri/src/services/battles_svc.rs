use crate::db::battles_repo;
use rusqlite::Connection;

pub fn create_battle(conn: &Connection, name: &str) -> Result<(), String> {
    match battles_repo::create_battle(conn, name) {
        Ok(_) => Ok(()),
        Err(e) => {
            #[cfg(debug_assertions)]
            println!("Error creating battle: {}", e);
            Err(e.to_string())
        }
    }
}
