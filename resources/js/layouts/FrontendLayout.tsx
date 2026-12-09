import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

import { Footer } from '@/components/frontend/Footer';
import { ScrollProgressBar } from '@/components/frontend/motion/ScrollProgressBar';
import { Navbar } from '@/components/frontend/Navbar';
import { Toast } from '@/components/ui';

interface FrontendLayoutProps {
    children: ReactNode;
}

export function FrontendLayout({ children }: FrontendLayoutProps) {
    return (
        <MotionConfig reducedMotion="user">
            <div className="relative flex min-h-screen flex-col overflow-x-clip bg-canvas text-text-primary">
                <ScrollProgressBar />
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
                <Toast />
            </div>
        </MotionConfig>
    );
}
