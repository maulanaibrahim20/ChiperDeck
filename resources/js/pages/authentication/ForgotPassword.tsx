import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import type { FormEvent } from 'react';

import { Button, Card, ChevronRightIcon, Eyebrow, Input } from '@/components/ui';
import { AuthLayout } from '@/layouts/AuthLayout';

interface SharedAuthProps {
    status?: string | null;
    [key: string]: unknown;
}

export default function ForgotPassword() {
    const { status } = usePage<SharedAuthProps>().props;
    const [showRecoveryKeyHint, setShowRecoveryKeyHint] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        post('/forgot-password');
    };

    return (
        <AuthLayout
            showcase={{
                badge: 'RECOVERY BEACON · 15 MIN TTL',
                imageSrc: '/images/auth/auth-forgot.png',
                imageAlt: 'Encrypted hardware recovery key hovering over violet rings',
                title: 'Encrypted recovery without backdoors',
                description:
                    'Reset links are single-use and expire automatically. Pair with your 24-word recovery key to restore full vault decryption.',
                statValue: '15M',
                statLabel: 'Link Expiry',
            }}
        >
            <Head title="Recover Access — CipherDeck" />

            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                    <Eyebrow>Account Recovery</Eyebrow>
                    <h1 className="text-3xl leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-[38px]">
                        Recover your <span className="text-brand">vault access</span>
                    </h1>
                    <p className="text-sm leading-relaxed text-text-secondary">
                        Enter the email linked to your CipherDeck account and we&apos;ll send an encrypted one-time
                        recovery link.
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
                        id="forgot-email"
                        label="Registered Email Address"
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

                    <Button type="submit" variant="primary" size="lg" disabled={processing} className="mt-1 w-full">
                        <span>{processing ? 'Sending Recovery Link...' : 'Send Recovery Link'}</span>
                        <ChevronRightIcon />
                    </Button>

                    <Button
                        variant="secondary"
                        size="lg"
                        onClick={() => setShowRecoveryKeyHint((prev) => !prev)}
                        className="w-full"
                    >
                        <span>Use 24-Word Recovery Key Instead</span>
                        <ChevronRightIcon />
                    </Button>
                </form>

                {showRecoveryKeyHint && (
                    <Card variant="surface" className="border-brand/40 p-4 text-xs leading-relaxed text-text-secondary">
                        Offline 24-word mnemonic recovery unlocks your local vault directly inside the dashboard once
                        your session is verified via email recovery.
                    </Card>
                )}

                <Card variant="panel" className="flex items-start gap-3 rounded-2xl p-4">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                    <p className="text-xs leading-relaxed text-text-secondary">
                        Zero-knowledge note: CipherDeck never stores your master password. Keep your recovery key handy.
                    </p>
                </Card>

                <p className="text-center text-xs text-text-secondary">
                    Remembered your master key?{' '}
                    <Link href="/login" className="font-semibold text-brand-soft transition-colors hover:text-white">
                        Back to Login
                    </Link>
                </p>
            </div>
        </AuthLayout>
    );
}
