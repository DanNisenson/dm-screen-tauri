import { invoke } from "@tauri-apps/api/core";
import { MonsterDTO } from "../monster.dto";

export const getMonstersInvoke = async () => {
    try {
        const dtos = await invoke<MonsterDTO[]>("get_monsters");
        return dtos;
    } catch (error) {
        console.error("Failed to get monsters:", error);
        return [];
    }
};
