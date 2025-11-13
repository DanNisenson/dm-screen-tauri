import rules from "@/assets/rules.json";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui-custom/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatId } from "@/models/rules";
import {
    Label,
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@radix-ui/react-select";
import { Separator } from "@radix-ui/react-separator";
import { User, Sword, Plus, Badge, Minus, Save } from "lucide-react";
import { useState, useEffect } from "react";
import { useForm, type Path, type PathValue } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    CharacterFormValues,
    characterFormSchema,
    getDefaultCharacterFormValues,
} from "./characterFormSchema";

const abilitySkills = rules.abilitySkills;

type CharacterFormProps = {
    character?: CharacterDto;
    onSave: (character: CharacterDto) => void;
    onCancel: () => void;
    isLoading: boolean;
};

const CharacterForm: React.FC<CharacterFormProps> = ({
    character,
    onSave,
    onCancel,
    isLoading,
}) => {
    const [newEquipment, setNewEquipment] = useState<string>("");

    const {
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
        reset,
    } = useForm<CharacterFormValues>({
        resolver: zodResolver(characterFormSchema),
        defaultValues: getDefaultCharacterFormValues(),
    });

    const formValues = watch();

    // Set character values in form
    useEffect(() => {
        if (!character) return;
        reset(character);
    }, [reset, character]);

    const updateCharacter = <K extends Path<CharacterFormValues>>(
        field: K,
        value: PathValue<CharacterFormValues, K>
    ): void => {
        setValue(field, value, { shouldValidate: true, shouldDirty: true });
    };

    const updateStat = (stat: StatId, value: string): void => {
        const numValue = parseInt(value);
        const clampedValue = Math.max(1, Math.min(20, numValue));
        const path = `stats.${stat}` as Path<CharacterFormValues>;
        setValue(
            path,
            clampedValue as PathValue<CharacterFormValues, typeof path>,
            {
                shouldValidate: true,
                shouldDirty: true,
            }
        );
    };

    const toggleSkill = (skillId: number): void => {
        const has = formValues.skills.includes(skillId);
        const next = has
            ? formValues.skills.filter((s) => s !== skillId)
            : [...formValues.skills, skillId];
        setValue("skills", next, { shouldDirty: true });
    };

    const addEquipment = (): void => {
        const value = newEquipment.trim();
        if (value && !formValues.equipment.includes(value)) {
            setValue("equipment", [...formValues.equipment, value], {
                shouldDirty: true,
            });
            setNewEquipment("");
        }
    };

    const removeEquipment = (index: number): void => {
        setValue(
            "equipment",
            formValues.equipment.filter((_, i: number) => i !== index),
            { shouldDirty: true }
        );
    };

    const onSubmit = (data: CharacterFormValues): void => {
        const result: CharacterDto = {
            ...data,
            id:
                data.id ||
                (typeof crypto !== "undefined" && crypto.randomUUID
                    ? crypto.randomUUID()
                    : `${Date.now()}`),
            createdAt: data.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        } as CharacterDto;
        onSave?.(result);
    };

    const handleKeyPress = (
        e: React.KeyboardEvent,
        action: () => void
    ): void => {
        if (e.key === "Enter") {
            e.preventDefault();
            action();
        }
    };

    return (
        <Card className="w-full max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    {formValues?.name ?? "Create New Character"}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Basic Info */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <Label htmlFor="name">Character Name *</Label>
                            <Input
                                id="name"
                                value={formValues.name}
                                onChange={(e) =>
                                    updateCharacter("name", e.target.value)
                                }
                                placeholder="Enter character name"
                                className={errors.name ? "border-red-500" : ""}
                            />
                            {errors.name && (
                                <p className="text-sm text-red-500 mt-1">
                                    {errors.name.message as string}
                                </p>
                            )}
                        </div>
                        <div>
                            <Label htmlFor="race">Race *</Label>
                            <Select
                                value={formValues.race}
                                onValueChange={(value) =>
                                    updateCharacter("race", value)
                                }
                            >
                                <SelectTrigger
                                    className={
                                        errors.race ? "border-red-500" : ""
                                    }
                                >
                                    <SelectValue placeholder="Select race" />
                                </SelectTrigger>
                                <SelectContent>
                                    {races.map((race) => (
                                        <SelectItem key={race} value={race}>
                                            {race}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.race && (
                                <p className="text-sm text-red-500 mt-1">
                                    {errors.race.message as string}
                                </p>
                            )}
                        </div>
                        <div>
                            <Label htmlFor="class">Class *</Label>
                            <Select
                                value={formValues.class}
                                onValueChange={(value) =>
                                    updateCharacter("class", value)
                                }
                            >
                                <SelectTrigger
                                    className={
                                        errors.class ? "border-red-500" : ""
                                    }
                                >
                                    <SelectValue placeholder="Select class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {classes.map((cls) => (
                                        <SelectItem key={cls} value={cls}>
                                            {cls}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.class && (
                                <p className="text-sm text-red-500 mt-1">
                                    {errors.class.message as string}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Level, HP, AC */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <Label htmlFor="level">Level *</Label>
                            <Input
                                id="level"
                                type="number"
                                min="1"
                                max="20"
                                value={formValues.level}
                                onChange={(e) =>
                                    updateCharacter(
                                        "level",
                                        parseInt(e.target.value) || 1
                                    )
                                }
                                className={errors.level ? "border-red-500" : ""}
                            />
                            {errors.level && (
                                <p className="text-sm text-red-500 mt-1">
                                    {errors.level.message as string}
                                </p>
                            )}
                        </div>
                        <div>
                            <Label htmlFor="hitPoints">Hit Points</Label>
                            <Input
                                id="hitPoints"
                                type="number"
                                min="0"
                                value={formValues.hitPoints}
                                onChange={(e) =>
                                    updateCharacter(
                                        "hitPoints",
                                        parseInt(e.target.value) || 0
                                    )
                                }
                                className={
                                    errors.hitPoints ? "border-red-500" : ""
                                }
                            />
                            {errors.hitPoints && (
                                <p className="text-sm text-red-500 mt-1">
                                    {errors.hitPoints.message as string}
                                </p>
                            )}
                        </div>
                        <div>
                            <Label htmlFor="armorClass">Armor Class</Label>
                            <Input
                                id="armorClass"
                                type="number"
                                min="1"
                                value={formValues.armorClass}
                                onChange={(e) =>
                                    updateCharacter(
                                        "armorClass",
                                        parseInt(e.target.value) || 10
                                    )
                                }
                                className={
                                    errors.armorClass ? "border-red-500" : ""
                                }
                            />
                            {errors.armorClass && (
                                <p className="text-sm text-red-500 mt-1">
                                    {errors.armorClass.message as string}
                                </p>
                            )}
                        </div>
                    </div>

                    <Separator />

                    {/* Ability Scores */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <Sword className="w-5 h-5" />
                            Ability Scores
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {Object.entries(
                                formValues.stats as Record<string, number>
                            )
                                .map(
                                    ([k, value]) =>
                                        [Number(k) as StatId, value] as const
                                )
                                .map(([stat, value]) => (
                                    <div key={stat} className="text-center">
                                        <Label className="text-sm font-medium capitalize">
                                            {stat}
                                        </Label>
                                        <Input
                                            type="number"
                                            min="1"
                                            max="20"
                                            value={value}
                                            onChange={(e) =>
                                                updateStat(stat, e.target.value)
                                            }
                                            className="text-center mt-1"
                                        />
                                        <div className="text-xs text-gray-500 mt-1">
                                            Modifier:{" "}
                                            {getFormattedModifier(value)}
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>

                    <Separator />

                    {/* Skills */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Skills</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {abilitySkills.map((skill) => {
                                const checked = formValues.skills.includes(
                                    skill.id
                                );
                                return (
                                    <label
                                        key={skill.id}
                                        className="flex items-center gap-2 text-sm"
                                    >
                                        <input
                                            type="checkbox"
                                            className="h-4 w-4"
                                            checked={checked}
                                            onChange={() =>
                                                toggleSkill(skill.id)
                                            }
                                        />
                                        <span>{skill.name}</span>
                                    </label>
                                );
                            })}
                        </div>
                        {errors.skills && (
                            <p className="text-sm text-red-500 mt-2">
                                {
                                    (
                                        errors.skills as unknown as {
                                            message?: string;
                                        }
                                    )?.message
                                }
                            </p>
                        )}
                    </div>

                    {/* Equipment */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">
                            Equipment
                        </h3>
                        <div className="flex gap-2 mb-4">
                            <Input
                                value={newEquipment}
                                onChange={(e) =>
                                    setNewEquipment(e.target.value)
                                }
                                placeholder="Add equipment"
                                onKeyUp={(e) => handleKeyPress(e, addEquipment)}
                            />
                            <Button
                                onClick={addEquipment}
                                size="sm"
                                type="button"
                            >
                                <Plus className="w-4 h-4" />
                            </Button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {formValues.equipment.map((item, index) => (
                                <Badge
                                    key={`${item}-${index}`}
                                    variant="outline"
                                    className="cursor-pointer"
                                >
                                    {item}
                                    <button
                                        type="button"
                                        onClick={() => removeEquipment(index)}
                                        className="ml-2 hover:text-red-500"
                                    >
                                        <Minus className="w-3 h-3" />
                                    </button>
                                </Badge>
                            ))}
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                            id="notes"
                            value={formValues.notes}
                            onChange={(e) =>
                                updateCharacter("notes", e.target.value)
                            }
                            placeholder="Character backstory, personality traits, etc."
                            rows={4}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 pt-4">
                        <Button
                            type="submit"
                            className="flex-1"
                            size="lg"
                            disabled={isLoading}
                        >
                            <Save className="w-4 h-4 mr-2" />
                            {isLoading ? "Saving..." : "Save Character"}
                        </Button>
                        {onCancel && (
                            <Button
                                onClick={onCancel}
                                variant="outline"
                                size="lg"
                                disabled={isLoading}
                            >
                                Cancel
                            </Button>
                        )}
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};
