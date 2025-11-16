import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";

export const insertNewCharacter = async () => {
    const path = await invoke<string>("get_sqlite_db_path");
    const db = await Database.load(`sqlite:${path}`);

    await db.execute("BEGIN TRANSACTION");
    try {
        // Insert into creatures
        const creatureResult = await db.execute(
            "INSERT INTO creatures (name, type, hp, ac) VALUES (?, ?, ?, ?)",
            ["Name", "character", 10, 10]
        );

        const creatureId = creatureResult.lastInsertId;

        // Insert into characters
        await db.execute(
            "INSERT INTO characters (id, player, race, class, level, background, alignment, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [
                creatureId,
                "Player",
                "Race",
                "Class",
                1,
                "Background",
                "Alignment",
                "Notes",
            ]
        );

        // // Insert into character_skills
        // await db.execute(
        //     "INSERT INTO character_skills (character_id, skill_id, proficiency) VALUES (?, ?, ?)",
        //     [creatureId, 1, 0]
        // );

        // // Insert into character_saves
        // await db.execute(
        //     "INSERT INTO character_saves (character_id, save_id, proficiency) VALUES (?, ?, ?)",
        //     [creatureId, 1, 0]
        // );

        // Insert into character_stats
        await db.execute(
            "INSERT INTO creature_stats (creature_id, stat_id, value) VALUES (?1, 1, ?2), (?1, 2, ?3), (?1, 3, ?4), (?1, 4, ?5), (?1, 5, ?6),  (?1, 6, ?7)",
            [creatureId, 11, 10, 12, 14, 16, 18]
        );

        await db.execute("COMMIT");
        return creatureId;
    } catch (error) {
        console.log(error);
        await db.execute("ROLLBACK");
        // throw error;
    }
};
