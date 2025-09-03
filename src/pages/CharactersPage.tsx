import CharacterSummary from "@/components/characters/CharacterSummary";
import { Character } from "@/models/characters";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";

export default function CharactersPage() {
    const [characters, setCharacters] = useState<Character[]>([]);

    useEffect(() => {
        invoke<Character[]>("get_characters").then((characters) => {
            console.log(characters);
            setCharacters(characters);
        });
    }, []);

    const goToCharacterDetails = (id: string) => {
        throw new Error("Not implemented");
    };

    const saveCurrentHp = async (id: string, currentHp: number) => {
        setCharacters((prev) =>
            prev.map((c) => (c.id === id ? { ...c, currentHp } : c))
        );

        try {
            throw new Error("Not implemented");
            await invoke("update_character_by_id", { id, currentHp });
        } catch (error) {
            console.error("Failed to update character:", error);
            setCharacters((prev) =>
                prev.map((c) => (c.id === id ? { ...c, currentHp } : c))
            );
        }
    };

    return (
        <div className="flex flex-wrap gap-4">
            {characters.map((c: Character) => (
                <CharacterSummary
                    key={c.id}
                    character={c}
                    saveCurrentHp={saveCurrentHp}
                    goToDetails={goToCharacterDetails}
                />
            ))}
        </div>
    );
}
