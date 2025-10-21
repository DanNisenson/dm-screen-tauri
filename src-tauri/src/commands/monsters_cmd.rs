use tauri::State;

use crate::{
    db::init::Db, models::monster_models::Monster, services::monsters_svc,
};

#[tauri::command(rename_all = "snake_case")]
pub fn get_monsters(
    db: State<'_, Db>,
    limit: i32,
    name_filter: Option<String>,
) -> Result<Vec<Monster>, String> {
    let conn = db
        .conn
        .lock()
        .map_err(|_| "DB connection poisoned".to_string())?;
    println!("limit: {}, name_filter: {:?}", limit, name_filter);
    monsters_svc::list(&conn, limit, name_filter)
}
