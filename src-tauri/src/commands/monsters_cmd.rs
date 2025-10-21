use tauri::State;

use crate::{
    db::init::Db, models::monster_models::Monster, services::monsters_svc,
};

#[tauri::command]
pub fn get_monsters(db: State<'_, Db>) -> Result<Vec<Monster>, String> {
    let conn = db
        .conn
        .lock()
        .map_err(|_| "DB connection poisoned".to_string())?;
    monsters_svc::list(&conn)
}
