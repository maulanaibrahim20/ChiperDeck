import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { CipherCode } from '@/components/frontend/motion/CipherCode';
import { SpotlightCard } from '@/components/frontend/motion/SpotlightCard';
import { Badge, CheckIcon, CopyIcon, SearchIcon } from '@/components/ui';

type VaultCategory = 'all' | 'pc' | 'console';

interface PreviewAccount {
    id: string;
    initial: string;
    accentBg: string;
    title: string;
    identifier: string;
    totpCycle: [string, string, string];
    tag: string;
    category: Exclude<VaultCategory, 'all'>;
}

const previewAccounts: PreviewAccount[] = [
    {
        id: 'steam',
        initial: 'S',
        accentBg: 'bg-[#1D2842] text-[#A8C5FF] border-[#2E3E66]',
        title: 'Steam Main Account',
        identifier: 'cipher_pro99@gmail.com',
        totpCycle: ['482 910', '914 206', '307 581'],
        tag: 'AES-256',
        category: 'pc',
    },
    {
        id: 'riot',
        initial: 'R',
        accentBg: 'bg-[#361D29] text-[#FF9CB8] border-[#52293C]',
        title: 'Riot Games — Valorant',
        identifier: 'CipherMain#NA1',
        totpCycle: ['739 104', '528 641', '860 319'],
        tag: '8 Backup Keys',
        category: 'pc',
    },
    {
        id: 'epic',
        initial: 'E',
        accentBg: 'bg-[#252236] text-[#DCD7F0] border-[#393354]',
        title: 'Epic Games Launcher',
        identifier: 'cipherdeck_dev@proton.me',
        totpCycle: ['194 827', '642 195', '418 903'],
        tag: 'Synced',
        category: 'pc',
    },
    {
        id: 'psn',
        initial: 'P',
        accentBg: 'bg-[#182747] text-[#9BC4FF] border-[#273E6E]',
        title: 'PlayStation Network',
        identifier: 'PSN_CipherDeck',
        totpCycle: ['605 331', '283 749', '951 412'],
        tag: 'Hardware Key',
        category: 'console',
    },
];

const filters: { id: VaultCategory; label: string }[] = [
    { id: 'all', label: 'All Vaults' },
    { id: 'pc', label: 'PC Launchers' },
    { id: 'console', label: 'Console' },
];

const TOTP_CYCLE_MS = 12_000;

