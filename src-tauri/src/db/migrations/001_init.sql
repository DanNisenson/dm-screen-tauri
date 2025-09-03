-- characters
CREATE TABLE IF NOT EXISTS characters (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player TEXT NOT NULL,
    name TEXT NOT NULL,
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
CREATE INDEX IF NOT EXISTS idx_characters_name ON characters (name);
-- character stats
CREATE TABLE IF NOT EXISTS character_stats (
    character_id INTEGER NOT NULL,
    stat_id INTEGER NOT NULL,
    value INTEGER NOT NULL,
    FOREIGN KEY (character_id) REFERENCES characters (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_character_stats_character ON character_stats (
    character_id
);
-- character skills
CREATE TABLE IF NOT EXISTS character_skills (
    character_id INTEGER NOT NULL,
    skill_id INTEGER NOT NULL,
    proficiency BOOLEAN NOT NULL DEFAULT 0 CHECK (proficiency IN (0, 1)),
    FOREIGN KEY (character_id) REFERENCES characters (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_character_skills_character ON character_skills (
    character_id
);
-- character saves
CREATE TABLE IF NOT EXISTS character_saves (
    character_id INTEGER NOT NULL,
    save_id INTEGER NOT NULL,
    proficiency BOOLEAN NOT NULL DEFAULT 0 CHECK (proficiency IN (0, 1)),
    FOREIGN KEY (character_id) REFERENCES characters (id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_character_saves_character ON character_saves (
    character_id
);
