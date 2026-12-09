import { useState } from 'react';

import { Button, ShieldLockIcon, SteamIcon } from '@/components/ui';

export function PasskeyButtons() {
    const [notice, setNotice] = useState<string | null>(null);

    const handleHardwareNotice = (provider: string) => {
        setNotice(`${provider} hardware sign-in will be enabled once your vault is created.`);
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
                <span className="h-px flex-1 bg-border-subtle" />
                <span className="text-xs text-text-muted">or continue with</span>
                <span className="h-px flex-1 bg-border-subtle" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Button
                    variant="secondary"
                    size="md"
                    onClick={() => handleHardwareNotice('Steam Passkey')}
                    className="w-full px-3 text-xs whitespace-nowrap"
                >
                    <SteamIcon className="size-4 shrink-0 text-white" />
                    <span>Steam Passkey</span>
                </Button>
                <Button
                    variant="secondary"
                    size="md"
                    onClick={() => handleHardwareNotice('YubiKey / FIDO2')}
                    className="w-full px-3 text-xs whitespace-nowrap"
                >
                    <ShieldLockIcon className="size-4 shrink-0 text-brand-soft" />
                    <span>YubiKey / FIDO2</span>
                </Button>
            </div>

            {notice && <p className="text-center text-xs text-text-secondary">{notice}</p>}
        </div>
    );
}
