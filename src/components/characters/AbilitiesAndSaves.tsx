import { Character } from "@/models/characters";

// const abilitiesList = rules.abilitySkills;
// const stats = rules.stats;
const abilitiesList: any[] = [];
const stats: any[] = [];

export default function AbilitiesAndSaves({
    skillIds,
    saveIds,
}: {
    skillIds: Character["skills"];
    saveIds: Character["saves"];
}) {
    const abilities = abilitiesList.filter((a) => skillIds.includes(a.id));
    const saves = stats.filter((s) => saveIds.includes(s.id));

    return (
        <div className="grid grid-cols-2">
            <div className="flex flex-col text-sm">
                {abilities.map((ability) => (
                    <div className="pl-2" key={ability.id}>
                        {ability.name}
                    </div>
                ))}
            </div>
            <div className="flex flex-col text-sm">
                {saves.map((save) => (
                    <div className="pl-2" key={save.id}>
                        {save.name}
                    </div>
                ))}
            </div>
        </div>
    );
}
