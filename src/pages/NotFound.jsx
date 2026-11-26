import React from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function NotFound() {
  return (
    <div className="page-padding" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60dvh' }}>
      <PageMeta
        title="Page Not Found | Mohammed Rizvin MK"
        description="The requested portfolio page could not be found."
        path="/404"
        noIndex
      />
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '16px' }} className="text-mono">404</h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
          This path doesn&apos;t exist in the system.
        </p>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    </div>
  );
}
