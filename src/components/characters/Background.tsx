export default function Background({ background }: { background: string }) {
    return (
        <div>
            <div className="pl-2">{background}</div>
            <div className="text-muted-foreground">Traits</div>
            <div className="text-muted-foreground">Ideals</div>
            <div className="text-muted-foreground">Bonds</div>
            <div className="text-muted-foreground">Flaws</div>
        </div>
    );
}
