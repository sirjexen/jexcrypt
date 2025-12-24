'use client';

import { useState } from 'react';
import { jexcryptEncrypt, jexcryptDecrypt } from '@/lib/crypto';

export default function JexCryptTool() {
    const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
    const [input, setInput] = useState('');
    const [key, setKey] = useState('');
    const [rounds, setRounds] = useState(5);
    const [output, setOutput] = useState('');

    const handleProcess = () => {
        if (!input || !key) {
            setOutput('[ERROR] Input and key are required');
            return;
        }

        if (mode === 'encrypt') {
            setOutput(jexcryptEncrypt(input, key, rounds));
        } else {
            setOutput(jexcryptDecrypt(input, key));
        }
    };

    const copyOutput = () => {
        navigator.clipboard.writeText(output);
    };

    return (
        <div className="card-cyber">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ fontSize: '24px' }}>🔐</span>
                <h3
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'var(--neon-green)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    JexCrypt Algorithm
                </h3>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Custom multi-layer encryption with S-Box substitution, XOR, and block transposition.
            </p>

            {/* Mode Toggle */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <button
                    onClick={() => setMode('encrypt')}
                    className={mode === 'encrypt' ? 'btn-cyber-filled' : 'btn-cyber'}
                    style={{ padding: '8px 20px', fontSize: '12px' }}
                >
                    ENCRYPT
                </button>
                <button
                    onClick={() => setMode('decrypt')}
                    className={mode === 'decrypt' ? 'btn-cyber-filled' : 'btn-cyber'}
                    style={{ padding: '8px 20px', fontSize: '12px' }}
                >
                    DECRYPT
                </button>
            </div>

            {/* Input */}
            <div style={{ marginBottom: '12px' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                    {mode === 'encrypt' ? 'PLAINTEXT' : 'CIPHERTEXT'}
                </label>
                <textarea
                    className="input-cyber"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={mode === 'encrypt' ? 'Enter text to encrypt...' : 'Paste JXC:... ciphertext...'}
                    rows={3}
                />
            </div>

            {/* Key */}
            <div style={{ marginBottom: '12px' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                    SECRET KEY
                </label>
                <input
                    type="password"
                    className="input-cyber"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    placeholder="Enter your secret key..."
                />
            </div>

            {/* Rounds (only for encrypt) */}
            {mode === 'encrypt' && (
                <div style={{ marginBottom: '16px' }}>
                    <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                        ENCRYPTION ROUNDS: {rounds}
                    </label>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={rounds}
                        onChange={(e) => setRounds(parseInt(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--neon-green)' }}
                    />
                </div>
            )}

            {/* Process Button */}
            <button onClick={handleProcess} className="btn-cyber-filled" style={{ width: '100%', marginBottom: '16px' }}>
                {mode === 'encrypt' ? '🔒 ENCRYPT' : '🔓 DECRYPT'}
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
                            color: output.startsWith('[ERROR]') ? 'var(--neon-red)' : 'var(--neon-green)',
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
                            fontSize: '14px',
                        }}
                        title="Copy to clipboard"
                    >
                        📋
                    </button>
                </div>
            )}
        </div>
    );
}
