import { Head } from '@inertiajs/react';

import { Button, KpiValue } from '@/components/ui';

interface Props {
    error: {
        status: number;
        message: string;
    };
}

export default function Error({ error }: Props) {
    return (
        <>
            <Head title={`${error.status} — CipherDeck`} />
            <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-canvas px-6 text-text-primary">
                <main className="flex flex-col items-center gap-4 text-center">
                    <KpiValue size="lg" accent>
                        {error.status}
                    </KpiValue>
                    <p className="max-w-md text-sm text-text-secondary">{error.message}</p>
                    <Button variant="secondary" size="md" href="/">
                        Back to Home
                    </Button>
                </main>
            </div>
        </>
    );
}
