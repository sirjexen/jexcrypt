'use client';

import { useState } from 'react';
import { hashText } from '@/lib/crypto';

type Algorithm = 'MD5' | 'SHA-1' | 'SHA-256' | 'SHA-512';

export default function HashGenerator() {
    const [input, setInput] = useState('');
    const [hashes, setHashes] = useState<Record<Algorithm, string>>({
        'MD5': '',
        'SHA-1': '',
        'SHA-256': '',
        'SHA-512': '',
    });
    const [loading, setLoading] = useState(false);

    const generateHashes = async () => {
        if (!input) return;
        setLoading(true);

        const algorithms: Algorithm[] = ['MD5', 'SHA-1', 'SHA-256', 'SHA-512'];
        const results: Record<Algorithm, string> = {} as Record<Algorithm, string>;

        for (const algo of algorithms) {
            results[algo] = await hashText(input, algo);
        }

        setHashes(results);
        setLoading(false);
    };

    const copyHash = (hash: string) => {
        navigator.clipboard.writeText(hash);
    };

    return (
        <div className="card-cyber">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ fontSize: '24px' }}>🔢</span>
                <h3
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'var(--neon-cyan)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                    }}
                >
                    Hash Generator
                </h3>
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
                Generate cryptographic hashes using multiple algorithms.
            </p>

            {/* Input */}
            <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>
                    INPUT TEXT
                </label>
                <textarea
                    className="input-cyber"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Enter text to hash..."
                    rows={3}
                />
            </div>

            {/* Generate Button */}
            <button
                onClick={generateHashes}
                className="btn-cyber-filled"
                style={{ width: '100%', marginBottom: '16px', background: 'var(--neon-cyan)', borderColor: 'var(--neon-cyan)' }}
                disabled={loading}
            >
                {loading ? '⏳ GENERATING...' : '#️⃣ GENERATE HASHES'}
            </button>

            {/* Hash Results */}
            {Object.entries(hashes).map(([algo, hash]) => hash && (
                <div key={algo} style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <label style={{ fontSize: '11px', color: 'var(--neon-cyan)', fontWeight: 600 }}>
                            {algo}
                        </label>
                        <button
                            onClick={() => copyHash(hash)}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--text-muted)',
                                cursor: 'pointer',
                                fontSize: '12px',
                            }}
                        >
                            📋 COPY
                        </button>
                    </div>
                    <div
                        style={{
                            background: 'var(--bg-terminal)',
                            border: '1px solid var(--border-dark)',
                            borderRadius: '4px',
                            padding: '10px',
                            fontFamily: "'JetBrains Mono', monospace",
                            fontSize: '11px',
                            color: 'var(--text-primary)',
                            wordBreak: 'break-all',
                        }}
                    >
                        {hash}
                    </div>
                </div>
            ))}
        </div>
    );
}
