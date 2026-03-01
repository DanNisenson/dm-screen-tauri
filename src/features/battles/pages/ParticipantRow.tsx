import { Input } from "@/components/ui/input";
import rules from "@/assets/rules.json";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectGroup,
    SelectItem,
} from "@radix-ui/react-select";
import { Trash2Icon } from "lucide-react";
import { Participant } from "../models/participant.model";

type ParticipantRowProps = {
    participant: Participant;
    handleInitiativeChange: (participantId: number, value: string) => void;
    sortParticipants: () => void;
    getMonsterById: (creatureId: number) => void;
    setDamage: (participantId: number, ev: KeyboardEvent) => void;
    handleConcentrationChange: (
        participantId: number,
        concentration: boolean,
    ) => void;
    removeParticipant: (participantId: number) => void;
};

export function ParticipantRow({
    participant: p,
    handleInitiativeChange,
    sortParticipants,
    getMonsterById,
    setDamage,
    handleConcentrationChange,
    removeParticipant,
}: ParticipantRowProps) {
    return (
        <div
            key={p.id}
            className="grid grid-cols-subgrid col-span-8 text-start gap-x-10 h-fit"
        >
            <Input
                type="text"
                maxLength={2}
                className="w-12"
                value={!p.initiative ? "" : p.initiative.toString()}
                onChange={(e) => handleInitiativeChange(p.id, e.target.value)}
                onClick={(e) => e.stopPropagation()}
                onKeyUp={(e) => e.code === "Enter" && sortParticipants()}
            />
            <button
                className="whitespace-nowrap"
                onClick={() => getMonsterById(p.creatureId)}
            >
                {p.name}
            </button>
            <Input
                type="text"
                maxLength={3}
                className="w-12"
                onKeyDown={(e) => setDamage(p.id, e as any)}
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
                        handleConcentrationChange(p.id, e.target.checked)
                    }
                    onClick={(e) => e.stopPropagation()}
                />
            </div>
            <div>
                <Select>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {rules.conditions.map(({ definition }) => (
                                <SelectItem
                                    key={definition.id}
                                    value={definition.id.toString()}
                                >
                                    {definition.name}
                                </SelectItem>
                            ))}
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
                <Trash2Icon className="size-4" />
            </button>
        </div>
    );
}
