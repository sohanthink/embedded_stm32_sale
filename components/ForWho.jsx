'use client';

import React from 'react';

const ForWho = () => {
    return (
        <section className="relative w-full bg-[#151A25] overflow-hidden ">
            {/* Subtle grain texture */}
            <div
                className="absolute inset-0 pointer-events-none z-0 opacity-[0.05]"
                style={{
                    background: `repeating-linear-gradient(
                        0deg,
                        transparent,
                        transparent 2px,
                        rgba(255, 255, 255, 1) 2px,
                        rgba(255, 255, 255, 1) 4px
                    )`,
                }}
            />

            {/* Bottom fade into Section 8 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[100px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #10141C)',
                }}
            />

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-10 sm:py-14 md:py-[96px]">
                <div className="w-full mx-auto flex flex-col items-center">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center">
                        Who this is for
                    </h2>

                    {/* Checklist card - centered 6-column block */}
                    <div className="mt-6 w-full">
                        <div className="grid grid-cols-12">
                            <div className="col-span-12 lg:col-span-8 lg:col-start-3 xl:col-span-6 xl:col-start-4">
                                {/* Card container */}
                                <div className="bg-[#141924] rounded-xl p-5 sm:p-6 md:p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)] border border-[#1D2330]/50 w-full">
                                    {/* Checklist items */}
                                    <div className="space-y-4">
                                        {/* Item 1 */}
                                        <div className="flex items-start gap-3">
                                            <div className="mt-[2px] flex h-4 w-4 items-center justify-center rounded-full bg-[#31D0AA] shrink-0">
                                                <svg
                                                    className="h-3 w-3 text-white"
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
                                            </div>
                                            <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#E6E9EF]">
                                                Working embedded or firmware engineers who want senior level control
                                            </p>
                                        </div>

                                        {/* Item 2 - with keyboard focus style preview */}
                                        <div className="relative">
                                            <div className="rounded-lg p-4 -m-4">
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-[2px] flex h-4 w-4 items-center justify-center rounded-full bg-[#31D0AA] shrink-0">
                                                        <svg
                                                            className="h-3 w-3 text-white"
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
                                                    </div>
                                                    <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#E6E9EF]">
                                                        Engineers with prior MCU experience who want a complete STM32 practice
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Item 3 */}
                                        <div className="flex items-start gap-3">
                                            <div className="mt-[2px] flex h-4 w-4 items-center justify-center rounded-full bg-[#31D0AA] shrink-0">
                                                <svg
                                                    className="h-3 w-3 text-white"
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
                                            </div>
                                            <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#E6E9EF]">
                                                Team leads who need one standard path for reproducibility and updates
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* "Not for beginners" note */}
                    <p className="mt-5 sm:mt-6 text-[14px] sm:text-[15px] md:text-[16px] font-medium text-[#B8C0CC] text-center px-2">
                        Not for total beginners. This is a professional track.
                    </p>

                    {/* Micro callout row */}
                    <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 px-2 text-center sm:text-left">
                        <div className="relative">
                            <svg
                                className="h-3 w-3 text-[#B8C0CC]"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" fill="none" />
                                <path
                                    d="M8 6V8M8 10H8.01"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                />
                            </svg>
                            <span className="absolute -top-0.5 -right-0.5 h-1 w-1 rounded-full bg-[#49A8FF]" />
                        </div>
                        <span className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">
                            Windows first with STM32 Nucleo and ST LINK, Linux and macOS notes included
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ForWho;
