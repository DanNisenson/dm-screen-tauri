import {
    MonsterDTO,
    MonsterLanguage,
    MonsterMovement,
    MonsterSense,
    MonsterSkill,
    CreatureStat,
} from "./monster.dto";
import rules from "@/assets/rules.json";

export type MonsterRow = {
    ac: number;
    actions_description: string;
    alignment_id: number;
    armor_class_description: string;
    avatar_url: string;
    average_hit_points: number;
    basic_avatar_url: string;
    bonus_actions_description: string;
    challenge_rating_id: number;
    characteristics_description: string;
    condition_immunities_html: string;
    has_lair: number;
    hp: number;
    hp_dice_count: number;
    hp_dice_multiplier: number;
    hp_dice_value: number;
    id: number;
    initiative_bonus: number;
    is_homebrew: number;
    is_legacy: number;
    is_legendary: number;
    is_mythic: number;
    lair_description: string;
    language_description: string;
    language_note: string | null;
    languages: string;
    large_avatar_url: string;
    legendary_actions_description: string;
    movements: string;
    mythic_actions_description: string;
    name: string;
    passive_perception: number;
    reactions_description: string;
    senses: string;
    senses_html: string;
    size_id: number;
    skills: string;
    skills_html: string;
    source_id: number;
    source_page_number: number;
    special_traits_description: string;
    stats: string;
    type_id: number;
};

class MonsterHitPointDice {
    diceString: string;
    constructor(
        readonly diceCount: number,
        readonly diceValue: number,
        readonly diceMultiplier: number,
        readonly fixedValue: number
    ) {
        this.diceString = `${diceCount}d${diceValue}`;
        if (diceMultiplier) {
            this.diceString += ` + ${diceMultiplier}`;
        }
        if (fixedValue) {
            this.diceString += ` + ${fixedValue}`;
        }
    }
}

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
        _subtypeId: number,
        alignmentId: number,
        averageHitPoints: number,
        hitPointDice: MonsterHitPointDice,
        skills: MonsterSkill[],
        armorClass: number,
        movements: MonsterMovement[],
        initiative: number,
        senses: MonsterSense[],
        languages: MonsterLanguage[],
        stats: CreatureStat[],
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

    static fromRow(row: MonsterRow) {
        return new Monster(
            row.id,
            row.name,
            row.type_id,
            row.challenge_rating_id,
            row.size_id,
            0,
            row.alignment_id,
            row.average_hit_points,
            new MonsterHitPointDice(
                row.hp_dice_count,
                row.hp_dice_value,
                row.hp_dice_multiplier,
                row.hp
            ),
            JSON.parse(row.skills),
            row.ac,
            JSON.parse(row.movements),
            row.initiative_bonus!,
            JSON.parse(row.senses),
            JSON.parse(row.languages),
            JSON.parse(row.stats),

            row.special_traits_description!,
            row.actions_description!,
            row.bonus_actions_description!,
            row.reactions_description!,
            row.legendary_actions_description!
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
