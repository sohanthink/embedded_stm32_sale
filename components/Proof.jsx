'use client';

import React from 'react';

const Proof = () => {
    return (
        <section id='proof' className="relative w-full bg-[#0E1116] overflow-hidden">
            {/* Subtle diagonal grain texture */}
            <div
                className="absolute inset-0 pointer-events-none z-0 opacity-[0.05]"
                style={{
                    background: `repeating-linear-gradient(
                        45deg,
                        transparent,
                        transparent 2px,
                        rgba(255, 255, 255, 1) 2px,
                        rgba(255, 255, 255, 1) 4px
                    )`,
                }}
            />

            {/* Bottom fade into next section */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[100px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #121620)',
                }}
            />

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-10 sm:py-14 md:py-16 lg:py-[96px]">
                <div className="w-full mx-auto flex flex-col">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center mb-2">
                        Proof and credibility
                    </h2>

                    {/* Two column band */}
                    <div className="mt-8 sm:mt-10 grid grid-cols-12 gap-4 sm:gap-6 items-start">
                        {/* Left column - Book credibility card */}
                        <div className="col-span-12 lg:col-span-5">
                            <div className="bg-[#121620] rounded-xl p-5 sm:p-6 md:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.16)] border border-[#1D2330]/50 hover:border-[#1D2330]/80 transition-all duration-300">
                                {/* Top label with badge */}
                                <div className="flex items-center gap-2 mb-6">
                                    <div className="px-3 py-1 bg-[#49A8FF]/10 border border-[#49A8FF]/20 rounded-full">
                                        <span className="text-[12px] font-semibold text-[#49A8FF] uppercase tracking-wide">
                                            Amazon Bestseller
                                        </span>
                                    </div>
                                </div>

                                {/* Book cover and content */}
                                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                                    {/* Book cover thumbnail */}
                                    <div className="relative shrink-0">
                                        <div
                                            className="w-[100px] h-[133px] rounded-lg border-2 border-[#1D2330] bg-gradient-to-br from-[#1a1f2e] via-[#141924] to-[#0f1319] shadow-[inset_0_2px_8px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.2)]"
                                            style={{
                                                aspectRatio: '3/4',
                                            }}
                                        >
                                            {/* Book cover design */}
                                            <div className="p-3 h-full flex flex-col justify-between">
                                                <div>
                                                    <div className="text-[10px] font-bold text-[#E6E9EF] leading-tight mb-1 tracking-wide">
                                                        BARE METAL
                                                    </div>
                                                    <div className="h-px w-8 bg-[#49A8FF]/30 my-2"></div>
                                                </div>
                                                <div className="text-[7px] text-[#B8C0CC] leading-tight font-medium">
                                                    STM32
                                                </div>
                                            </div>
                                        </div>
                                        {/* Glow effect */}
                                        <div className="absolute -inset-1 bg-[#49A8FF]/5 rounded-lg blur-sm -z-10"></div>
                                    </div>

                                    {/* Right side content */}
                                    <div className="flex-1 flex flex-col">
                                        {/* Card title */}
                                        <h3 className="text-[17px] sm:text-[18px] font-semibold text-[#E6E9EF] mb-3 sm:mb-4 leading-tight">
                                            Bare Metal Programming with C Language
                                        </h3>

                                        {/* Ratings row */}
                                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                                            {/* Star icons */}
                                            <div className="flex items-center gap-0.5">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <svg
                                                        key={star}
                                                        className="w-5 h-5"
                                                        viewBox="0 0 16 16"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <path
                                                            d="M8 1L10.163 5.53L15 6.36L11.5 9.77L12.326 14.64L8 12.27L3.674 14.64L4.5 9.77L1 6.36L5.837 5.53L8 1Z"
                                                            fill={star <= 4 ? '#FACC15' : star === 5 ? 'url(#starGradient)' : '#B8C0CC'}
                                                            stroke={star <= 4 ? '#FACC15' : '#B8C0CC'}
                                                            strokeWidth="0.5"
                                                        />
                                                        {star === 5 && (
                                                            <defs>
                                                                <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                                    <stop offset="0%" stopColor="#FACC15" />
                                                                    <stop offset="90%" stopColor="#FACC15" />
                                                                    <stop offset="90%" stopColor="#B8C0CC" />
                                                                    <stop offset="100%" stopColor="#B8C0CC" />
                                                                </linearGradient>
                                                            </defs>
                                                        )}
                                                    </svg>
                                                ))}
                                            </div>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-[18px] font-bold text-[#E6E9EF]">4.9</span>
                                                <span className="text-[14px] text-[#B8C0CC]">out of 5</span>
                                            </div>
                                        </div>
                                        <div className="text-[13px] text-[#B8C0CC] mb-4">
                                            across 52 ratings
                                        </div>

                                        {/* Micro caption */}
                                        <div className="text-[12px] font-medium text-[#B8C0CC]/80 mt-auto pt-4 border-t border-[#1D2330]/50">
                                            Source: Amazon, as of Nov 2025
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right column - Metrics strip and testimonials */}
                        <div className="col-span-12 lg:col-span-7 flex flex-col gap-4 sm:gap-6">
                            {/* Block A - Metrics strip */}
                            <div className="bg-[#121620] rounded-xl px-4 sm:px-6 md:px-8 py-5 sm:py-6 shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#1D2330]/50">
                                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                                    {/* Metric 1 */}
                                    <div className="flex items-center gap-3 sm:gap-4 flex-1">
                                        <div className="relative shrink-0 p-2 bg-[#0E1116]/50 rounded-lg border border-[#1D2330]/30">
                                            <svg
                                                className="w-6 h-6 text-[#49A8FF]"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <circle cx="10" cy="6" r="2" stroke="currentColor" strokeWidth="1.4" />
                                                <circle cx="5" cy="12" r="2" stroke="currentColor" strokeWidth="1.4" />
                                                <circle cx="15" cy="12" r="2" stroke="currentColor" strokeWidth="1.4" />
                                                <path
                                                    d="M10 8L5 12M10 8L15 12"
                                                    stroke="currentColor"
                                                    strokeWidth="1.4"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#49A8FF] ring-2 ring-[#121620]"></span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[26px] sm:text-[30px] md:text-[32px] font-bold text-[#E6E9EF] leading-none mb-1">120,000+</span>
                                            <span className="text-[13px] sm:text-[14px] text-[#B8C0CC]">engineers trained</span>
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div className="hidden md:block w-px h-16 bg-[#1D2330]/60" />

                                    {/* Metric 2 */}
                                    <div className="flex items-center gap-3 sm:gap-4 flex-1 md:px-4">
                                        <div className="relative shrink-0 p-2 bg-[#0E1116]/50 rounded-lg border border-[#1D2330]/30">
                                            <svg
                                                className="w-6 h-6 text-[#49A8FF]"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <rect x="3" y="4" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="10" y="4" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="3" y="10" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="10" y="10" width="5" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                            </svg>
                                            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#49A8FF] ring-2 ring-[#121620]"></span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[26px] sm:text-[30px] md:text-[32px] font-bold text-[#E6E9EF] leading-none mb-1">100+</span>
                                            <span className="text-[13px] sm:text-[14px] text-[#B8C0CC]">advanced embedded programs</span>
                                        </div>
                                    </div>

                                    {/* Divider */}
                                    <div className="hidden md:block w-px h-16 bg-[#1D2330]/60" />

                                    {/* Metric 3 */}
                                    <div className="flex items-center gap-3 sm:gap-4 flex-1">
                                        <div className="relative shrink-0 p-2 bg-[#0E1116]/50 rounded-lg border border-[#1D2330]/30">
                                            <svg
                                                className="w-6 h-6 text-[#49A8FF]"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                            </svg>
                                            <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[#49A8FF] ring-2 ring-[#121620]"></span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[26px] sm:text-[30px] md:text-[32px] font-bold text-[#E6E9EF] leading-none mb-1">30,000+</span>
                                            <span className="text-[13px] sm:text-[14px] text-[#B8C0CC] leading-tight">
                                                enrollments across the nine building blocks as of Nov 2025
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Micro caption */}
                                <div className="mt-4 sm:mt-5 pt-4 border-t border-[#1D2330]/50 text-right text-[11px] sm:text-[12px] font-medium text-[#B8C0CC]/80">
                                    Metrics are platform neutral and aggregated
                                </div>
                            </div>

                            {/* Block B - Testimonials row */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {/* Testimonial 1 */}
                                <div className="bg-[#121620] rounded-xl p-6 shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#1D2330]/50 hover:border-[#1D2330]/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-all duration-300">
                                    {/* Quote icon */}
                                    <div className="mb-4">
                                        <svg
                                            className="w-5 h-5 text-[#49A8FF]"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M3 21C3 17.4 5.4 15 9 15C10.5 15 11.5 15.5 12 16.5C12 14.5 11 13 9.5 13C7.5 13 6 14.5 6 16.5C6 18.5 7.5 20 9.5 20C10.5 20 11.5 19.5 12 18.5C12 20.5 11 22 9.5 22C5.4 22 3 19.6 3 16V21Z"
                                                fill="currentColor"
                                            />
                                            <path
                                                d="M15 21C15 17.4 17.4 15 21 15C22.5 15 23.5 15.5 24 16.5C24 14.5 23 13 21.5 13C19.5 13 18 14.5 18 16.5C18 18.5 19.5 20 21.5 20C22.5 20 23.5 19.5 24 18.5C24 20.5 23 22 21.5 22C17.4 22 15 19.6 15 16V21Z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </div>

                                    {/* Body */}
                                    <p className="text-[16px] font-medium leading-[1.65] text-[#B8C0CC] mb-5">
                                        Debugging went from guesswork to control. We show timing now, not hopes.
                                    </p>

                                    {/* Signature */}
                                    <div className="pt-4 border-t border-[#1D2330]/50">
                                        <div className="text-[14px] font-semibold text-[#E6E9EF]">
                                            A. K.
                                        </div>
                                        <div className="text-[12px] text-[#B8C0CC] mt-0.5">
                                            Firmware Engineer
                                        </div>
                                    </div>
                                </div>

                                {/* Testimonial 2 */}
                                <div className="bg-[#121620] rounded-xl p-6 shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#1D2330]/50 hover:border-[#1D2330]/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-all duration-300">
                                    {/* Quote icon */}
                                    <div className="mb-4">
                                        <svg
                                            className="w-5 h-5 text-[#49A8FF]"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M3 21C3 17.4 5.4 15 9 15C10.5 15 11.5 15.5 12 16.5C12 14.5 11 13 9.5 13C7.5 13 6 14.5 6 16.5C6 18.5 7.5 20 9.5 20C10.5 20 11.5 19.5 12 18.5C12 20.5 11 22 9.5 22C5.4 22 3 19.6 3 16V21Z"
                                                fill="currentColor"
                                            />
                                            <path
                                                d="M15 21C15 17.4 17.4 15 21 15C22.5 15 23.5 15.5 24 16.5C24 14.5 23 13 21.5 13C19.5 13 18 14.5 18 16.5C18 18.5 19.5 20 21.5 20C22.5 20 23.5 19.5 24 18.5C24 20.5 23 22 21.5 22C17.4 22 15 19.6 15 16V21Z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </div>

                                    {/* Body */}
                                    <p className="text-[16px] font-medium leading-[1.65] text-[#B8C0CC] mb-5">
                                        DMA and RTOS finally behave. Deadlines stopped slipping.
                                    </p>

                                    {/* Signature */}
                                    <div className="pt-4 border-t border-[#1D2330]/50">
                                        <div className="text-[14px] font-semibold text-[#E6E9EF]">
                                            M. R.
                                        </div>
                                        <div className="text-[12px] text-[#B8C0CC] mt-0.5">
                                            Embedded Developer
                                        </div>
                                    </div>
                                </div>

                                {/* Testimonial 3 */}
                                <div className="bg-[#121620] rounded-xl p-6 shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#1D2330]/50 hover:border-[#1D2330]/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-all duration-300">
                                    {/* Quote icon */}
                                    <div className="mb-4">
                                        <svg
                                            className="w-5 h-5 text-[#49A8FF]"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M3 21C3 17.4 5.4 15 9 15C10.5 15 11.5 15.5 12 16.5C12 14.5 11 13 9.5 13C7.5 13 6 14.5 6 16.5C6 18.5 7.5 20 9.5 20C10.5 20 11.5 19.5 12 18.5C12 20.5 11 22 9.5 22C5.4 22 3 19.6 3 16V21Z"
                                                fill="currentColor"
                                            />
                                            <path
                                                d="M15 21C15 17.4 17.4 15 21 15C22.5 15 23.5 15.5 24 16.5C24 14.5 23 13 21.5 13C19.5 13 18 14.5 18 16.5C18 18.5 19.5 20 21.5 20C22.5 20 23.5 19.5 24 18.5C24 20.5 23 22 21.5 22C17.4 22 15 19.6 15 16V21Z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </div>

                                    {/* Body */}
                                    <p className="text-[16px] font-medium leading-[1.65] text-[#B8C0CC] mb-5">
                                        Boot and OTA are predictable. Updates are a meeting, not a crisis.
                                    </p>

                                    {/* Signature */}
                                    <div className="pt-4 border-t border-[#1D2330]/50">
                                        <div className="text-[14px] font-semibold text-[#E6E9EF]">
                                            J. S.
                                        </div>
                                        <div className="text-[12px] text-[#B8C0CC] mt-0.5">
                                            Senior Engineer
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Proof;
