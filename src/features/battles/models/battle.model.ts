import { BattleDAO } from "../repo/battles.repo";

export class Battle {
    private constructor(
        public id: number,
        public name: string,
        public notes: string,
        public createdAt: string,
        public updatedAt: string,
    ) {}

    static fromDAO(dto: BattleDAO): Battle {
        return new Battle(
            dto.id,
            dto.name,
            dto.notes,
            dto.created_at,
            dto.updated_at,
        );
    }
}
