'use client';

import React from 'react';

const folders = [
    { name: '001-gpio-register-driver', time: '3 days ago' },
    { name: '002-systick-baseline', time: '5 days ago' },
    { name: '010-dma-uart-rx-tx', time: '1 week ago' },
    { name: '012-dma-spi-stream', time: '1 week ago' },
    { name: '018-rtc-alarm-timestamp', time: '2 weeks ago' },
    { name: '021-watchdog-iwdg-wwdg', time: '2 weeks ago' },
    { name: '030-rtos-round-robin', time: '3 weeks ago' },
    { name: '033-rtos-priority-scheduler', time: '3 weeks ago' },
    { name: '039-freertos-queue-mutex', time: '1 month ago' },
    { name: '050-linker-script-from-scratch', time: '1 month ago' },
    { name: '060-bootloader-jump-to-app', time: '1 month ago' },
    { name: '070-multi-slot-boot-layout', time: '2 months ago' },
    { name: '080-esp8266-wifi-stack', time: '2 months ago' },
    { name: '085-ota-server-integration', time: '2 months ago' },
];

const WillHave = () => {
    return (
        <section id='outcomes' className="relative w-full bg-[#0E1116] overflow-hidden">
            {/* Bottom fade into Section 6 */}
            <div
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[60px] sm:h-[80px] md:h-[100px] z-0"
                style={{ background: 'linear-gradient(to bottom, transparent, #121620)' }}
            >
            </div>

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-8 sm:py-12 md:py-16 lg:py-[96px]">

                <div className="w-full mx-auto grid grid-cols-12 gap-4 sm:gap-6">
                    {/* Left column */}
                    <div className="col-span-12 md:col-span-6 flex flex-col">
                        {/* Heading */}
                        <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF]">
                            What you will have at the end
                        </h2>

                        {/* Bullets */}
                        <div className="mt-4 sm:mt-6 space-y-4 sm:space-y-6">
                            {[
                                '100 plus verified STM32 projects in your personal GitHub',
                                'Reusable starter projects with reproducible builds',
                                'A working mini kernel and FreeRTOS apps with CPU utilization measured',
                                'A multi slot bootloader with push button entry and UART control',
                                'A complete Wi Fi OTA pipeline and a simple remote server',
                            ].map((line) => (
                                <div key={line} className="flex items-start gap-2 sm:gap-3">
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
                                    <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.6] text-[#B8C0CC]">{line}</p>
                                </div>
                            ))}
                        </div>

                        {/* Skills strip */}
                        <div className="mt-4 sm:mt-6 w-full md:w-[80%] rounded-xl bg-[#121620]/90 border border-[#1D2330] px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-[0_8px_24px_rgba(0,0,0,0.25)]">
                            <div className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-[#0E1116] shrink-0">
                                <svg
                                    className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#49A8FF]"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M7 3L5 9L9 10.5L7 17L13 9.5L9 8L11 3H7Z"
                                        stroke="currentColor"
                                        strokeWidth="1.4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <p className="text-[13px] sm:text-[14px] md:text-[15px] font-medium tracking-[0.02em] text-[#B8C0CC]">
                                RTOS <span className="text-[#1D2330]">•</span> DMA{' '}
                                <span className="text-[#1D2330]">•</span> Toolchain and linker{' '}
                                <span className="text-[#1D2330]">•</span> Bootloader{' '}
                                <span className="text-[#1D2330]">•</span> OTA
                            </p>
                        </div>
                    </div>

                    {/* Right column: portfolio mock */}
                    <div className="col-span-12 md:col-span-6 flex flex-col items-stretch md:items-end mt-6 md:mt-0">
                        <div className="relative w-full rounded-xl bg-[#10141C] p-4 sm:p-5 md:p-6 shadow-[0_12px_32px_rgba(0,0,0,0.18)] border border-[#1D2330]">

                            {/* Header bar */}
                            <div className="mb-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                                <div className="rounded-full bg-[#121620] px-3 sm:px-4 py-1.5 text-[14px] sm:text-[15px] md:text-[16px] text-[#E6E9EF] truncate max-w-full sm:max-w-none">
                                    stm32-command-track-projects
                                </div>
                                <div className="flex items-center gap-2 sm:gap-3">
                                    {/* Commits mini card */}
                                    <div className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#121620] px-2.5 sm:px-3 py-1.5">
                                        <svg
                                            className="h-3 w-3 text-[#31D0AA]"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M3 9L7 5L9.5 7.5L13 4"
                                                stroke="currentColor"
                                                strokeWidth="1.6"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                        <span className="text-[12px] sm:text-[13px] text-[#B8C0CC]">active</span>
                                    </div>
                                    {/* Copy repo URL ghost icon */}
                                    <button
                                        type="button"
                                        className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-md border border-[#1D2330] text-[#B8C0CC] bg-transparent"
                                    >
                                        <svg
                                            className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                                            viewBox="0 0 16 16"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <rect
                                                x="6"
                                                y="3"
                                                width="7"
                                                height="10"
                                                rx="1.2"
                                                stroke="currentColor"
                                                strokeWidth="1.2"
                                            />
                                            <rect
                                                x="3"
                                                y="6"
                                                width="7"
                                                height="7"
                                                rx="1.2"
                                                stroke="currentColor"
                                                strokeWidth="1.2"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="mb-3 h-px w-full bg-[#1D2330]/60" />

                            <div className="flex">
                                {/* Folder list */}
                                <div className="flex-1 pr-2 sm:pr-4">
                                    <div className="space-y-1 max-h-[300px] sm:max-h-[380px] md:max-h-[420px] overflow-y-auto">
                                        {folders.map((folder, idx) => {
                                            const highlight =
                                                idx === 2 || idx === 7; // hover preview on two rows
                                            const testsRow = folder.name === '085-ota-server-integration';

                                            return (
                                                <div
                                                    key={folder.name}
                                                    className={`flex items-center justify-between rounded-md px-2 sm:px-3 ${highlight
                                                        ? 'border-l-[3px] border-l-[#49A8FF] bg-[rgba(73,168,255,0.08)]'
                                                        : ''
                                                        } h-8 sm:h-9`}
                                                >
                                                    <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                                                        <svg
                                                            className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#B8C0CC] shrink-0"
                                                            viewBox="0 0 16 16"
                                                            fill="none"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                        >
                                                            <path
                                                                d="M2.5 5.5C2.5 4.95 2.95 4.5 3.5 4.5H7L8 5.5H12.5C13.05 5.5 13.5 5.95 13.5 6.5V11.5C13.5 12.05 13.05 12.5 12.5 12.5H3.5C2.95 12.5 2.5 12.05 2.5 11.5V5.5Z"
                                                                stroke="currentColor"
                                                                strokeWidth="1.2"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            />
                                                        </svg>
                                                        <span className="text-[12px] sm:text-[13px] md:text-[14px] text-[#E6E9EF] truncate">{folder.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-[12px] text-[#B8C0CC] shrink-0">
                                                        {testsRow && (
                                                            <div className="flex items-center gap-1">
                                                                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#31D0AA]" />
                                                                <span className="hidden sm:inline">tests passing</span>
                                                            </div>
                                                        )}
                                                        <span className="whitespace-nowrap">{folder.time}</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Right rail activity heat */}
                                <div className="hidden sm:block w-16 md:w-20 pl-2 flex items-start justify-end shrink-0">
                                    <div className="grid grid-cols-6 gap-[2px] sm:gap-[3px]">
                                        {Array.from({ length: 36 }).map((_, idx) => {
                                            const active = [2, 5, 9, 14, 20, 27, 33].includes(idx);
                                            return (
                                                <div
                                                    key={idx}
                                                    className={`h-[8px] w-[8px] sm:h-[10px] sm:w-[10px] rounded-[2px] ${active ? 'bg-[#3CD6A0]' : 'bg-[#1D2330]'
                                                        }`}
                                                />
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>

                            {/* Footer caption */}
                            <div className="mt-3 sm:mt-4 flex items-center gap-2 text-[12px] sm:text-[13px] md:text-[14px] text-[#B8C0CC]">
                                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#31D0AA] shrink-0">
                                    <svg
                                        className="h-3 w-3 text-[#0E1116]"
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
                                </span>
                                <span>100 plus verified projects under your name</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WillHave;
