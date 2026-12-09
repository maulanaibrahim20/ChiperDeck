import { Head, Link, useForm, usePage } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { PasskeyButtons } from '@/components/authentication/PasskeyButtons';
import { PasswordInput } from '@/components/authentication/PasswordInput';
import { Button, CheckIcon, ChevronRightIcon, Eyebrow, Input } from '@/components/ui';
import { AuthLayout } from '@/layouts/AuthLayout';

interface SharedAuthProps {
    status?: string | null;
    [key: string]: unknown;
}

export default function Login() {
    const { status } = usePage<SharedAuthProps>().props;
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout
            showcase={{
                badge: 'VAULT LOCKED · AES-256-GCM',
                imageSrc: '/images/auth/auth-login.png',
                imageAlt: 'Encrypted hardware padlock and keycard',
                title: 'Instant access to every launcher',
                description:
                    'Unlock Steam, Riot, Epic, Battle.net, and PlayStation logins with one encrypted master key and live 2FA codes.',
                statValue: '250K+',
                statLabel: 'Game Vaults',
            }}
        >
            <Head title="Sign In — CipherDeck" />

            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                    <Eyebrow>Welcome Back</Eyebrow>
                    <h1 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-[38px]">
                        Unlock your <span className="text-brand">game vault</span>
                    </h1>
                    <p className="text-sm leading-relaxed text-text-secondary">
                        Sign in with your master key to access all encrypted game accounts and 2FA backup codes.
                    </p>
                </div>

                {typeof status === 'string' && status.length > 0 && (
                    <div
                        role="status"
                        className="rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 text-xs font-medium text-brand-soft"
                    >
                        {status}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <Input
                        id="login-email"
                        label="Email Address"
                        type="email"
                        name="email"
                        rounded="full"
                        autoComplete="username"
                        autoFocus
                        required
                        placeholder="cipher_pro99@gmail.com"
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                        error={errors.email}
                    />

                    <PasswordInput
                        id="login-password"
                        label="Master Password"
                        name="password"
                        autoComplete="current-password"
                        required
                        placeholder="Enter your master password"
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                        error={errors.password}
                    />

                    <div className="flex items-center justify-between gap-3 pt-1">
                        <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-text-secondary select-none">
                            <span className="relative inline-flex size-4 items-center justify-center">
                                <input
                                    type="checkbox"
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(event) => setData('remember', event.target.checked)}
                                    className="peer size-4 cursor-pointer appearance-none rounded border border-border-elevated bg-surface checked:border-brand checked:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                                />
                                <CheckIcon className="pointer-events-none absolute size-3 text-white opacity-0 transition-opacity peer-checked:opacity-100" />
                            </span>
                            <span>Trust this gaming rig</span>
                        </label>

                        <Link
                            href="/forgot-password"
                            className="text-xs font-medium text-brand-soft transition-colors hover:text-white"
                        >
                            Forgot password?
                        </Link>
                    </div>

                    <Button type="submit" variant="primary" size="lg" disabled={processing} className="mt-2 w-full">
                        <span>{processing ? 'Unlocking Vault...' : 'Unlock Vault'}</span>
                        <ChevronRightIcon />
                    </Button>
                </form>

                <PasskeyButtons />

                <p className="text-center text-xs text-text-secondary">
                    New to CipherDeck?{' '}
                    <Link href="/register" className="font-semibold text-brand-soft transition-colors hover:text-white">
                        Create Free Vault
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
