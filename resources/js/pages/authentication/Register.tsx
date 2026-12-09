import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { PasskeyButtons } from '@/components/authentication/PasskeyButtons';
import { PasswordInput } from '@/components/authentication/PasswordInput';
import { PasswordStrengthMeter } from '@/components/authentication/PasswordStrengthMeter';
import { Button, ChevronRightIcon, Eyebrow, Input } from '@/components/ui';
import { AuthLayout } from '@/layouts/AuthLayout';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/register', {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthLayout
            showcase={{
                badge: 'NEW VAULT · ZERO-KNOWLEDGE',
                imageSrc: '/images/auth/auth-register.png',
                imageAlt: 'Encrypted CipherDeck quantum vault cube',
                title: 'Build your encrypted gamer vault',
                description:
                    'Generate a zero-knowledge vault locally on your rig. Store unlimited alt profiles, recovery phrases, and TOTP seeds.',
                statValue: '50+',
                statLabel: 'Launchers Ready',
            }}
        >
            <Head title="Create Vault — CipherDeck" />

            <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2.5">
                    <Eyebrow>Create Account</Eyebrow>
                    <h1 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-[36px]">
                        Build your <span className="text-brand">encrypted</span> vault
                    </h1>
                    <p className="text-sm leading-relaxed text-text-secondary">
                        Set up your personal CipherDeck vault in under 30 seconds &mdash; free forever for up to 15 game
                        accounts.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                    <Input
                        id="register-name"
                        label="Gamer Tag / Vault Name"
                        type="text"
                        name="name"
                        rounded="full"
                        autoComplete="name"
                        autoFocus
                        required
                        placeholder="CipherMain#NA1"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        error={errors.name}
                    />

                    <Input
                        id="register-email"
                        label="Email Address"
                        type="email"
                        name="email"
                        rounded="full"
                        autoComplete="username"
                        required
                        placeholder="Enter your email address"
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                        error={errors.email}
                    />

                    <PasswordInput
                        id="register-password"
                        label="Master Password"
                        name="password"
                        autoComplete="new-password"
                        required
                        placeholder="Create a strong master password"
                        value={data.password}
                        onChange={(event) => setData('password', event.target.value)}
                        error={errors.password}
                    />

                    <PasswordStrengthMeter password={data.password} />

                    <PasswordInput
                        id="register-password-confirmation"
                        label="Confirm Master Password"
                        name="password_confirmation"
                        autoComplete="new-password"
                        required
                        placeholder="Re-enter master password"
                        value={data.password_confirmation}
                        onChange={(event) => setData('password_confirmation', event.target.value)}
                        error={errors.password_confirmation}
                    />

                    <Button type="submit" variant="primary" size="lg" disabled={processing} className="mt-1.5 w-full">
                        <span>{processing ? 'Creating Vault...' : 'Create Free Vault'}</span>
                        <ChevronRightIcon />
                    </Button>
                </form>

                <PasskeyButtons />

                <p className="text-center text-xs text-text-secondary">
                    Already have a vault?{' '}
                    <Link href="/login" className="font-semibold text-brand-soft transition-colors hover:text-white">
                        Sign In
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
