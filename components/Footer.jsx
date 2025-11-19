'use client';

import React from 'react';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="relative w-full bg-[#0E1116] overflow-hidden">
            {/* Subtle diagonal grain texture */}
            <div
                className="absolute inset-0 pointer-events-none z-0 opacity-[0.04]"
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

            {/* Content container */}
            <div className="relative z-10 w-[85%] mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-10 sm:py-[72px]">
                <div className="w-full mx-auto">
                    {/* Top divider line */}
                    <div className="w-full h-px bg-[#1D2330]/60 mb-6" />

                    {/* Upper content row */}
                    <div className="grid grid-cols-12 gap-6 pb-6">
                        {/* Column A - Brand and mission */}
                        <div className="col-span-12 md:col-span-5">
                            {/* Wordmark */}
                            <div className="text-[16px] sm:text-[18px] font-semibold text-[#E6E9EF] mb-3">
                                EmbeddedExpertIO
                            </div>

                            {/* Mission sentence */}
                            <p className="text-[14px] sm:text-[15px] font-medium text-[#B8C0CC] max-w-[420px]">
                                Professional training for engineers who deliver dependable embedded systems.
                            </p>
                        </div>

                        {/* Column B - Quick navigation */}
                        <div className="col-span-12 sm:col-span-6 md:col-span-4">
                            <h3 className="text-[15px] sm:text-[16px] font-semibold tracking-[0.2px] text-[#E6E9EF] mb-4">
                                Navigate
                            </h3>

                            <div className="space-y-3">
                                <Link
                                    href="#"
                                    className="block text-[14px] sm:text-[15px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors"
                                >
                                    Overview
                                </Link>
                                <Link
                                    href="#EightCommands"
                                    className="block text-[14px] sm:text-[15px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors"
                                >
                                    Eight Commands
                                </Link>
                                <Link
                                    href="#outcomes"
                                    className="block text-[14px] sm:text-[15px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors"
                                >
                                    Outcomes
                                </Link>
                                <Link
                                    href="#proof"
                                    className="block text-[14px] sm:text-[15px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors"
                                >
                                    Proof
                                </Link>
                            </div>
                        </div>

                        {/* Column C - Contact and compliance */}
                        <div className="col-span-12 sm:col-span-6 md:col-span-3">
                            <h3 className="text-[15px] sm:text-[16px] font-semibold tracking-[0.2px] text-[#E6E9EF] mb-4">
                                Contact
                            </h3>

                            {/* Contact lines */}
                            <div className="space-y-2 mb-4">
                                <a
                                    href="mailto:support@embeddedexpert.io"
                                    className="block text-[14px] sm:text-[15px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors"
                                >
                                    Email: support@embeddedexpert.io
                                </a>
                                <p className="text-[14px] sm:text-[15px] font-medium text-[#B8C0CC]">
                                    Business hours: Mon to Fri 9 to 6 UK time
                                </p>
                            </div>

                            {/* Compliance note */}
                            <p className="text-[12px] sm:text-[13px] font-medium text-[#B8C0CC] max-w-[320px]">
                                All metrics shown are platform neutral and aggregated as of Nov 2025.
                            </p>
                        </div>
                    </div>

                    {/* Divider line */}
                    <div className="w-full h-px bg-[#1D2330] my-4" />

                    {/* Lower legal bar */}
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 pt-2">
                        {/* Left side - Copyright */}
                        <div className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC]">
                            © 2025 EmbeddedExpertIO. All rights reserved.
                        </div>

                        {/* Right side - Utility links */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                            <Link
                                href="https://embeddedexpert.io/terms-and-conditions"
                                className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors px-2 sm:px-3"
                            >
                                Terms
                            </Link>
                            <div className="hidden sm:block w-px h-4 bg-[#1D2330]/60" />
                            <Link
                                href="https://embeddedexpert.io/privacy&policy"
                                className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors px-2 sm:px-3"
                            >
                                Privacy
                            </Link>
                            <div className="hidden sm:block w-px h-4 bg-[#1D2330]/60" />
                            <Link
                                href="https://embeddedexpert.io/#contact"
                                className="text-[13px] sm:text-[14px] font-medium text-[#B8C0CC] hover:text-[#E6E9EF] hover:underline transition-colors px-2 sm:px-3"
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
