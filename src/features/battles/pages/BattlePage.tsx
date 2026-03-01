import rules from "@/assets/rules.json";
import { Card, CardContent, CardTitle } from "@/components/ui-custom/card";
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
import CharactersList from "@/features/characters/2_infra/ui/components/CharactersList";
import { Monster, MonsterRow } from "@/features/monsters/monster";
import MonsterDetails from "@/features/monsters/ui/components/MonsterDetails";
import MonstersList from "@/features/monsters/ui/components/MonstersList";
import { Separator } from "@radix-ui/react-separator";
import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";
import { PlusIcon, Trash2Icon } from "lucide-react";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Battle } from "../models/battle.model";
import { Participant } from "../models/participant.model";
import { battlesRepo } from "../repo/battles.repo";
import { participantsRepo } from "../repo/participants.repo";
import deleteParticipantQuery from "../repo/delete_participant.sql?raw";
import getMonsterQuery from "@/features/monsters/get_monster.sql?raw";
import insertParticipantQuery from "../repo/insert_participant.sql?raw";
import updateParticipantQuery from "../repo/update_participant.sql?raw";
import { ParticipantRow } from "./ParticipantRow";
import { Textarea } from "@/components/ui/textarea";

const conditions = rules.conditions;

export function BattlePage({ id }: { id: number }) {
    const [battle, setBattle] = useState<Battle | null>(null);
    const [participants, setParticipants] = useState<Participant[]>([]);
    const [showAddParticipant, setShowAddParticipant] =
        useState<boolean>(false);
    const [selectedTab, setSelectedTab] = useState<"participants" | "notes">(
        "participants",
    );
    const [showMonstersList, setShowMonstersList] = useState<boolean>(false);
    const [monster, setMonster] = useState<Monster | null>(null);
    const monstersListRef = useRef<HTMLDivElement>(null);
    const monsterDetailsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        getBattle();
        getParticipants();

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
        try {
            const battle = await battlesRepo.getBattle(id);
            setBattle(battle);
        } catch (error) {
            toast.error("Battle not found");
            console.error(error);
        }
    };

    const updateBattle = async (battle: Battle): Promise<void> => {
        try {
            await battlesRepo.updateBattle(battle);
            await getBattle();
        } catch (error) {
            toast.error("Unable to update battle");
            console.error(error);
        }
    };

    const getParticipants = async () => {
        try {
            const participants = await participantsRepo.getParticipants(id);
            setParticipants(participants);
        } catch (error) {
            toast.error("Participants not found");
            console.error(error);
        }
    };

    const insertParticipant = async (creature: {
        id: number;
    }): Promise<void> => {
        try {
            if (!battle?.id) throw new Error("No battle ID found");
            await participantsRepo.insertParticipant(battle?.id, creature.id);
            await getParticipants();
        } catch (error) {
            toast.error("Unable to add participant");
            console.error(error);
        }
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

    const deleteParticipant = async (id: Participant["id"]) => {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        await db.execute(deleteParticipantQuery, [id]);
    };

    const updateParticipant = async (
        id: Participant["id"],
        update: Partial<Participant>,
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
        concentration: boolean,
    ) => {
        const newParticipants = participants.map((p) => {
            return p.id === participantId ? { ...p, concentration } : p;
        });
        setParticipants(newParticipants);
        updateParticipant(participantId, { concentration });
    };

    const removeParticipant = async (participantId: number) => {
        const newParticipants = participants.filter(
            (p) => p.id !== participantId,
        );
        setParticipants(newParticipants);
        deleteParticipant(participantId);
    };

    const closeSidePanel = () => {
        setShowAddParticipant(false);
        setShowMonstersList(false);
        setMonster(null);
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

    const handleNotesChange = (ev: ChangeEvent<HTMLTextAreaElement>) => {
        const value = ev.target.value;
        setBattle((b) => ({ ...b!, notes: value }));
    };

    const MainPane = () => {
        switch (selectedTab) {
            case "notes":
                return Notes();
            case "participants":
            default:
                return Participants();
        }
    };

    const Participants = () => {
        return (
            <>
                <Button
                    className="absolute top-3 right-3"
                    variant="ghost"
                    onClick={toggleMonstersList}
                >
                    <PlusIcon />
                </Button>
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

                    <div className="grid grid-cols-subgrid col-span-8 overflow-y-auto gap-2">
                        {participants.map((p) => {
                            return (
                                <ParticipantRow
                                    participant={p}
                                    handleInitiativeChange={
                                        handleInitiativeChange
                                    }
                                    sortParticipants={sortParticipants}
                                    getMonsterById={getMonsterById}
                                    setDamage={setDamage}
                                    handleConcentrationChange={
                                        handleConcentrationChange
                                    }
                                    removeParticipant={removeParticipant}
                                />
                            );
                        })}
                    </div>
                </CardContent>
            </>
        );
    };

    const Notes = () => {
        return (
            <Textarea
                value={battle?.notes}
                onChange={handleNotesChange}
                onBlur={() => updateBattle(battle!)}
                placeholder="Notes..."
            />
        );
    };

    return (
        <div className="flex flex-col h-full">
            <H1 className="pb-4">{battle?.name ?? "Unnamed battle"}</H1>

            <div className="flex items-center gap-4 pb-2">
                <button onClick={() => setSelectedTab("participants")}>
                    <Lead>Participants</Lead>
                </button>
                <button onClick={() => setSelectedTab("notes")}>
                    <Lead>Notes</Lead>
                </button>
            </div>

            <Card className="relative flex flex-col gap-4 h-full overflow-y-auto">
                {MainPane()}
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
