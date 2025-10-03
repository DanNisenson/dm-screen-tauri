use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct EntityStat {
    pub stat_id: i32,
    pub value: i32,
}


#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MonsterSense {
    pub sense_id: i32,
    pub notes: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MonsterSkill {
    pub skill_id: i32,
    pub value: i32,
    pub additional_bonus: Option<i32>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MonsterLanguage {
    pub language_id: i32,
    pub notes: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MonsterHitPointDice {
    #[serde(default)]
    pub dice_count: i32,
    #[serde(default)]
    pub dice_value: i32,
    #[serde(default)]
    pub dice_multiplier: i32,
    #[serde(default)]
    pub fixed_value: i32,
    #[serde(default)]
    pub dice_string: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MonsterMovement {
    pub movement_id: i32,
    pub speed: i32,
    pub notes: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Monster {
    #[serde(default)]
    pub collection_user_id: i64,
    #[serde(default)]
    pub is_released: bool,
    #[serde(default)]
    pub url: Option<String>,
    #[serde(default)]
    pub condition_immunities_html: Option<String>,
    #[serde(default)]
    pub senses_html: Option<String>,
    #[serde(default)]
    pub skills_html: Option<String>,
    #[serde(default)]
    pub stats: Vec<EntityStat>,
    #[serde(default)]
    pub senses: Vec<MonsterSense>,
    #[serde(default)]
    pub skills: Vec<MonsterSkill>,
    #[serde(default)]
    pub languages: Vec<MonsterLanguage>,
    #[serde(default)]
    pub hit_point_dice: Option<MonsterHitPointDice>,
    pub swarm: Option<bool>,
    #[serde(default)]
    pub movements: Vec<MonsterMovement>,
    #[serde(default)]
    pub homebrew_status: i32,
    #[serde(default)]
    pub initiative_bonus: Option<i32>,
    #[serde(default)]
    pub id: Option<i64>,
    #[serde(default)]
    pub name: Option<String>,
    #[serde(default)]
    pub alignment_id: i32,
    #[serde(default)]
    pub size_id: i32,
    #[serde(default)]
    pub type_id: i32,
    #[serde(default)]
    pub armor_class: i32,
    #[serde(default)]
    pub armor_class_description: Option<String>,
    #[serde(default)]
    pub average_hit_points: i32,
    #[serde(default)]
    pub passive_perception: i32,
    #[serde(default)]
    pub is_homebrew: bool,
    #[serde(default)]
    pub challenge_rating_id: i32,
    #[serde(default)]
    pub source_id: i64,
    #[serde(default)]
    pub source_page_number: i32,
    #[serde(default)]
    pub is_legendary: bool,
    #[serde(default)]
    pub is_mythic: bool,
    #[serde(default)]
    pub has_lair: bool,
    #[serde(default)]
    pub avatar_url: Option<String>,
    #[serde(default)]
    pub large_avatar_url: Option<String>,
    #[serde(default)]
    pub basic_avatar_url: Option<String>,
    pub version: Option<String>,
    #[serde(default)]
    pub sub_types: Vec<i32>,
    #[serde(default)]
    pub environments: Vec<i32>,
    #[serde(default)]
    pub tags: Vec<String>,
    // pub sources: Vec<MonsterSource>,
    #[serde(default)]
    pub damage_adjustments: Vec<i32>,
    #[serde(default)]
    pub condition_immunities: Vec<i32>,
    #[serde(default)]
    pub special_traits_description: Option<String>,
    #[serde(default)]
    pub actions_description: Option<String>,
    #[serde(default)]
    pub reactions_description: Option<String>,
    #[serde(default)]
    pub legendary_actions_description: Option<String>,
    #[serde(default)]
    pub mythic_actions_description: Option<String>,
    #[serde(default)]
    pub bonus_actions_description: Option<String>,
    #[serde(default)]
    pub characteristics_description: Option<String>,
    #[serde(default)]
    pub lair_description: Option<String>,
    #[serde(default)]
    pub language_description: Option<String>,
    #[serde(default)]
    pub language_note: Option<String>,
    #[serde(default)]
    pub hide_cr: bool,
    #[serde(default)]
    pub is_legacy: bool,
}
