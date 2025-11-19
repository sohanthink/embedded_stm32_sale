'use client';

import React, { useState } from 'react';

const Faq = () => {
    const [expandedIndex, setExpandedIndex] = useState(0);

    const faqs = [
        {
            question: 'Will this work with my board and tools',
            answer: 'Yes. Windows first with STM32 Nucleo and ST LINK. Linux and macOS notes included. Command line builds use GNU tools and OpenOCD.',
            bullets: [
                'Standardized Make targets',
                'Reproducible ELF and map files',
            ],
            caption: 'No vendor IDE required.',
            preview: null,
        },
        {
            question: 'How much time should I plan',
            answer: 'Thirty to sixty minutes per day. The 10 day fast start gets your first reproducible build and RTOS tasks this week.',
            bullets: [],
            caption: null,
            preview: 'Thirty to sixty minutes per day. The 10 day fast start gets your first reproducible build and RTOS tasks this week.',
        },
        {
            question: 'Do I need prior STM32 experience',
            answer: 'Prior MCU experience helps. The discipline teaches STM32 from documentation and first principles.',
            bullets: [],
            caption: null,
            preview: 'Prior MCU experience helps. The discipline teaches STM32 from documentation and first principles.',
        },
        {
            question: 'Is FreeRTOS used',
            answer: 'You build kernel ideas first, then use FreeRTOS with confidence.',
            bullets: [],
            caption: null,
            preview: 'You build kernel ideas first, then use FreeRTOS with confidence.',
        },
        {
            question: 'What ends up on my GitHub',
            answer: 'Projects for drivers, DMA paths, RTOS tasks, bootloader, and OTA. Each runs on hardware.',
            bullets: [],
            caption: null,
            preview: 'Projects for drivers, DMA paths, RTOS tasks, bootloader, and OTA. Each runs on hardware.',
        },
        {
            question: 'How is this different from buying random content',
            answer: 'This is one integrated discipline with measurement, reproducibility, and lifecycle control built in.',
            bullets: [],
            caption: null,
            preview: 'This is one integrated discipline with measurement, reproducibility, and lifecycle control built in.',
        },
    ];

    return (
        <section id='faq' className="relative w-full bg-[#151A25] overflow-hidden">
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

            {/* Bottom fade into Section 12 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[100px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #10141C)',
                }}
            />

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-10 sm:py-14 md:py-16 lg:py-[96px]">
                <div className="w-full mx-auto flex flex-col items-center">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center">
                        Frequently asked questions
                    </h2>

                    {/* Lead line */}
                    <p className="mt-4 text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] text-center px-1">
                        Clear answers to help you decide with confidence.
                    </p>

                    {/* Accordion container - 8 columns centered */}
                    <div className="mt-8 sm:mt-10 w-full max-w-[800px]">
                        {/* Accordion items */}
                        <div className="space-y-4">
                            {faqs.map((faq, index) => {
                                const isExpanded = expandedIndex === index;

                                return (
                                    <div
                                        key={index}
                                        className={`relative bg-[#141924] rounded-xl p-5 sm:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#1D2330]/50 transition-all duration-300 cursor-pointer ${isExpanded ? 'border-l-2 border-l-[#49A8FF] shadow-[0_12px_32px_rgba(0,0,0,0.16)]' : ''
                                            } hover:bg-[rgba(73,168,255,0.06)] hover:border-[#1D2330]/80`}
                                        onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                                    >
                                        {/* Header row */}
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-[16px] sm:text-[17px] md:text-[18px] font-semibold text-[#E6E9EF] pr-4 flex-1">
                                                {faq.question}
                                            </h3>
                                            <div className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[#0E1116]/50 transition-colors group-hover:bg-[#49A8FF]/10">
                                                <svg
                                                    className={`w-5 h-5 transition-all duration-300 ${isExpanded ? 'rotate-90 text-[#49A8FF]' : 'text-[#B8C0CC]'
                                                        }`}
                                                    viewBox="0 0 16 16"
                                                    fill="none"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                >
                                                    <path
                                                        d="M6 4L10 8L6 12"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                    />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* Divider when expanded */}
                                        {isExpanded && (
                                            <div className="w-full h-px bg-[#1D2330]/60 mt-5 mb-5" />
                                        )}

                                        {/* Collapsed preview line */}
                                        {!isExpanded && faq.preview && (
                                            <p className="mt-3 ml-0 sm:ml-6 text-[14px] sm:text-[15px] text-[#B8C0CC] truncate">
                                                {faq.preview}
                                            </p>
                                        )}

                                        {/* Expanded content */}
                                        {isExpanded && (
                                            <div className="mt-2">
                                                {/* Answer paragraph */}
                                                <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.7] text-[#B8C0CC] mb-4 sm:mb-5">
                                                    {faq.answer}
                                                </p>

                                                {/* Bullets if present */}
                                                {faq.bullets && faq.bullets.length > 0 && (
                                                    <div className="space-y-3 mb-5">
                                                        {faq.bullets.map((bullet, bulletIndex) => (
                                                            <div key={bulletIndex} className="flex items-start gap-3">
                                                                <div className="mt-[2px] shrink-0">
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
                                                                <span className="text-[15px] sm:text-[16px] font-medium leading-[1.7] text-[#B8C0CC]">
                                                                    {bullet}
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}

                                                {/* Micro caption if present */}
                                                {faq.caption && (
                                                    <div className="pt-3 border-t border-[#1D2330]/50 text-[12px] sm:text-[13px] font-medium text-[#B8C0CC]">
                                                        {faq.caption}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq;
