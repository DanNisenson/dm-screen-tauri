pub fn load_rules() -> Result<String, String> {
    let rules = include_str!(concat!(
        env!("CARGO_MANIFEST_DIR"),
        "/resources/rules.json"
    ));
    Ok(rules.to_string())
}
