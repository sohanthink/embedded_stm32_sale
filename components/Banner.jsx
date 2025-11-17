'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Banner = () => {
    return (
        <section className="relative w-full min-h-[820px] max-h-[900px] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/bannerv2.png"
                    alt="STM32 Development Background"
                    fill
                    className="object-cover"
                    priority
                    quality={100}
                />
            </div>

            {/* Bottom fade gradient overlay */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[120px] pointer-events-none z-[1]"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #121620)'
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 max-w-[85%] mx-auto px-[120px] pt-24 pb-20 h-full flex items-center">
                <div className="grid grid-cols-12 gap-6 w-full">
                    {/* Left Column - Content */}
                    <div className="col-span-6 flex flex-col gap-12">
                        {/* Title */}
                        <h1 className="text-[54px] font-bold leading-[1.15] tracking-[-0.5px] text-[#e6e9ef] m-0">
                            Command the STM32 product lifecycle from first register to OTA
                        </h1>

                        {/* Subhead */}
                        <p className="text-[20px] font-medium leading-[1.6] text-[#b8c0cc] max-w-[580px]">
                            A professional discipline for working engineers who want senior-level control of drivers, toolchain, real-time scheduling, startup, and wireless updates. Finish with a personal GitHub portfolio of 100 plus hardware-verified projects.
                        </p>

                        {/* CTA Group */}
                        <div className="flex items-center gap-4">
                            {/* Primary CTA */}
                            <Link
                                href="#enroll"
                                className=" px-8 py-3 bg-[#22c55e] text-[#0e1116] text-[16px] font-semibold rounded-[24px] no-underline flex items-center justify-center gap-2 min-w-[200px] transition-all duration-200 hover:brightness-[1.06] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.15)] focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-offset-2 focus:ring-offset-[#0e1116]"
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

                            {/* Secondary CTA */}
                            <Link
                                href="#EightCommands"
                                className="text-[18px] text-[#e6e9ef] no-underline flex items-center gap-1.5 relative transition-colors hover:text-[#e6e9ef] after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-px after:bg-[#e6e9ef] after:transition-all after:duration-200 hover:after:w-full"
                            >
                                Download the 8 Commands map
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="w-3 h-3"
                                    style={{ fill: '#49a8ff' }}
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

                        {/* Trust Strip */}
                        <div className="w-full bg-[#121620] rounded-xl p-4 flex items-center gap-6 flex-wrap min-h-[84px]">
                            {/* Badge 1 */}
                            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                                <svg
                                    className="w-4 h-4 shrink-0"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="8" cy="8" r="6" fill="#49a8ff" opacity="0.3" />
                                    <path
                                        d="M5 8L7 10L11 6"
                                        stroke="#b8c0cc"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        fill="none"
                                    />
                                </svg>
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-base font-medium text-[#e6e9ef] leading-[1.3]">
                                        Amazon Bestseller
                                    </span>
                                    <span className="text-[15px] text-[#b8c0cc] leading-[1.3]">
                                        4.9 out of 5 across 52 ratings
                                    </span>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="w-px h-10 bg-[#1d2330]" />

                            {/* Badge 2 */}
                            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                                <svg
                                    className="w-4 h-4 shrink-0"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="8" cy="8" r="6" fill="#49a8ff" opacity="0.3" />
                                    <path
                                        d="M8 4V12M4 8H12"
                                        stroke="#b8c0cc"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        fill="none"
                                    />
                                </svg>
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-base font-medium text-[#e6e9ef] leading-[1.3]">
                                        120,000 plus engineers trained
                                    </span>
                                    <span className="text-[15px] text-[#b8c0cc] leading-[1.3]">
                                    </span>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="w-px h-10 bg-[#1d2330]" />

                            {/* Badge 3 */}
                            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                                <svg
                                    className="w-4 h-4 shrink-0"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="8" cy="8" r="6" fill="#49a8ff" opacity="0.3" />
                                    <path
                                        d="M8 2L10 6L14 7L10 8L8 12L6 8L2 7L6 6L8 2Z"
                                        stroke="#b8c0cc"
                                        strokeWidth="1.5"
                                        fill="none"
                                    />
                                </svg>
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-base font-medium text-[#e6e9ef] leading-[1.3]">
                                        LinkedIn Learning instructor
                                    </span>
                                    <span className="text-[15px] text-[#b8c0cc] leading-[1.3]">
                                    </span>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="w-px h-10 bg-[#1d2330]" />

                            {/* Badge 4 */}
                            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                                <svg
                                    className="w-4 h-4 shrink-0"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="8" cy="8" r="6" fill="#49a8ff" opacity="0.3" />
                                    <path
                                        d="M4 8H12M8 4V12"
                                        stroke="#b8c0cc"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        fill="none"
                                    />
                                </svg>
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-base font-medium text-[#e6e9ef] leading-[1.3]">
                                        30,000 plus enrollments
                                    </span>
                                    <span className="text-[15px] text-[#b8c0cc] leading-[1.3]">
                                        across the nine building blocks as of Nov 2025
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
