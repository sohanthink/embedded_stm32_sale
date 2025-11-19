'use client';

import React from 'react';
import Link from 'next/link';

const FinalCallToAction = () => {
    const commands = [
        {
            name: 'Hardware Interface',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="6" y="6" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
                    <rect x="8" y="8" width="2" height="2" stroke="currentColor" strokeWidth="1" />
                    <rect x="11" y="8" width="2" height="2" stroke="currentColor" strokeWidth="1" />
                    <rect x="14" y="8" width="2" height="2" stroke="currentColor" strokeWidth="1" />
                    <rect x="17" y="8" width="2" height="2" stroke="currentColor" strokeWidth="1" />
                </svg>
            ),
        },
        {
            name: 'Peripheral Throughput',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 14H24M8 8L4 14L8 20M20 8L24 14L20 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 10L16 14L12 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            name: 'Toolchain and Linker',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M14 10L18 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    <rect x="18" y="4" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.2" />
                </svg>
            ),
        },
        {
            name: 'Real-Time Scheduling',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M10 8V10L11.5 11.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    <rect x="16" y="7" width="6" height="2" rx="1" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="16" y="11" width="5" height="2" rx="1" stroke="currentColor" strokeWidth="1.2" />
                    <rect x="16" y="15" width="4" height="2" rx="1" stroke="currentColor" strokeWidth="1.2" />
                </svg>
            ),
        },
        {
            name: 'Diagnostics and Fault',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="4" y="12" width="20" height="8" rx="1" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M6 16L10 12L14 16L18 12L22 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            name: 'Secure Startup and Image',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 6L12 10L16 11L12 12L10 16L8 12L4 11L8 10L10 6Z" stroke="currentColor" strokeWidth="1.4" fill="none" />
                    <path d="M14 18L14 22" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M12 20L14 18L16 20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            name: 'OTA Field',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 6C16 6 18 7 18 9C18 11 16 12 14 12C12 12 10 11 10 9C10 7 12 6 14 6Z" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M8 18C10 18 12 19 12 21C12 23 10 24 8 24C6 24 4 23 4 21C4 19 6 18 8 18Z" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M20 18C22 18 24 19 24 21C24 23 22 24 20 24C18 24 16 23 16 21C16 19 18 18 20 18Z" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M14 12L10 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    <path d="M12 20L10 18L12 16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="18" cy="20" r="2" fill="#3CD6A0" opacity="0.7" />
                    <path d="M17 20L18.5 21.5L20 19" stroke="white" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
        {
            name: 'Systems Integration',
            icon: (
                <svg className="w-7 h-7 text-[#B8C0CC]" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 7H10V11H8.5C7.67 11 7 11.67 7 12.5C7 13.33 7.67 14 8.5 14H10V18H6C5.45 18 5 17.55 5 17V8C5 7.45 5.45 7 6 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M22 7H18V11H19.5C20.33 11 21 11.67 21 12.5C21 13.33 20.33 14 19.5 14H18V18H22C22.55 18 23 17.55 23 17V8C23 7.45 22.55 7 22 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            ),
        },
    ];

    return (
        <section id="enroll" className="relative w-full bg-[#10141C] overflow-hidden">
            {/* Bottom fade into footer */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[120px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #0E1116)',
                }}
            />

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] pt-12 sm:pt-16 md:pt-[96px] pb-14 sm:pb-16 md:pb-[120px]">
                <div className="w-full mx-auto flex flex-col items-center">
                    {/* Final headline */}
                    <h2 className="text-[28px] sm:text-[34px] md:text-[40px] lg:text-[42px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center max-w-[900px] px-2">
                        Become the person who keeps STM32 products dependable from day one to year five
                    </h2>

                    {/* Subline */}
                    <p className="mt-4 text-[16px] sm:text-[18px] md:text-[20px] font-medium leading-[1.65] text-[#B8C0CC] text-center max-w-[800px] px-2">
                        Own drivers, build systems, real-time scheduling, startup, and OTA from one professional discipline.
                    </p>

                    {/* Primary CTA button */}
                    <div className="mt-6 flex flex-col items-center gap-3 w-full">
                        <Link
                            href="#enroll"
                            className="px-8 sm:px-10 py-3 bg-[#22C55E] text-[#0E1116] text-[16px] sm:text-[18px] font-semibold rounded-[24px] no-underline flex items-center justify-center gap-2 w-full sm:w-auto sm:min-w-[220px] min-h-[48px] transition-all duration-200 hover:brightness-[1.06] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] focus:outline-none focus:ring-2 focus:ring-[#49A8FF] focus:ring-offset-2 focus:ring-offset-[#10141C]"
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
                    </div>

                    {/* Reassurance micro line */}
                    <p className="mt-3 text-[12px] sm:text-[14px] font-medium text-[#B8C0CC] text-center">
                        30 day refund. Lifetime access.
                    </p>

                    {/* Icon row - Eight Commands */}
                    <div className="mt-7 w-full max-w-[760px] px-2">
                        <div className="flex items-center justify-center gap-4 sm:gap-6 lg:gap-8 flex-wrap">
                            {commands.map((command, index) => (
                                <div
                                    key={index}
                                    className={`relative flex flex-col items-center group ${index === 3 ? 'hover:opacity-100' : ''}`}
                                >
                                    <div className="relative">
                                        {command.icon}
                                        <span
                                            className={`absolute -top-1 -right-1 h-1.5 w-1.5 rounded-full ${index === 3
                                                ? 'bg-[#49A8FF] opacity-100'
                                                : 'bg-[#49A8FF] opacity-70'
                                                }`}
                                        />
                                        {index === 3 && (
                                            <div className="absolute bottom-0 left-0 right-0 h-px bg-[#49A8FF]/25 mt-1" />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCallToAction;
