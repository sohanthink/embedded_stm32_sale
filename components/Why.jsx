'use client';

import React from 'react';

const Why = () => {
    return (
        <section className="relative w-full min-h-[600px] sm:min-h-[650px] md:min-h-[700px] max-h-[820px] bg-[#121620] overflow-hidden">
            {/* Bottom fade gradient to Section 3 */}
            <div
                className="absolute bottom-0 left-0 right-0 h-[60px] sm:h-[80px] md:h-[100px] pointer-events-none z-0"
                style={{
                    background: 'linear-gradient(to bottom, transparent, #151A25)'
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-8 sm:py-12 md:py-16 lg:py-[88px] h-full">
                <div className="w-full mx-auto">
                    <div className="flex flex-col">
                        {/* H2 Heading */}
                        <div className="flex items-center gap-2 mb-3 sm:mb-4">
                            <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-bold leading-[1.2] tracking-[-0.25px] text-[#e6e9ef] m-0">
                                Why this exists
                            </h2>
                            {/* Info icon on hover - subtle affordance */}
                            <div className="group relative">
                                <svg
                                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#49a8ff] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.2" />
                                    <path
                                        d="M12 16V12M12 8H12.01"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </div>
                        </div>

                        {/* Paragraph */}
                        <p className="text-[16px] sm:text-[17px] md:text-[18px] font-medium leading-[1.65] text-[#b8c0cc] mb-6 sm:mb-8 md:mb-10 max-w-full md:max-w-[900px]">
                            If you can make things work but delivery still depends on luck, it is a system problem. This discipline replaces guesswork with one dependable way to build, schedule, start, update, and prove behavior.
                        </p>

                        {/* Two-card contrast row */}
                        <div className="grid grid-cols-12 gap-4 sm:gap-6">
                            {/* Left Card - Before */}
                            <div className="col-span-12 md:col-span-6 bg-[#141924] rounded-xl p-4 sm:p-5 md:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] min-h-[380px] sm:min-h-[400px] md:min-h-[420px] max-h-none md:max-h-[460px] flex flex-col">
                                {/* Title row with status chip */}
                                <div className="flex items-center justify-between mb-3 sm:mb-2">
                                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-semibold leading-[1.35] text-[#e6e9ef] m-0">
                                        Random tutorials
                                    </h3>
                                    <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-[#2A1010] border border-[#391616] text-[#F97373]">
                                        fragile
                                    </span>
                                </div>

                                {/* Terminal mock */}
                                <div className="w-full sm:w-[90%] h-[80px] sm:h-[90px] bg-[#10141C] rounded-lg p-2 sm:p-3 mb-3 sm:mb-4">
                                    <div className="text-[12px] sm:text-[13px] text-[#b8c0cc] mb-2">build log</div>
                                    <div className="space-y-1">
                                        <div className="text-xs sm:text-sm text-[#b8c0cc]">compiling…</div>
                                        <div className="text-xs sm:text-sm text-[#b8c0cc]">linking…</div>
                                        <div className="text-xs sm:text-sm text-[#F97373] flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-[#F97373]"></span>
                                            build failed
                                        </div>
                                    </div>
                                </div>

                                {/* Two side-by-side mini tiles */}
                                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                                    {/* Fuzzy timing graph */}
                                    <div className="bg-[#10141C] rounded-lg p-2 sm:p-3 h-[80px] sm:h-[90px] relative">
                                        <svg className="w-full h-full" viewBox="0 0 100 60" preserveAspectRatio="none">
                                            {/* Axes */}
                                            <line x1="5" y1="5" x2="5" y2="55" stroke="#1D2330" strokeWidth="0.5" opacity="0.6" />
                                            <line x1="5" y1="55" x2="95" y2="55" stroke="#1D2330" strokeWidth="0.5" opacity="0.6" />
                                            {/* Shaky line */}
                                            <polyline
                                                points="10,45 20,30 30,40 40,20 50,35 60,25 70,30 80,15 90,20"
                                                fill="none"
                                                stroke="#B8C0CC"
                                                strokeWidth="1.5"
                                                opacity="0.4"
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute bottom-1 right-2 text-[10px] sm:text-[12px] text-[#b8c0cc]">missed budgets</div>
                                    </div>

                                    {/* Update risk bubble */}
                                    <div className="bg-[#10141C] rounded-xl p-2 sm:p-3 h-[80px] sm:h-[90px] flex items-center justify-center">
                                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#b8c0cc]">
                                            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-[#F59E0B]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <span className="text-[10px] sm:text-sm">rollback tonight?</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Closing line */}
                                <p className="text-sm sm:text-base text-[#b8c0cc] mt-auto">
                                    Deadlines slip. Builds differ. Updates create risk.
                                </p>
                            </div>

                            {/* Right Card - After */}
                            <div className="col-span-12 md:col-span-6 bg-[#141924] rounded-xl p-4 sm:p-5 md:p-6 shadow-[0_8px_24px_rgba(0,0,0,0.08)] min-h-[380px] sm:min-h-[400px] md:min-h-[420px] max-h-none md:max-h-[460px] flex flex-col group">
                                {/* Title row with status chip */}
                                <div className="flex items-center justify-between mb-3 sm:mb-2">
                                    <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-semibold leading-[1.35] text-[#e6e9ef] m-0 group-hover:border-b-2 group-hover:border-[#49a8ff] transition-all">
                                        One discipline
                                    </h3>
                                    <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-[#0E1F17] border border-[#123728] text-[#31D0AA]">
                                        predictable
                                    </span>
                                </div>

                                {/* Terminal mock */}
                                <div className="w-full sm:w-[90%] h-[80px] sm:h-[90px] bg-[#10141C] rounded-lg p-2 sm:p-3 mb-3 sm:mb-4">
                                    <div className="text-[12px] sm:text-[13px] text-[#b8c0cc] mb-2">build log</div>
                                    <div className="space-y-1">
                                        <div className="text-xs sm:text-sm text-[#b8c0cc]">compiling…</div>
                                        <div className="text-xs sm:text-sm text-[#b8c0cc]">linking…</div>
                                        <div className="text-xs sm:text-sm text-[#31D0AA] flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-[#31D0AA]"></span>
                                            build success
                                        </div>
                                    </div>
                                    <div className="text-right text-[10px] sm:text-[12px] text-[#b8c0cc] mt-2">one Make target, same result</div>
                                </div>

                                {/* Two side-by-side mini tiles */}
                                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                                    {/* Crisp RTOS timeline */}
                                    <div className="bg-[#10141C] rounded-lg p-2 sm:p-3 h-[80px] sm:h-[90px] relative">
                                        <svg className="w-full h-full" viewBox="0 0 100 60" preserveAspectRatio="none">
                                            {/* Clean horizontal bars */}
                                            <rect x="10" y="10" width="25" height="8" fill="#31D0AA" opacity="0.6" rx="2" />
                                            <text x="12" y="16" fontSize="6" fill="#E6E9EF">T1</text>
                                            <rect x="10" y="22" width="30" height="8" fill="#31D0AA" opacity="0.6" rx="2" />
                                            <text x="12" y="28" fontSize="6" fill="#E6E9EF">T2</text>
                                            <rect x="10" y="34" width="20" height="8" fill="#31D0AA" opacity="0.6" rx="2" />
                                            <text x="12" y="40" fontSize="6" fill="#E6E9EF">T3</text>
                                            {/* Aligned ticks */}
                                            <line x1="45" y1="5" x2="45" y2="50" stroke="#1D2330" strokeWidth="0.5" opacity="0.3" strokeDasharray="2,2" />
                                            <line x1="65" y1="5" x2="65" y2="50" stroke="#1D2330" strokeWidth="0.5" opacity="0.3" strokeDasharray="2,2" />
                                        </svg>
                                        <div className="absolute bottom-1 right-2 text-[10px] sm:text-[12px] text-[#b8c0cc]">budgets met</div>
                                    </div>

                                    {/* Update report */}
                                    <div className="bg-[#10141C] rounded-lg p-2 sm:p-3 h-[80px] sm:h-[90px] flex flex-col justify-center space-y-1.5 sm:space-y-2">
                                        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-[#b8c0cc]">
                                            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#31D0AA] shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <span>multi slot startup dry run passed</span>
                                        </div>
                                        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-[#b8c0cc]">
                                            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#31D0AA] shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                            <span>ota delivery test ok</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Closing line */}
                                <p className="text-sm sm:text-base text-[#b8c0cc] mt-auto">
                                    One way to build, schedule, start, update, and prove.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Why;
