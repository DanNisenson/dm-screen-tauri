import { Card, CardContent, CardHeader } from "@/components/ui-custom/card";
import { H1, H2, H3 } from "@/components/ui-custom/typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigation } from "@/context/navigation-context";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";
import { PlusIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { BattleRow } from "./battles.types";
import { createBattle } from "./createBattle";

export function BattlesListPage() {
    const [searchQ, setSearchQ] = useState<string>("");
    const [newBattleName, setNewBattleName] = useState<string>("");
    const [battles, setBattles] = useState<BattleRow[]>([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const { navigate } = useNavigation();

    useEffect(() => {
        getBattles(searchQ);
    }, [searchQ]);

    const getBattles = async (q?: string) => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        let query = "SELECT * FROM battles";
        if (q) {
            q = "%" + q + "%";
            query += " WHERE name LIKE $1";
        }
        const battles = await db.select<BattleRow[]>(query, [q]);
        setBattles(battles);
    };

    const handleCreateBattle = async () => {
        await createBattle(newBattleName);
        // const path = await invoke<string>("get_sqlite_db_path");
        // const db = await Database.load(`sqlite:${path}`);
        // const battleResult = await db.execute(
        //     "INSERT INTO battles (name) VALUES ($1);",
        //     [newBattleName]
        // );
        // const battleId = battleResult.lastInsertId;
        // const characters = await getCharacters();
        // let charsQuery = `INSERT INTO battle_participants (battle_id, creature_id) VALUES`;
        // const charsQueryParams = [];
        // for (let i = 0; i < characters.length; i++) {
        //     charsQuery += " (?, ?)";
        //     charsQuery += i < characters.length - 1 ? "," : ";";
        //     charsQueryParams.push(battleId, characters[i].id);
        // }
        // await db.execute(charsQuery, charsQueryParams);
        setNewBattleName("");
        getBattles();
        setShowCreateModal(false);
    };

    return (
        <div className="relative flex flex-col h-full">
            <H1 className="pb-6">Battles</H1>

            <Card className="flex flex-col flex-grow gap-4 overflow-y-hidden">
                <CardHeader className="flex">
                    <Button
                        className="flex"
                        onClick={() => setShowCreateModal(true)}
                    >
                        <PlusIcon className="text-lg flex" />
                        Create
                    </Button>
                    <Input
                        placeholder="Search"
                        value={searchQ}
                        onChange={(e) => setSearchQ(e.target.value)}
                    />
                </CardHeader>

                <div className="relative flex-grow">
                    <CardContent className="absolute inset-0 flex flex-col gap-2 overflow-y-auto">
                        {battles.map((battle) => (
                            <div
                                key={battle.id}
                                onClick={() =>
                                    navigate(`/battles/${battle.id}`)
                                }
                                className="cursor-pointer hover:underline"
                            >
                                <H2>{battle.name}</H2>
                            </div>
                        ))}
                    </CardContent>
                </div>
            </Card>

            {showCreateModal ? (
                <div className="absolute inset-0 bg-[#00000050] flex justify-center items-center">
                    <Card className="relative">
                        <Button
                            variant="ghost"
                            className="absolute top-2 right-2"
                            onClick={() => setShowCreateModal(false)}
                        >
                            <PlusIcon className="rotate-45" />
                        </Button>

                        <CardContent className="flex flex-col gap-2">
                            <H3>Battle name</H3>
                            <Input
                                placeholder="My battle"
                                value={newBattleName}
                                onChange={(e) =>
                                    setNewBattleName(e.target.value)
                                }
                            />
                            <Button onClick={handleCreateBattle}>Create</Button>
                        </CardContent>
                    </Card>
                </div>
            ) : null}
        </div>
    );
}
