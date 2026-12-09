import { useEffect, useState } from 'react';
import type { InputHTMLAttributes } from 'react';

import { EyeIcon, EyeOffIcon, Input } from '@/components/ui';

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
    error?: string;
}

export function PasswordInput({ label, error, ...props }: PasswordInputProps) {
    const [visible, setVisible] = useState(false);

    // Instant 0ms mask when leaving the tab so sensitive master passwords stay hidden...
    useEffect(() => {
        if (!visible) {
            return;
        }
        const handleVisibility = () => {
            if (document.hidden) {
                setVisible(false);
            }
        };
        document.addEventListener('visibilitychange', handleVisibility);

        return () => document.removeEventListener('visibilitychange', handleVisibility);
    }, [visible]);

    return (
        <Input
            label={label}
            error={error}
            type={visible ? 'text' : 'password'}
            rounded="full"
            trailing={
                <button
                    type="button"
                    onClick={() => setVisible((prev) => !prev)}
                    aria-label={visible ? `Hide ${label}` : `Show ${label}`}
                    className="-mr-2 inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-text-muted transition-colors duration-[var(--dur-micro)] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:mr-0 sm:size-9"
                >
                    {visible ? <EyeOffIcon /> : <EyeIcon />}
                </button>
            }
            {...props}
        />
    );
}
