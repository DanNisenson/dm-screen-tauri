import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui-custom/card";
import { Monster } from "@/features/monsters/monster";
import StatsTable from "./StatsTable";
import { Button } from "@/components/ui/button";

type Props = {
    monster?: Monster | null;
    close?: () => void;
};

export default function MonsterDetails({ monster, close }: Props) {
    if (!monster) {
        return (
            <Card className="flex-1">
                <CardHeader>
                    <CardTitle className="text-xl">Monster Details</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                    Select a monster to view details.
                </CardContent>
            </Card>
        );
    }

    const hpText = `${monster.averageHitPoints} (${
        monster.hitPointDice!.diceString
    })`.trim();

    // HTML blocks from API
    const traitsHTML = monster.specialTraitsDescription || "";
    const actionsHTML = monster.actionsDescription || "";
    const bonusActionsHTML = monster.bonusActionsDescription || "";
    const reactionsHTML = monster.reactionsDescription || "";
    const legendaryActionsHTML = monster.legendaryActionsDescription || "";

    return (
        <Card className="flex-1 h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-2xl flex items-center justify-between gap-2">
                    {monster.name}
                    {close && <Button onClick={close}>Close</Button>}
                </CardTitle>
                <div className="text-muted-foreground">
                    {monster.size} {monster.type}
                    {/* ({monster.subtype.join(", ")}) */}, {monster.alignment}
                </div>
            </CardHeader>

            <CardContent className="space-y-4 overflow-y-auto m-3">
                <div className="grid grid-cols-[auto_1fr_auto_1fr] gap-y-1 gap-x-2 text-sm">
                    <div className="font-semibold">HP</div>
                    <div>{hpText}</div>

                    <div className="font-semibold">Skills</div>
                    <div>{monster.skillsString}</div>

                    <div className="font-semibold">AC</div>
                    <div>{monster.armorClass}</div>

                    <div className="font-semibold">Movement</div>
                    <div>{monster.movementsString}</div>

                    <div className="font-semibold">Initiative</div>
                    <div>{monster.initiativeBonus}</div>

                    <div className="font-semibold">Senses</div>
                    <div>{monster.sensesString}</div>

                    {/* <div className="font-semibold">P. Perception</div>
                    <div>{monster.passivePerception}</div> */}

                    <div className="font-semibold">Languages</div>
                    <div>{monster.languagesString}</div>
                    {/* <div>
                        {monster.languageDescription?.trim()
                            ? monster.languageDescription
                            : "—"}
                    </div> */}

                    <div className="font-semibold">CR</div>
                    <div>{monster.cr}</div>
                </div>

                <div className="grid grid-cols-2 gap-x-2 text-sm">
                    <StatsTable
                        stats={monster.stats.slice(0, 3)}
                        // saves={monster.saves.slice(0, 3)}
                        saves={monster.stats.slice(0, 3)}
                    />
                    <StatsTable
                        stats={monster.stats.slice(3)}
                        // saves={monster.saves.slice(3)}
                        saves={monster.stats.slice(3)}
                    />
                </div>

                {traitsHTML?.trim() ? (
                    <>
                        <SectionHeading>Traits</SectionHeading>
                        <RichText html={traitsHTML} />
                    </>
                ) : null}

                {actionsHTML?.trim() ? (
                    <>
                        <SectionHeading>Actions</SectionHeading>
                        <RichText html={actionsHTML} />
                    </>
                ) : null}

                {bonusActionsHTML?.trim() ? (
                    <>
                        <SectionHeading>Bonus Actions</SectionHeading>
                        <RichText html={bonusActionsHTML} />
                    </>
                ) : null}

                {reactionsHTML?.trim() ? (
                    <>
                        <SectionHeading>Reactions</SectionHeading>
                        <RichText html={reactionsHTML} />
                    </>
                ) : null}

                {legendaryActionsHTML?.trim() ? (
                    <>
                        <SectionHeading>Legendary Actions</SectionHeading>
                        <RichText html={legendaryActionsHTML} />
                    </>
                ) : null}
            </CardContent>
        </Card>
    );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
    return (
        <div className="mt-4 mb-2 text-[0.8rem] tracking-wide font-bold uppercase text-amber-700 dark:text-amber-400">
            {children}
        </div>
    );
}

function RichText({ html }: { html: string }) {
    // NOTE: Upstream strings are HTML from the source. This is display-only.
    return (
        <div
            className="prose prose-sm dark:prose-invert max-w-none [&_p]:my-2 [&_ul]:my-2 [&_li]:my-1"
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
