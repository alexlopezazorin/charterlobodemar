export function FlagES({ className = "w-7 h-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 60 40" className={`${className} rounded-[3px] shadow-sm ring-1 ring-black/20`} role="img" aria-label="Español">
            <rect width="60" height="40" fill="#F1BF00" />
            <rect width="60" height="10" fill="#AA151B" />
            <rect y="30" width="60" height="10" fill="#AA151B" />
        </svg>
    );
}

export function FlagGB({ className = "w-7 h-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 60 40" className={`${className} rounded-[3px] shadow-sm ring-1 ring-black/20`} role="img" aria-label="English">
            <rect width="60" height="40" fill="#012169" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="8" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3" />
            <rect x="25" width="10" height="40" fill="#FFFFFF" />
            <rect y="15" width="60" height="10" fill="#FFFFFF" />
            <rect x="27.5" width="5" height="40" fill="#C8102E" />
            <rect y="17.5" width="60" height="5" fill="#C8102E" />
        </svg>
    );
}
