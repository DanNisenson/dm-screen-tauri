import { Character } from "@/models/characters";
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent,
} from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "lucide-react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "../ui-custom/card";
import { Lead } from "../ui-custom/typography";
import Stats from "./Stats";
import CharacterHp from "./CharacterHp";
import AbilitiesAndSaves from "./AbilitiesAndSaves";
import Background from "./Background";

export default function CharacterSummary({
    character,
    saveCurrentHp,
    goToDetails,
}: {
    character: Character;
    saveCurrentHp: (id: Character["id"], currentHp: number) => void;
    goToDetails: (id: Character["id"]) => void;
}) {
    return (
        <Card>
            <CardHeader>
                <button
                    className="flex-col flex text-start w-fit"
                    onClick={() => goToDetails(character.id)}
                >
                    <CardTitle>{character.name}</CardTitle>
                    <CardDescription>
                        {character.level} {character.class} - {character.race}
                    </CardDescription>
                </button>
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-2">
                    <CharacterHp
                        character={character}
                        saveCurrentHp={saveCurrentHp}
                    />
                    <div className="text-muted-foreground">
                        P. perception:{" "}
                        <span className="text-primary">
                            !!
                            {/* {character.passivePerception} */}
                        </span>
                    </div>

                    <Lead>
                        AC:{" "}
                        <span className="text-primary">
                            !!
                            {/* {character.armorClass} */}
                        </span>
                    </Lead>
                    <div className="text-muted-foreground">
                        P. investigation:{" "}
                        <span className="text-primary">
                            !!
                            {/* {character.passiveInvestigation} */}
                        </span>
                    </div>
                </div>

                <Stats characterStats={character.stats} />

                <Accordion type="single" collapsible className="space-y-2">
                    <AccordionItem value="item-1">
                        <AccordionTrigger className="w-full">
                            <div className="flex items-center w-full justify-between text-muted-foreground">
                                Abilities and saves
                                <ChevronDownIcon className="size-3 shrink-0 transition-transform duration-200" />
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <AbilitiesAndSaves
                                skillIds={character.skills}
                                saveIds={character.saves}
                            />
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2">
                        <AccordionTrigger className="w-full">
                            <div className="flex items-center w-full justify-between text-muted-foreground">
                                Background
                                <ChevronDownIcon className="size-3 shrink-0 transition-transform duration-200" />
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <Background background={character.background} />
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </CardContent>
        </Card>
    );
}
