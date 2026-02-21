'use client';

// Replace the placeholder projects array with your real projects!
const projects = [
  {
    id: 1,
    title: 'Project Alpha',
    tags: ['Next.js', 'PostgreSQL', 'Stripe'],
    description: 'A full-stack SaaS app with billing, auth, and a dashboard.',
    year: '2024',
    // Replace with a real image path in /public, e.g. '/images/project-alpha.png'
    image: null,
  },
  {
    id: 2,
    title: 'Project Beta',
    tags: ['React', 'Node.js', 'WebSockets'],
    description: 'A real-time collaboration tool built for remote teams.',
    year: '2024',
    image: null,
  },
  {
    id: 3,
    title: 'Project Gamma',
    tags: ['TypeScript', 'GraphQL', 'AWS'],
    description: 'A high-traffic API service handling 1M+ requests per day.',
    year: '2023',
    image: null,
  },
];

export default function FeaturedWork() {
  return (
    <section
      id="work"
      style={{
        padding: '8rem 2.5rem',
        borderTop: '1px solid var(--border)',
      }}
    >
      {/* Section header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '4rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: '0.75rem',
            }}
          >
            Selected Work
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              letterSpacing: '0.02em',
              lineHeight: 1,
            }}
          >
            THINGS I'VE BUILT
          </h2>
        </div>
        <a
          href="/work"
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.85rem',
            fontWeight: 500,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            borderBottom: '1px solid var(--border)',
            paddingBottom: '0.2rem',
            transition: 'color 0.2s, border-color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = 'var(--accent)';
            e.currentTarget.style.borderColor = 'var(--accent)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'var(--text-muted)';
            e.currentTarget.style.borderColor = 'var(--border)';
          }}
        >
          All Projects →
        </a>
      </div>

      {/* Project list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {projects.map((project, i) => (
          <ProjectRow key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <a
      href={`/work/${project.id}`}
      style={{
        display: 'grid',
        gridTemplateColumns: '3rem 1fr auto',
        alignItems: 'center',
        gap: '2rem',
        padding: '2rem 0',
        borderBottom: '1px solid var(--border)',
        cursor: 'pointer',
        transition: 'background 0.2s',
        borderRadius: '4px',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'var(--accent-soft)';
        (e.currentTarget.querySelector('.project-title') as HTMLElement).style.color =
          'var(--accent)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        (e.currentTarget.querySelector('.project-title') as HTMLElement).style.color =
          'var(--text)';
      }}
    >
      {/* Index */}
      <span
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.1em',
        }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Content */}
      <div>
        <h3
          className="project-title"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            letterSpacing: '0.03em',
            color: 'var(--text)',
            transition: 'color 0.2s',
            marginBottom: '0.4rem',
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
            maxWidth: '480px',
          }}
        >
          {project.description}
        </p>
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', flexWrap: 'wrap' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                border: '1px solid var(--border)',
                padding: '0.2rem 0.6rem',
                borderRadius: '2px',
                color: 'var(--text-muted)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Year + arrow */}
      <div style={{ textAlign: 'right' }}>
        <span
          style={{
            display: 'block',
            fontFamily: 'var(--font-body)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginBottom: '0.5rem',
          }}
        >
          {project.year}
        </span>
        <span style={{ fontSize: '1.2rem', color: 'var(--accent)' }}>→</span>
      </div>
    </a>
  );
}
