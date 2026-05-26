import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '6rem', color: 'var(--color-accent)' }}>404</h1>
      <p style={{ fontSize: '1.8rem', marginBottom: '2rem', color: 'var(--color-text-muted)' }}>
        Página no encontrada
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          padding: '1rem 2rem',
          background: 'var(--color-accent)',
          color: '#000',
          borderRadius: 'var(--radius-pill)',
          fontWeight: 600
        }}
      >
        Volver al inicio
      </Link>
    </div>
  );
}
