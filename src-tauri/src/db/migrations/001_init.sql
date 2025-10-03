-- Base entities table
CREATE TABLE IF NOT EXISTS entities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL, -- 'character', 'monster', etc.
    name TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_entities_name ON entities (name);

-- characters
CREATE TABLE IF NOT EXISTS characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entity_id INTEGER NOT NULL,
    player TEXT NOT NULL,
    race TEXT NOT NULL,
    class TEXT NOT NULL,
    level INTEGER NOT NULL,
    background TEXT NOT NULL,
    alignment TEXT NOT NULL,
    max_hp INTEGER NOT NULL,
    current_hp INTEGER NOT NULL,
    temp_hp INTEGER NOT NULL,
    ac INTEGER NOT NULL,
    notes TEXT NOT NULL
);

-- monsters
CREATE TABLE IF NOT EXISTS monsters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entity_id INTEGER NOT NULL,
    -- collectionuserid INT,
    -- isreleased BOOLEAN,
    -- url VARCHAR(255),
    condition_immunities_html VARCHAR(255),
    senses_html VARCHAR(255),
    skills_html VARCHAR(255),
    -- stats TEXT,
    -- senses TEXT,
    -- saving_throws TEXT,
    -- skills TEXT,
    -- languages TEXT,
    hp_dice_count INTEGER,
    hp_dice_value INTEGER,
    hp_dice_multiplier INTEGER,
    hp_fixed_value INTEGER,
    swarm BOOLEAN DEFAULT 0 CHECK (swarm IN (0, 1)),
    -- movements TEXT,
    -- homebrew_status INT,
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
    -- version TEXT,
    sub_types TEXT,
    environments TEXT,
    -- tags TEXT,
    -- sources TEXT,
    damage_adjustments TEXT,
    condition_immunities TEXT,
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
    -- hide_cr BOOLEAN,
    is_legacy BOOLEAN,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);

-- entity stats
CREATE TABLE IF NOT EXISTS entity_stats (
    entity_id INTEGER NOT NULL,
    stat_id INTEGER NOT NULL,
    value INTEGER NOT NULL,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entity_stats_entity ON entity_stats (
    entity_id
);
-- entity skills
CREATE TABLE IF NOT EXISTS entity_skills (
    entity_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    proficiency BOOLEAN NOT NULL DEFAULT 0 CHECK (proficiency IN (0, 1)),
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entity_skills_entity ON entity_skills (
    entity_id
);
-- entity saves
CREATE TABLE IF NOT EXISTS entity_saves (
    entity_id INTEGER NOT NULL,
    save_id INTEGER NOT NULL,
    proficiency BOOLEAN NOT NULL DEFAULT 0 CHECK (proficiency IN (0, 1)),
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entity_saves_entity ON entity_saves (
    entity_id
);
-- entity senses
CREATE TABLE IF NOT EXISTS entity_senses (
    entity_id INTEGER NOT NULL,
    sense_id INTEGER NOT NULL,
    notes TEXT,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entity_senses_entity ON entity_senses (
    entity_id
);
-- entity languages
CREATE TABLE IF NOT EXISTS entity_languages (
    entity_id INTEGER NOT NULL,
    language_id INTEGER NOT NULL,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entity_languages_entity ON entity_languages (
    entity_id
);
-- entity movements
CREATE TABLE IF NOT EXISTS entity_movements (
    entity_id INTEGER NOT NULL,
    movement_id INTEGER NOT NULL,
    speed INTEGER NOT NULL,
    notes TEXT,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entity_movements_entity ON entity_movements (
    entity_id
);
-- entity subtypes
CREATE TABLE IF NOT EXISTS entity_subtypes (
    entity_id INTEGER NOT NULL,
    subtype_id INTEGER NOT NULL,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entity_subtypes_entity ON entity_subtypes (
    entity_id
);
-- entity environments
CREATE TABLE IF NOT EXISTS entity_environments (
    entity_id INTEGER NOT NULL,
    environment_id INTEGER NOT NULL,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS
idx_entity_environments_entity ON entity_environments (
    entity_id
);
-- entity damage adjustments
CREATE TABLE IF NOT EXISTS entity_damage_adjustments (
    entity_id INTEGER NOT NULL,
    damage_adjustment_id INTEGER NOT NULL,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS
idx_entity_damage_adjustments_entity ON entity_damage_adjustments (
    entity_id
);
-- entity condition immunities
CREATE TABLE IF NOT EXISTS entity_condition_immunities (
    entity_id INTEGER NOT NULL,
    condition_immunity_id INTEGER NOT NULL,
    FOREIGN KEY (entity_id) REFERENCES entities (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS
idx_entity_condition_immunities_entity ON entity_condition_immunities (
    entity_id
);
