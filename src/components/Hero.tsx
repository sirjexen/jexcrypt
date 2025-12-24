'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
    const [typedText, setTypedText] = useState('');
    const fullText = '> Initializing JexCrypt encryption system...';

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setTypedText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 50);
        return () => clearInterval(timer);
    }, []);

    return (
        <section
            id="hero"
            style={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                padding: '120px 24px 80px',
                overflow: 'hidden',
            }}
        >
            {/* Grid background */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
            linear-gradient(rgba(0, 255, 65, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 65, 0.03) 1px, transparent 1px)
          `,
                    backgroundSize: '50px 50px',
                    pointerEvents: 'none',
                }}
            />

            {/* Radial glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '20%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '800px',
                    height: '800px',
                    background: 'radial-gradient(circle, rgba(0, 255, 65, 0.08) 0%, transparent 60%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Content */}
            <div
                style={{
                    maxWidth: '900px',
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                {/* Terminal window */}
                <div className="terminal-window" style={{ marginBottom: '40px', textAlign: 'left' }}>
                    <div className="terminal-header">
                        <span className="terminal-dot red"></span>
                        <span className="terminal-dot yellow"></span>
                        <span className="terminal-dot green"></span>
                        <span style={{ marginLeft: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                            jexcrypt@terminal:~
                        </span>
                    </div>
                    <div className="terminal-body">
                        <div style={{ color: 'var(--neon-green)', marginBottom: '8px' }}>
                            {typedText}
                            <span className="terminal-cursor"></span>
                        </div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
                            [OK] Encryption modules loaded<br />
                            [OK] Hash algorithms ready<br />
                            [OK] Security protocols active<br />
                            <span style={{ color: 'var(--neon-green)' }}>[READY] System operational</span>
                        </div>
                    </div>
                </div>

                {/* Title */}
                <h1
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: 'clamp(36px, 7vw, 64px)',
                        fontWeight: 900,
                        lineHeight: 1.1,
                        marginBottom: '20px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    <span style={{ color: 'var(--neon-green)' }}>Jex</span>
                    <span style={{ color: 'var(--text-primary)' }}>Crypt</span>
                </h1>

                <p
                    style={{
                        fontSize: '18px',
                        color: 'var(--text-secondary)',
                        marginBottom: '16px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                    }}
                >
                    Interactive Encryption Laboratory
                </p>

                <p
                    style={{
                        fontSize: '15px',
                        color: 'var(--text-muted)',
                        marginBottom: '40px',
                        maxWidth: '600px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                    }}
                >
                    A secure communication platform featuring custom encryption algorithms,
                    hash generators, and cryptography tools. Built by <span style={{ color: 'var(--neon-green)' }}>Jexen</span>.
                </p>

                {/* CTAs */}
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="#tools" className="btn-cyber-filled">
                        🔓 Start Encrypting
                    </a>
                    <a href="#algorithm" className="btn-cyber">
                        📖 View Algorithm
                    </a>
                </div>

                {/* Stats */}
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '48px',
                        marginTop: '60px',
                        flexWrap: 'wrap',
                    }}
                >
                    {[
                        { value: '256', label: 'BIT ENCRYPTION' },
                        { value: '5+', label: 'TOOLS AVAILABLE' },
                        { value: '∞', label: 'COMBINATIONS' },
                    ].map((stat, i) => (
                        <div key={i} style={{ textAlign: 'center' }}>
                            <div
                                style={{
                                    fontFamily: "'Orbitron', sans-serif",
                                    fontSize: '32px',
                                    fontWeight: 700,
                                    color: 'var(--neon-green)',
                                    marginBottom: '4px',
                                }}
                            >
                                {stat.value}
                            </div>
                            <div
                                style={{
                                    fontSize: '11px',
                                    color: 'var(--text-muted)',
                                    letterSpacing: '0.15em',
                                }}
                            >
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
