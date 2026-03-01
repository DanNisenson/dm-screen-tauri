import { DB } from "@/persistence/db";
import { ParticipantRow } from "../pages/battles.types";
import { Participant } from "../models/participant.model";

export type ParticipantDAO = {
    ac_mod: number;
    ac: number;
    battle_id: number;
    concentration: number;
    condition: string | null;
    creature_id: number;
    hp: number;
    id: number;
    initiative: number;
    name: string;
    notes: string | null;
    total_damage: number;
    type: string;
};

const getParticipants = async (battleId: number): Promise<Participant[]> => {
    const query = `
        SELECT
            bp.ac_mod,
            bp.concentration,
            bp.condition,
            bp.creature_id,
            bp.id,
            bp.initiative,
            bp.notes,
            bp.total_damage,
            c.ac,
            c.hp,
            c.name,
            c.type
        FROM battle_participants AS bp
        LEFT JOIN creatures AS c ON bp.creature_id = c.id
        WHERE bp.battle_id = $1
        ORDER BY bp.initiative DESC;
        `;

    const daos = await DB.select<ParticipantDAO[]>(query, [battleId]);
    const dtos = daos.map((dao) => Participant.fromDAO(dao));
    return dtos;
};

const insertParticipant = async (battleId: number, creatureId: number) => {
    const query = `
        INSERT INTO battle_participants (battle_id, creature_id)
        VALUES ($1, $2);
        `;
    await DB.execute(query, [battleId, creatureId]);
};

export const participantsRepo = {
    getParticipants,
    insertParticipant,
};
