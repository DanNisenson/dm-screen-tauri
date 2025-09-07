import { Character } from "@/characters/0_domain/character";

export default function AbilitiesAndSaves({
    skills,
    saves,
}: {
    skills: Character["skills"];
    saves: Character["saves"];
}) {
    return (
        <div className="grid grid-cols-2">
            <div className="flex flex-col text-sm">
                {Array.from(skills).map(
                    ([id, skill]) =>
                        skill && (
                            <div className="pl-2" key={id}>
                                {skill.name}
                            </div>
                        )
                )}
            </div>
            <div className="flex flex-col text-sm">
                {Array.from(saves).map(
                    ([id, save]) =>
                        save && (
                            <div className="pl-2" key={id}>
                                {save.name}
                            </div>
                        )
                )}
            </div>
        </div>
    );
}
