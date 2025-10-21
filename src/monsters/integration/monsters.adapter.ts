import { invoke } from "@tauri-apps/api/core";
import { MonsterDTO } from "../monster.dto";

export const getMonstersInvoke = async (limit = 20, nameFilter = "") => {
    try {
        const dtos = await invoke<MonsterDTO[]>("get_monsters", {
            limit,
            name_filter: nameFilter,
        });
        return dtos;
    } catch (error) {
        console.error("Failed to get monsters:", error);
        return [];
    }
};
