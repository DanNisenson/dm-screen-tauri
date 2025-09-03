use crate::services::rules_svc;

#[tauri::command]
pub fn get_rules() -> Result<String, String> {
    rules_svc::load_rules()
}
