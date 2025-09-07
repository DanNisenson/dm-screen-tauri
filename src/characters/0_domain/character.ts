import {
    CharacterStatDTO,
    CharacterDTO,
    CharacterSkillDTO,
    CharacterSaveDTO,
} from "@/models/characters.dto";

export type CharacterStat = CharacterStatDTO & {
    key: string;
    modifier: number;
    name: string;
};

export type CharacterSkill = CharacterSkillDTO & {
    name: string;
    proficiency: boolean;
    totalModifier: number;
};

export type CharacterSave = CharacterSaveDTO & {
    name: string;
    proficiency: boolean;
    totalModifier: number;
};

export type Character = Omit<CharacterDTO, "stats" | "skills" | "saves"> & {
    stats: Map<number, CharacterStat>;
    skills: Map<number, CharacterSkill>;
    saves: Map<number, CharacterSave>;
    passivePerception: number;
    passiveInvestigation: number;
};
