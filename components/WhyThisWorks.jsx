'use client';

import React from 'react';

const WhyThisWorks = () => {
    return (
        <section className="relative w-full bg-[#121620] overflow-hidden">
            {/* Subtle diagonal grain texture */}

            {/* Bottom fade into Section 9 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[80px] sm:h-[100px] md:h-[120px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #0E1116)',
                }}
            />

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-10 sm:py-14 md:py-16 lg:py-[96px]">
                <div className="w-full mx-auto flex flex-col items-center">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center">
                        Why this works when others do not
                    </h2>

                    {/* Lead line */}
                    <p className="mt-4 text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] max-w-full md:max-w-[900px] text-center">
                        First principles, real hardware, measurement, and a single discipline you can reuse on every product.
                    </p>

                    {/* Four value cards row */}
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
                        {/* Card 1 - First principles */}
                        <div className="relative">
                            <div className="rounded-[16px]">
                                <div className="bg-[#141924] rounded-xl p-4 sm:p-5 lg:p-6 shadow-[0_10px_28px_rgba(0,0,0,0.12)] border border-[#49A8FF]/70 min-h-[200px] flex flex-col">
                                    {/* Icon and title inline */}
                                    <div className="flex items-start gap-2 mb-3">
                                        <div className="relative shrink-0">
                                            <svg
                                                className="w-7 h-7 text-[#B8C0CC]"
                                                viewBox="0 0 28 28"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                {/* Layered stack */}
                                                <rect x="4" y="8" width="20" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="4" y="14" width="20" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                <rect x="4" y="20" width="20" height="4" rx="1" stroke="currentColor" strokeWidth="1.4" />
                                                {/* Register grid on top layer */}
                                                <rect x="6" y="9" width="2" height="2" stroke="currentColor" strokeWidth="1" />
                                                <rect x="9" y="9" width="2" height="2" stroke="currentColor" strokeWidth="1" />
                                                <rect x="12" y="9" width="2" height="2" stroke="currentColor" strokeWidth="1" />
                                            </svg>
                                            <span className="absolute -top-0.5 left-2 h-1.5 w-1.5 rounded-full bg-[#49A8FF]" />
                                            <span className="absolute -bottom-0.5 right-2 h-1.5 w-1.5 rounded-full bg-[#49A8FF]" />
                                        </div>
                                        <h3 className="text-[18px] font-semibold leading-[1.4] text-[#E6E9EF]">
                                            First principles across every layer from registers to OTA
                                        </h3>
                                    </div>

                                    {/* Body */}
                                    <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#B8C0CC] mt-2">
                                        No vendor training wheels. Documentation to decision, end to end.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 - Real hardware */}
                        <div>
                            <div className="bg-[#141924] rounded-xl p-4 sm:p-5 lg:p-6 shadow-[0_10px_28px_rgba(0,0,0,0.12)] border border-[#49A8FF]/70 min-h-[200px] flex flex-col">
                                {/* Icon and title inline */}
                                <div className="flex items-start gap-2 mb-3">
                                    <div className="relative shrink-0">
                                        <svg
                                            className="w-7 h-7 text-[#B8C0CC]"
                                            viewBox="0 0 28 28"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            {/* Microchip */}
                                            <rect x="6" y="6" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.4" />
                                            <rect x="9" y="9" width="3" height="3" stroke="currentColor" strokeWidth="1.2" />
                                            <rect x="16" y="9" width="3" height="3" stroke="currentColor" strokeWidth="1.2" />
                                            <rect x="9" y="16" width="3" height="3" stroke="currentColor" strokeWidth="1.2" />
                                            <rect x="16" y="16" width="3" height="3" stroke="currentColor" strokeWidth="1.2" />
                                            {/* Check badge */}
                                            <circle cx="20" cy="8" r="4" fill="#3CD6A0" opacity="0.2" />
                                            <path
                                                d="M18.5 8L19.5 9L21.5 7"
                                                stroke="#3CD6A0"
                                                strokeWidth="1.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span className="absolute -top-0.5 right-1 h-1.5 w-1.5 rounded-full bg-[#3CD6A0]" />
                                    </div>
                                    <h3 className="text-[18px] font-semibold leading-[1.4] text-[#E6E9EF]">
                                        Real hardware projects, not simulation
                                    </h3>
                                </div>

                                {/* Body */}
                                <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#B8C0CC] mt-2">
                                    Everything runs on the bench so results hold up under pressure.
                                </p>
                            </div>
                        </div>

                        {/* Card 3 - Measurement - with hover preview */}
                        <div>
                            <div className="bg-[#141924] rounded-xl p-4 sm:p-5 lg:p-6 shadow-[0_10px_28px_rgba(0,0,0,0.12)] border border-[#49A8FF]/70 min-h-[200px] flex flex-col">
                                {/* Icon and title inline */}
                                <div className="flex items-start gap-2 mb-3">
                                    <div className="relative shrink-0">
                                        <svg
                                            className="w-7 h-7 text-[#B8C0CC]"
                                            viewBox="0 0 28 28"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            {/* Clock */}
                                            <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.4" />
                                            <path
                                                d="M10 8V10L11.5 11.5"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                                strokeLinecap="round"
                                            />
                                            {/* Tick bars */}
                                            <rect x="16" y="7" width="6" height="2" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                            <rect x="16" y="11" width="5" height="2" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                            <rect x="16" y="15" width="4" height="2" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                            {/* Graph line */}
                                            <path
                                                d="M17 19L19 18L21 19L23 17"
                                                stroke="currentColor"
                                                strokeWidth="1.2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span className="absolute -top-0.5 left-1 h-1.5 w-1.5 rounded-full bg-[#49A8FF]" />
                                        <span className="absolute -bottom-0.5 right-1 h-1.5 w-1.5 rounded-full bg-[#49A8FF]" />
                                    </div>
                                    <h3 className="text-[18px] font-semibold leading-[1.4] text-[#E6E9EF]">
                                        Measurement and reproducibility in every step
                                    </h3>
                                </div>

                                {/* Body */}
                                <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#B8C0CC] mt-2">
                                    Same build, same binary, timing you can show and defend.
                                </p>
                            </div>
                        </div>

                        {/* Card 4 - One discipline */}
                        <div>
                            <div className="bg-[#141924] rounded-xl p-4 sm:p-5 lg:p-6 shadow-[0_10px_28px_rgba(0,0,0,0.12)] border border-[#49A8FF]/70 min-h-[200px] flex flex-col">
                                {/* Icon and title inline */}
                                <div className="flex items-start gap-2 mb-3">
                                    <div className="relative shrink-0">
                                        <svg
                                            className="w-7 h-7 text-[#B8C0CC]"
                                            viewBox="0 0 28 28"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            {/* Interlocking puzzle pieces */}
                                            <path
                                                d="M6 7H10V11H8.5C7.67 11 7 11.67 7 12.5C7 13.33 7.67 14 8.5 14H10V18H6C5.45 18 5 17.55 5 17V8C5 7.45 5.45 7 6 7Z"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                            <path
                                                d="M22 7H18V11H19.5C20.33 11 21 11.67 21 12.5C21 13.33 20.33 14 19.5 14H18V18H22C22.55 18 23 17.55 23 17V8C23 7.45 22.55 7 22 7Z"
                                                stroke="currentColor"
                                                strokeWidth="1.4"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span className="absolute -top-0.5 right-1 h-1.5 w-1.5 rounded-full bg-[#3CD6A0]" />
                                    </div>
                                    <h3 className="text-[18px] font-semibold leading-[1.4] text-[#E6E9EF]">
                                        One discipline you can reuse on every product
                                    </h3>
                                </div>

                                {/* Body */}
                                <p className="text-[15px] sm:text-[16px] font-medium leading-[1.6] text-[#B8C0CC] mt-2">
                                    A standard you carry from prototype to fleet updates.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyThisWorks;
