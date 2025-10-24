use std::path::PathBuf;
use tauri::Manager;

#[tauri::command]
pub async fn get_sqlite_db_path(
    app: tauri::AppHandle,
) -> Result<String, String> {
    let path = if cfg!(debug_assertions) {
        // <root>/data/dev.db (CARGO_MANIFEST_DIR points to src-tauri)
        let root = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
            .parent()
            .ok_or("cannot resolve project root")?
            .to_path_buf();
        let data_dir = root.join("data");
        std::fs::create_dir_all(&data_dir).map_err(|e| e.to_string())?;
        data_dir.join("dev.db")
    } else {
        // app_data_dir/db/app.db
        let data_dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
        let db_dir = data_dir.join("db");
        std::fs::create_dir_all(&db_dir).map_err(|e| e.to_string())?;
        db_dir.join("app.db")
    };

    Ok(path.to_string_lossy().to_string())
}
