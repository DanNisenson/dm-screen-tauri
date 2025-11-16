import { CharacterMapper } from "@/characters/0_domain/dto-to-character";
import { CharacterDTO } from "@/models/characters.dto";
import { invoke } from "@tauri-apps/api/core";

export const getCharactersInvoke = async () => {
    try {
        const dtos = await invoke<CharacterDTO[]>("get_characters");
        const mapper = new CharacterMapper();
        const characters = dtos.map((dto) => mapper.dtoToCharacter(dto));
        return characters;
    } catch (error) {
        console.error("Failed to get characters:", error);
        return [];
    }
};
