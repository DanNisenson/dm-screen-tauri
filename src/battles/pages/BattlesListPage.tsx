import { H1, H2 } from "@/components/ui-custom/typography";
import { Input } from "@/components/ui/input";
import { useNavigation } from "@/context/navigation-context";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";
import { useEffect, useState } from "react";

interface Battle {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
}

export function BattlesListPage() {
    const [newBattleName, setNewBattleName] = useState<string>("");
    const [battles, setBattles] = useState<Battle[]>([]);
    const { navigate } = useNavigation();

    useEffect(() => {
        getBattles();
    }, []);

    const getBattles = async () => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        const battles = await db.select<Battle[]>("SELECT * FROM battles");
        setBattles(battles);
    };

    const createBattle = async () => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        await db.execute(
            "INSERT INTO battles (name) VALUES ($1) RETURNING id, name",
            [newBattleName]
        );
        setNewBattleName("");
        getBattles();
    };

    return (
        <div>
            <H1>Battle Page</H1>
            <div className="flex gap-2">
                <button onClick={() => createBattle()}>+</button>
                <Input
                    value={newBattleName}
                    onChange={(e) => setNewBattleName(e.target.value)}
                />
            </div>
            <div className="flex flex-col gap-4">
                {battles.map((battle) => (
                    <div
                        key={battle.id}
                        onClick={() => navigate(`/battles/${battle.id}`)}
                        className="cursor-pointer hover:underline"
                    >
                        <H2>{battle.name}</H2>
                        <p>{battle.created_at}</p>
                        <p>{battle.updated_at}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
