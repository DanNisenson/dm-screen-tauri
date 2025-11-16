import { Character } from "@/characters/0_domain/character";
import { Card, CardContent, CardHeader } from "@/components/ui-custom/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@radix-ui/react-separator";
import { useEffect, useState } from "react";
import { getCharacters } from "./getCharacters";
import { Participant } from "@/features/battles/pages/battles.types";

export default function CharactersList({
    selectCharacter,
    close,
}: {
    selectCharacter: (creature: { id: string }) => Promise<Participant["id"]>;
    close?: () => void;
}) {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchCharacters = async () => {
            console.log("fetching characters");
            const characters = await getCharacters();

            // Filter characters based on search term if provided
            const filtered = search
                ? characters.filter(
                      (character) =>
                          character.name
                              .toLowerCase()
                              .includes(search.toLowerCase()) ||
                          character.race
                              ?.toLowerCase()
                              .includes(search.toLowerCase()) ||
                          character.class
                              ?.toLowerCase()
                              .includes(search.toLowerCase())
                  )
                : characters;

            setCharacters(filtered);
            console.log("fetched characters", characters);
        };
        fetchCharacters();
    }, [search]);

    const handleSearch = (value: string) => {
        setSearch(value);
    };

    const handleCharacterClick = (character: Character) => {
        selectCharacter(character);
    };

    return (
        <Card className="flex flex-col gap-4 w-[400px] h-full">
            <CardHeader className="flex justify-between">
                <Input
                    placeholder="Search characters..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                />
                {close && <Button onClick={close}>Close</Button>}
            </CardHeader>

            <CardContent className="grid grid-cols-[1fr_auto_auto] gap-x-4 overflow-hidden">
                <div className="grid grid-cols-subgrid col-span-3 px-4">
                    <div className="font-bold">Name</div>
                    <div className="font-bold">Race</div>
                    <div className="font-bold">Class</div>
                </div>

                <Separator className="col-span-3" />

                <div className="grid grid-cols-subgrid col-span-3 overflow-y-auto">
                    {characters.map((character) => (
                        <Button
                            key={character.id}
                            variant="ghost"
                            className="grid grid-cols-subgrid col-span-3 text-start"
                            onClick={() => handleCharacterClick(character)}
                        >
                            <>
                                <div>{character.name}</div>
                                <div>{character.race || "-"}</div>
                                <div>{character.class || "-"}</div>
                            </>
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
