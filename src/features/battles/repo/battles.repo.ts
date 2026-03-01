import { DB } from "@/persistence/db";
import { Battle } from "../models/battle.model";

export type BattleDAO = {
    created_at: string;
    id: number;
    name: string;
    notes: string;
    updated_at: string;
};

const getBattle = async (id: number): Promise<Battle> => {
    const query = `
        SELECT 
            created_at,
            id,
            name,
            notes,
            updated_at
        FROM battles
        WHERE id = $1;`;

    const daos = await DB.select<BattleDAO[]>(query, [id]);
    if (!daos.length) throw new Error("Battle not found");
    return Battle.fromDAO(daos[0]);
};

const updateBattle = async (battle: Battle): Promise<void> => {
    const query = `
        UPDATE battles
        SET name = $1, notes = $2, updated_at = datetime('now')
        WHERE id = $3;`;

    await DB.execute(query, [battle.name, battle.notes, battle.id]);
};

export const battlesRepo = {
    getBattle,
    updateBattle,
};
