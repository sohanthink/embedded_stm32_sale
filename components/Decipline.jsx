'use client';

import React from 'react';

const Decipline = () => {
    return (
        <section className="relative w-full bg-[#121620] overflow-hidden">
            {/* Bottom fade into Section 7 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[70px] sm:h-[85px] md:h-[100px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #151A25)',
                }}
            />

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-10 sm:py-14 md:py-16 lg:py-[96px]">
                <div className="w-full mx-auto flex flex-col">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center">
                        How the discipline runs
                    </h2>

                    {/* Stats chips row */}
                    <div className="mt-4 mb-8 sm:mb-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
                        {/* 9 Command Blocks */}
                        <div className="flex h-auto sm:h-9 items-center justify-between sm:justify-start gap-2 rounded-full border border-[#1D2330] bg-[#141924] px-4 py-3">
                            <div className="relative">
                                <svg
                                    className="h-4 w-4 text-[#B8C0CC]"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <rect x="2" y="3" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                    <rect x="9" y="3" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                    <rect x="2" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                    <rect x="9" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.2" />
                                </svg>
                                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#49A8FF]" />
                            </div>
                            <span className="text-[15px] font-medium text-[#B8C0CC]">9 Command Blocks</span>
                        </div>

                        {/* 80 plus hours */}
                        <div className="flex h-auto sm:h-9 items-center justify-between sm:justify-start gap-2 rounded-full border border-[#1D2330] bg-[#141924] px-4 py-3">
                            <div className="relative">
                                <svg
                                    className="h-4 w-4 text-[#B8C0CC]"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
                                    <path
                                        d="M8 5V8L10 10"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#49A8FF]" />
                            </div>
                            <span className="text-[15px] font-medium text-[#B8C0CC]">80 plus hours</span>
                        </div>

                        {/* hardware first labs */}
                        <div className="flex h-auto sm:h-9 items-center justify-between sm:justify-start gap-2 rounded-full border border-[#1D2330] bg-[#141924] px-4 py-3">
                            <div className="relative">
                                <svg
                                    className="h-4 w-4 text-[#B8C0CC]"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M6 3V6.5L3.2 13.4C2.58 14.64 3.48 16 4.86 16H11.14C12.52 16 13.42 14.64 12.8 13.4L10 6.5V3"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M7 8H9"
                                        stroke="currentColor"
                                        strokeWidth="1.2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <span className="absolute -top-0.5 -right-0.5 h-1.5 w-1.5 rounded-full bg-[#49A8FF]" />
                            </div>
                            <span className="text-[15px] font-medium text-[#B8C0CC]">hardware first labs</span>
                        </div>
                    </div>

                    {/* Three step timeline */}
                    <div className="relative mt-8 sm:mt-10">
                        {/* Progress rail */}
                        <div className="hidden md:block absolute left-0 right-0 -top-[30px] h-1 bg-[#1D2330] z-0" />

                        {/* Motion blur arrow between Step 1 and 2 */}
                        <div
                            className="hidden md:block absolute -top-[30px] left-[33.33%] w-[8%] h-1 bg-[#49A8FF] opacity-30 blur-sm z-10"
                            style={{
                                background: 'linear-gradient(90deg, transparent, #49A8FF, transparent)',
                            }}
                        />

                        {/* Timeline cards */}
                        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 z-10">
                            {/* Step 1 */}
                            <div className="col-span-12 md:col-span-4 relative">
                                <div className="ring-[#49A8FF] ring-offset-4 ring-offset-[#121620] rounded-[16px]">
                                    <div className="bg-[#141924] rounded-xl p-4 sm:p-5 lg:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] min-h-[240px] sm:min-h-[260px] flex flex-col">
                                        {/* Step label chip */}
                                        <div className="flex items-center gap-2 mb-3">
                                            <div className="flex items-center gap-1.5 rounded-full border border-[#1D2330] bg-[#10141C] px-2.5 py-1">
                                                <svg
                                                    className="h-3 w-3 text-[#B8C0CC]"
                                                    viewBox="0 0 16 16"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <rect x="2" y="4" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                                                    <path
                                                        d="M5 2V6M11 2V6"
                                                        stroke="currentColor"
                                                        strokeWidth="1.2"
                                                        strokeLinecap="round"
                                                    />
                                                    <circle cx="8" cy="9" r="1" fill="#49A8FF" />
                                                </svg>
                                                <span className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">Days 1 to 3</span>
                                            </div>
                                        </div>

                                        {/* Step title */}
                                        <h3 className="text-[19px] sm:text-[21px] md:text-[22px] font-semibold leading-[1.35] text-[#E6E9EF] mb-4 sm:mb-6">
                                            Build and flash a clean starter
                                        </h3>

                                        {/* Body */}
                                        <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] mb-4 flex-1">
                                            Build from the command line and flash a clean starter. One Make target that works the same everywhere.
                                        </p>

                                        {/* Mini result cue */}
                                        <div className="flex items-center gap-2 mt-4">
                                            <svg
                                                className="h-4 w-4 text-[#31D0AA]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                    stroke="currentColor"
                                                    strokeWidth="1.6"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                            <span className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC]">
                                                reproducible baseline ready
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Step 2 - with hover preview */}
                            <div className="col-span-12 md:col-span-4 relative">
                                <div className="bg-[#141924] rounded-xl p-4 sm:p-5 lg:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] min-h-[240px] sm:min-h-[260px] flex flex-col">
                                    {/* Step label chip */}
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="flex items-center gap-1.5 rounded-full border border-[#1D2330] bg-[#10141C] px-2.5 py-1">
                                            <svg
                                                className="h-3 w-3 text-[#B8C0CC]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <rect x="2" y="4" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                                                <path
                                                    d="M5 2V6M11 2V6"
                                                    stroke="currentColor"
                                                    strokeWidth="1.2"
                                                    strokeLinecap="round"
                                                />
                                                <circle cx="8" cy="9" r="1" fill="#49A8FF" />
                                            </svg>
                                            <span className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">Days 4 to 6</span>
                                        </div>
                                    </div>

                                    {/* Step title */}
                                    <h3 className="text-[19px] sm:text-[21px] md:text-[22px] font-semibold leading-[1.35] text-[#E6E9EF] mb-4 sm:mb-6">
                                        Bring up tasks and validate timing
                                    </h3>

                                    {/* Body */}
                                    <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] mb-4 flex-1">
                                        Bring up tasks and validate timing. You can show what runs, when, and why.
                                    </p>

                                    {/* Mini result cue */}
                                    <div className="flex items-center gap-2 mt-4">
                                        <svg
                                            className="h-4 w-4 text-[#31D0AA]"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC]">
                                            timing visible and defensible
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="col-span-12 md:col-span-4 relative">
                                <div className="bg-[#141924] rounded-xl p-4 sm:p-5 lg:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] min-h-[240px] sm:min-h-[260px] flex flex-col">
                                    {/* Step label chip */}
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="flex items-center gap-1.5 rounded-full border border-[#1D2330] bg-[#10141C] px-2.5 py-1">
                                            <svg
                                                className="h-3 w-3 text-[#B8C0CC]"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <rect x="2" y="4" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                                                <path
                                                    d="M5 2V6M11 2V6"
                                                    stroke="currentColor"
                                                    strokeWidth="1.2"
                                                    strokeLinecap="round"
                                                />
                                                <circle cx="8" cy="9" r="1" fill="#49A8FF" />
                                            </svg>
                                            <span className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">Days 7 to 10</span>
                                        </div>
                                    </div>

                                    {/* Step title */}
                                    <h3 className="text-[19px] sm:text-[21px] md:text-[22px] font-semibold leading-[1.35] text-[#E6E9EF] mb-4 sm:mb-6">
                                        Implement a DMA path and clean boot handoff
                                    </h3>

                                    {/* Body */}
                                    <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] mb-4 flex-1">
                                        Implement your first DMA path and a clean boot handoff. Release confidence stops depending on luck.
                                    </p>

                                    {/* Mini result cue */}
                                    <div className="flex items-center gap-2 mt-4">
                                        <svg
                                            className="h-4 w-4 text-[#31D0AA]"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M12.5 4.5L6.5 10.5L3.5 7.5"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC]">
                                            throughput and startup under control
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Progress rail nodes */}
                        <div className="hidden md:block absolute -top-[34px] left-[16.66%] h-3 w-3 rounded-full bg-[#49A8FF] z-20 transform -translate-x-1/2" />
                        <div className="hidden md:block absolute -top-[34px] left-[50%] h-3 w-3 rounded-full bg-[#49A8FF] z-20 transform -translate-x-1/2" />
                        <div className="hidden md:block absolute -top-[34px] left-[83.33%] h-3 w-3 rounded-full bg-[#1D2330] ring-2 ring-[#49A8FF] ring-offset-2 ring-offset-[#121620] z-20 transform -translate-x-1/2" />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Decipline;
