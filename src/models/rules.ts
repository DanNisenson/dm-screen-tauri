export type Rules = {
    stats: Stat[];
    abilitySkills: Skill[];
    diceValues: [4, 6, 8, 10, 12, 20];
    levelProficiencyBonuses: [];
    alignments: Alignment[];
    statModifiers: StatModifier[];
    conditions: Condition[];
    aoeTypes: AreaOfEffectType[];
    weaponProperties: WeaponProperty[];
    weaponCategories: WeaponCategory[];
    basicActions: BasicAction[];
    activationTypes: ActivationType[];
    spellComponents: SpellComponent[];
    languages: Language[];
};

export type StatId = 1 | 2 | 3 | 4 | 5 | 6;
export type Stat = {
    compendiumText: string;
    participantTypeId: number;
    id: StatId;
    key: string;
    name: string;
};

export type StatModifier = {
    value: number;
    modifier: number;
};

export type Skill = {
    description: string;
    participantTypeId: number;
    id: number;
    name: string;
    stat: number;
};

export type Alignment = {
    id: number;
    name: string;
    description: string;
    availableToCharacter: boolean;
};

export type Condition = {
    definition: ConditionDefinition;
};
export type ConditionDefinition = {
    id: number;
    name: string;
    description: string;
    type: number;
    slug: string;
    levels: ConditionLevel[];
};
export type ConditionLevel = {
    id: number;
    participantTypeId: number;
    level: number;
    effect: string;
};

export type AreaOfEffectType = {
    id: number;
    name: string;
    description: string;
    prerequisite: string;
    requiredLevel: number;
    displayOrder: number;
};

export type WeaponProperty = {
    id: number;
    name: string;
    description: string;
    prerequisite: string;
    requiredLevel: number;
    displayOrder: number;
};

export type BasicAction = {
    id: number;
    name: string;
    description: string;
    activation: Activation;
};

export type Activation = {
    activationTime: string;
    activationType: number;
};

export type ActivationType = {
    id: number;
    name: string;
    description: string;
    prerequisite: string;
    requiredLevel: number;
    displayOrder: number;
};

export type SpellComponent = {
    id: number;
    name: string;
    shortName: string;
    description: string;
};

export type WeaponCategory = {
    id: number;
    participantTypeId: number;
    name: string;
};

export type Language = {
    id: number;
    name: string;
    rpgSourceId: number;
};
