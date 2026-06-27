// pages/UserDetailPage.jsx
// Detailed view of a single user, reached via /users/:id
// Data is passed via router state to avoid an extra API call.
// Falls back to fetching from JSONPlaceholder if state is missing.

import React, { useState, useEffect } from 'react'
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom'
import { Avatar, Spinner } from '../components/UI'

export default function UserDetailPage({ updateUser, deleteUser }) {
  const { id }             = useParams()
  const { state }          = useLocation()
  const navigate           = useNavigate()

  const [user, setUser]    = useState(state?.user || null)
  const [loading, setLoading] = useState(!user)
  const [error, setError]  = useState(null)

  // Fetch user if not passed via router state (e.g. direct URL access)
  useEffect(() => {
    if (user) return
    setLoading(true)
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(r => {
        if (!r.ok) throw new Error(`User not found (${r.status})`)
        return r.json()
      })
      .then(data => setUser(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  /* ── Loading ─────────────────────────────────────────────── */
  if (loading) return (
    <div style={styles.center}>
      <Spinner size={40} />
      <p style={{ color: 'var(--text-muted)', marginTop: 16 }}>Loading user…</p>
    </div>
  )

  /* ── Error ───────────────────────────────────────────────── */
  if (error) return (
    <div style={styles.center}>
      <p style={{ color: 'var(--danger)' }}>⚠ {error}</p>
      <Link to="/" style={styles.backLink}>← Back to users</Link>
    </div>
  )

  if (!user) return null

  const InfoRow = ({ label, value, href }) => (
    <div style={styles.infoRow}>
      <span style={styles.infoLabel}>{label}</span>
      {href
        ? <a href={href} style={styles.infoLink}>{value}</a>
        : <span style={styles.infoValue}>{value || '—'}</span>
      }
    </div>
  )

  return (
    <main style={styles.main}>
      {/* Back nav */}
      <Link to="/" style={styles.breadcrumb}>← All users</Link>

      <div style={styles.layout}>
        {/* ── Left: Profile card ── */}
        <div style={styles.profileCard}>
          <Avatar name={user.name} size={80} />
          <h1 style={styles.name}>{user.name}</h1>
          <p style={styles.username}>@{user.username}</p>
          {user.website && (
            <a href={`https://${user.website}`} target="_blank" rel="noreferrer" style={styles.website}>
              🌐 {user.website}
            </a>
          )}
          <div style={styles.profileActions}>
            <a href={`mailto:${user.email}`} style={styles.emailBtn}>Send Email</a>
          </div>
        </div>

        {/* ── Right: Details ── */}
        <div style={styles.detailsCol}>
          {/* Contact */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Contact Info</h2>
            <div style={styles.infoGrid}>
              <InfoRow label="Email"  value={user.email} href={`mailto:${user.email}`} />
              <InfoRow label="Phone"  value={user.phone} href={`tel:${user.phone}`} />
              <InfoRow label="Username" value={`@${user.username}`} />
              <InfoRow label="Website" value={user.website} href={user.website ? `https://${user.website}` : null} />
            </div>
          </section>

          {/* Address */}
          {user.address && (
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Address</h2>
              <div style={styles.infoGrid}>
                <InfoRow label="Street" value={`${user.address.street}${user.address.suite ? ', ' + user.address.suite : ''}`} />
                <InfoRow label="City"   value={user.address.city} />
                <InfoRow label="Zip"    value={user.address.zipcode} />
              </div>
            </section>
          )}

          {/* Company */}
          {user.company && (
            <section style={styles.section}>
              <h2 style={styles.sectionTitle}>Company</h2>
              <div style={styles.infoGrid}>
                <InfoRow label="Name"    value={user.company.name} />
                <InfoRow label="Tagline" value={user.company.catchPhrase} />
                <InfoRow label="Focus"   value={user.company.bs} />
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  )
}

const styles = {
  main: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '32px 24px 80px',
    animation: 'fadeIn 280ms ease',
  },
  center: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    gap: 12,
  },
  breadcrumb: {
    display: 'inline-block',
    color: 'var(--text-muted)',
    textDecoration: 'none',
    fontSize: 14,
    marginBottom: 28,
    transition: 'color var(--transition)',
  },
  backLink: {
    color: 'var(--accent)',
    textDecoration: 'none',
    marginTop: 12,
    fontSize: 14,
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '260px 1fr',
    gap: 24,
    alignItems: 'start',
  },
  profileCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '32px 24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: 10,
    position: 'sticky',
    top: 82,
  },
  name: {
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: '-0.3px',
    marginTop: 6,
  },
  username: {
    fontSize: 14,
    color: 'var(--text-muted)',
  },
  website: {
    fontSize: 13,
    color: 'var(--accent-hover)',
    textDecoration: 'none',
  },
  profileActions: {
    marginTop: 12,
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  emailBtn: {
    display: 'block',
    background: 'var(--accent)',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: 'var(--radius-sm)',
    padding: '10px',
    fontSize: 14,
    fontWeight: 600,
    textAlign: 'center',
  },
  detailsCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  section: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '24px',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 18,
  },
  infoGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 16,
    paddingBottom: 14,
    borderBottom: '1px solid var(--border)',
    fontSize: 14,
  },
  infoLabel: {
    color: 'var(--text-muted)',
    flexShrink: 0,
    fontSize: 13,
  },
  infoValue: {
    color: 'var(--text-primary)',
    textAlign: 'right',
  },
  infoLink: {
    color: 'var(--accent-hover)',
    textDecoration: 'none',
    textAlign: 'right',
  },
}
