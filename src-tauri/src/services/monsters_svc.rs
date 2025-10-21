use crate::{
    db::monsters_repo::fetch_monsters, models::monster_models::Monster,
};
use rusqlite::Connection;

pub fn list(conn: &Connection) -> Result<Vec<Monster>, String> {
    match fetch_monsters(conn) {
        Ok(monsters) => Ok(monsters),
        Err(e) => {
            #[cfg(debug_assertions)]
            println!("Error fetching monsters: {}", e);
            Err(e.to_string())
        }
    }
}
