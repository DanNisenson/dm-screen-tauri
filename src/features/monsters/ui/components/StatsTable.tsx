import { MonsterStat, MonsterSave } from "@/features/monsters/monster";

export default function StatsTable({
    stats,
    saves,
}: {
    stats: MonsterStat[];
    saves: MonsterSave[];
}) {
    return (
        <div className="grid grid-cols-3 gap-px items-center justify-items-stretch [&_div]:text-center [&_div]:border-l [&_div]:border-t [&_div]:py-1">
            <div className="font-semibold">&nbsp;</div>
            <div className="font-semibold">Mod</div>
            <div className="font-semibold border-r">Save</div>

            <div className="font-semibold">{stats[0].name}</div>
            <div>+{stats[0].modifier}</div>
            <div className="border-r">+{saves[0].modifier}</div>

            <div className="font-semibold">{stats[1].name}</div>
            <div>+{stats[1].modifier}</div>
            <div className="border-r">+{saves[1].modifier}</div>

            <div className="border-b font-semibold">{stats[2].name}</div>
            <div className="border-b">+{stats[2].modifier}</div>
            <div className="border-b border-r">+{saves[2].modifier}</div>
        </div>
    );
}
