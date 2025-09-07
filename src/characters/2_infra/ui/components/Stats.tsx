import { Character } from "@/characters/0_domain/character";
import { Card, CardContent, CardTitle } from "@/components/ui-custom/card";
import { formatModifier } from "@/services/rules.service";

export default function Stats({
    characterStats,
}: {
    characterStats: Character["stats"];
}) {
    return (
        <div className="flex gap-2">
            {Array.from(characterStats).map(([id, stat]) => (
                <Card key={id} size="sm">
                    <CardTitle className="text-center">{stat.key}</CardTitle>
                    <CardContent>
                        <div>{formatModifier(stat.modifier)}</div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
