import Hero from "@/components/Hero";
import JexCryptTool from "@/components/tools/JexCryptTool";
import HashGenerator from "@/components/tools/HashGenerator";
import Base64Tool from "@/components/tools/Base64Tool";
import CaesarCipher from "@/components/tools/CaesarCipher";
import PasswordGenerator from "@/components/tools/PasswordGenerator";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Tools Section */}
      <section id="tools" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--neon-green)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '12px',
              display: 'block',
            }}
          >
            Encryption Tools
          </span>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 'clamp(24px, 5vw, 36px)',
              fontWeight: 700,
              marginBottom: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            <span style={{ color: 'var(--neon-green)' }}>Security</span>{' '}
            <span style={{ color: 'var(--text-primary)' }}>Arsenal</span>
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto' }}>
            A comprehensive suite of cryptography tools for encryption, hashing, and secure password generation.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '24px',
          }}
        >
          <JexCryptTool />
          <HashGenerator />
          <Base64Tool />
          <CaesarCipher />
          <PasswordGenerator />
        </div>
      </section>

      {/* Algorithm Section */}
      <section id="algorithm" className="section">
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--neon-cyan)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '12px',
              display: 'block',
            }}
          >
            The Algorithm
          </span>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 'clamp(24px, 5vw, 36px)',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            <span style={{ color: 'var(--text-primary)' }}>How</span>{' '}
            <span style={{ color: 'var(--neon-cyan)' }}>JexCrypt</span>{' '}
            <span style={{ color: 'var(--text-primary)' }}>Works</span>
          </h2>
        </div>

        <div className="terminal-window" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>
            <span style={{ marginLeft: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
              algorithm.spec
            </span>
          </div>
          <div className="terminal-body" style={{ fontSize: '13px', lineHeight: 1.8 }}>
            <div style={{ color: 'var(--neon-green)', marginBottom: '16px' }}>
              // JexCrypt Multi-Layer Encryption Algorithm
            </div>
            <pre style={{ color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
              {`function JexCrypt(plaintext, key, rounds = 5):
  
  1. SALT GENERATION
     └─ Generate 16-byte random salt
     └─ Combine: saltedKey = salt + key
  
  2. KEY DERIVATION
     └─ Derive keyBytes using S-Box transformation
     └─ Length: plaintext.length + 64 bytes
  
  3. ENCRYPTION ROUNDS (repeat N times)
     ├─ a) SUBSTITUTION
     │    └─ Apply S-Box to each byte (AES-like)
     ├─ b) XOR OPERATION
     │    └─ XOR data with key-derived bytes
     ├─ c) BLOCK TRANSPOSITION
     │    └─ Swap positions in 4-byte blocks
     └─ d) BIT ROTATION
          └─ Rotate bits by (round + 1)
  
  4. OUTPUT
     └─ Encode to Base64
     └─ Format: JXC:{rounds}:{salt64}:{cipher64}
  
  SECURITY FEATURES:
  ✓ Salt prevents rainbow table attacks
  ✓ Multiple rounds resist cryptanalysis
  ✓ S-Box provides non-linearity
  ✓ Key stretching via derivation function`}
            </pre>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--neon-green)',
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              marginBottom: '12px',
              display: 'block',
            }}
          >
            About
          </span>
          <h2
            style={{
              fontFamily: "'Orbitron', sans-serif",
              fontSize: 'clamp(24px, 5vw, 36px)',
              fontWeight: 700,
              marginBottom: '24px',
              textTransform: 'uppercase',
            }}
          >
            Created by <span style={{ color: 'var(--neon-green)' }}>Jexen</span>
          </h2>
          <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '24px' }}>
            JexCrypt is an educational platform designed to demonstrate modern cryptography concepts
            and provide hands-on tools for learning about encryption, hashing, and secure communication.
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.8 }}>
            Built with security-first principles, featuring a custom encryption algorithm that combines
            substitution ciphers, XOR operations, block transposition, and bit rotation for multi-layered protection.
          </p>

          <div
            style={{
              marginTop: '40px',
              padding: '24px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-dark)',
              borderRadius: '8px',
            }}
          >
            <div style={{ fontSize: '13px', color: 'var(--neon-yellow)', marginBottom: '8px' }}>
              ⚠️ SECURITY NOTICE
            </div>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              This tool is for educational and demonstration purposes. For production security requirements,
              please use industry-standard cryptographic libraries and protocols.
            </p>
          </div>

          <a
            href="https://t.me/jeexeen"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cyber"
            style={{ marginTop: '32px', display: 'inline-flex' }}
          >
            📬 CONTACT CREATOR
          </a>
        </div>
      </section>
    </>
  );
}
