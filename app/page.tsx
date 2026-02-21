import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero_1';
import FeaturedWork from '@/components/FeaturedWork';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedWork />
      <Contact />

      {/* Footer */}
      <footer
        style={{
          padding: '2rem 2.5rem',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.05em',
          }}
        >
          © {new Date().getFullYear()} Your Name. All rights reserved.
        </span>
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            letterSpacing: '0.05em',
          }}
        >
          Built with Next.js
        </span>
      </footer>
    </main>
  );
}

