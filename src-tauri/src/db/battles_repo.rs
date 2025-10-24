use rusqlite::{params, Connection};

pub fn create_battle(
    conn: &Connection,
    name: &str,
) -> Result<i64, rusqlite::Error> {
    let query = "INSERT INTO battles (name) VALUES (:name) RETURNING id, name, created_at, updated_at";
    let mut stmt = conn.prepare(query)?;
    let id = stmt.query_row(params![name], |row| row.get(0))?;
    return Ok(id);
}
