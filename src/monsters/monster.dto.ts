type ParticipantStat = {
    id: number;
    value: number;
};
type MonsterSense = {
    id: number;
    notes: string;
};
type MonsterSkill = {
    id: number;
    value: number;
};
type MonsterLanguage = {
    id: number;
};
type MonsterHitPointDice = {
    diceCount: number;
    diceValue: number;
    diceMultiplier: number;
    fixedValue: number;
    diceString: string;
};
type MonsterMovement = {
    id: number;
    speed: number;
};

export type MonsterDTO = {
    conditionImmunitiesHtml?: string;
    sensesHtml?: string;
    skillsHtml?: string;
    stats: ParticipantStat[];
    senses: MonsterSense[];
    skills: MonsterSkill[];
    languages: MonsterLanguage[];
    hitPointDice?: MonsterHitPointDice;
    movements: MonsterMovement[];
    initiativeBonus?: number;
    id: number;
    name: string;
    alignmentId: number;
    sizeId: number;
    typeId: number;
    armorClass: number;
    armorClassDescription?: string;
    averageHitPoints: number;
    passivePerception: number;
    isHomebrew: boolean;
    challengeRatingId: number;
    sourceId: number;
    sourcePageNumber: number;
    isLegendary: boolean;
    isMythic: boolean;
    hasLair: boolean;
    avatarUrl?: string;
    largeAvatarUrl?: string;
    basicAvatarUrl?: string;
    specialTraitsDescription?: string;
    actionsDescription?: string;
    reactionsDescription?: string;
    legendaryActionsDescription?: string;
    mythicActionsDescription?: string;
    bonusActionsDescription?: string;
    characteristicsDescription?: string;
    lairDescription?: string;
    languageDescription?: string;
    languageNote?: string;
    isLegacy: boolean;
};
