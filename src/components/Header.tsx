'use client';

import { useState, useEffect } from 'react';

const navLinks = [
    { name: 'Tools', href: '#tools' },
    { name: 'Algorithm', href: '#algorithm' },
    { name: 'About', href: '#about' },
];

export default function Header() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                padding: '16px 24px',
                background: scrolled ? 'rgba(5, 5, 5, 0.95)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                borderBottom: scrolled ? '1px solid var(--border-dark)' : 'none',
                transition: 'all 0.3s ease',
            }}
        >
            <nav
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* Logo */}
                <a
                    href="#"
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '22px',
                        fontWeight: 700,
                        textDecoration: 'none',
                        color: 'var(--neon-green)',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    }}
                >
                    <span style={{ fontSize: '24px' }}>🔐</span>
                    <span className="glitch" data-text="JEXCRYPT">JEXCRYPT</span>
                </a>

                {/* Navigation */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{
                                fontFamily: "'JetBrains Mono', monospace",
                                fontSize: '13px',
                                fontWeight: 500,
                                color: 'var(--text-secondary)',
                                textDecoration: 'none',
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em',
                                transition: 'color 0.2s ease',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--neon-green)')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </nav>
        </header>
    );
}
