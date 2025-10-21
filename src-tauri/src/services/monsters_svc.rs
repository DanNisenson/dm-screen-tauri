use crate::{
    db::monsters_repo::fetch_monsters, models::monster_models::Monster,
};
use rusqlite::Connection;

pub fn list(
    conn: &Connection,
    limit: i32,
    name_filter: Option<String>,
) -> Result<Vec<Monster>, String> {
    match fetch_monsters(conn, limit, name_filter) {
        Ok(monsters) => Ok(monsters),
        Err(e) => {
            #[cfg(debug_assertions)]
            println!("Error fetching monsters: {}", e);
            Err(e.to_string())
        }
    }
}
