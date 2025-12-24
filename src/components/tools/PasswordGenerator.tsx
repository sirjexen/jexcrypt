'use client';

import { useState } from 'react';
import { generatePassword, calculatePasswordStrength } from '@/lib/crypto';

export default function PasswordGenerator() {
    const [password, setPassword] = useState('');
    const [length, setLength] = useState(16);
    const [options, setOptions] = useState({
        uppercase: true,
        lowercase: true,
        numbers: true,
        symbols: true,
    });
    const [strength, setStrength] = useState<{ score: number; label: string; color: string } | null>(null);

    const handleGenerate = () => {
        const newPassword = generatePassword(length, options);
        setPassword(newPassword);
        setStrength(calculatePasswordStrength(newPassword));
    };

    const copyPassword = () => {
        navigator.clipboard.writeText(password);
    };

    const toggleOption = (key: keyof typeof options) => {
        setOptions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="card-cyber">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ fontSize: '24px' }}>🔑</span>
                <h3
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'var(--neon-red)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    Password Generator
                </h3>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Generate cryptographically secure random passwords.
            </p>

            {/* Length Control */}
            <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                    PASSWORD LENGTH: <span style={{ color: 'var(--neon-red)' }}>{length}</span>
                </label>
                <input
                    type="range"
                    min="8"
                    max="64"
                    value={length}
                    onChange={(e) => setLength(parseInt(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--neon-red)' }}
                />
            </div>

            {/* Options */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginBottom: '16px' }}>
                {Object.entries(options).map(([key, value]) => (
                    <button
                        key={key}
                        onClick={() => toggleOption(key as keyof typeof options)}
                        style={{
                            padding: '10px',
                            fontSize: '11px',
                            background: value ? 'rgba(255, 0, 64, 0.2)' : 'transparent',
                            color: value ? 'var(--neon-red)' : 'var(--text-muted)',
                            border: `1px solid ${value ? 'var(--neon-red)' : 'var(--border-dark)'}`,
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontWeight: 500,
                            textTransform: 'uppercase',
                        }}
                    >
                        {value ? '✓ ' : ''}{key}
                    </button>
                ))}
            </div>

            {/* Generate Button */}
            <button
                onClick={handleGenerate}
                style={{
                    width: '100%',
                    marginBottom: '16px',
                    padding: '12px',
                    background: 'var(--neon-red)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: '14px',
                }}
            >
                🎲 GENERATE PASSWORD
            </button>

            {/* Generated Password */}
            {password && (
                <div style={{ position: 'relative' }}>
                    <div
                        style={{
                            background: 'var(--bg-terminal)',
                            border: '1px solid var(--border-dark)',
                            borderRadius: '4px',
                            padding: '16px',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '14px',
                            color: 'var(--text-primary)',
                            wordBreak: 'break-all',
                            marginBottom: '12px',
                        }}
                    >
                        {password}
                    </div>
                    <button
                        onClick={copyPassword}
                        style={{
                            position: 'absolute',
                            top: '12px',
                            right: '12px',
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            fontSize: '16px',
                        }}
                    >
                        📋
                    </button>

                    {/* Strength Indicator */}
                    {strength && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>STRENGTH</span>
                                <span style={{ fontSize: '11px', color: strength.color, fontWeight: 600 }}>{strength.label}</span>
                            </div>
                            <div
                                style={{
                                    height: '4px',
                                    background: 'var(--border-dark)',
                                    borderRadius: '2px',
                                    overflow: 'hidden',
                                }}
                            >
                                <div
                                    style={{
                                        height: '100%',
                                        width: `${(strength.score / 8) * 100}%`,
                                        background: strength.color,
                                        transition: 'width 0.3s ease',
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
