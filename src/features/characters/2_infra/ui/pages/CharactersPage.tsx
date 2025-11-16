import { Button } from "@/components/ui/button";
import { Character } from "@/features/characters/0_domain/character";
import { useEffect, useState } from "react";
import CharacterSummary from "../components/CharacterSummary";
import { getCharacters } from "../components/getCharacters";
import { insertNewCharacter } from "./insertNewCharacter";

export default function CharactersPage() {
    const [characters, setCharacters] = useState<Character[]>([]);

    useEffect(() => {
        getChars();
    }, []);

    const getChars = async () => {
        const characters = await getCharacters();
        setCharacters(characters);
    };

    const addCharacter = async () => {
        await insertNewCharacter();
        getChars();
    };

    return (
        <div className="flex flex-wrap gap-4">
            {characters.map((c) => (
                <CharacterSummary key={c.id} character={c} />
            ))}

            <Button variant="secondary" onClick={addCharacter}>
                Add Character
            </Button>
        </div>
    );
}
