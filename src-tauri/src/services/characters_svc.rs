use crate::{db::characters_repo as repo, models};
use rusqlite::Connection;

pub fn list(conn: &Connection) -> Result<Vec<models::Character>, String> {
    match repo::fetch_characters(conn) {
        Ok(characters) => Ok(characters),
        Err(e) => {
            #[cfg(debug_assertions)]
            println!("Error fetching characters: {}", e);
            Err(e.to_string())
        },
    }
}
