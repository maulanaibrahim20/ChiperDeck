import { BrandLogo, Button, InstagramIcon, PlayIcon, SocialXIcon } from '@/components/ui';

const footerColumns = [
    {
        heading: 'Product',
        links: [
            { label: 'Encrypted Vault', href: '#vault' },
            { label: '2FA Authenticator', href: '#vault' },
            { label: 'Profile Tagging', href: '#vault' },
            { label: 'Pricing Plans', href: '#pricing' },
        ],
    },
    {
        heading: 'Platforms',
        links: [
            { label: 'Steam & Deck', href: '#platforms' },
            { label: 'Riot Games', href: '#platforms' },
            { label: 'Epic & Battle.net', href: '#platforms' },
            { label: 'PlayStation & Xbox', href: '#platforms' },
        ],
    },
    {
        heading: 'Security',
        links: [
            { label: 'AES-256 Spec', href: '#security' },
            { label: 'Zero-Knowledge', href: '#security' },
            { label: 'Security Audit', href: '#security' },
            { label: 'Bug Bounty', href: '#security' },
        ],
    },
    {
        heading: 'Company',
        links: [
            { label: 'About Us', href: '#about' },
            { label: 'Changelog', href: '#vault' },
            { label: 'Discord Community', href: '#cta' },
            { label: 'Contact Support', href: '#cta' },
        ],
    },
];

export function Footer() {
    return (
        <footer className="border-t border-border-subtle bg-canvas">
            <div className="w-full px-5 pt-14 pb-10 sm:px-8 lg:px-12 xl:px-16">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="flex flex-col gap-5 lg:col-span-4">
                        <BrandLogo variant="lockup" />
                        <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
                            Encrypted game account &amp; 2FA vault built for multi-platform players and esports squads.
                        </p>
                        <div className="flex items-center gap-2.5">
                            <Button variant="icon" size="sm" href="https://x.com" external aria-label="CipherDeck on X">
                                <SocialXIcon />
                            </Button>
                            <Button
                                variant="icon"
                                size="sm"
                                href="https://instagram.com"
                                external
                                aria-label="CipherDeck on Instagram"
                            >
                                <InstagramIcon />
                            </Button>
                            <Button
                                variant="icon"
                                size="sm"
                                href="https://youtube.com"
                                external
                                aria-label="CipherDeck on YouTube"
                            >
                                <PlayIcon />
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
                        {footerColumns.map((column) => (
                            <div key={column.heading} className="flex flex-col gap-3.5">
                                <h3 className="text-sm font-semibold text-white">{column.heading}</h3>
                                <ul className="flex flex-col gap-2.5">
                                    {column.links.map((item) => (
                                        <li key={item.label}>
                                            <a
                                                href={item.href}
                                                className="text-sm text-text-muted transition-colors duration-[var(--dur-micro)] hover:text-text-secondary"
                                            >
                                                {item.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-14 flex flex-col gap-3 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
                    <p>&copy; 2026 CipherDeck Inc. All rights reserved.</p>
                    <div className="flex flex-wrap items-center gap-3">
                        <a href="#security" className="transition-colors hover:text-text-secondary">
                            Privacy Policy
                        </a>
                        <span aria-hidden="true">&middot;</span>
                        <a href="#security" className="transition-colors hover:text-text-secondary">
                            Terms of Service
                        </a>
                        <span aria-hidden="true">&middot;</span>
                        <span className="inline-flex items-center gap-1.5 text-text-secondary">
                            <span className="size-1.5 rounded-full bg-emerald-400" />
                            Security Status: Operational
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
