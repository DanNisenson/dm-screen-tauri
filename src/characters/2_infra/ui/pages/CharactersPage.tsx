import { Character } from "@/characters/0_domain/character";
import { CharacterMapper } from "@/characters/0_domain/dto-to-character";
import CharacterSummary from "@/characters/2_infra/ui/components/CharacterSummary";
import { getCharacters } from "@/characters/2_infra/ui/components/getCharacters";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { insertNewCharacter } from "./insertNewCharacter";

export default function CharactersPage() {
    const [characters, setCharacters] = useState<Character[]>([]);

    useEffect(() => {
        getChars();
    }, []);

    const getChars = async () => {
        const dtos = await getCharacters();
        const mapper = new CharacterMapper();
        const characters = dtos.map((dto) => mapper.dtoToCharacter(dto));
        setCharacters(characters);
        console.log("characters page", characters);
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
