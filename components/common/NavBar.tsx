"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface NavBarProps {
    children?: ReactNode;
    showBackArrow?: boolean;
    backHref?: string;
    onBackClick?: () => void;
    className?: string;
}

export default function NavBar({ children, showBackArrow, backHref, onBackClick, className = "" }: NavBarProps) {
    const renderLogo = () => (
        <>
            <span className="text-[#e8112d] text-xl sm:text-2xl">
                {showBackArrow ? "←" : "●"}
            </span>
            <span
                className="font-display text-xl sm:text-2xl font-black tracking-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
            >
                SNAP<span className="text-[#e8112d]">BOOTH</span>
            </span>
        </>
    );

    return (
        <nav className={`flex flex-wrap items-center justify-between gap-4 px-4 md:px-8 py-5 border-b-2 border-[#111] bg-[#f7f6f1] ${className}`.trim()}>
            <div className="flex items-center gap-2 sm:gap-3">
                {onBackClick ? (
                    <button onClick={onBackClick} className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
                        {renderLogo()}
                    </button>
                ) : (
                    <Link href={backHref || "/"} className="flex items-center gap-2 sm:gap-3 hover:opacity-80 transition-opacity">
                        {renderLogo()}
                    </Link>
                )}
            </div>

            {children ? (
                children
            ) : (
                <div className="flex items-center gap-4 md:gap-8 font-semibold text-xs sm:text-sm tracking-widest uppercase">
                    <Link href="/gallery" className="hidden sm:inline-block hover:text-[#e8112d] transition-colors">
                        Gallery
                    </Link>
                    <Link href="/auth" className="hidden sm:inline-block hover:text-[#e8112d] transition-colors">
                        Sign In
                    </Link>
                    <Link href="/booth" className="btn-primary text-xs sm:text-sm !px-4 !py-2 sm:!px-7 sm:!py-3">
                        Open Booth
                    </Link>
                </div>
            )}
        </nav>
    );
}