export function VaultPreview() {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<VaultCategory>('all');
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [cycleIndex, setCycleIndex] = useState(0);
    const timerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) {
            return;
        }

        const interval = window.setInterval(() => {
            if (!document.hidden) {
                setCycleIndex((prev) => (prev + 1) % 3);
            }
        }, TOTP_CYCLE_MS);

        return () => window.clearInterval(interval);
    }, []);

    const filteredAccounts = previewAccounts.filter((account) => {
        const matchesCategory = category === 'all' || account.category === category;
        const normalized = query.trim().toLowerCase();
        const matchesQuery =
            normalized.length === 0 ||
            account.title.toLowerCase().includes(normalized) ||
            account.identifier.toLowerCase().includes(normalized) ||
            account.tag.toLowerCase().includes(normalized);

        return matchesCategory && matchesQuery;
    });

    const handleCopy = (account: PreviewAccount) => {
        const currentTotp = account.totpCycle[cycleIndex];
        if (typeof navigator !== 'undefined' && navigator.clipboard) {
            void navigator.clipboard.writeText(currentTotp.replace(/\s+/g, '')).catch(() => {});
        }
        setCopiedId(account.id);
        if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
        }
        timerRef.current = window.setTimeout(() => setCopiedId(null), 1800);
    };

    return (
        <SpotlightCard variant="panel" className="overflow-hidden p-5 sm:p-6">
            {/* Compositor-only live TOTP rotation countdown bar */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-border-subtle/50">
                <motion.div
                    key={cycleIndex}
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: TOTP_CYCLE_MS / 1000, ease: 'linear' }}
                    className="h-full w-full origin-left bg-linear-to-r from-brand-cta via-brand to-brand-glow"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <label className="relative flex min-w-0 flex-1 items-center">
                    <span className="sr-only">Search saved game accounts</span>
                    <SearchIcon className="pointer-events-none absolute left-3.5 size-4 text-text-muted" />
                    <input
                        id="vault-preview-search"
                        name="search"
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search 18 saved game accounts..."
                        className="h-10 w-full min-w-0 rounded-full border border-border-subtle bg-canvas/80 pr-4 pl-10 text-xs text-white placeholder:text-text-muted transition-[border-color] duration-[var(--dur-micro)] focus:border-brand focus:outline-none"
                    />
                </label>

                <div
                    className="inline-flex flex-wrap items-center gap-1 rounded-full border border-border-subtle bg-canvas/60 p-1"
                    role="tablist"
                    aria-label="Vault filter"
                >
                    {filters.map((filter) => {
                        const active = category === filter.id;

                        return (
                            <button
                                key={filter.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setCategory(filter.id)}
                                className={`relative h-8 cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors duration-[var(--dur-micro)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                    active ? 'text-white' : 'text-text-secondary hover:text-white'
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="vault-filter-pill"
                                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                        className="absolute inset-0 rounded-full bg-linear-to-r from-brand-cta to-brand shadow-[0_4px_16px_-4px_rgba(124,92,255,0.75)]"
                                    />
                                )}
                                <span className="relative z-10">{filter.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            <motion.div layout className="mt-5 flex flex-col gap-3">
                <AnimatePresence mode="popLayout" initial={false}>
                    {filteredAccounts.length === 0 ? (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.18 }}
                            className="rounded-xl border border-dashed border-border-subtle px-4 py-10 text-center text-sm text-text-muted"
                        >
                            No game accounts match &ldquo;{query}&rdquo;.
                        </motion.div>
                    ) : (
                        filteredAccounts.map((account) => {
                            const isCopied = copiedId === account.id;
                            const currentTotp = account.totpCycle[cycleIndex];

                            return (
                                <motion.div
                                    key={account.id}
                                    layout
                                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                    className="group flex flex-col gap-3 rounded-xl border border-border-subtle bg-surface/85 px-4 py-3.5 transition-[border-color,background-color,box-shadow] duration-[var(--dur-micro)] hover:border-brand/50 hover:bg-surface hover:shadow-[0_12px_30px_-14px_rgba(124,92,255,0.48)] sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="flex min-w-0 items-center gap-3.5">
                                        <span
                                            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl border text-sm font-bold transition-transform duration-[var(--dur-micro)] ease-[var(--ease-vault-out)] group-hover:scale-105 ${account.accentBg}`}
                                        >
                                            {account.initial}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-white">{account.title}</p>
                                            <p className="truncate text-xs text-text-muted">
                                                {account.identifier}{' '}
                                                <span aria-hidden="true" className="mx-1">
                                                    &middot;
                                                </span>{' '}
                                                <span className="tracking-widest">
                                                    &bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;
                                                </span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                                        <Badge variant="pixel" dot className="text-[11px]">
                                            <span>2FA</span>
                                            <CipherCode code={currentTotp} />
                                        </Badge>
                                        <Badge variant="default" className="text-[11px]">
                                            {account.tag}
                                        </Badge>
                                        <motion.button
                                            type="button"
                                            layout
                                            whileTap={{ scale: 0.94 }}
                                            onClick={() => handleCopy(account)}
                                            aria-label={
                                                isCopied
                                                    ? `Copied 2FA code for ${account.title}`
                                                    : `Copy 2FA code for ${account.title}`
                                            }
                                            className={`inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border transition-[border-color,background-color,color,padding] duration-[var(--dur-micro)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                                isCopied
                                                    ? 'border-emerald-500/60 bg-emerald-500/15 px-3 text-emerald-300'
                                                    : 'w-9 border-border-subtle bg-elevated/80 text-text-secondary hover:border-brand/60 hover:text-white'
                                            }`}
                                        >
                                            {isCopied ? (
                                                <>
                                                    <CheckIcon className="size-3.5 shrink-0" />
                                                    <span className="text-[11px] font-semibold">Copied</span>
                                                </>
                                            ) : (
                                                <CopyIcon className="size-4" />
                                            )}
                                        </motion.button>
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                </AnimatePresence>
            </motion.div>
        </SpotlightCard>
    );
}
