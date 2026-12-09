import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';

import { AnimatedKpi } from '@/components/frontend/AnimatedKpi';
import { HeroControllerStage } from '@/components/frontend/motion/HeroControllerStage';
import { MagneticButton } from '@/components/frontend/motion/MagneticButton';
import { SpotlightCard } from '@/components/frontend/motion/SpotlightCard';
import { PlatformStrip } from '@/components/frontend/PlatformStrip';
import { Reveal } from '@/components/frontend/Reveal';
import { VaultPreview } from '@/components/frontend/VaultPreview';
import {
    ArrowRightIcon,
    Badge,
    Button,
    Card,
    CheckIcon,
    ChevronRightIcon,
    Eyebrow,
    GlobeIcon,
    InstagramIcon,
    KeyIcon,
    KpiValue,
    PlayIcon,
    ShieldLockIcon,
    SocialXIcon,
    SyncIcon,
} from '@/components/ui';
import { FrontendLayout } from '@/layouts/FrontendLayout';

const heroSidePlatforms = ['STEAM', 'RIOT GAMES', 'EPIC GAMES', 'PLAYSTATION'];

const studioMetrics = [
    { target: 50, decimals: 0, suffix: '+', label: 'Supported Launchers' },
    { target: 99.9, decimals: 1, suffix: '%', label: 'Vault Uptime' },
    { target: 1.2, decimals: 1, suffix: 'M+', label: 'Logins Protected' },
];

const vaultFeatures = [
    {
        icon: ShieldLockIcon,
        title: 'Built-In 2FA & Recovery Vault',
        description:
            'Generate live TOTP codes and store Steam Guard or Riot recovery keys right next to every game login.',
    },
    {
        icon: KeyIcon,
        title: 'Alt & Smurf Profile Tagging',
        description:
            'Tag accounts by server region, rank, or clan role so you never mix up credentials across alts again.',
    },
    {
        icon: SyncIcon,
        title: 'Instant Sync Across Rigs',
        description:
            'Encrypted cloud sync keeps your desktop PC, Steam Deck, laptop, and mobile authenticator aligned in real time.',
    },
];

const securityHighlights = [
    'End-to-end AES-256-GCM local encryption before upload',
    'Argon2id master key derivation with hardware Passkey support',
    'Real-time dark-web breach alerts for all linked gaming emails',
];

const encryptionPipelineSteps = ['1. Master Key', '2. Local AES-256', '3. Encrypted Sync'];

const pricingPlans = [
    {
        name: 'Player',
        price: '$0',
        period: '/ forever',
        description: 'Essential encrypted vault for solo gamers managing core PC & console accounts.',
        features: [
            'Up to 15 game accounts',
            'AES-256 local encryption',
            'Built-in 2FA & backup codes',
            'Desktop & browser access',
        ],
        cta: 'Start Free Vault',
        highlighted: false,
    },
    {
        name: 'Pro Squad',
        price: '$6',
        period: '/ month',
        badge: 'MOST POPULAR',
        description: 'Unlimited game accounts with real-time cross-device sync and dark-web breach alerts.',
        features: [
            'Unlimited game accounts & alts',
            'Real-time PC, mobile & Deck sync',
            'Breach alerts for gaming emails',
            'Encrypted clan credential sharing',
        ],
        cta: 'Upgrade to Pro',
        highlighted: true,
    },
    {
        name: 'Esports Org',
        price: '$19',
        period: '/ month',
        description: 'Team vault built for competitive rosters, coaches, and tournament scrim accounts.',
        features: [
            'Up to 25 roster members',
            'Role-based vault permissions',
            'Hardware key (YubiKey) enforce',
            'Full access & login audit trail',
        ],
        cta: 'Contact Team Sales',
        highlighted: false,
    },
];

const heroContainerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.075 },
    },
};

const heroItemVariants = {
    hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.52, ease: [0.16, 1, 0.3, 1] as const },
    },
};

