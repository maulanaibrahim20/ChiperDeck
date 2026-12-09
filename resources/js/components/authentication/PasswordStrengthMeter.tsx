interface PasswordStrengthMeterProps {
    password: string;
    strongLabel?: string;
    excellentLabel?: string;
}

function evaluateScore(password: string): number {
    if (!password) {
        return 0;
    }

    let score = 1;
    if (password.length >= 8) {
        score += 1;
    }
    if (password.length >= 12 && /[A-Z]/.test(password) && /[a-z]/.test(password)) {
        score += 1;
    }
    if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) {
        score += 1;
    }

    return Math.min(4, score);
}

export function PasswordStrengthMeter({
    password,
    strongLabel = 'Strong · Argon2id + AES-256',
    excellentLabel = 'Excellent · 256-bit Entropy',
}: PasswordStrengthMeterProps) {
    const score = evaluateScore(password);

    const statusLabel =
        score === 0
            ? 'Min 12 chars · Argon2id + AES-256'
            : score === 1
              ? 'Weak · Add length & symbols'
              : score === 2
                ? 'Fair · Mix case & numbers'
                : score === 3
                  ? strongLabel
                  : excellentLabel;

    const activeCount = score === 0 ? 0 : score;

    return (
        <div className="flex flex-col gap-1.5">
            <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                {[0, 1, 2, 3].map((segment) => (
                    <span
                        key={segment}
                        className={`h-1 rounded-full transition-colors duration-[var(--dur-state)] ${
                            segment < activeCount
                                ? activeCount <= 1
                                    ? 'bg-red-400'
                                    : activeCount === 2
                                      ? 'bg-amber-400'
                                      : 'bg-brand'
                                : 'bg-border-subtle'
                        }`}
                    />
                ))}
            </div>
            <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-text-muted">Master key entropy</span>
                <span className="font-medium text-brand-soft">{statusLabel}</span>
            </div>
        </div>
    );
}
