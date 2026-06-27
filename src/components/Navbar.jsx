// components/Navbar.jsx
// Top navigation bar with brand, nav links, and an Add User CTA.

import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ onAddUser }) {
  const { pathname } = useLocation()

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        {/* Brand mark */}
        <Link to="/" style={styles.brand}>
          <span style={styles.brandIcon}>⬡</span>
          <span style={styles.brandName}>UserFlow</span>
        </Link>

        {/* Right-side actions */}
        <div style={styles.actions}>
          {/* Only show Add button on home page */}
          {pathname === '/' && (
            <button onClick={onAddUser} style={styles.addBtn}>
              <span style={{ fontSize: 18, lineHeight: 1 }}>+</span>
              <span>Add User</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(15, 23, 42, 0.85)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border)',
  },
  inner: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '0 24px',
    height: 62,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textDecoration: 'none',
    color: 'var(--text-primary)',
  },
  brandIcon: {
    fontSize: 24,
    color: 'var(--accent)',
    lineHeight: 1,
  },
  brandName: {
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '-0.3px',
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '8px 16px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'background var(--transition)',
    fontFamily: 'var(--font)',
  },
}
