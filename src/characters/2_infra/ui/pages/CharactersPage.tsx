import { Character } from "@/characters/0_domain/character";
import { CharacterMapper } from "@/characters/0_domain/dto-to-character";
import CharacterSummary from "@/characters/2_infra/ui/components/CharacterSummary";
import { getCharacters as getCharacters2 } from "@/characters/2_infra/ui/components/getCharacters";
import { useEffect, useState } from "react";

export default function CharactersPage() {
    const [characters, setCharacters] = useState<Character[]>([]);

    useEffect(() => {
        const get = async () => {
            const dtos = await getCharacters2();
            const mapper = new CharacterMapper();
            const characters = dtos.map((dto) => mapper.dtoToCharacter(dto));
            setCharacters(characters);
        };
        get();
    }, []);

    return (
        <div className="flex flex-wrap gap-4">
            {characters.map((c) => (
                <CharacterSummary key={c.id} character={c} />
            ))}
        </div>
    );
}
