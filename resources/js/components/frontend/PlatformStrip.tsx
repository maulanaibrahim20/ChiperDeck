const platforms = [
    { name: 'STEAM', glyph: 'S' },
    { name: 'RIOT GAMES', glyph: 'R' },
    { name: 'EPIC GAMES', glyph: 'E' },
    { name: 'BATTLE.NET', glyph: 'B' },
    { name: 'PLAYSTATION', glyph: 'P' },
    { name: 'XBOX LIVE', glyph: 'X' },
    { name: 'UBISOFT', glyph: 'U' },
];

export function PlatformStrip() {
    return (
        <div id="platforms" className="flex flex-col gap-3.5">
            <p className="text-xs font-medium text-text-muted">Supported Game Platforms</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {platforms.map((platform) => (
                    <span
                        key={platform.name}
                        className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-text-mono uppercase transition-colors duration-[var(--dur-micro)] hover:text-text-secondary"
                    >
                        <span
                            aria-hidden="true"
                            className="inline-flex size-4 items-center justify-center rounded-full bg-text-mono/20 text-[9px] font-bold text-text-mono"
                        >
                            {platform.glyph}
                        </span>
                        {platform.name}
                    </span>
                ))}
            </div>
        </div>
    );
}
