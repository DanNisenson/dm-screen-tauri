"use client";

import { Character } from "@/characters/0_domain/character";
import { useEffect, useRef, useState } from "react";

const debounce = (func: () => void, delay: number) => {
    let timeout: NodeJS.Timeout;
    const debounced = () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func();
        }, delay);
    };
    return debounced;
};

export default function CharacterHp({
    character,
    saveCurrentHp,
}: {
    character: Character;
    saveCurrentHp: (id: Character["id"], currentHp: number) => void;
}) {
    const [currentHp, setCurrentHp] = useState<string>("0");
    const [width, setWidth] = useState(24);
    const span = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        setCurrentHp(character?.currentHp?.toString() ?? "0");
    }, [character]);

    useEffect(() => {
        if (span.current) setWidth(span.current.offsetWidth * 1.2);
    }, [currentHp]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setCurrentHp(e.target.value);
        debounce(
            () => saveCurrentHp(character.id, parseInt(e.target.value)),
            1000
        )();
    };

    return (
        <div className="flex">
            <div className="text-muted-foreground text-xl">HP:</div>
            <input
                className="min-w-6 text-end text-xl z-[1]"
                type="text"
                style={{ width: `${width}px` }}
                value={currentHp ?? "-"}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => handleChange(e)}
            />
            <span className="opacity-0 absolute" ref={span}>
                {currentHp}
            </span>
            <div className="text-muted-foreground text-xl">
                /{character.maxHp}
            </div>
        </div>
    );
}
