'use client';

import { useState } from 'react';
import { base64Encode, base64Decode } from '@/lib/crypto';

export default function Base64Tool() {
    const [mode, setMode] = useState<'encode' | 'decode'>('encode');
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');

    const handleProcess = () => {
        if (!input) {
            setOutput('');
            return;
        }

        if (mode === 'encode') {
            setOutput(base64Encode(input));
        } else {
            setOutput(base64Decode(input));
        }
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    return (
        <div className="card-cyber">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ fontSize: '24px' }}>📝</span>
                <h3
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'var(--neon-yellow)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    Base64
                </h3>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Encode and decode Base64 strings.
            </p>

            {/* Mode Toggle */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <button
                    onClick={() => setMode('encode')}
                    style={{
                        padding: '8px 20px',
                        fontSize: '12px',
                        background: mode === 'encode' ? 'var(--neon-yellow)' : 'transparent',
                        color: mode === 'encode' ? 'var(--bg-primary)' : 'var(--neon-yellow)',
                        border: '1px solid var(--neon-yellow)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                    }}
                >
                    ENCODE
                </button>
                <button
                    onClick={() => setMode('decode')}
                    style={{
                        padding: '8px 20px',
                        fontSize: '12px',
                        background: mode === 'decode' ? 'var(--neon-yellow)' : 'transparent',
                        color: mode === 'decode' ? 'var(--bg-primary)' : 'var(--neon-yellow)',
                        border: '1px solid var(--neon-yellow)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                    }}
                >
                    DECODE
                </button>
            </div>

            {/* Input */}
            <div style={{ marginBottom: '12px' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                    INPUT
                </label>
                <textarea
                    className="input-cyber"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Enter Base64 to decode...'}
                    rows={3}
                />
            </div>

            {/* Process Button */}
            <button
                onClick={handleProcess}
                style={{
                    width: '100%',
                    marginBottom: '16px',
                    padding: '12px',
                    background: 'var(--neon-yellow)',
                    color: 'var(--bg-primary)',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: '14px',
                }}
            >
                {mode === 'encode' ? '📤 ENCODE' : '📥 DECODE'}
            </button>

            {/* Output */}
            {output && (
                <div style={{ position: 'relative' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                        OUTPUT
                    </label>
                    <div
                        style={{
                            background: 'var(--bg-terminal)',
                            border: '1px solid var(--border-dark)',
                            borderRadius: '4px',
                            padding: '14px',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '12px',
                            color: output.includes('Error') ? 'var(--neon-red)' : 'var(--neon-yellow)',
                            wordBreak: 'break-all',
                        }}
                    >
                        {output}
                    </div>
                    <button
                        onClick={copyOutput}
                        style={{
                            position: 'absolute',
                            top: '28px',
                            right: '8px',
                            background: 'none',
                            border: 'none',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                        }}
                    >
                        📋
                    </button>
                </div>
            )}
        </div>
    );
}
