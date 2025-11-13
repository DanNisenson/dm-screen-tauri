import {
    CharacterDTO,
    CharacterSaveDTO,
    CharacterSkillDTO,
    CharacterStatDTO,
} from "@/models/characters.dto";
import { Skill } from "@/models/rules";
import { getStatModifier } from "@/services/rules.service";
import rules from "../../../src-tauri/resources/rules.json";
import {
    Character,
    CharacterSave,
    CharacterSkill,
    CharacterStat,
} from "./character";

export class CharacterMapper {
    dtoToCharacter(c: CharacterDTO): Character {
        const statsMap = this.dtosToStats(c.stats);
        return {
            ...c,
            stats: statsMap,
            skills: this.dtosToSkills(c.skills, statsMap, c.level),
            saves: this.dtosToSaves(c.saves, statsMap, c.level),
            passivePerception: this.getPassivePerception(statsMap),
            passiveInvestigation: this.getPassiveInvestigation(statsMap),
        };
    }

    private dtosToStats(statsDto: CharacterStatDTO[]): Character["stats"] {
        statsDto.sort((a, b) => a.id - b.id);
        const stats = new Map<number, CharacterStat>();
        for (const statDto of statsDto) {
            stats.set(statDto.id, this.dtoToStat(statDto));
        }
        return stats;
    }

    private dtosToSkills(
        skillsDto: CharacterSkillDTO[],
        statsMap: Character["stats"],
        level: number
    ): Character["skills"] {
        skillsDto.sort((a, b) => a.id - b.id);
        const skills = new Map<number, CharacterSkill>();
        for (const skillDto of skillsDto) {
            const skillRule = rules.abilitySkills.find(
                (s) => s.id == skillDto.id
            );
            if (!skillRule) throw new Error(`Skill ${skillDto.id} not found`);
            const stat = statsMap.get(skillRule.stat);
            if (!stat) throw new Error(`Stat ${skillRule.stat} not found`);

            skills.set(
                skillDto.id,
                this.dtoToSkill(
                    skillRule as any,
                    skillDto,
                    stat.modifier,
                    level
                )
            );
        }
        return skills;
    }

    private dtosToSaves(
        savesDto: CharacterSaveDTO[],
        statsMap: Character["stats"],
        level: number
    ): Map<number, CharacterSave> {
        savesDto.sort((a, b) => a.id - b.id);
        const saves = new Map<number, CharacterSave>();
        for (const saveDto of savesDto) {
            const stat = statsMap.get(saveDto.id);
            if (!stat) throw new Error(`Stat ${saveDto.id} not found`);

            saves.set(
                saveDto.id,
                this.dtoToSave(saveDto, stat.modifier, level)
            );
        }
        return saves;
    }

    private dtoToStat(statDto: CharacterStatDTO): CharacterStat {
        const stat = rules.stats.find((s) => s.id == statDto.id);
        if (!stat) {
            throw new Error(`Stat ${statDto.id} not found`);
        }
        return {
            ...statDto,
            key: stat.key,
            modifier: getStatModifier(statDto.value),
            name: stat.name,
        };
    }

    private dtoToSkill(
        skillRule: Skill,
        skillDto: CharacterSkillDTO,
        modifier: number,
        level: number
    ): CharacterSkill {
        const proficiencyBonus = this.getProficiencyBonus(level);

        return {
            ...skillDto,
            name: skillRule.name,
            totalModifier: skillDto.proficiency
                ? proficiencyBonus + modifier
                : modifier,
        };
    }

    private dtoToSave(
        saveDto: CharacterSaveDTO,
        modifier: number,
        level: number
    ): CharacterSave {
        const save = rules.stats.find((s) => s.id == saveDto.id);
        if (!save) throw new Error(`Save ${saveDto.id} not found`);
        const proficiencyBonus = saveDto.proficiency
            ? this.getProficiencyBonus(level)
            : 0;

        return {
            ...saveDto,
            name: save.name,
            totalModifier: proficiencyBonus + modifier,
        };
    }

    private getProficiencyBonus(level: number): number {
        return Math.floor((level - 1) / 4) + 2;
    }

    private getPassivePerception(statsMap: Character["stats"]): number {
        const wisdom = statsMap.get(5);
        if (!wisdom) throw new Error("Stat Wisdom not found");
        return 10 + wisdom.modifier;
    }

    private getPassiveInvestigation(statsMap: Character["stats"]): number {
        const intelligence = statsMap.get(4);
        if (!intelligence) throw new Error("Stat Intelligence not found");
        return 10 + intelligence.modifier;
    }
}
