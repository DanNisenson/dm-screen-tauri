import { Card, CardContent, CardTitle } from "../ui-custom/card";
import { CharacterStats, Stat } from "@/models/characters";

// const stats:Stat[] = rules.stats as Stat[];
const stats: Stat[] = [
    { id: 1, key: "str", name: "Strength", compendiumText: "" },
];

export default function Stats({
    characterStats,
}: {
    characterStats: CharacterStats;
}) {
    return (
        <div className="flex gap-2">
            {stats.map((stat) => (
                <Card key={stat.id} size="sm">
                    <CardTitle className="text-center">{stat.key}</CardTitle>
                    <CardContent>
                        <div>
                            !!
                            {/* {getFormattedModifier(characterStats[stat.id])} */}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
