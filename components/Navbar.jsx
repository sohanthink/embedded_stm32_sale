'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            setScrolled(isScrolled);
            setMobileMenuOpen(false); // Close mobile menu on scroll
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Prevent body scroll when mobile menu is open
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const handleSmoothScroll = (e, targetId) => {
        e.preventDefault();
        setMobileMenuOpen(false); // Close mobile menu when link is clicked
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
        <>
            <header
                className={`sticky top-0 h-[72px] z-1000 flex items-center justify-between px-4 sm:px-8 md:px-[120px] w-[85%] mx-auto transition-all duration-300 ${scrolled
                    ? 'bg-[#0e1116]/95 backdrop-blur-sm after:opacity-100'
                    : 'bg-transparent after:opacity-0'
                    } after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-linear-to-r after:from-transparent after:via-[#1d2330] after:to-transparent after:transition-opacity after:duration-300`}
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
                        className="h-auto w-[140px] sm:w-[160px] md:w-[180px]"
                        priority
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8">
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

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="lg:hidden flex flex-col items-center justify-center w-10 h-10 gap-1.5 focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-offset-2 focus:ring-offset-[#0e1116] rounded-lg transition-all"
                    aria-label="Toggle mobile menu"
                    aria-expanded={mobileMenuOpen}
                >
                    <span
                        className={`block w-6 h-0.5 bg-[#e6e9ef] transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                            }`}
                    />
                    <span
                        className={`block w-6 h-0.5 bg-[#e6e9ef] transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                            }`}
                    />
                    <span
                        className={`block w-6 h-0.5 bg-[#e6e9ef] transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                            }`}
                    />
                </button>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`lg:hidden fixed inset-0 top-[72px] z-999 bg-[#0e1116]/98 backdrop-blur-sm transition-all duration-300 ${mobileMenuOpen
                    ? 'opacity-100 visible'
                    : 'opacity-0 invisible'
                    }`}
                onClick={() => setMobileMenuOpen(false)}
            >
                <nav
                    className={`absolute top-0 left-0 right-0 bg-[#121620] border-t border-[#1d2330] transition-transform duration-300 ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
                        }`}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="flex flex-col px-4 py-6 gap-1">
                        <Link
                            href="#"
                            onClick={(e) => handleSmoothScroll(e, '#banner')}
                            className="text-lg text-[#e6e9ef] no-underline py-3 px-4 rounded-lg transition-all hover:bg-[#0e1116] hover:text-[#49a8ff] focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-inset"
                        >
                            Overview
                        </Link>
                        <Link
                            href="#EightCommands"
                            onClick={(e) => handleSmoothScroll(e, '#EightCommands')}
                            className="text-lg text-[#e6e9ef] no-underline py-3 px-4 rounded-lg transition-all hover:bg-[#0e1116] hover:text-[#49a8ff] focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-inset"
                        >
                            Eight Commands
                        </Link>
                        <Link
                            href="#outcomes"
                            onClick={(e) => handleSmoothScroll(e, '#outcomes')}
                            className="text-lg text-[#e6e9ef] no-underline py-3 px-4 rounded-lg transition-all hover:bg-[#0e1116] hover:text-[#49a8ff] focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-inset"
                        >
                            Outcomes
                        </Link>
                        <Link
                            href="#proof"
                            onClick={(e) => handleSmoothScroll(e, '#proof')}
                            className="text-lg text-[#e6e9ef] no-underline py-3 px-4 rounded-lg transition-all hover:bg-[#0e1116] hover:text-[#49a8ff] focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-inset"
                        >
                            Proof
                        </Link>
                        <Link
                            href="#faq"
                            onClick={(e) => handleSmoothScroll(e, '#faq')}
                            className="text-lg text-[#e6e9ef] no-underline py-3 px-4 rounded-lg transition-all hover:bg-[#0e1116] hover:text-[#49a8ff] focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-inset"
                        >
                            FAQ
                        </Link>
                        <Link
                            href="#enroll"
                            onClick={(e) => handleSmoothScroll(e, '#enroll')}
                            className="text-lg font-semibold text-[#0e1116] bg-[#22c55e] border-0 py-3 px-4 rounded-[20px] no-underline transition-all hover:bg-[#20b855] hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#49a8ff] focus:ring-offset-2 focus:ring-offset-[#121620] mt-2 text-center"
                        >
                            Enroll
                        </Link>
                    </div>
                </nav>
            </div>
        </>
    );
};

export default Navbar;
