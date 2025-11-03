import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui-custom/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getMonstersInvoke } from "@/monsters/integration/monsters.adapter";
import { Monster } from "@/monsters/monster";
import { Separator } from "@radix-ui/react-separator";
import { useEffect, useState } from "react";

export default function MonstersList({
    selectMonster,
    close,
}: {
    selectMonster: (monster: Monster) => void;
    close?: () => void;
}) {
    const [monsters, setMonsters] = useState<Monster[]>([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [shownPages, setShownPages] = useState<number[]>([]);

    useEffect(() => {
        const fetchMonsters = async () => {
            console.log("fetching monsters", search);
            const dtos = await getMonstersInvoke(25, search);
            const mapped = dtos.map((m) => Monster.fromDto(m));
            setMonsters(mapped);
            console.log("fetched monsters", mapped);
        };
        fetchMonsters();

        if (page === 1) {
            setShownPages([1, 2, 3]);
            return;
        } else if (page === totalPages) {
            setShownPages([totalPages - 2, totalPages - 1, totalPages]);
        } else {
            setShownPages([page - 1, page, page + 1]);
        }

        const take = 40;

        // fetchMonsters(page, take, search).then((list) => {
        //     setMonsters(list);
        //     // backend must return pagination values (total items)
        //     setTotalPages(Math.ceil(list.length / take));
        // });
    }, [page, search, totalPages]);

    const handlePreviousPage = () => {
        if (page === 1) return;
        setPage(page - 1);
    };

    const handleNextPage = () => {
        setPage(page + 1);
    };

    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleMonsterClick = (monster: Monster) => {
        selectMonster(monster);
    };

    return (
        <Card className="flex flex-col gap-4 w-[400px] h-full">
            <CardHeader className="flex justify-between">
                <Input
                    placeholder="Search monsters..."
                    value={search}
                    onChange={(e) => handleSearch(e.target.value)}
                />
                {close && <Button onClick={close}>Close</Button>}
            </CardHeader>

            <CardContent className="grid grid-cols-[1fr_auto_auto] gap-x-4 overflow-hidden">
                <div className="grid grid-cols-subgrid col-span-3 px-4">
                    <div className="font-bold">Monster</div>
                    <div className="font-bold">Type</div>
                    <div className="font-bold">CR</div>
                </div>

                <Separator className="col-span-3" />

                <div className="grid grid-cols-subgrid col-span-3 overflow-y-auto">
                    {monsters.map((monster) => (
                        <Button
                            key={monster.id}
                            variant="ghost"
                            className="grid grid-cols-subgrid col-span-3 text-start"
                            onClick={() => handleMonsterClick(monster)}
                        >
                            <>
                                <div>{monster.name}</div>
                                <div>{monster.type}</div>
                                <div>{monster.cr}</div>
                            </>
                        </Button>
                    ))}
                </div>
            </CardContent>

            <CardFooter>
                {/* <Pagination className="col-span-3">
                    <PaginationContent>
                        <PaginationItem>
                            <button onClick={handlePreviousPage}>
                                <PaginationPrevious />
                            </button>
                        </PaginationItem>

                        {shownPages.map((p) => (
                            <PaginationItem key={p}>
                                <PaginationLink
                                    isActive={p === page}
                                    onClick={() => setPage(p)}
                                >
                                    {p}
                                </PaginationLink>
                            </PaginationItem>
                        ))}

                        <PaginationItem>
                            <button onClick={handleNextPage}>
                                <PaginationNext />
                            </button>
                        </PaginationItem>
                    </PaginationContent>
                </Pagination> */}
            </CardFooter>
        </Card>
    );
}
