// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
use rusqlite::{params, Connection};
use serde::Serialize;

#[tauri::command]
fn greet(name: &str) -> String {
    format!("Hello, {}! You've been greeted from Rust!", name)
}

#[derive(Serialize)]
struct Note {
    id: i64,
    text: String,
}

fn get_conn() -> Result<Connection, String> {
    let conn = Connection::open("dev.db").map_err(|e| e.to_string())?;
    conn.execute(
        "CREATE TABLE IF NOT EXISTS notes (id INTEGER PRIMARY KEY, text TEXT NOT NULL)",
        [],
    )
    .map_err(|e| e.to_string())?;
    Ok(conn)
}

#[tauri::command]
fn add_note(text: String) -> Result<(), String> {
    let conn = get_conn()?;
    conn.execute("INSERT INTO notes (text) VALUES (?1)", params![text])
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn list_notes() -> Result<Vec<Note>, String> {
    let conn = get_conn()?;
    let mut stmt = conn.prepare("SELECT id, text FROM notes").map_err(|e| e.to_string())?;
    let iter = stmt
        .query_map([], |row| {
            Ok(Note {
                id: row.get(0)?,
                text: row.get(1)?,
            })
        })
        .map_err(|e| e.to_string())?;
    let mut out = Vec::new();
    for r in iter {
        out.push(r.map_err(|e| e.to_string())?);
    }
    Ok(out)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, add_note, list_notes])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
