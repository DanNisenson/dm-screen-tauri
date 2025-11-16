import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui-custom/card";
import { Monster } from "@/features/monsters/monster";
import { useState } from "react";
import MonsterDetails from "../components/MonsterDetails";
import MonstersList from "../components/MonstersList";

export default function MonstersPage() {
    const [monster, setMonster] = useState<Monster | null>(null);

    return (
        <div className="h-full flex gap-4">
            <div>
                <MonstersList selectMonster={setMonster} />
            </div>
            {monster ? (
                <MonsterDetails monster={monster} />
            ) : (
                <div className="flex-1">
                    <Card className="flex-1">
                        <CardHeader>
                            <CardTitle>Monsters</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground">
                            Select a monster from the list to view details.
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
}
