'use client';

import React from 'react';

const chips = [
    'Hardware Interface',
    'Peripheral Throughput',
    'Toolchain and Linker',
    'Real-Time Scheduling',
    'Diagnostics and Fault',
    'Secure Startup and Image',
    'OTA Field',
    'Systems Integration',
];

const WhatThisIs = () => {
    return (
        <section className="relative w-full min-h-[460px] sm:min-h-[520px] md:min-h-[560px] max-h-[640px] bg-[#151A25] overflow-hidden">
            {/* Bottom fade gradient into Section 4 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[60px] sm:h-[80px] md:h-[100px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #10141C)',
                }}
            >
            </div>

            {/* Content container (85% width to align with other sections) */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-8 md:px-12 lg:px-[120px] py-10 sm:py-14 md:py-[88px] h-full">
                <div className="w-full mx-auto flex flex-col items-center">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center">
                        What this is
                    </h2>

                    {/* Lead paragraph */}
                    <p className="mt-4 text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] max-w-full md:max-w-[900px] text-center px-1">
                        A senior development discipline built around Eight Commands. Each Command installs a specific
                        control in your practice. Together they remove fragility from STM32 delivery.
                    </p>

                    {/* Definition band row */}
                    <div className="mt-8 grid grid-cols-12 gap-4 sm:gap-6 items-stretch w-full">
                        {/* Left definition card */}
                        <div className="relative col-span-12 lg:col-span-7 bg-[#141924] rounded-xl p-4 sm:p-5 md:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.45)] border border-[#1D2330]/80">
                            {/* Accent dots */}
                            <span className="absolute top-3 left-3 w-1.5 h-1.5 rounded-full bg-[#49A8FF]" />
                            <span className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-[#49A8FF]" />


                            <div className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC] mb-2">Framework</div>

                            <p className="text-[18px] font-medium leading-normal text-[#E6E9EF] mb-4">
                                The Eight Commands are the operating system for dependable STM32 delivery.
                            </p>

                            {/* Chips list */}
                            <div className="flex flex-wrap gap-x-2 gap-y-2">
                                {chips.map((chip) => (
                                    <span
                                        key={chip}
                                        className="px-3 py-1 rounded-full border border-[#1D2330] text-[12px] sm:text-[13px] md:text-[14px] font-medium text-[#B8C0CC] bg-transparent"
                                    >
                                        {chip}
                                    </span>
                                ))}
                            </div>

                            {/* Rule and note */}
                            <div className="mt-4 mb-2 h-px bg-[#1D2330]/60" />
                            <div className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">
                                You will explore each Command in the next section.
                            </div>
                        </div>

                        {/* Right naming pill */}
                        <div className="col-span-12 lg:col-span-5 flex flex-col justify-center">
                            <div className="flex items-center justify-center mt-4 lg:mt-0">
                                <div className="inline-flex items-center gap-3 sm:gap-4 rounded-3xl border border-[#203446] bg-[#0F2232]/80 px-5 sm:px-7 py-8 sm:py-10 shadow-[0_14px_40px_rgba(0,0,0,0.45)] w-full max-w-[480px]">
                                    {/* Beaker icon */}
                                    <svg
                                        className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] text-[#49A8FF]"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M9 3V7.5L5.2 15.4C4.58 16.64 5.48 18 6.86 18H17.14C18.52 18 19.42 16.64 18.8 15.4L15 7.5V3"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                        <path
                                            d="M10 11H14"
                                            stroke="currentColor"
                                            strokeWidth="1.6"
                                            strokeLinecap="round"
                                        />
                                    </svg>

                                    <div className="flex flex-col">
                                        <span className="text-[13px] sm:text-[14px] font-semibold text-[#E6E9EF]">
                                            We call the work units Command Blocks
                                        </span>
                                        <span className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">
                                            Focused, hardware-first blocks with labs and measurement
                                        </span>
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

export default WhatThisIs;