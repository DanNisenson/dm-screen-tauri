-- Base creatures table
CREATE TABLE IF NOT EXISTS creatures (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL, -- 'character', 'monster', etc.
    name TEXT NOT NULL,
    hp INTEGER NOT NULL,
    ac INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_creatures_name ON creatures (name);

-- characters
CREATE TABLE IF NOT EXISTS characters (
    id INTEGER PRIMARY KEY REFERENCES creatures (id) ON DELETE CASCADE,
    player TEXT NOT NULL,
    race TEXT NOT NULL,
    class TEXT NOT NULL,
    level INTEGER NOT NULL,
    background TEXT NOT NULL,
    alignment TEXT NOT NULL,
    -- hp INTEGER NOT NULL,
    -- ac INTEGER NOT NULL,
    notes TEXT NOT NULL
);
-- character skills
CREATE TABLE IF NOT EXISTS character_skills (
    character_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    proficiency BOOLEAN NOT NULL DEFAULT 0 CHECK (proficiency IN (0, 1)),
    FOREIGN KEY (character_id) REFERENCES characters (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_character_skills_character
ON character_skills (character_id);

-- monsters
CREATE TABLE IF NOT EXISTS monsters (
    id INTEGER PRIMARY KEY REFERENCES creatures (id) ON DELETE CASCADE,
    condition_immunities_html VARCHAR(255),
    senses_html VARCHAR(255),
    skills_html VARCHAR(255),
    hp_dice_count INTEGER,
    hp_dice_value INTEGER,
    hp_dice_multiplier INTEGER,
    -- hp_fixed_value INTEGER,
    initiative_bonus INT,
    alignment_id INT,
    size_id INT,
    type_id INT,
    armor_class INT,
    armor_class_description TEXT,
    average_hit_points INT,
    passive_perception INT,
    is_homebrew BOOLEAN,
    challenge_rating_id INT,
    source_id INT,
    source_page_number INT,
    is_legendary BOOLEAN,
    is_mythic BOOLEAN,
    has_lair BOOLEAN,
    avatar_url TEXT,
    large_avatar_url TEXT,
    basic_avatar_url TEXT,
    special_traits_description TEXT,
    actions_description TEXT,
    reactions_description TEXT,
    legendary_actions_description TEXT,
    mythic_actions_description TEXT,
    bonus_actions_description TEXT,
    characteristics_description TEXT,
    lair_description TEXT,
    language_description TEXT,
    language_note TEXT,
    is_legacy BOOLEAN
    -- sub_types TEXT,
    -- environments TEXT,
    -- damage_adjustments TEXT,
    -- condition_immunities TEXT,
    -- swarm BOOLEAN DEFAULT 0 CHECK (swarm IN (0, 1)),
    -- collectionuserid INT,
    -- isreleased BOOLEAN,
    -- url VARCHAR(255),
    -- stats TEXT,
    -- senses TEXT,
    -- saving_throws TEXT,
    -- skills TEXT,
    -- languages TEXT,
    -- movements TEXT,
    -- homebrew_status INT,
    -- version TEXT,
    -- tags TEXT,
    -- sources TEXT,
    -- hide_cr BOOLEAN,
);
-- monster skills
CREATE TABLE IF NOT EXISTS monster_skills (
    monster_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    value INT NOT NULL DEFAULT 0,
    FOREIGN KEY (monster_id) REFERENCES monsters (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_monster_skills_monster
ON monster_skills (monster_id);
-- creature stats
CREATE TABLE IF NOT EXISTS creature_stats (
    creature_id INTEGER NOT NULL,
    stat_id INTEGER NOT NULL,
    value INTEGER NOT NULL,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_stats_creature
ON creature_stats (creature_id);
-- creature saves
CREATE TABLE IF NOT EXISTS creature_saves (
    creature_id INTEGER NOT NULL,
    save_id INTEGER NOT NULL,
    proficiency BOOLEAN NOT NULL DEFAULT 0 CHECK (proficiency IN (0, 1)),
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_saves_creature
ON creature_saves (creature_id);
-- creature senses
CREATE TABLE IF NOT EXISTS creature_senses (
    creature_id INTEGER NOT NULL,
    sense_id INTEGER NOT NULL,
    notes TEXT,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_senses_creature
ON creature_senses (creature_id);
-- creature languages
CREATE TABLE IF NOT EXISTS creature_languages (
    creature_id INTEGER NOT NULL,
    language_id INTEGER NOT NULL,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_languages_creature
ON creature_languages (creature_id);
-- creature movements
CREATE TABLE IF NOT EXISTS creature_movements (
    creature_id INTEGER NOT NULL,
    movement_id INTEGER NOT NULL,
    speed INTEGER NOT NULL,
    notes TEXT,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_movements_creature
ON creature_movements (creature_id);
-- creature subtypes
CREATE TABLE IF NOT EXISTS creature_subtypes (
    creature_id INTEGER NOT NULL,
    subtype_id INTEGER NOT NULL,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_subtypes_creature
ON creature_subtypes (creature_id);
-- creature environments
CREATE TABLE IF NOT EXISTS creature_environments (
    creature_id INTEGER NOT NULL,
    environment_id INTEGER NOT NULL,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_environments_creature
ON creature_environments (creature_id);
-- creature damage adjustments
CREATE TABLE IF NOT EXISTS creature_damage_adjustments (
    creature_id INTEGER NOT NULL,
    damage_adjustment_id INTEGER NOT NULL,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_damage_adjustments_creature
ON creature_damage_adjustments (creature_id);
-- creature condition immunities
CREATE TABLE IF NOT EXISTS creature_condition_immunities (
    creature_id INTEGER NOT NULL,
    condition_immunity_id INTEGER NOT NULL,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_creature_condition_immunities_creature
ON creature_condition_immunities (creature_id);


-- Battles table
CREATE TABLE IF NOT EXISTS battles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Battle participants table
CREATE TABLE IF NOT EXISTS battle_participants (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    battle_id INTEGER NOT NULL,
    creature_id INTEGER NOT NULL,
    total_damage INTEGER NOT NULL DEFAULT 0,
    ac_mod INTEGER NOT NULL DEFAULT 0,
    initiative INTEGER NOT NULL DEFAULT 0,
    condition TEXT,
    concentration INTEGER NOT NULL DEFAULT 0 CHECK (concentration IN (0, 1)),
    notes TEXT,
    FOREIGN KEY (battle_id) REFERENCES battles (id) ON DELETE CASCADE,
    FOREIGN KEY (creature_id) REFERENCES creatures (id) ON DELETE CASCADE
);

-- RULES

-- -- stats
-- CREATE TABLE IF NOT EXISTS stats (
--     id INTEGER PRIMARY KEY AUTOINCREMENT,
--     short_name TEXT NOT NULL,
--     name TEXT NOT NULL,
--     description TEXT NOT NULL
-- );

-- -- skills
-- CREATE TABLE IF NOT EXISTS skills (
--     id INTEGER PRIMARY KEY AUTOINCREMENT,
--     stat_id INTEGER NOT NULL,
--     name TEXT NOT NULL,
--     description TEXT NOT NULL,
--     FOREIGN KEY (stat_id) REFERENCES stats (id) ON DELETE CASCADE
-- );
