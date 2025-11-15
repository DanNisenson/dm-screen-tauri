import rules from "@/assets/rules.json";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui-custom/card";
import { H1, Lead } from "@/components/ui-custom/typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Monster, MonsterRow } from "@/monsters/monster";
import MonsterDetails from "@/monsters/ui/components/MonsterDetails";
import MonstersList from "@/monsters/ui/components/MonstersList";
import { Separator } from "@radix-ui/react-separator";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { BattleRow, Participant, ParticipantRow } from "./battles.types";
import deleteParticipantQuery from "./delete_participant.sql?raw";
import getBattleQuery from "./get_battle.sql?raw";
import getMonsterQuery from "./get_monster.sql?raw";
import getParticipantsQuery from "./get_character_participants.sql?raw";
import insertParticipantQuery from "./insert_participant.sql?raw";
import updateParticipantQuery from "./update_participant.sql?raw";
import CharactersList from "@/characters/2_infra/ui/components/CharactersList";
import { Character } from "@/characters/0_domain/character";

const conditions = rules.conditions;

export function BattlePage({ id }: { id: number }) {
    const [battle, setBattle] = useState<BattleRow>(null as any);
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [showAddParticipant, setShowAddParticipant] =
        useState<boolean>(false);
    const [showMonstersList, setShowMonstersList] = useState<boolean>(false);
    const [monster, setMonster] = useState<Monster | null>(null);
    const monstersListRef = useRef<HTMLDivElement>(null);
    const monsterDetailsRef = useRef<HTMLDivElement>(null);

    const closeSidePanel = () => {
        setShowAddParticipant(false);
        setShowMonstersList(false);
        setMonster(null);
    };

    useEffect(() => {
        getBattle();

        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (
                (monstersListRef.current &&
                    monstersListRef.current.contains(target)) ||
                (monsterDetailsRef.current &&
                    monsterDetailsRef.current.contains(target))
            ) {
                return;
            }
            closeSidePanel();
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const getBattle = async () => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        const row = (await db.select<BattleRow[]>(getBattleQuery, [id]))[0];
        setBattle(row);
        const participants = JSON.parse(row.participants).map(
            (p: ParticipantRow) => Participant.fromRow(p)
        );
        setParticipants(participants);
    };

    const getParticipants = async () => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        const rows = await db.select<ParticipantRow[]>(getParticipantsQuery, [
            id,
        ]);
        console.log("rows", rows);
        const participants = rows.map((p: ParticipantRow) =>
            Participant.fromRow(p)
        );
        console.log("participants", participants);
        setParticipants(participants);
    };

    const getMonsterById = async (id: number) => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        const row = (await db.select<MonsterRow[]>(getMonsterQuery, [id]))[0];
        const monster = Monster.fromRow(row);
        setMonster(monster);
        setShowMonstersList(false);
        setShowAddParticipant(false);
    };

    const insertParticipant = async (creature: {
        id: string | number;
    }): Promise<Participant["id"]> => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        const result = await db.execute(insertParticipantQuery, [
            battle.id,
            creature.id,
        ]);
        getParticipants();
        return result.lastInsertId!;
    };

    const deleteParticipant = async (id: Participant["id"]) => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        await db.execute(deleteParticipantQuery, [id]);
    };

    const updateParticipant = async (
        id: Participant["id"],
        update: Partial<Participant>
    ) => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        const p = participants.find((p) => p.id === id);
        if (!p) {
            throw new Error("No participant!");
        }
        const updated = { ...p, ...update };

        await db.execute(updateParticipantQuery, [
            updated.totalDamage,
            updated.acMod,
            updated.initiative,
            updated.condition,
            updated.concentration ? 1 : 0,
            id,
        ]);
    };

    const handleInitiativeChange = (participantId: number, value: string) => {
        if (isNaN(Number(value)) || Number(value) < 0 || Number(value) > 99) {
            return;
        }
        const initiative = Number(value);
        const newParticipants = participants.map((p) => {
            return p.id === participantId ? { ...p, initiative } : p;
        });
        setParticipants(newParticipants);
        updateParticipant(participantId, { initiative });
    };

    const setDamage = (participantId: number, ev: KeyboardEvent) => {
        if (ev.code === "Enter") {
            const target = ev.target as HTMLInputElement;
            const value = target.value;

            const update = [...participants];
            const idx = update.findIndex((p) => p.id === participantId);
            const totalDamage = Number(value) + (update[idx].totalDamage ?? 0);
            update[idx].totalDamage = totalDamage;

            target.value = "";
            setParticipants(update);
            updateParticipant(participantId, { totalDamage });
        }
    };

    const handleConcentrationChange = (
        participantId: number,
        concentration: boolean
    ) => {
        const newParticipants = participants.map((p) => {
            return p.id === participantId ? { ...p, concentration } : p;
        });
        setParticipants(newParticipants);
        updateParticipant(participantId, { concentration });
    };

    const removeParticipant = async (participantId: number) => {
        const newParticipants = participants.filter(
            (p) => p.id !== participantId
        );
        setParticipants(newParticipants);
        deleteParticipant(participantId);
    };

    const toggleMonstersList = () => {
        setShowAddParticipant((v) => !v);
        setShowMonstersList((v) => !v);
        setMonster(null);
    };

    const sortParticipants = () => {
        const newParticipants = [...participants];
        newParticipants.sort((a, b) => b.initiative - a.initiative);
        setParticipants(newParticipants);
    };

    return (
        <div className="flex flex-col h-full">
            <H1 className="pb-4">{battle?.name ?? "Unnamed battle"}</H1>

            <div className="flex items-center gap-4 pb-2">
                <Lead>Participants</Lead>
                <Button variant="ghost" onClick={toggleMonstersList}>
                    <PlusIcon />
                </Button>
            </div>

            <Card className="flex flex-col gap-4 h-full overflow-y-auto">
                <CardContent className="grid grid-cols-[repeat(8,fit-content)] auto-rows-auto  gap-x-10 w-fit overflow-hidden">
                    <div className="grid grid-cols-subgrid col-span-8 px-4 border-b pb-2.5 mb-2">
                        <button
                            className="font-bold"
                            onClick={sortParticipants}
                        >
                            Initiative
                        </button>
                        <div className="font-bold">Name</div>
                        <div className="font-bold">Damage</div>
                        <div className="font-bold">HP</div>
                        <div className="font-bold">AC</div>
                        <div className="font-bold">Concentration</div>
                        <div className="font-bold">Condition</div>
                        <div></div>
                    </div>

                    <Separator className="col-span-8" />

                    <div className="grid grid-cols-subgrid col-span-8 overflow-y-auto">
                        {participants.map((p) => {
                            return (
                                <Button
                                    asChild
                                    key={p.id}
                                    variant="ghost"
                                    className="grid grid-cols-subgrid col-span-8 text-start gap-x-10 h-fit cursor-pointer"
                                    onClick={() => getMonsterById(p.creatureId)}
                                >
                                    <div>
                                        <Input
                                            type="text"
                                            maxLength={2}
                                            className="w-12"
                                            value={
                                                !p.initiative
                                                    ? ""
                                                    : p.initiative.toString()
                                            }
                                            onChange={(e) =>
                                                handleInitiativeChange(
                                                    p.id,
                                                    e.target.value
                                                )
                                            }
                                            onClick={(e) => e.stopPropagation()}
                                            onKeyUp={(e) =>
                                                e.code === "Enter" &&
                                                sortParticipants()
                                            }
                                        />
                                        <div>{p.name}</div>
                                        <Input
                                            type="text"
                                            maxLength={3}
                                            className="w-12"
                                            onKeyDown={(e) =>
                                                setDamage(p.id, e as any)
                                            }
                                            onClick={(e) => e.stopPropagation()}
                                        />
                                        <div className="flex">
                                            <div>
                                                {p.hp - p.totalDamage}/{p.hp}
                                            </div>
                                        </div>
                                        <div>{p.ac}</div>
                                        <div>
                                            <Input
                                                type="checkbox"
                                                className="w-fit cursor-pointer"
                                                checked={!!p.concentration}
                                                onChange={(e) =>
                                                    handleConcentrationChange(
                                                        p.id,
                                                        e.target.checked
                                                    )
                                                }
                                                onClick={(e) =>
                                                    e.stopPropagation()
                                                }
                                            />
                                        </div>
                                        <div>
                                            <Select>
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectGroup>
                                                        {conditions.map(
                                                            ({
                                                                definition,
                                                            }) => (
                                                                <SelectItem
                                                                    key={
                                                                        definition.id
                                                                    }
                                                                    value={definition.id.toString()}
                                                                >
                                                                    {
                                                                        definition.name
                                                                    }
                                                                </SelectItem>
                                                            )
                                                        )}
                                                    </SelectGroup>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                removeParticipant(p.id);
                                                e.stopPropagation();
                                            }}
                                        >
                                            <Trash2Icon />
                                        </button>
                                    </div>
                                </Button>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {showAddParticipant ? (
                <div
                    className="absolute top-4 bottom-4 right-4 flex flex-col gap-2"
                    ref={monstersListRef}
                >
                    <Card size="sm" className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => {
                                setShowMonstersList(true);
                            }}
                        >
                            <CardTitle>Monsters</CardTitle>
                        </button>
                        <button
                            onClick={() => {
                                setShowMonstersList(false);
                            }}
                        >
                            <CardTitle>Characters</CardTitle>
                        </button>
                    </Card>

                    {showMonstersList ? (
                        <MonstersList
                            selectMonster={insertParticipant}
                            close={closeSidePanel}
                        />
                    ) : (
                        <CharactersList
                            selectCharacter={insertParticipant}
                            close={closeSidePanel}
                        />
                    )}
                </div>
            ) : null}

            {monster ? (
                <div
                    className="absolute top-4 bottom-4 right-4 max-w-1/2"
                    ref={monsterDetailsRef}
                >
                    <MonsterDetails monster={monster} close={closeSidePanel} />
                </div>
            ) : null}
        </div>
    );
}
