use std::collections::HashMap;

#[tauri::command]
pub fn get_system_info() -> HashMap<String, String> {
    let mut info = HashMap::new();

    // Add system information
    info.insert("os".to_string(), std::env::consts::OS.to_string());
    info.insert("arch".to_string(), std::env::consts::ARCH.to_string());
    info.insert(
        "app_version".to_string(),
        env!("CARGO_PKG_VERSION").to_string(),
    );
    info.insert("app_name".to_string(), env!("CARGO_PKG_NAME").to_string());

    // Add environment information
    if let Ok(home) = std::env::var("HOME") {
        info.insert("home_dir".to_string(), home);
    }

    // Get Rust version at runtime
    if let Ok(version) = std::process::Command::new("rustc")
        .arg("--version")
        .output()
        .map(|output| String::from_utf8_lossy(&output.stdout).to_string())
    {
        info.insert("rust_version".to_string(), version.trim().to_string());
    } else {
        info.insert("rust_version".to_string(), "Unknown".to_string());
    }

    info
}
