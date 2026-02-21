'use client';

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: '8rem 2.5rem',
        borderTop: '1px solid var(--border)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background text */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          bottom: '-2rem',
          left: '-1rem',
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(6rem, 18vw, 16rem)',
          letterSpacing: '0.02em',
          color: 'transparent',
          WebkitTextStroke: '1px var(--border)',
          pointerEvents: 'none',
          userSelect: 'none',
          lineHeight: 1,
        }}
      >
        CONTACT
      </div>

      <div style={{ maxWidth: '680px', position: 'relative', zIndex: 1 }}>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '1rem',
          }}
        >
          Let's Talk
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.8rem, 7vw, 6rem)',
            letterSpacing: '0.02em',
            lineHeight: 0.95,
            marginBottom: '1.5rem',
          }}
        >
          GOT A PROJECT
          <br />
          IN MIND?
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            fontWeight: 300,
            color: 'var(--text-muted)',
            lineHeight: 1.7,
            marginBottom: '2.5rem',
            maxWidth: '440px',
          }}
        >
          Whether you need a full product built from scratch, a complex feature shipped,
          or a design that actually converts — I'd love to hear about it.
        </p>

        <a
          href="mailto:you@youremail.com"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.75rem',
            background: 'var(--accent)',
            color: '#fff',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            fontSize: '0.9rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '1.1rem 2.5rem',
            borderRadius: '2px',
            transition: 'transform 0.2s, opacity 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.opacity = '0.9';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.opacity = '1';
          }}
        >
          Send Me a Message
          <span style={{ fontSize: '1.1rem' }}>↗</span>
        </a>

        {/* Social links */}
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
          {[
            { label: 'GitHub', href: 'https://github.com/yourhandle' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/yourhandle' },
            { label: 'Twitter', href: 'https://twitter.com/yourhandle' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
