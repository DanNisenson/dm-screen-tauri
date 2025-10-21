import { MonsterDTO } from "./monster.dto";
import rules from "@/assets/rules.json";

export class MonsterSummary {
    cr: number;
    id: number;
    name: string;
    type: string;

    constructor(id: number, name: string, type: string, cr: number) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.cr = cr;
    }

    static fromDto(dto: MonsterDTO): MonsterSummary {
        return new MonsterSummary(
            dto.id,
            dto.name,
            rules.monsterTypes.find((t) => t.id === dto.typeId)!.name,
            rules.challengeRatings.find(
                (cr) => cr.id === dto.challengeRatingId
            )!.value
        );
    }
}

export class Monster extends MonsterSummary {
    private constructor(id: number, name: string, type: string, cr: number) {
        super(id, name, type, cr);
    }

    static override fromDto(dto: MonsterDTO): MonsterSummary {
        return new Monster(dto.id, dto.name, dto.name, dto.challengeRatingId);
    }
}
