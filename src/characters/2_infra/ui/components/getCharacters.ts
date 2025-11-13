import { CharacterDAO, CharacterDTO } from "@/models/characters.dto";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";

export const getCharacters = async (): Promise<CharacterDTO[]> => {
    const path = await invoke<string>("get_sqlite_db_path");
    const db = await Database.load(`sqlite:${path}`);

    let daos = await db.select<CharacterDAO[]>(
        "SELECT * FROM character_details"
    );

    const dtos = daos.map((c) => ({
        ...c,
        stats: JSON.parse(c.stats),
        saves: JSON.parse(c.saves),
        skills: JSON.parse(c.skills),
    }));

    return dtos;
};
