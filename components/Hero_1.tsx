'use client';

import { useEffect, useRef } from 'react';

export default function Hero() {
  const lineRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on the accent line
  useEffect(() => {
    const onScroll = () => {
      if (lineRef.current) {
        lineRef.current.style.transform = `translateY(${window.scrollY * 0.15}px)`;
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 2.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent blob */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-10%',
          width: '55vw',
          height: '55vw',
          maxWidth: '700px',
          maxHeight: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,77,0,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Vertical label */}
      <div
        style={{
          position: 'absolute',
          right: '2.5rem',
          top: '50%',
          transform: 'translateY(-50%) rotate(90deg)',
          transformOrigin: 'center',
          fontFamily: 'var(--font-body)',
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)',
        }}
      >
        Full-Stack Developer & Designer
      </div>

      {/* Main content */}
      <div style={{ maxWidth: '900px' }}>
        {/* Eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem',
            animation: 'fadeUp 0.6s ease both',
          }}
        >
          <span
            style={{
              width: '2rem',
              height: '2px',
              background: 'var(--accent)',
              display: 'block',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.8rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}
          >
            Available for work
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(4.5rem, 12vw, 11rem)',
            lineHeight: 0.92,
            letterSpacing: '0.01em',
            color: 'var(--text)',
            animation: 'fadeUp 0.7s 0.1s ease both',
          }}
        >
          I BUILD
          <br />
          <span
            style={{
              WebkitTextStroke: '2px var(--text)',
              color: 'transparent',
            }}
          >
            THINGS
          </span>
          <br />
          THAT WORK.
        </h1>

        {/* Sub-headline */}
        <p
          style={{
            marginTop: '2rem',
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
            fontWeight: 300,
            color: 'var(--text-muted)',
            maxWidth: '480px',
            lineHeight: 1.7,
            animation: 'fadeUp 0.7s 0.2s ease both',
          }}
        >
          I design and engineer full-stack products — from pixel-perfect interfaces
          to scalable backends. Let's build something great together.
        </p>

        {/* CTAs */}
        <div
          style={{
            marginTop: '3rem',
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            animation: 'fadeUp 0.7s 0.3s ease both',
          }}
        >
          <a
            href="#work"
            style={{
              display: 'inline-block',
              background: 'var(--accent)',
              color: '#fff',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '0.9rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '1rem 2.5rem',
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
            View My Work
          </a>
          <a
            href="#contact"
            style={{
              display: 'inline-block',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '0.9rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '1rem 2.5rem',
              borderRadius: '2px',
              transition: 'border-color 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          animation: 'fadeUp 0.7s 0.5s ease both',
        }}
      >
        <div
          ref={lineRef}
          style={{
            width: '1px',
            height: '3rem',
            background: 'linear-gradient(to bottom, var(--accent), transparent)',
          }}
        />
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          Scroll
        </span>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
