-- rules
CREATE TABLE IF NOT EXISTS stats (
    id INTEGER PRIMARY KEY,
    key TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY,
    stat_id TEXT NOT NULL,
    name TEXT NOT NULL,
    description TEXT NOT NULL
);
-- characters
CREATE TABLE IF NOT EXISTS characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    race TEXT NOT NULL,
    class TEXT NOT NULL,
    level INTEGER NOT NULL,
    hp INTEGER NOT NULL,
    current_hp INTEGER NOT NULL,
    armor_class INTEGER NOT NULL,
    stats TEXT NOT NULL,
    saves TEXT NOT NULL,
    equipment TEXT NOT NULL,
    notes TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    background TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_characters_name ON characters(name);
-- character rules values
CREATE TABLE IF NOT EXISTS character_stats (
    character_id INTEGER NOT NULL,
    stat_id INTEGER NOT NULL,
    value INTEGER NOT NULL,
    PRIMARY KEY (character_id, stat_id),
    FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE,
    FOREIGN KEY (stat_id) REFERENCES stats(id) ON DELETE RESTRICT
);
CREATE INDEX IF NOT EXISTS idx_character_stats_character ON character_stats(character_id);
CREATE TABLE IF NOT EXISTS character_skills (
    character_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    proficiency BOOLEAN NOT NULL DEFAULT 0 CHECK (proficiency IN (0, 1)),
    PRIMARY KEY (character_id, skill_id),
    FOREIGN KEY (character_id) REFERENCES characters(id) ON DELETE CASCADE,
    FOREIGN KEY (skill_id) REFERENCES skills(id) ON DELETE RESTRICT
);
-- Helpful index if you often query by character
CREATE INDEX IF NOT EXISTS idx_character_skills_character ON character_skills(character_id);