export default function Landing() {
    const [accessEmail, setAccessEmail] = useState('');
    const [accessSubmitted, setAccessSubmitted] = useState(false);
    const [pipelineStep, setPipelineStep] = useState(2);

    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion) {
            return;
        }

        const interval = window.setInterval(() => {
            if (!document.hidden) {
                setPipelineStep((prev) => (prev + 1) % encryptionPipelineSteps.length);
            }
        }, 2200);

        return () => window.clearInterval(interval);
    }, []);

    const handleAccessSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (accessEmail.trim().length === 0) {
            return;
        }
        setAccessSubmitted(true);
        setAccessEmail('');
    };

    return (
        <FrontendLayout>
            <Head title="CipherDeck — Encrypted Game Credentials Vault" />

            {/* Section 01 — Hero & Studio Metrics */}
            <section id="hero" className="relative pt-10 pb-16 sm:pt-14 sm:pb-24">
                <div
                    aria-hidden="true"
                    className="animate-vault-aura pointer-events-none absolute top-0 left-1/2 -z-10 h-[560px] w-[860px] -translate-x-1/2 rounded-full"
                    style={{
                        background:
                            'radial-gradient(ellipse at center, rgba(147,51,234,0.34) 0%, rgba(124,92,255,0.16) 45%, rgba(10,8,18,0) 75%)',
                    }}
                />

                <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
                    <div className="relative grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
                        {/* Desktop 3D Mouse-Tilt + Scroll Parallax Controller */}
                        <HeroControllerStage />

                        {/* Left Hero Column */}
                        <motion.div
                            variants={heroContainerVariants}
                            initial="hidden"
                            animate="visible"
                            className="relative z-10 flex flex-col gap-7 pt-2 lg:col-span-6 lg:pt-8"
                        >
                            <motion.div variants={heroItemVariants}>
                                <Eyebrow>CipherDeck Vault</Eyebrow>
                            </motion.div>

                            <motion.h1
                                variants={heroItemVariants}
                                className="max-w-xl text-4xl leading-[1.1] font-bold tracking-[-0.03em] text-white sm:text-5xl lg:text-[60px] lg:leading-[1.08]"
                            >
                                Securing accounts that <span className="text-brand">gamers</span> trust
                            </motion.h1>

                            <motion.p
                                variants={heroItemVariants}
                                className="max-w-md text-[15px] leading-relaxed text-text-secondary"
                            >
                                Built for multi-platform players, CipherDeck is an encrypted gaming vault that stores
                                your logins, 2FA backup codes, and launcher credentials in one place.
                            </motion.p>

                            <motion.div variants={heroItemVariants} className="flex flex-wrap items-center gap-3.5">
                                <MagneticButton>
                                    <Button variant="primary" size="lg" href="/login" className="group">
                                        <span>Open Vault</span>
                                        <ChevronRightIcon className="size-4 transition-transform duration-[var(--dur-micro)] group-hover:translate-x-0.5" />
                                    </Button>
                                </MagneticButton>
                                <MagneticButton strength={4}>
                                    <Button variant="secondary" size="lg" href="#security" className="group">
                                        <span>See Security</span>
                                        <ChevronRightIcon className="size-4 transition-transform duration-[var(--dur-micro)] group-hover:translate-x-0.5" />
                                    </Button>
                                </MagneticButton>
                            </motion.div>

                            <motion.div variants={heroItemVariants} className="pt-4 lg:pt-12">
                                <PlatformStrip />
                            </motion.div>
                        </motion.div>

                        {/* Right Hero Visual (Mobile) & Glass Bento Spotlight Cards */}
                        <div className="relative z-20 flex flex-col items-center lg:col-span-6 lg:items-end">
                            <ul
                                aria-hidden="true"
                                className="pointer-events-none absolute top-8 right-0 z-20 hidden flex-col items-end gap-3 text-[10px] font-semibold tracking-[0.2em] text-text-muted xl:flex"
                            >
                                {heroSidePlatforms.map((name) => (
                                    <li key={name}>{name}</li>
                                ))}
                            </ul>

                            <div className="relative -mb-14 w-full max-w-[480px] sm:-mb-20 lg:hidden">
                                <img
                                    src="/images/landing/controller-hero.png"
                                    alt="CipherDeck matte black tactical game controller with violet highlights"
                                    width={830}
                                    height={467}
                                    style={{
                                        maskImage:
                                            'radial-gradient(42% 48% at 50% 50%, #000 0%, #000 62%, rgba(0,0,0,0.33) 88%, transparent 100%)',
                                        WebkitMaskImage:
                                            'radial-gradient(42% 48% at 50% 50%, #000 0%, #000 62%, rgba(0,0,0,0.33) 88%, transparent 100%)',
                                    }}
                                    className="animate-vault-float mx-auto h-auto w-full object-contain mix-blend-lighten"
                                />
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
                                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                transition={{ duration: 0.56, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                                className="relative z-20 grid w-full max-w-[540px] grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-[255px] xl:mt-[276px]"
                            >
                                <SpotlightCard variant="glass" className="p-5">
                                    <div className="flex h-full flex-col justify-between gap-4">
                                        <div>
                                            <p className="text-3xl font-bold tracking-[-0.025em] text-white">250K+</p>
                                            <p className="mt-1 text-xs text-text-secondary">Accounts Secured</p>
                                        </div>
                                        <div>
                                            <Button variant="white" size="sm" href="/register">
                                                Create Vault
                                            </Button>
                                        </div>
                                    </div>
                                </SpotlightCard>

                                <SpotlightCard variant="glass" className="p-5">
                                    <div className="flex h-full flex-col justify-between gap-4">
                                        <span className="inline-flex size-9 items-center justify-center rounded-xl border border-brand/30 bg-elevated/90 text-brand-soft transition-transform duration-[var(--dur-micro)] group-hover/spot:scale-105">
                                            <ShieldLockIcon className="size-4" />
                                        </span>
                                        <div>
                                            <p className="text-3xl font-bold tracking-[-0.025em] text-white">50+</p>
                                            <p className="mt-1 text-xs text-text-secondary">Game Launchers</p>
                                        </div>
                                    </div>
                                </SpotlightCard>

                                <SpotlightCard variant="glass" className="p-5 sm:col-span-2">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <h2 className="text-sm font-semibold text-white">Get Vault Access</h2>
                                            <p className="mt-0.5 text-xs text-text-secondary">
                                                Sync your game logins &amp; 2FA codes safely
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Button
                                                variant="icon"
                                                size="sm"
                                                href="https://x.com"
                                                external
                                                aria-label="X"
                                                className="size-7"
                                            >
                                                <SocialXIcon className="size-3" />
                                            </Button>
                                            <Button
                                                variant="icon"
                                                size="sm"
                                                href="https://instagram.com"
                                                external
                                                aria-label="Instagram"
                                                className="size-7"
                                            >
                                                <InstagramIcon className="size-3" />
                                            </Button>
                                            <Button
                                                variant="icon"
                                                size="sm"
                                                href="https://youtube.com"
                                                external
                                                aria-label="YouTube"
                                                className="size-7"
                                            >
                                                <PlayIcon className="size-3" />
                                            </Button>
                                        </div>
                                    </div>

                                    <form onSubmit={handleAccessSubmit} className="mt-4">
                                        <label className="relative flex items-center">
                                            <span className="sr-only">Email address for vault access</span>
                                            <input
                                                id="landing-access-email"
                                                name="email"
                                                type="email"
                                                autoComplete="email"
                                                required
                                                value={accessEmail}
                                                onChange={(event) => {
                                                    setAccessEmail(event.target.value);
                                                    if (accessSubmitted) {
                                                        setAccessSubmitted(false);
                                                    }
                                                }}
                                                placeholder="Enter your email"
                                                className="h-11 w-full rounded-full border border-border-subtle bg-canvas/75 pr-13 pl-4 text-xs text-white placeholder:text-text-muted transition-[border-color] duration-[var(--dur-micro)] focus:border-brand focus:outline-none"
                                            />
                                            <motion.button
                                                type="submit"
                                                whileHover={{ scale: 1.06 }}
                                                whileTap={{ scale: 0.94 }}
                                                aria-label="Request vault access"
                                                className="absolute right-1.5 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-linear-to-r from-brand-cta to-brand-glow text-white transition-[filter] duration-[var(--dur-micro)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                            >
                                                <ArrowRightIcon className="size-4" />
                                            </motion.button>
                                        </label>
                                        {accessSubmitted && (
                                            <p className="mt-2 text-xs text-brand-soft">
                                                Early access invite queued — check your inbox shortly.
                                            </p>
                                        )}
                                    </form>
                                </SpotlightCard>
                            </motion.div>
                        </div>
                    </div>

                    {/* Gamer-First Statement & Animated Pixel KPIs */}
                    <Reveal className="mt-14 lg:mt-20">
                        <SpotlightCard id="about" variant="panel" className="rounded-3xl p-7 sm:p-10 lg:p-12">
                            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                                <div className="flex flex-col gap-4 lg:col-span-4">
                                    <GlobeIcon className="size-9 text-brand" />
                                    <p className="max-w-[200px] text-xs leading-relaxed text-text-secondary">
                                        Zero-knowledge encryption for gamers worldwide
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <Button variant="icon" size="sm" href="https://x.com" external aria-label="X">
                                            <SocialXIcon />
                                        </Button>
                                        <Button
                                            variant="icon"
                                            size="sm"
                                            href="https://instagram.com"
                                            external
                                            aria-label="Instagram"
                                        >
                                            <InstagramIcon />
                                        </Button>
                                        <Button
                                            variant="icon"
                                            size="sm"
                                            href="https://youtube.com"
                                            external
                                            aria-label="YouTube"
                                        >
                                            <PlayIcon />
                                        </Button>
                                    </div>
                                </div>

                                <div className="lg:col-span-8">
                                    <h2 className="text-2xl leading-snug font-semibold tracking-[-0.02em] text-white sm:text-3xl lg:text-[34px] lg:leading-[1.32]">
                                        We&apos;re a <span className="text-brand">gamer-first</span> credential vault
                                        built to keep your logins, recovery keys, and game libraries protected
                                        everywhere.
                                    </h2>
                                </div>
                            </div>

                            <div className="mt-12 grid gap-8 sm:grid-cols-3">
                                {studioMetrics.map((metric) => (
                                    <div
                                        key={metric.label}
                                        className="flex flex-col gap-3 border-b border-border-subtle pb-5"
                                    >
                                        <AnimatedKpi
                                            target={metric.target}
                                            decimals={metric.decimals}
                                            suffix={metric.suffix}
                                            size="lg"
                                        />
                                        <p className="inline-flex items-center gap-2 text-xs font-medium text-text-secondary">
                                            <span className="size-1.5 rounded-full bg-brand" />
                                            {metric.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </SpotlightCard>
                    </Reveal>
                </div>
            </section>

            {/* Section 02 — Vault Preview & Features */}
            <section id="vault" className="relative py-16 sm:py-24">
                <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
                    <Reveal>
                        <div className="grid items-end gap-6 lg:grid-cols-12">
                            <div className="flex flex-col gap-4 lg:col-span-7">
                                <Eyebrow>Encrypted Game Vault</Eyebrow>
                                <h2 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px]">
                                    One encrypted vault for <span className="text-brand">every game</span> account
                                </h2>
                            </div>
                            <p className="max-w-md text-sm leading-relaxed text-text-secondary lg:col-span-5 lg:justify-self-end">
                                Organize Steam, Riot, Epic, Battle.net, and console credentials with built-in 2FA TOTP
                                codes, recovery keys, and instant one-click copy.
                            </p>
                        </div>
                    </Reveal>

                    <div className="mt-10 grid items-start gap-6 lg:grid-cols-12">
                        <Reveal className="min-w-0 lg:col-span-7">
                            <VaultPreview />
                        </Reveal>

                        <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
                            {vaultFeatures.map((feature, index) => {
                                const Icon = feature.icon;

                                return (
                                    <Reveal key={feature.title} delayMs={index * 75}>
                                        <SpotlightCard variant="surface" className="p-6">
                                            <div className="transition-transform duration-[var(--dur-micro)] ease-[var(--ease-vault-out)] group-hover/spot:-translate-y-0.5">
                                                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-brand/30 bg-elevated text-brand-soft transition-transform duration-[var(--dur-micro)] group-hover/spot:scale-105">
                                                    <Icon className="size-5" />
                                                </span>
                                                <h3 className="mt-4 text-base font-semibold text-white">
                                                    {feature.title}
                                                </h3>
                                                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                                                    {feature.description}
                                                </p>
                                            </div>
                                        </SpotlightCard>
                                    </Reveal>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* Section 03 — Zero-Knowledge Security */}
            <section id="security" className="py-16 sm:py-24">
                <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
                    <Reveal>
                        <Card variant="panel" className="rounded-3xl p-7 sm:p-10 lg:p-14">
                            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                                <div className="flex flex-col gap-5 lg:col-span-6">
                                    <Eyebrow>Security Architecture</Eyebrow>
                                    <h2 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px]">
                                        Your master key <span className="text-brand">never leaves</span> your device
                                    </h2>
                                    <p className="max-w-lg text-sm leading-relaxed text-text-secondary">
                                        Every password, recovery phrase, and 2FA seed is encrypted locally before
                                        syncing. Even CipherDeck servers cannot read your vault.
                                    </p>

                                    <ul className="mt-2 flex flex-col gap-3.5">
                                        {securityHighlights.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-3 text-sm text-text-primary/90"
                                            >
                                                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-brand/45 bg-brand/15 text-brand-soft">
                                                    <CheckIcon className="size-3" />
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="lg:col-span-6">
                                    <SpotlightCard variant="surface" beam className="rounded-2xl p-6 sm:p-8">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <span className="inline-flex size-11 items-center justify-center rounded-xl border border-brand/35 bg-elevated text-brand-soft">
                                                <ShieldLockIcon className="size-5" />
                                            </span>
                                            <Badge variant="status" dot className="text-[11px]">
                                                ZERO-KNOWLEDGE VERIFIED
                                            </Badge>
                                        </div>

                                        <div className="mt-10 grid grid-cols-2 gap-6">
                                            <div>
                                                <KpiValue size="md">256-BIT</KpiValue>
                                                <p className="mt-2 text-xs text-text-secondary">AES-GCM Cipher</p>
                                            </div>
                                            <div>
                                                <KpiValue size="md" accent>
                                                    0 LOGS
                                                </KpiValue>
                                                <p className="mt-2 text-xs text-text-secondary">Plaintext Stored</p>
                                            </div>
                                        </div>

                                        <div className="mt-8 rounded-2xl border border-border-subtle bg-canvas/75 p-5">
                                            <p className="text-[10px] font-semibold tracking-[0.16em] text-text-muted uppercase">
                                                Local Encryption Pipeline
                                            </p>
                                            <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                                                {encryptionPipelineSteps.map((step, idx) => {
                                                    const active = pipelineStep === idx;

                                                    return (
                                                        <button
                                                            key={step}
                                                            type="button"
                                                            onClick={() => setPipelineStep(idx)}
                                                            className={`relative inline-flex h-9 cursor-pointer items-center rounded-full border px-4 text-xs transition-colors duration-[var(--dur-micro)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                                                                active
                                                                    ? 'border-transparent font-semibold text-white'
                                                                    : 'border-border-elevated bg-surface font-medium text-text-secondary hover:text-white'
                                                            }`}
                                                        >
                                                            {active && (
                                                                <motion.span
                                                                    layoutId="pipeline-active-pill"
                                                                    transition={{
                                                                        type: 'spring',
                                                                        stiffness: 360,
                                                                        damping: 28,
                                                                    }}
                                                                    className="absolute inset-0 rounded-full bg-linear-to-r from-brand-cta to-brand-glow shadow-[0_6px_20px_-6px_rgba(124,92,255,0.85)]"
                                                                />
                                                            )}
                                                            <span className="relative z-10">{step}</span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                            <p className="mt-3.5 text-[11px] text-text-muted">
                                                Independently audited cryptographic engine &middot; Open-source client
                                            </p>
                                        </div>
                                    </SpotlightCard>
                                </div>
                            </div>
                        </Card>
                    </Reveal>
                </div>
            </section>

            {/* Section 04 — Gamer Pricing Plans */}
            <section id="pricing" className="py-16 sm:py-24">
                <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
                    <Reveal>
                        <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
                            <Eyebrow centered>Simple Gamer Pricing</Eyebrow>
                            <h2 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px]">
                                Start free, <span className="text-brand">scale your</span> vault
                            </h2>
                            <p className="text-sm leading-relaxed text-text-secondary">
                                Keep your core accounts free forever, or unlock unlimited multi-rig sync and squad
                                sharing.
                            </p>
                        </div>
                    </Reveal>

                    <div className="mt-12 grid gap-6 lg:grid-cols-3">
                        {pricingPlans.map((plan, index) => (
                            <Reveal key={plan.name} delayMs={index * 75} className="h-full">
                                <SpotlightCard
                                    variant={plan.highlighted ? 'highlight' : 'panel'}
                                    beam={plan.highlighted}
                                    className="h-full p-7 sm:p-8"
                                >
                                    <div className="flex h-full flex-col justify-between">
                                        <div className="transition-transform duration-[var(--dur-state)] ease-[var(--ease-vault-out)] group-hover/spot:-translate-y-0.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                                                {plan.badge && (
                                                    <Badge variant="status" className="text-[10px]">
                                                        {plan.badge}
                                                    </Badge>
                                                )}
                                            </div>

                                            <div className="mt-5 flex items-baseline gap-2.5">
                                                <KpiValue size="md">{plan.price}</KpiValue>
                                                <span className="text-xs text-text-muted">{plan.period}</span>
                                            </div>

                                            <p className="mt-4 text-xs leading-relaxed text-text-secondary">
                                                {plan.description}
                                            </p>

                                            <ul className="mt-6 flex flex-col gap-3 border-t border-border-subtle pt-6">
                                                {plan.features.map((feature) => (
                                                    <li
                                                        key={feature}
                                                        className="flex items-center gap-2.5 text-sm text-text-primary/90"
                                                    >
                                                        <span className="size-1.5 shrink-0 rounded-full bg-brand" />
                                                        <span>{feature}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mt-8">
                                            <Button
                                                variant={plan.highlighted ? 'primary' : 'secondary'}
                                                size="lg"
                                                href="/register"
                                                className="group/btn w-full"
                                            >
                                                <span>{plan.cta}</span>
                                                <ChevronRightIcon className="size-4 transition-transform duration-[var(--dur-micro)] group-hover/btn:translate-x-0.5" />
                                            </Button>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section 05 — Final CTA */}
            <section id="cta" className="pt-8 pb-20 sm:pb-24">
                <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
                    <Reveal>
                        <SpotlightCard
                            variant="panel"
                            className="relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-18"
                        >
                            <div
                                aria-hidden="true"
                                className="animate-vault-aura pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full"
                                style={{
                                    background:
                                        'radial-gradient(ellipse at center, rgba(124,92,255,0.28) 0%, rgba(147,51,234,0.1) 50%, rgba(10,8,18,0) 75%)',
                                }}
                            />

                            <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-5">
                                <h2 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px]">
                                    Ready to lock down your <span className="text-brand">game library?</span>
                                </h2>
                                <p className="text-sm leading-relaxed text-text-secondary sm:text-[15px]">
                                    Create your zero-knowledge CipherDeck vault in under 30 seconds &mdash; built
                                    exclusively for gamers.
                                </p>
                                <div className="mt-2 flex flex-wrap items-center justify-center gap-3.5">
                                    <MagneticButton>
                                        <Button variant="white" size="lg" href="/register" className="group">
                                            <span>Create Free Vault</span>
                                            <ChevronRightIcon className="size-4 transition-transform duration-[var(--dur-micro)] group-hover:translate-x-0.5" />
                                        </Button>
                                    </MagneticButton>
                                    <MagneticButton strength={4}>
                                        <Button variant="secondary" size="lg" href="#security" className="group">
                                            <span>Security Whitepaper</span>
                                            <ChevronRightIcon className="size-4 transition-transform duration-[var(--dur-micro)] group-hover:translate-x-0.5" />
                                        </Button>
                                    </MagneticButton>
                                </div>
                            </div>
                        </SpotlightCard>
                    </Reveal>
                </div>
            </section>
        </FrontendLayout>
    );
}
