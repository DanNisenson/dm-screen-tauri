import * as React from "react";
import { cn } from "@/lib/utils";

function GhostInput({
    className,
    onChange,
    value,
    disabled = false,
    ...props
}: React.ComponentProps<"div"> & {
    onChange: (e: React.FormEvent<HTMLDivElement>) => void;
    value: string | number;
    disabled?: boolean;
}) {
    const handleKeyUp = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            e.currentTarget.blur();
        }
    };

    return (
        <div
            className={cn("", className)}
            contentEditable={!disabled}
            onInput={(e) => onChange(e)}
            onBlur={(e) => onChange(e)}
            onKeyDown={handleKeyUp}
            {...props}
        >
            {value}
        </div>
    );
}

export { GhostInput };
