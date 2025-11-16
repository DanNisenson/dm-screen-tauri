import { CharacterDTO } from "@/models/characters.dto";

export const getMockCharacter = (): CharacterDTO => {
    return {
        ac: 10,
        background: "Mock Background",
        class: "Mock Class",
        createdAt: "2025-11-13T19:00:00.000Z",
        currentHp: 10,
        equipment: ["Mock Equipment"],
        hp: 10,
        id: "19uefwj9823n982n3989",
        level: 1,
        name: "Mock Character",
        notes: "Mock Notes",
        race: "Mock Race",
        saves: [],
        skills: [],
        stats: [
            { id: 1, value: 11 },
            { id: 2, value: 10 },
            { id: 3, value: 12 },
            { id: 4, value: 14 },
            { id: 5, value: 16 },
            { id: 6, value: 18 },
        ],
        updatedAt: "2025-11-13T19:00:00.000Z",
    };
};
