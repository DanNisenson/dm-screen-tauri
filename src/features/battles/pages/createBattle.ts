import { getCharacters } from "@/characters/1_application/get-characters.usecase";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";

export const createBattle = async (newBattleName: string) => {
    try {
        console.log("Starting createBattle...");

        // Get database path
        const path = await invoke<string>("get_sqlite_db_path");
        console.log("Database path:", path);

        // Load database
        const db = await Database.load(`sqlite:${path}`);
        console.log("Database loaded");

        // Start transaction
        await db.execute("BEGIN TRANSACTION");

        try {
            // Insert battle
            console.log("Inserting battle...");
            const battleResult = await db.execute(
                "INSERT INTO battles (name) VALUES (?)", // Removed $1 for SQLite compatibility
                [newBattleName]
            );
            const battleId = battleResult.lastInsertId;
            console.log("Battle created with ID:", battleId);

            // Get characters
            console.log("Fetching characters...");
            const characters = await db.select<{ id: number }[]>(
                "SELECT * FROM creatures WHERE type = 'character'"
            );

            console.log(`Found ${characters.length} characters`);

            console.log("characters", characters);

            if (characters.length > 0) {
                // Prepare batch insert
                const placeholders = characters.map(() => "(?, ?)").join(", ");
                const query = `INSERT INTO battle_participants (battle_id, creature_id) VALUES ${placeholders};`;
                const params = characters.flatMap((char) => [
                    battleId,
                    char.id,
                ]);

                console.log("Inserting participants...");
                console.log(query);
                console.log(params);
                await db.execute(query, params);
                console.log("Participants inserted");
            } else {
                console.log("No characters found to add to battle");
            }

            // Commit transaction
            await db.execute("COMMIT");
            console.log("Transaction committed");
        } catch (innerError) {
            // Rollback on error
            console.error("Error in transaction, rolling back:", innerError);
            await db.execute("ROLLBACK");
            throw innerError; // Re-throw to be caught by outer catch
        }
    } catch (error) {
        console.error("Error in createBattle:", error);
        // Show error to user
        alert(
            `Failed to create battle: ${
                error instanceof Error ? error.message : String(error)
            }`
        );
    }
};
