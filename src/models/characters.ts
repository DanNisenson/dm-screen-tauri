export type StatId = 1 | 2 | 3 | 4 | 5 | 6;
export type CharacterStats = Record<StatId, number>;

export type Stat = {
    id: StatId;
    key: string;
    name: string;
    compendiumText: string;
};

export interface Character {
    id: string;
    name: string;
    race: string;
    class: string;
    level: number;
    hp: number;
    currentHp: number;
    armorClass: number;
    stats: CharacterStats;
    skills: number[];
    saves: number[];
    equipment: string[];
    notes: string;
    createdAt: string;
    updatedAt: string;
    background: string;
}
