import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { CheckIcon, XIcon } from './Icons';

export interface FlashToast {
    type: 'success' | 'error';
    message: string;
}

interface ActiveToast extends FlashToast {
    id: number;
}

function parseToast(value: unknown): FlashToast | null {
    if (!value || typeof value !== 'object') {
        return null;
    }

    const record = value as Record<string, unknown>;
    if ((record.type === 'success' || record.type === 'error') && typeof record.message === 'string') {
        return { type: record.type, message: record.message };
    }

    return null;
}

export function Toast() {
    const rawToast = usePage().flash.toast;
    const [active, setActive] = useState<ActiveToast | null>(null);

    useEffect(() => {
        const parsed = parseToast(rawToast);
        if (!parsed) {
            return;
        }

        setActive({ ...parsed, id: Date.now() });
    }, [rawToast]);

    useEffect(() => {
        if (!active) {
            return;
        }

        const timer = window.setTimeout(() => {
            setActive(null);
        }, 4500);

        return () => window.clearTimeout(timer);
    }, [active]);

    const isError = active?.type === 'error';

    return (
        <div
            aria-live={isError ? 'assertive' : 'polite'}
            className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col items-end sm:right-6 sm:bottom-6"
        >
            <AnimatePresence mode="wait">
                {active && (
                    <motion.div
                        key={active.id}
                        role={isError ? 'alert' : 'status'}
                        initial={{ opacity: 0, y: 14, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className={[
                            'pointer-events-auto flex w-full items-center gap-3 rounded-2xl border bg-panel/95 px-4 py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.55)] backdrop-blur-md',
                            isError ? 'border-red-500/45 text-red-100' : 'border-emerald-500/45 text-emerald-50',
                        ].join(' ')}
                    >
                        <span
                            className={[
                                'flex size-7 shrink-0 items-center justify-center rounded-full border',
                                isError
                                    ? 'border-red-500/35 bg-red-500/15 text-red-300'
                                    : 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300',
                            ].join(' ')}
                        >
                            {isError ? <XIcon className="size-3.5" /> : <CheckIcon className="size-3.5" />}
                        </span>

                        <p className="min-w-0 flex-1 text-xs leading-relaxed font-medium text-white">
                            {active.message}
                        </p>

                        <button
                            type="button"
                            onClick={() => setActive(null)}
                            aria-label="Dismiss notification"
                            className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                            <XIcon className="size-3.5" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
