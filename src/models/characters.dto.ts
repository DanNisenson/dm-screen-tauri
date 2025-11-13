export type CharacterStatDTO = {
    id: number;
    value: number;
};

export type CharacterSkillDTO = {
    id: number;
    proficiency: boolean;
};

export type CharacterSaveDTO = {
    id: number;
    proficiency: boolean;
};

export interface CharacterDTO {
    ac: number;
    background: string;
    class: string;
    createdAt: string;
    currentHp: number;
    equipment: string[];
    hp: number;
    id: string;
    level: number;
    name: string;
    notes: string;
    race: string;
    saves: CharacterSaveDTO[];
    skills: CharacterSkillDTO[];
    stats: CharacterStatDTO[];
    updatedAt: string;
}

export interface CharacterDAO {
    ac: number;
    background: string;
    class: string;
    createdAt: string;
    currentHp: number;
    equipment: string[];
    hp: number;
    id: string;
    level: number;
    name: string;
    notes: string;
    race: string;
    saves: string;
    skills: string;
    stats: string;
    updatedAt: string;
}
