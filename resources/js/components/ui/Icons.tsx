import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function ChevronLeftIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function ChevronRightIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function ArrowRightIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function CopyIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
            <path
                d="M10.5 3.5V3a1.5 1.5 0 0 0-1.5-1.5H3A1.5 1.5 0 0 0 1.5 3v6A1.5 1.5 0 0 0 3 10.5h.5"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function CheckIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M3.5 8.5L6.5 11.5L12.5 4.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function ShieldLockIcon({ className = 'size-5', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M10 2.25L4 4.75V9.5C4 13.45 6.56 16.95 10 18C13.44 16.95 16 13.45 16 9.5V4.75L10 2.25Z"
                fill="currentColor"
            />
            <circle cx="10" cy="9" r="1.4" fill="#13101F" />
            <path d="M9.3 10H10.7L11 12.6H9L9.3 10Z" fill="#13101F" />
        </svg>
    );
}

export function KeyIcon({ className = 'size-5', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
            <circle cx="7" cy="10" r="3.25" stroke="currentColor" strokeWidth="1.75" />
            <path
                d="M10.25 10H17M14.5 10V12.5M17 10V12"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function SyncIcon({ className = 'size-5', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M15.5 10A5.5 5.5 0 1 1 13.9 6.1L15.5 7.5M15.5 4.25V7.5H12.25"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function GlobeIcon({ className = 'size-8', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
            <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="16" cy="16" rx="5.5" ry="12" stroke="currentColor" strokeWidth="1.5" />
            <path d="M4.5 12H27.5M4.5 20H27.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}

export function SearchIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <circle cx="7.25" cy="7.25" r="4.75" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10.8 10.8L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    );
}

export function GridDotsIcon({ className = 'size-3.5', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 14 14" fill="currentColor" aria-hidden="true" className={className} {...props}>
            <circle cx="4" cy="4" r="1.35" />
            <circle cx="10" cy="4" r="1.35" />
            <circle cx="4" cy="10" r="1.35" />
            <circle cx="10" cy="10" r="1.35" />
        </svg>
    );
}

export function XIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

export function SocialXIcon({ className = 'size-3.5', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className} {...props}>
            <path d="M12.6 2H14.8L10 7.5L15.6 14H11.2L7.7 9.6L3.8 14H1.6L6.7 8.1L1.3 2H5.8L8.9 6L12.6 2ZM11.8 12.7H13L5.1 3.2H3.8L11.8 12.7Z" />
        </svg>
    );
}

export function InstagramIcon({ className = 'size-3.5', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <rect x="2.25" y="2.25" width="11.5" height="11.5" rx="3.2" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="8" cy="8" r="2.6" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="11.35" cy="4.65" r="0.75" fill="currentColor" />
        </svg>
    );
}

export function PlayIcon({ className = 'size-3.5', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className} {...props}>
            <path d="M5 3.4L12.8 8L5 12.6V3.4Z" />
        </svg>
    );
}

export function EyeIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M1.75 8C3.1 5.3 5.35 3.75 8 3.75C10.65 3.75 12.9 5.3 14.25 8C12.9 10.7 10.65 12.25 8 12.25C5.35 12.25 3.1 10.7 1.75 8Z"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinejoin="round"
            />
            <circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
    );
}

export function EyeOffIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className} {...props}>
            <path
                d="M2.5 2.5L13.5 13.5M6.6 6.6A2 2 0 0 0 9.4 9.4M4.3 4.65C3.2 5.45 2.35 6.6 1.75 8C3.1 10.7 5.35 12.25 8 12.25C9.25 12.25 10.4 11.9 11.4 11.3M6.9 3.85C7.25 3.78 7.62 3.75 8 3.75C10.65 3.75 12.9 5.3 14.25 8C13.85 8.8 13.35 9.5 12.75 10.05"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function SteamIcon({ className = 'size-4', ...props }: IconProps) {
    return (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className} {...props}>
            <path d="M8 1.5A6.5 6.5 0 0 0 1.62 9.25L5.05 10.67A1.88 1.88 0 0 1 6.7 10.35L8.22 8.15V8.1A2.5 2.5 0 1 1 10.72 10.6H10.66L8.5 12.14A1.88 1.88 0 0 1 4.78 12.3L2.28 11.27A6.5 6.5 0 1 0 8 1.5ZM10.72 6.6A1.5 1.5 0 1 0 10.72 9.6A1.5 1.5 0 0 0 10.72 6.6Z" />
        </svg>
    );
}
