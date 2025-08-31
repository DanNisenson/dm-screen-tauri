use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CharacterStat {
    pub value: i64,
    pub name: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CharacterSkill {
    pub name: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Character {
    pub armor_class: i32,
    pub background: String,
    pub class: String,
    pub created_at: String,
    pub current_hp: i32,
    pub equipment: String,
    pub hp: i32,
    pub id: i64,
    pub level: i32,
    pub name: String,
    pub notes: String,
    pub race: String,
    pub saves: String,
    pub skills: Vec<CharacterSkill>,
    pub stats: Vec<CharacterStat>,
    pub updated_at: String,
    // pub saves: Vec<i32>,
    // pub equipment: Vec<String>,
}
