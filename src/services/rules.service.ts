export const getStatModifier = (stat: number): number => {
    return Math.floor((stat - 10) / 2);
};

export const formatModifier = (modifier: number): string => {
    return modifier > 0 ? `+${modifier}` : modifier.toString();
};
