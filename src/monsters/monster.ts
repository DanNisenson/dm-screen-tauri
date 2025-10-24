import {
    MonsterDTO,
    MonsterHitPointDice,
    MonsterLanguage,
    MonsterMovement,
    MonsterSense,
    MonsterSkill,
    ParticipantStat,
} from "./monster.dto";
import rules from "@/assets/rules.json";

export class MonsterSummary {
    cr: number;
    id: number;
    name: string;
    type: string;

    constructor(id: number, name: string, typeId: number, crId: number) {
        this.id = id;
        this.name = name;
        (this.type = rules.monsterTypes.find((t) => t.id === typeId)!.name),
            (this.cr = rules.challengeRatings.find(
                (cr) => cr.id === crId
            )!.value);
    }

    static fromDto(dto: MonsterDTO): MonsterSummary {
        return new MonsterSummary(
            dto.id,
            dto.name,
            dto.typeId,
            dto.challengeRatingId
        );
    }
}

export class Monster extends MonsterSummary {
    size: string;
    subtype: string;
    alignment: string;
    averageHitPoints: number;
    hitPointDice: MonsterHitPointDice;
    skillsString: string;
    armorClass: number;
    movementsString: string;
    initiativeBonus: number;
    sensesString: string;
    languagesString: string;
    stats: MonsterStat[];
    // saves: MonsterSave[];

    specialTraitsDescription: string;
    actionsDescription: string;
    bonusActionsDescription: string;
    reactionsDescription: string;
    legendaryActionsDescription: string;
    private constructor(
        id: number,
        name: string,
        typeId: number,
        crId: number,
        sizeId: number,
        subtypeId: number,
        alignmentId: number,
        averageHitPoints: number,
        hitPointDice: MonsterHitPointDice,
        skills: MonsterSkill[],
        armorClass: number,
        movements: MonsterMovement[],
        initiative: number,
        senses: MonsterSense[],
        languages: MonsterLanguage[],
        stats: ParticipantStat[],
        // saves: MonsterSave[],

        specialTraitsDescription: string,
        actionsDescription: string,
        bonusActionsDescription: string,
        reactionsDescription: string,
        legendaryActionsDescription: string
    ) {
        super(id, name, typeId, crId);
        this.size = rules.creatureSizes.find((s) => s.id === sizeId)!.name;
        // this.subtype = rules.monsterSubTypes.find(
        //     (s) => s.id === subtypeId
        // )!.name;
        this.subtype = "MOCK";
        this.alignment = rules.alignments.find(
            (s) => s.id === alignmentId
        )!.name;
        this.averageHitPoints = averageHitPoints;
        this.hitPointDice = hitPointDice;
        this.skillsString = this.formatSkills(skills);
        this.armorClass = armorClass;
        this.movementsString = this.formatMovements(movements);
        this.initiativeBonus = initiative;
        this.sensesString = this.formatSenses(senses);
        this.languagesString = this.formatLanguages(languages);
        this.stats = stats.map((s) => ({
            id: s.id,
            name: rules.stats.find((t) => t.id === s.id)!.name,
            value: s.value,
            modifier: rules.statModifiers.find((t) => t.value === s.value)!
                .modifier,
        }));

        this.specialTraitsDescription = specialTraitsDescription;
        this.actionsDescription = actionsDescription;
        this.bonusActionsDescription = bonusActionsDescription;
        this.reactionsDescription = reactionsDescription;
        this.legendaryActionsDescription = legendaryActionsDescription;
    }

    static override fromDto(dto: MonsterDTO): Monster {
        return new Monster(
            dto.id,
            dto.name,
            dto.typeId,
            dto.challengeRatingId,
            dto.sizeId,
            0,
            dto.alignmentId,
            dto.averageHitPoints,
            dto.hitPointDice!,
            dto.skills,
            dto.armorClass,
            dto.movements,
            dto.initiativeBonus!,
            dto.senses,
            dto.languages,
            dto.stats,

            dto.specialTraitsDescription!,
            dto.actionsDescription!,
            dto.bonusActionsDescription!,
            dto.reactionsDescription!,
            dto.legendaryActionsDescription!
        );
    }

    private formatSkills(skills: MonsterSkill[]): string {
        let str = "";
        for (let i = 0; i < skills.length; i++) {
            if (i > 0) {
                str += ", ";
            }
            const skill = skills[i];
            const skillRules = rules.abilitySkills.find(
                (t) => skills[i].id === t.id
            );
            str += skillRules!.name + " ";
            if (skill.value > 0) {
                str += "+";
            }
            str += skill.value;
        }
        return str;
    }

    private formatMovements(movements: MonsterMovement[]): string {
        let str = "";
        for (let i = 0; i < movements.length; i++) {
            if (i > 0) {
                str += ", ";
            }
            const movement = movements[i];
            const movementRules = rules.movements.find(
                (t) => movements[i].id === t.id
            );
            str += movementRules!.name + " ";
            str += movement.speed + "ft.";
        }
        return str;
    }

    private formatSenses(senses: MonsterSense[]): string {
        let str = "";
        for (let i = 0; i < senses.length; i++) {
            if (i > 0) {
                str += ", ";
            }
            const senseRules = rules.senses.find((t) => senses[i].id === t.id);
            str += senseRules!.name;
        }
        return str;
    }

    private formatLanguages(languages: MonsterLanguage[]): string {
        let str = "";
        for (let i = 0; i < languages.length; i++) {
            if (i > 0) {
                str += ", ";
            }
            const languageRules = rules.languages.find(
                (t) => languages[i].id === t.id
            );
            str += languageRules!.name;
        }
        return str;
    }
}

export type MonsterStat = {
    id: number;
    name: string;
    value: number;
    modifier: number;
};

export type MonsterSave = {
    id: number;
    name: string;
    modifier: number;
};
