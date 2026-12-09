import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { PasswordInput } from '@/components/authentication/PasswordInput';
import { PasswordStrengthMeter } from '@/components/authentication/PasswordStrengthMeter';
import { Button, Card, CheckIcon, ChevronRightIcon, Eyebrow } from '@/components/ui';
import { AuthLayout } from '@/layouts/AuthLayout';

interface ResetPasswordProps {
    token: string;
    email: string;
}

const rotationChecks = [
    'At least 12 characters with mixed case & symbols',
    'Re-encrypts all saved game credentials locally',
    'Signs out other active rigs & refreshes 2FA sync',
];

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/reset-password', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout
            showcase={{
                badge: 'KEY ROTATION · RE-ENCRYPTING',
                imageSrc: '/images/auth/auth-reset.png',
                imageAlt: 'Armored dark shield with glowing violet crystal padlock',
                title: 'Forge a fresh master shield',
                description:
                    'Updating your master password immediately re-encrypts your local game library and revokes all older sessions across rigs.',
                statValue: '256-BIT',
                statLabel: 'New Cipher',
            }}
        >
            <Head title="Reset Master Password — CipherDeck" />

            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                    <Eyebrow>Forge New Key</Eyebrow>
                    <h1 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-[38px]">
                        Set a new <span className="text-brand">master password</span>
                    </h1>
                    <p className="text-sm leading-relaxed text-text-secondary">
                        Choose a unique master password that you don&apos;t use on any game launcher or email provider.
                    </p>
                </div>

                {errors.email && (
                    <div
                        role="alert"
                        className="rounded-xl border border-red-500/45 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-300"
                    >
                        {errors.email}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input type="hidden" name="token" value={data.token} />
                    <input
                        type="email"
                        name="email"
                        value={data.email}
                        readOnly
                        autoComplete="username"
                        className="sr-only"
                    />

                    <PasswordInput
                        id="reset-password"
                        label="New Master Password"
                        name="password"
                        autoComplete="new-password"
                        autoFocus
                        required
                        placeholder="Create a new master password"
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                        error={errors.password}
                    />

                    <PasswordStrengthMeter
                        password={data.password}
                        strongLabel="Strong · Argon2id + AES-256"
                        excellentLabel="Excellent · 256-bit Entropy"
                    />

                    <PasswordInput
                        id="reset-password-confirmation"
                        label="Confirm New Password"
                        name="password_confirmation"
                        autoComplete="new-password"
                        required
                        placeholder="Confirm your new password"
                        value={data.password_confirmation}
                        onChange={(event) => setData('password_confirmation', event.target.value)}
                        error={errors.password_confirmation}
                    />

                    <Card variant="panel" className="flex flex-col gap-2.5 rounded-2xl p-4">
                        {rotationChecks.map((item) => (
                            <div key={item} className="flex items-center gap-2.5 text-xs text-text-secondary">
                                <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-brand/45 bg-brand/15 text-brand-soft">
                                    <CheckIcon className="size-2.5" />
                                </span>
                                <span>{item}</span>
                            </div>
                        ))}
                    </Card>

                    <Button type="submit" variant="primary" size="lg" disabled={processing} className="mt-1 w-full">
                        <span>{processing ? 'Updating Master Key...' : 'Update Master Key'}</span>
                        <ChevronRightIcon />
                    </Button>
                </form>

                <p className="text-center text-xs text-text-secondary">
                    All set?{' '}
                    <Link href="/login" className="font-semibold text-brand-soft transition-colors hover:text-white">
                        Back to Login
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
