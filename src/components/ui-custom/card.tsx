import * as React from "react";

import { cn } from "@/lib/utils";

type CardSize = "sm" | "md" | "lg";

function Card({
    className,
    size = "md",
    ...props
}: React.ComponentProps<"div"> & { size?: CardSize }) {
    return (
        <div
            data-slot="card"
            data-size={size}
            className={cn(
                "bg-card text-card-foreground flex flex-col rounded-xl border shadow-sm group",
                // spacing variants
                "gap-6 py-6",
                "data-[size=sm]:gap-1 data-[size=sm]:py-3",
                "data-[size=lg]:gap-8 data-[size=lg]:py-8",
                className
            )}
            {...props}
        />
    );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-header"
            className={cn(
                "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5",
                // horizontal padding variants
                "px-6 group-data-[size=sm]:px-3 group-data-[size=lg]:px-8",
                // layout utility
                "has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
                className
            )}
            {...props}
        />
    );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-title"
            className={cn("leading-none font-semibold", className)}
            {...props}
        />
    );
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-description"
            className={cn("text-muted-foreground text-sm", className)}
            {...props}
        />
    );
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-action"
            className={cn(
                "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
                className
            )}
            {...props}
        />
    );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-content"
            className={cn(
                // horizontal padding variants
                "px-6 group-data-[size=sm]:px-4 group-data-[size=lg]:px-8",
                className
            )}
            {...props}
        />
    );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-footer"
            className={cn(
                "flex items-center",
                // horizontal padding variants
                "px-6 group-data-[size=sm]:px-4 group-data-[size=lg]:px-8",
                // top padding when bordered
                "[.border-t]:pt-6",
                className
            )}
            {...props}
        />
    );
}

export {
    Card,
    CardHeader,
    CardFooter,
    CardTitle,
    CardAction,
    CardDescription,
    CardContent,
};
