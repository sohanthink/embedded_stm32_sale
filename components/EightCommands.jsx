'use client';

import React from 'react';

const commands = [
    {
        key: 'hardware',
        title: 'Hardware Interface Command',
        result: 'Stop explaining symptoms, start explaining causes.',
        hovered: true,
        focused: false,
    },
    {
        key: 'throughput',
        title: 'Peripheral Throughput Command',
        result: 'Throughput without drama so schedules stop slipping.',
        hovered: false,
        focused: false,
    },
    {
        key: 'toolchain',
        title: 'Toolchain and Linker Command',
        result: 'One Make target, same ELF, same map, same result.',
        hovered: false,
        focused: false,
    },
    {
        key: 'rtos',
        title: 'Real-Time Scheduling Command',
        result: 'Timing you can show, budgets you can defend.',
        hovered: true,
        focused: false,
    },
    {
        key: 'diagnostics',
        title: 'Diagnostics and Fault Command',
        result: 'Issues close without escalation.',
        hovered: false,
        focused: false,
    },
    {
        key: 'startup',
        title: 'Secure Startup and Image Command',
        result: 'Startup is controlled, not improvised.',
        hovered: false,
        focused: false,
    },
    {
        key: 'ota',
        title: 'OTA Field Command',
        result: 'Updates become routine, not a risk event.',
        hovered: false,
        focused: false,
    },
    {
        key: 'systems',
        title: 'Systems Integration Command',
        result: 'One practice you reuse on every product.',
        hovered: false,
        focused: false,
    },
];

const renderIcon = (key, hovered) => {
    const accentDotClass = hovered ? 'fill-[#49A8FF]' : 'fill-[#49A8FF] opacity-60';
    const strokeColor = '#B8C0CC';

    switch (key) {
        case 'hardware':
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect x="7" y="7" width="14" height="14" rx="2" stroke={strokeColor} strokeWidth="1.4" />
                    <rect x="10" y="10" width="3" height="3" stroke={strokeColor} strokeWidth="1.1" />
                    <rect x="15" y="10" width="3" height="3" stroke={strokeColor} strokeWidth="1.1" />
                    <rect x="10" y="15" width="3" height="3" stroke={strokeColor} strokeWidth="1.1" />
                    <rect x="15" y="15" width="3" height="3" stroke={strokeColor} strokeWidth="1.1" />
                    <circle className={accentDotClass} cx="9" cy="6" r="1.5" />
                    <circle className={accentDotClass} cx="19" cy="21" r="1.5" />
                </svg>
            );
        case 'throughput':
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M6 10H18" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M6 18H18" stroke={strokeColor} strokeWidth="1.6" strokeLinecap="round" />
                    <path
                        d="M18 7L22 10L18 13"
                        stroke={strokeColor}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M18 15L22 18L18 21"
                        stroke={strokeColor}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle className={accentDotClass} cx="8" cy="9" r="1.5" />
                    <circle className={accentDotClass} cx="10" cy="19" r="1.5" />
                </svg>
            );
        case 'toolchain':
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="10" cy="14" r="3" stroke={strokeColor} strokeWidth="1.4" />
                    <path
                        d="M10 8V9.5M10 18.5V20M6.5 10.5L7.6 11.4M12.4 16.6L13.5 17.5M6.5 17.5L7.6 16.6M12.4 11.4L13.5 10.5"
                        stroke={strokeColor}
                        strokeWidth="1.2"
                        strokeLinecap="round"
                    />
                    <rect
                        x="15"
                        y="8"
                        width="7"
                        height="10"
                        rx="1.5"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                    />
                    <path d="M17 11H20" stroke={strokeColor} strokeWidth="1.3" strokeLinecap="round" />
                    <path d="M17 14H20" stroke={strokeColor} strokeWidth="1.3" strokeLinecap="round" />
                    <circle className={accentDotClass} cx="18" cy="9" r="1.5" />
                    <circle className={accentDotClass} cx="18" cy="17" r="1.5" />
                </svg>
            );
        case 'rtos':
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="10" cy="11" r="4" stroke={strokeColor} strokeWidth="1.4" />
                    <path
                        d="M10 9V11.5L12 12.5"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                    />
                    <rect x="15" y="8" width="7" height="3" rx="1.2" stroke={strokeColor} strokeWidth="1.2" />
                    <rect x="15" y="13" width="6" height="3" rx="1.2" stroke={strokeColor} strokeWidth="1.2" />
                    <rect x="15" y="18" width="4" height="3" rx="1.2" stroke={strokeColor} strokeWidth="1.2" />
                    <circle className={accentDotClass} cx="8" cy="8.5" r="1.5" />
                    <circle className={accentDotClass} cx="19" cy="19" r="1.5" />
                </svg>
            );
        case 'diagnostics':
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect
                        x="5"
                        y="7"
                        width="18"
                        height="14"
                        rx="1.5"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                    />
                    <polyline
                        points="6,15 9,13 11,17 14,11 17,16 20,12 22,14"
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle className={accentDotClass} cx="8" cy="9" r="1.5" />
                    <circle className={accentDotClass} cx="20" cy="17" r="1.5" />
                </svg>
            );
        case 'startup':
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="10" cy="12" r="3" stroke={strokeColor} strokeWidth="1.3" />
                    <path
                        d="M13 12H20L19 13.5"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M18 7L21 10L18 13"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle className={accentDotClass} cx="8" cy="10" r="1.5" />
                    <circle className={accentDotClass} cx="19" cy="9" r="1.5" />
                </svg>
            );
        case 'ota':
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M9 18C6.8 18 5 16.2 5 14C5 11.9 6.5 10.2 8.6 10.1C9 8.1 10.8 6.7 12.9 6.7C15.2 6.7 17.1 8.3 17.4 10.5C19.3 10.7 20.8 12.3 20.8 14.3C20.8 16.5 19 18.3 16.8 18.3H9Z"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path d="M13.5 11V15" stroke={strokeColor} strokeWidth="1.3" strokeLinecap="round" />
                    <path
                        d="M12 14L13.5 15.5L15 14"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M10 20L11.5 21.5L14 19"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle className={accentDotClass} cx="9" cy="9" r="1.5" />
                    <circle className={accentDotClass} cx="18" cy="16" r="1.5" />
                </svg>
            );
        case 'systems':
        default:
            return (
                <svg
                    className="w-7 h-7 text-[#B8C0CC]"
                    viewBox="0 0 28 28"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M8 9H12V13H10.5C9.67 13 9 13.67 9 14.5C9 15.33 9.67 16 10.5 16H12V20H8C7.45 20 7 19.55 7 19V10C7 9.45 7.45 9 8 9Z"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M20 9H16V13H17.5C18.33 13 19 13.67 19 14.5C19 15.33 18.33 16 17.5 16H16V20H20C20.55 20 21 19.55 21 19V10C21 9.45 20.55 9 20 9Z"
                        stroke={strokeColor}
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle className={accentDotClass} cx="9" cy="9" r="1.5" />
                    <circle className={accentDotClass} cx="19" cy="20" r="1.5" />
                </svg>
            );
    }
};

