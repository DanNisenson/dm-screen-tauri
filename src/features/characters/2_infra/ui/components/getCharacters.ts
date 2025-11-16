import { Character } from "@/features/characters/0_domain/character";
import { CharacterMapper } from "@/features/characters/0_domain/dto-to-character";
import { CharacterDAO, CharacterDTO } from "@/models/characters.dto";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";

export const getCharacters = async (): Promise<Character[]> => {
    const path = await invoke<string>("get_sqlite_db_path");
    const db = await Database.load(`sqlite:${path}`);

    let daos = await db.select<CharacterDAO[]>(
        "SELECT * FROM character_details"
    );

    const dtos: CharacterDTO[] = daos.map((c) => ({
        ...c,
        stats: JSON.parse(c.stats),
        saves: JSON.parse(c.saves),
        skills: JSON.parse(c.skills),
    }));

    const mapper = new CharacterMapper();
    const characters = dtos.map((dto) => mapper.dtoToCharacter(dto));

    return characters;
};
