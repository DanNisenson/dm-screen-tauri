import z from "zod";

export const characterFormSchema = z.object({
    id: z.string().optional(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
    name: z.string().min(1, "Character name is required"),
    race: z.string().min(1, "Race is required"),
    class: z.string().min(1, "Class is required"),
    level: z
        .number()
        .min(1, "Level must be at least 1")
        .max(20, "Level cannot exceed 20"),
    hitPoints: z.number().min(0, "Hit points cannot be negative"),
    armorClass: z.number().min(1, "Armor class must be at least 1"),
    stats: z.object({
        strength: z.number().min(1).max(20),
        dexterity: z.number().min(1).max(20),
        constitution: z.number().min(1).max(20),
        intelligence: z.number().min(1).max(20),
        wisdom: z.number().min(1).max(20),
        charisma: z.number().min(1).max(20),
    }),
    skills: z.array(z.number()),
    equipment: z.array(z.string()),
    notes: z.string(),
});

export type CharacterFormValues = z.infer<typeof characterFormSchema>;

export const getDefaultCharacterFormValues = (): CharacterFormValues => ({
    id: "",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: "",
    race: "",
    class: "",
    level: 1,
    hitPoints: 0,
    armorClass: 10,
    stats: {
        strength: 10,
        dexterity: 10,
        constitution: 10,
        intelligence: 10,
        wisdom: 10,
        charisma: 10,
    },
    skills: [],
    equipment: [],
    notes: "",
});