const EightCommands = () => {
    return (
        <section id='EightCommands' className="relative w-full bg-[#10141C] overflow-hidden">
            {/* Bottom fade into Section 5 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[80px] sm:h-[100px] md:h-[120px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #0E1116)',
                }}
            >
            </div>

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-8 md:px-12 lg:px-[120px] py-12 sm:py-16 md:py-[96px]">
                <div className="w-full mx-auto flex flex-col items-center">
                    {/* Heading */}
                    <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#E6E9EF] text-center">
                        The Eight Commands of Professional Embedded Control
                    </h2>

                    {/* Lead line */}
                    <p className="mt-4 text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#B8C0CC] max-w-full md:max-w-[900px] text-center px-1">
                        Each Command installs a specific control in your practice. Together they remove fragility from
                        STM32 delivery.
                    </p>

                    {/* Cards grid */}
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 w-full">
                        {commands.map((cmd, index) => {
                            const cardInner = (
                                <div
                                    key={cmd.key}
                                    className={`relative bg-[#141924] rounded-xl p-4 sm:p-5 md:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] ${cmd.hovered ? 'border-[#49A8FF]/70 shadow-[0_10px_28px_rgba(0,0,0,0.12)]' : 'border-transparent'
                                        } flex flex-col min-h-[220px] sm:min-h-[240px]`}
                                >

                                    {/* Top row: icon + title */}
                                    <div className="flex items-start gap-2 mb-3">
                                        {renderIcon(cmd.key, cmd.hovered)}
                                        <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-semibold leading-[1.35] text-[#E6E9EF]">
                                            {cmd.title}
                                        </h3>
                                    </div>

                                    {/* Result line */}
                                    <p className="text-[14px] sm:text-[15px] md:text-[16px] font-medium leading-[1.6] text-[#B8C0CC] mb-4">
                                        {cmd.result}
                                    </p>

                                    {/* Divider */}
                                    <div className="h-px bg-[#1D2330]/60 mb-3" />

                                    {/* Footer label */}
                                    <div className="text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-[#B8C0CC]">Command Block</div>
                                </div>
                            );

                            if (cmd.focused) {
                                return (
                                    <div key={cmd.key} className="relative flex flex-col items-start">
                                        <div className="ring-2 ring-[#49A8FF] ring-offset-4 ring-offset-[#10141C] rounded-[16px]">
                                            {cardInner}
                                        </div>
                                    </div>
                                );
                            }

                            return cardInner;
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EightCommands;
