import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui-custom/card";
import MonstersList from "../components/MonstersList";

export default function MonstersPage() {
    return (
        <div className="h-full flex gap-4">
            <div>
                <MonstersList />
            </div>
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
        </div>
    );
}
