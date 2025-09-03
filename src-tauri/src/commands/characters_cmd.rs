use tauri::State;

use crate::{db::init::Db, models, services::characters_svc};

#[tauri::command]
pub fn get_characters(
    db: State<'_, Db>,
) -> Result<Vec<models::Character>, String> {
    let conn = db
        .conn
        .lock()
        .map_err(|_| "DB connection poisoned".to_string())?;
    characters_svc::list(&conn)
}
