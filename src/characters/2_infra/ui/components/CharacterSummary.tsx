import { Character } from "@/characters/0_domain/character";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui-custom/card";
import { GhostInput } from "@/components/ui-custom/ghost-input";
import { H4, Lead, Muted } from "@/components/ui-custom/typography";
import { FormEvent } from "react";
import Stats from "./Stats";
import { updateCharacter } from "./updateCharacter";

export default function CharacterSummary({
    character,
}: {
    character: Character;
}) {
    const nameChange = (e: FormEvent<HTMLDivElement>) => {
        updateCharacter(character.id, {
            name: e.currentTarget.textContent ?? "",
        });
    };

    const levelChange = (e: FormEvent<HTMLDivElement>) => {
        updateCharacter(character.id, {
            level: Number(e.currentTarget.textContent ?? ""),
        });
    };

    const classChange = (e: FormEvent<HTMLDivElement>) => {
        updateCharacter(character.id, {
            class: e.currentTarget.textContent ?? "",
        });
    };

    const raceChange = (e: FormEvent<HTMLDivElement>) => {
        updateCharacter(character.id, {
            race: e.currentTarget.textContent ?? "",
        });
    };

    const hpChange = (e: FormEvent<HTMLDivElement>) => {
        updateCharacter(character.id, {
            hp: Number(e.currentTarget.textContent ?? ""),
        });
    };

    const acChange = (e: FormEvent<HTMLDivElement>) => {
        updateCharacter(character.id, {
            ac: Number(e.currentTarget.textContent ?? ""),
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <GhostInput onChange={nameChange} value={character.name} />
                </CardTitle>
                <CardDescription className="flex gap-2">
                    <GhostInput
                        onChange={levelChange}
                        value={character.level}
                    />
                    <GhostInput
                        onChange={classChange}
                        value={character.class}
                    />
                    -
                    <GhostInput onChange={raceChange} value={character.race} />
                </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-4 ">
                <div className="grid grid-cols-2">
                    <Lead className="flex gap-2">
                        HP:
                        <GhostInput
                            className="text-primary"
                            onChange={hpChange}
                            value={character.hp}
                        />
                    </Lead>
                    <Lead className="flex gap-2">
                        AC:
                        <GhostInput
                            className="text-primary"
                            onChange={acChange}
                            value={character.ac}
                        />
                    </Lead>
                </div>

                <Stats characterStats={character.stats} />

                <div className=" grid grid-cols-2">
                    <Muted className="flex gap-2 items-end">
                        P. perception:
                        <GhostInput
                            className="text-primary"
                            onChange={(e) =>
                                updateCharacter(character.id, {
                                    passivePerception: Number(
                                        e.currentTarget.textContent
                                    ),
                                })
                            }
                            value={character.passivePerception}
                        />
                    </Muted>
                    <Muted className="flex gap-2 items-end">
                        P. investigation:
                        <GhostInput
                            className="text-primary"
                            onChange={(e) =>
                                updateCharacter(character.id, {
                                    passiveInvestigation: Number(
                                        e.currentTarget.textContent
                                    ),
                                })
                            }
                            value={character.passiveInvestigation}
                        />
                    </Muted>
                </div>

                <div className=" grid grid-cols-2">
                    <div className="flex flex-col">
                        <H4 className="mb-1">Skills</H4>
                        {[...character.skills].map(([_, skill]) => (
                            <Muted key={skill.id}>{skill.name}</Muted>
                        ))}
                    </div>
                    <div className="flex flex-col">
                        <H4 className="mb-1">Saves</H4>
                        {[...character.saves].map(([_, save]) => (
                            <Muted key={save.id}>{save.name}</Muted>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
