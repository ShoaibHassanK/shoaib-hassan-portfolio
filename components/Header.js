"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const isActive = (href) => pathname === href;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
            <div className={`container ${styles.nav}`}>
                <Link href="/" className={styles.logo}>
                    Shoaib Hassan
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.desktopNav}>
                    <div className={styles.navLinks}>
                        <Link href="/" className={`${styles.navLink} ${isActive("/") ? styles.active : ""}`}>Home</Link>
                        <Link href="/#ecommerce" className={styles.navLink}>Ecommerce</Link>
                        <Link href="/#lead-gen" className={styles.navLink}>Lead Gen</Link>
                        <Link href="/tracking" className={`${styles.navLink} ${isActive("/tracking") ? styles.active : ""}`}>Tracking</Link>
                        <Link href="/about" className={`${styles.navLink} ${isActive("/about") ? styles.active : ""}`}>About Me</Link>
                    </div>
                    <Link href="/book" className={styles.ctaButton}>
                        Let's Talk
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button className={styles.mobileMenuBtn} onClick={toggleMenu} aria-label="Toggle menu">
                    {isMenuOpen ? <X size={24} color="#0B1B3A" /> : <Menu size={24} color="#0B1B3A" />}
                </button>

            </div>
        {/* overlay lives outside the glass bar so position:fixed is relative to the screen */}
                <div className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`}>
                    <div className={styles.mobileNavLinks}>
                        <Link href="/" className={styles.mobileNavLink} onClick={toggleMenu}>Home</Link>
                        <Link href="/#ecommerce" className={styles.mobileNavLink} onClick={toggleMenu}>Ecommerce</Link>
                        <Link href="/#lead-gen" className={styles.mobileNavLink} onClick={toggleMenu}>Lead Gen</Link>
                        <Link href="/tracking" className={styles.mobileNavLink} onClick={toggleMenu}>Tracking</Link>
                        <Link href="/about" className={styles.mobileNavLink} onClick={toggleMenu}>About Me</Link>
                        <Link href="/book" className={styles.mobileCtaButton} onClick={toggleMenu}>
                            Let's Talk
                        </Link>
                    </div>
                </div>
        </header>
    );
}
