export type BattleBase = {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
};
export type BattleRow = BattleBase & {
    participants: string;
};
export type Battle = BattleBase & {
    participants: Participant[];
};

export type ParticipantRow = {
    ac: number;
    ac_mod: number;
    concentration: number;
    condition: string | null;
    creature_id: number;
    hp: number;
    id: number;
    initiative: number;
    name: string;
    notes: string;
    total_damage: number;
    type: string;
};

export class Participant {
    ac: number;
    acMod: number;
    concentration: boolean | null;
    condition: string | null;
    creatureId: number;
    hp: number;
    id: number;
    initiative: number;
    name: string;
    notes: string;
    totalDamage: number;
    type: string;

    private constructor(
        ac: number,
        acMod: number,
        concentration: boolean | null,
        condition: string | null,
        creatureId: number,
        hp: number,
        id: number,
        initiative: number,
        name: string,
        notes: string,
        totalDamage: number,
        type: string
    ) {
        this.ac = ac;
        this.acMod = acMod;
        this.concentration = concentration;
        this.condition = condition;
        this.creatureId = creatureId;
        this.hp = hp;
        this.id = id;
        this.initiative = initiative;
        this.name = name;
        this.notes = notes;
        this.totalDamage = totalDamage;
        this.type = type;
    }

    static fromRow(row: ParticipantRow): Participant {
        return new Participant(
            row.ac,
            row.ac_mod,
            row.concentration === 1,
            row.condition,
            row.creature_id,
            row.hp,
            row.id,
            row.initiative,
            row.name,
            row.notes,
            row.total_damage ?? 0,
            row.type
        );
    }
}
