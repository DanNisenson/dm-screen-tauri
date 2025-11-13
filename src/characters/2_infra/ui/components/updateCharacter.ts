import { Character } from "@/characters/0_domain/character";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";

export const updateCharacter = async (
    id: Character["id"],
    data: Partial<Character>
) => {
    try {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);

        // Start a transaction
        await db.execute("BEGIN");

        // Update basic character info in creatures table
        const creatureUpdates: Record<string, any> = {};

        if (data.name) {
            creatureUpdates.name = data.name;
        }
        if (data.hp) {
            creatureUpdates.hp = data.hp;
        }
        if (data.ac) {
            creatureUpdates.ac = data.ac;
        }

        if (Object.keys(creatureUpdates).length > 0) {
            const setClause = Object.keys(creatureUpdates)
                .map((key, i) => `${key} = ?`)
                .join(", ");
            const values = Object.values(creatureUpdates);

            await db.execute(
                `UPDATE creatures 
                     SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
                     WHERE id = ?`,
                [...values, id]
            );
        }

        // Update character-specific fields in characters table
        const characterUpdates: Record<string, any> = {};

        if (data.race) {
            characterUpdates.race = data.race;
        }
        if (data.class) {
            characterUpdates.class = data.class;
        }
        if (data.level) {
            characterUpdates.level = data.level;
        }
        if (data.background) {
            characterUpdates.background = data.background;
        }
        if (data.notes) {
            characterUpdates.notes = data.notes;
        }

        if (Object.keys(characterUpdates).length > 0) {
            const setClause = Object.keys(characterUpdates)
                .map((key) => `${key} = ?`)
                .join(", ");
            const values = Object.values(characterUpdates);

            await db.execute(
                `UPDATE characters 
                     SET ${setClause} 
                     WHERE id = ?`,
                [...values, id]
            );
        }

        // Update stats if provided
        if (data.stats) {
            for (const [statId, stat] of data.stats.entries()) {
                await db.execute(
                    `UPDATE creature_stats 
                         SET value = ? 
                         WHERE creature_id = ? AND stat_id = ?`,
                    [stat.value, id, statId]
                );
            }
        }

        // Update skills if provided
        if (data.skills) {
            for (const [skillId, skill] of data.skills.entries()) {
                await db.execute(
                    `UPDATE character_skills 
                         SET proficiency = ? 
                         WHERE character_id = ? AND skill_id = ?`,
                    [skill.proficiency ? 1 : 0, id, skillId]
                );
            }
        }

        // Update saves if provided
        if (data.saves) {
            for (const [saveId, save] of data.saves.entries()) {
                await db.execute(
                    `UPDATE creature_saves 
                         SET proficiency = ? 
                         WHERE creature_id = ? AND save_id = ?`,
                    [save.proficiency ? 1 : 0, id, saveId]
                );
            }
        }

        // Commit the transaction
        await db.execute("COMMIT");

        return true;
    } catch (error) {
        console.error("Error updating character:", error);
        // Rollback in case of error
        try {
            const path = await invoke<string>("get_sqlite_db_path");
            const db = await Database.load(`sqlite:${path}`);
            await db.execute("ROLLBACK");
        } catch (rollbackError) {
            console.error("Error during rollback:", rollbackError);
        }
        throw error;
    }
};
