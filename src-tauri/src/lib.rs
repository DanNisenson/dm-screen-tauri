// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/

mod commands;
mod db;
mod mappers;
mod models;
mod services;

use rusqlite::Connection;
use std::path::PathBuf;
use std::sync::Mutex;
use tauri::Manager;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_sql::Builder::new().build())
        .setup(|app| {
            let db_path = get_data_dir(app)?;
            let mut conn: Connection = db::init::get_conn(&db_path)?;
            db::init::init_db(&mut conn)?;
            app.manage(db::init::Db {
                conn: Mutex::new(conn),
            });

            #[cfg(debug_assertions)] // only include this code on debug builds
            {
                let window = app.get_webview_window("main").unwrap();
                window.open_devtools();
                //   window.close_devtools();
            }

            Ok(())
        })
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            commands::characters_cmd::get_characters,
            commands::monsters_cmd::get_monsters,
            commands::rules_cmd::get_rules,
            commands::db_cmd::get_sqlite_db_path,
            commands::system_cmd::get_system_info,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

fn get_data_dir(app: &tauri::App) -> Result<PathBuf, String> {
    if cfg!(debug_assertions) {
        println!("Using dev DB");
        return get_dev_db_path();
    } else {
        println!("Using prod DB");
        return get_prod_db_path(app);
    }
}

fn get_dev_db_path() -> Result<PathBuf, String> {
    // Resolve <root>/data/dev.db (CARGO_MANIFEST_DIR points to src-tauri)
    let root = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .parent() // go from src-tauri -> <root>
        .ok_or("cannot resolve project root")?
        .to_path_buf();
    let data_dir = root.join("data");
    std::fs::create_dir_all(&data_dir).map_err(|e| e.to_string())?;

    let path = data_dir.join("dev.db");
    Ok(path)
}

fn get_prod_db_path(app: &tauri::App) -> Result<PathBuf, String> {
    let data_dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    let db_dir = data_dir.join("db"); // optional subdir to keep things tidy
    std::fs::create_dir_all(&db_dir).map_err(|e| e.to_string())?;

    let path = db_dir.join("app.db");
    Ok(path)
}
