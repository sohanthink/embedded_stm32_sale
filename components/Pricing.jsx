'use client';

import React from 'react';
import Link from 'next/link';

const Pricing = () => {
    return (
        <section className="relative w-full bg-[#121620] overflow-hidden">
            {/* Subtle noise texture */}
            <div
                className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Bottom fade into Section 11 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[100px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #151A25)',
                }}
            />

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-10 sm:py-14 md:py-16 lg:py-[96px]">
                <div className="w-full mx-auto flex flex-col items-center">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center">
                        Pricing and guarantee
                    </h2>

                    {/* Lead line */}
                    <p className="mt-4 text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] text-center px-1">
                        You are not buying videos. You are installing a discipline.
                    </p>

                    {/* Value stack card */}
                    <div className="mt-10 w-full bg-[#141924] rounded-xl p-5 sm:p-6 md:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.12)] border border-[#1D2330]/50">
                        <div className="grid grid-cols-12 gap-4 sm:gap-6">
                            {/* Left column - Inclusions */}
                            <div className="col-span-12 lg:col-span-7">
                                <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#E6E9EF] mb-4 sm:mb-6">
                                    Included in your enrollment
                                </h3>

                                <div className="space-y-4">
                                    {/* Inclusion 1 */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <circle cx="8" cy="8" r="7" fill="#31D0AA" />
                                                <path
                                                    d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                    stroke="white"
                                                    strokeWidth="1.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.6] text-[#B8C0CC]">
                                            The Eight Commands of Professional Embedded Control
                                        </p>
                                    </div>

                                    {/* Inclusion 2 */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <circle cx="8" cy="8" r="7" fill="#31D0AA" />
                                                <path
                                                    d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                    stroke="white"
                                                    strokeWidth="1.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.6] text-[#B8C0CC]">
                                            Nine Command Blocks with hardware first labs and measurement
                                        </p>
                                    </div>

                                    {/* Inclusion 3 */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <circle cx="8" cy="8" r="7" fill="#31D0AA" />
                                                <path
                                                    d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                    stroke="white"
                                                    strokeWidth="1.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.6] text-[#B8C0CC]">
                                            Fast start plan for visible wins this week
                                        </p>
                                    </div>

                                    {/* Inclusion 4 - with hover preview */}
                                    <div className="flex items-start gap-3 group">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <circle cx="8" cy="8" r="7" fill="#31D0AA" />
                                                <path
                                                    d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                    stroke="white"
                                                    strokeWidth="1.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.6] text-[#B8C0CC] group-hover:text-[#D3DAE6] group-hover:underline transition-all">
                                            GitHub portfolio guidance to ship 100 plus verified projects
                                        </p>
                                    </div>

                                    {/* Inclusion 5 */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <circle cx="8" cy="8" r="7" fill="#31D0AA" />
                                                <path
                                                    d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                    stroke="white"
                                                    strokeWidth="1.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.6] text-[#B8C0CC]">
                                            Lifetime access, updates, and a verifiable completion badge
                                        </p>
                                    </div>
                                </div>

                                {/* Micro caption */}
                                <div className="mt-4 sm:mt-6 text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">
                                    No subscriptions. One time enrollment.
                                </div>
                            </div>

                            {/* Vertical divider */}
                            <div className="hidden lg:flex col-span-1 justify-center">
                                <div className="w-px h-full bg-[#1D2330]/60" style={{ marginTop: '32px', marginBottom: '32px' }} />
                            </div>

                            {/* Right column - Price panel */}
                            <div className="col-span-12 lg:col-span-4 relative mt-6 lg:mt-0">
                                {/* Data grid pattern watermark */}
                                <div
                                    className="absolute inset-0 opacity-[0.05] pointer-events-none"
                                    style={{
                                        backgroundImage: `
                                            linear-gradient(rgba(73,168,255,0.1) 1px, transparent 1px),
                                            linear-gradient(90deg, rgba(73,168,255,0.1) 1px, transparent 1px)
                                        `,
                                        backgroundSize: '20px 20px',
                                    }}
                                />

                                <div className="relative border border-[#1D2330] rounded-lg p-4 sm:p-5 bg-[#0E1116]/30">
                                    {/* Top label */}
                                    <div className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC] mb-3">
                                        Launch price
                                    </div>

                                    {/* Price figure with glow */}
                                    <div className="relative mb-2">
                                        <div className="absolute inset-0 blur-sm bg-[#49A8FF]/20 rounded"></div>
                                        <div className="relative text-[48px] font-bold text-[#E6E9EF] leading-none">
                                            199 USD
                                        </div>
                                    </div>

                                    {/* Comparison line */}
                                    <div className="text-[12px] sm:text-[13px] text-[#B8C0CC] mb-4">
                                        Comparable professional training exceeds 1,350 USD
                                    </div>

                                    {/* Divider */}
                                    <div className="w-full h-px bg-[#1D2330] my-4" />

                                    {/* Mini bullet row */}
                                    <div className="space-y-3">
                                        {/* Bullet 1 */}
                                        <div className="flex items-center gap-2">
                                            <div className="relative shrink-0">
                                                <svg
                                                    className="w-4 h-4 text-[#B8C0CC]"
                                                    viewBox="0 0 16 16"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                                    <path
                                                        d="M5 6L7 8L11 4"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#49A8FF]"></span>
                                            </div>
                                            <span className="text-[13px] sm:text-[14px] text-[#B8C0CC]">
                                                Windows first with STM32 Nucleo and ST LINK
                                            </span>
                                        </div>

                                        {/* Bullet 2 */}
                                        <div className="flex items-center gap-2">
                                            <div className="relative shrink-0">
                                                <svg
                                                    className="w-4 h-4 text-[#B8C0CC]"
                                                    viewBox="0 0 16 16"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                                    <path
                                                        d="M5 6L7 8L11 4"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#49A8FF]"></span>
                                            </div>
                                            <span className="text-[13px] sm:text-[14px] text-[#B8C0CC]">
                                                Linux and macOS notes included
                                            </span>
                                        </div>

                                        {/* Bullet 3 */}
                                        <div className="flex items-center gap-2">
                                            <div className="relative shrink-0">
                                                <svg
                                                    className="w-4 h-4 text-[#B8C0CC]"
                                                    viewBox="0 0 16 16"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <rect x="2" y="2" width="12" height="12" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                                    <path
                                                        d="M5 6L7 8L11 4"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#49A8FF]"></span>
                                            </div>
                                            <span className="text-[13px] sm:text-[14px] text-[#B8C0CC]">
                                                Hardware first labs
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Primary CTA button */}
                    <div className="mt-6 flex flex-col items-center gap-2 w-full">
                        <Link
                            href="#enroll"
                            className="px-8 sm:px-10 py-3 bg-[#22C55E] text-[#0E1116] text-[16px] sm:text-[18px] font-semibold rounded-[24px] no-underline flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[200px] min-h-[48px] transition-all duration-200 hover:brightness-[1.06] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] focus:outline-none focus:ring-2 focus:ring-[#49A8FF] focus:ring-offset-2 focus:ring-offset-[#121620]"
                        >
                            Enroll now for 199 USD
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-[14px] h-[14px]"
                                style={{ fill: 'rgba(255, 255, 255, 0.85)' }}
                            >
                                <path
                                    d="M9 18L15 12L9 6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </Link>

                        {/* Subtext */}
                        <p className="text-[12px] sm:text-[14px] font-medium text-[#B8C0CC]">
                            30 day refund. Lifetime access.
                        </p>
                    </div>

                    {/* Guarantee box */}
                    <div className="mt-6 w-full bg-[#141924] rounded-xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#1D2330]/50">
                        <div className="flex flex-col lg:flex-row items-start justify-between gap-4 sm:gap-6">
                            {/* Left side */}
                            <div className="flex-1">
                                <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#E6E9EF] mb-3 sm:mb-4">
                                    30 day money back guarantee
                                </h3>

                                <div className="space-y-3">
                                    {/* Bullet 1 */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M8 1L10.163 5.53L15 6.36L11.5 9.77L12.326 14.64L8 12.27L3.674 14.64L4.5 9.77L1 6.36L5.837 5.53L8 1Z"
                                                    fill="#31D0AA"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#B8C0CC]">
                                            If the discipline is not a fit, request a refund within 30 days
                                        </p>
                                    </div>

                                    {/* Bullet 2 */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M8 1L10.163 5.53L15 6.36L11.5 9.77L12.326 14.64L8 12.27L3.674 14.64L4.5 9.77L1 6.36L5.837 5.53L8 1Z"
                                                    fill="#31D0AA"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#B8C0CC]">
                                            No hidden terms
                                        </p>
                                    </div>

                                    {/* Bullet 3 */}
                                    <div className="flex items-start gap-3">
                                        <div className="mt-[2px] flex h-4 w-4 items-center justify-center shrink-0">
                                            <svg
                                                className="w-4 h-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M8 1L10.163 5.53L15 6.36L11.5 9.77L12.326 14.64L8 12.27L3.674 14.64L4.5 9.77L1 6.36L5.837 5.53L8 1Z"
                                                    fill="#31D0AA"
                                                />
                                            </svg>
                                        </div>
                                        <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#B8C0CC]">
                                            Keep any starter templates you created
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Right side - Badge */}
                            <div className="flex flex-col items-center shrink-0 w-full lg:w-auto">
                                <div className="w-16 h-16 rounded-full border-2 border-[#203446] flex items-center justify-center bg-[#0E1116]/30 mb-2">
                                    <svg
                                        className="w-8 h-8 text-[#31D0AA]"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <span className="text-[13px] font-medium text-[#B8C0CC] text-center">
                                    Risk free for 30 days
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;
