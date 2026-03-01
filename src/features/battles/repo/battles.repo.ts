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

export const battlesRepo = {
    getBattle,
};
