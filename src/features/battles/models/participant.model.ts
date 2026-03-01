import { ParticipantDAO } from "../repo/participants.repo";

export class Participant {
    private constructor(
        public ac: number,
        public acMod: number,
        public concentration: boolean,
        public condition: string | null,
        public creatureId: number,
        public hp: number,
        public id: number,
        public initiative: number,
        public name: string,
        public notes: string | null,
        public totalDamage: number,
        public type: string
    ) {}

    static fromDAO(row: ParticipantDAO): Participant {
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
