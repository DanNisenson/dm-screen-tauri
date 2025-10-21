use serde::{Deserialize, Serialize};

pub mod monster_models;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CharacterStat {
    pub id: i32,
    pub value: i32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CharacterSkill {
    pub id: i32,
    pub proficiency: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CharacterSave {
    pub id: i32,
    pub proficiency: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CharacterTemplate<T> {
    pub ac: i32,
    pub alignment: String,
    pub background: String,
    pub class: String,
    pub current_hp: i32,
    pub id: T,
    pub level: i32,
    pub max_hp: i32,
    pub name: String,
    pub notes: String,
    pub player: String,
    pub race: String,
    pub temp_hp: i32,
    pub stats: Vec<CharacterStat>,
    pub skills: Vec<CharacterSkill>,
    pub saves: Vec<CharacterSave>,
}

pub type Character = CharacterTemplate<i64>;
pub type NewCharacter = CharacterTemplate<()>;
