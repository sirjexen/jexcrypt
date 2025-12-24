'use client';

import { useState } from 'react';
import { caesarEncrypt, caesarDecrypt } from '@/lib/crypto';

export default function CaesarCipher() {
    const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
    const [input, setInput] = useState('');
    const [shift, setShift] = useState(3);
    const [output, setOutput] = useState('');

    const handleProcess = () => {
        if (!input) {
            setOutput('');
            return;
        }

        if (mode === 'encrypt') {
            setOutput(caesarEncrypt(input, shift));
        } else {
            setOutput(caesarDecrypt(input, shift));
        }
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    return (
        <div className="card-cyber">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ fontSize: '24px' }}>🔄</span>
                <h3
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'var(--neon-purple)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    Caesar Cipher
                </h3>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Classic shift cipher — shift each letter by a fixed amount.
            </p>

            {/* Mode Toggle */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <button
                    onClick={() => setMode('encrypt')}
                    style={{
                        padding: '8px 20px',
                        fontSize: '12px',
                        background: mode === 'encrypt' ? 'var(--neon-purple)' : 'transparent',
                        color: mode === 'encrypt' ? 'var(--bg-primary)' : 'var(--neon-purple)',
                        border: '1px solid var(--neon-purple)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                    }}
                >
                    ENCRYPT
                </button>
                <button
                    onClick={() => setMode('decrypt')}
                    style={{
                        padding: '8px 20px',
                        fontSize: '12px',
                        background: mode === 'decrypt' ? 'var(--neon-purple)' : 'transparent',
                        color: mode === 'decrypt' ? 'var(--bg-primary)' : 'var(--neon-purple)',
                        border: '1px solid var(--neon-purple)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontFamily: "'JetBrains Mono', monospace",
                        fontWeight: 600,
                    }}
                >
                    DECRYPT
                </button>
            </div>

            {/* Input */}
            <div style={{ marginBottom: '12px' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                    INPUT TEXT
                </label>
                <textarea
                    className="input-cyber"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter text..."
                    rows={3}
                />
            </div>

            {/* Shift Control */}
            <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                    SHIFT AMOUNT: <span style={{ color: 'var(--neon-purple)' }}>{shift}</span>
                </label>
                <input
                    type="range"
                    min="1"
                    max="25"
                    value={shift}
                    onChange={(e) => setShift(parseInt(e.target.value))}
                    style={{ width: '100%', accentColor: 'var(--neon-purple)' }}
                />
            </div>

            {/* Process Button */}
            <button
                onClick={handleProcess}
                style={{
                    width: '100%',
                    marginBottom: '16px',
                    padding: '12px',
                    background: 'var(--neon-purple)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontWeight: 700,
                    fontSize: '14px',
                }}
            >
                {mode === 'encrypt' ? '🔒 SHIFT ENCRYPT' : '🔓 SHIFT DECRYPT'}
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
                            color: 'var(--neon-purple)',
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
