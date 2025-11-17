'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            setScrolled(isScrolled);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        const element = document.querySelector(targetId);
        if (element) {
            const headerOffset = 72; // Height of sticky header
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <header
            className={`sticky top-0 w-full h-[72px] z-[1000] flex items-center justify-between px-[120px] max-w-[1440px] mx-auto transition-all duration-300 ${scrolled
                ? 'bg-[#0e1116]/95 backdrop-blur-sm after:opacity-100'
                : 'bg-transparent after:opacity-0'
                } after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-[#1d2330] after:to-transparent after:transition-opacity after:duration-300`}
            id="globalHeader"
        >
            <Link
                href="#"
                onClick={(e) => {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:opacity-90 transition-opacity"
            >
                <Image
                    src="/logo.png"
                    alt="EmbeddedExpertIO"
                    width={180}
                    height={50}
                    className="h-auto"
                    priority
                />
            </Link>
            <nav className="flex items-center gap-8">
                <Link
                    href="#"
                    onClick={(e) => handleSmoothScroll(e, '#banner')}
                    className="text-base text-[#e6e9ef] no-underline relative hover:opacity-90 transition-opacity after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-[#e6e9ef] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
                >
                    Overview
                </Link>
                <Link
                    href="#EightCommands"
                    onClick={(e) => handleSmoothScroll(e, '#EightCommands')}
                    className="text-base text-[#e6e9ef] no-underline relative hover:opacity-90 transition-opacity after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-[#e6e9ef] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
                >
                    Eight Commands
                </Link>
                <Link
                    href="#outcomes"
                    onClick={(e) => handleSmoothScroll(e, '#outcomes')}
                    className="text-base text-[#e6e9ef] no-underline relative hover:opacity-90 transition-opacity after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-[#e6e9ef] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
                >
                    Outcomes
                </Link>
                <Link
                    href="#proof"
                    onClick={(e) => handleSmoothScroll(e, '#proof')}
                    className="text-base text-[#e6e9ef] no-underline relative hover:opacity-90 transition-opacity after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-[#e6e9ef] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
                >
                    Proof
                </Link>
                <Link
                    href="#faq"
                    onClick={(e) => handleSmoothScroll(e, '#faq')}
                    className="text-base text-[#e6e9ef] no-underline relative hover:opacity-90 transition-opacity after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-[#e6e9ef] after:transition-all after:duration-200 hover:after:w-full cursor-pointer"
                >
                    FAQ
                </Link>
                <Link
                    href="#enroll"
                    onClick={(e) => handleSmoothScroll(e, '#enroll')}
                    className="text-base font-semibold text-[#e6e9ef] bg-transparent border border-[#1d2330] px-5 py-2 rounded-[20px] no-underline transition-all duration-200 hover:bg-[#121620] hover:border-[#49a8ff] hover:brightness-[1.02] hover:-translate-y-px focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-offset-2 focus:ring-offset-[#0e1116] cursor-pointer"
                >
                    Enroll
                </Link>
            </nav>
        </header>
    );
};

export default Navbar;
