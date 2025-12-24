export default function Footer() {
    return (
        <footer
            style={{
                padding: '40px 24px',
                borderTop: '1px solid var(--border-dark)',
                background: 'var(--bg-secondary)',
            }}
        >
            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    textAlign: 'center',
                }}
            >
                <div
                    style={{
                        fontFamily: "'Orbitron', sans-serif",
                        fontSize: '18px',
                        fontWeight: 700,
                        color: 'var(--neon-green)',
                        marginBottom: '12px',
                        letterSpacing: '0.1em',
                    }}
                >
                    🔐 JEXCRYPT
                </div>
                <p
                    style={{
                        fontSize: '13px',
                        color: 'var(--text-muted)',
                        marginBottom: '16px',
                    }}
                >
                    Created by <span style={{ color: 'var(--neon-green)' }}>Jexen</span> · Security Researcher & Developer
                </p>
                <p
                    style={{
                        fontSize: '11px',
                        color: 'var(--text-muted)',
                        maxWidth: '500px',
                        marginLeft: 'auto',
                        marginRight: 'auto',
                    }}
                >
                    ⚠️ This tool is for educational purposes. For production use, please implement
                    industry-standard encryption libraries.
                </p>
                <p
                    style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        marginTop: '20px',
                    }}
                >
                    © {new Date().getFullYear()} JexCrypt. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
