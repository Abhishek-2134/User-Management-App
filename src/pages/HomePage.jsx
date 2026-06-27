// pages/HomePage.jsx
// Main view: responsive user list (table on desktop, cards on mobile).
// Handles search/filter, and opens drawer/modal for CRUD operations.

import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, Spinner, SkeletonRow } from '../components/UI'
import UserDrawer from '../components/UserDrawer'
import DeleteModal from '../components/DeleteModal'
import { useToast } from '../utils/toast'

export default function HomePage({ users, loading, error, onRetry, createUser, updateUser, deleteUser, registerOpen }) {
  const toast = useToast()

  // ── Drawer state ─────────────────────────────────────────
  const [drawer, setDrawer]   = useState({ open: false, mode: 'create', user: null })
  // ── Delete modal state ───────────────────────────────────
  const [delTarget, setDelTarget] = useState(null)
  const [deleting, setDeleting]   = useState(false)
  // ── Search ───────────────────────────────────────────────
  const [search, setSearch]   = useState('')

  // Register openCreate so Navbar button can trigger it
  useEffect(() => {
    registerOpen?.(openCreate)
  }, [])

  // Filter users by search query (name, email, phone)
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return users
    return users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q)
    )
  }, [users, search])

  /* ── Handlers ─────────────────────────────────────────── */
  function openCreate() {
    setDrawer({ open: true, mode: 'create', user: null })
  }
  function openEdit(user) {
    setDrawer({ open: true, mode: 'edit', user })
  }
  function closeDrawer() {
    setDrawer(d => ({ ...d, open: false }))
  }

  async function handleSave(formData) {
    try {
      if (drawer.mode === 'create') {
        await createUser(formData)
        toast('User created successfully', 'success')
      } else {
        await updateUser(drawer.user.id, formData)
        toast('User updated successfully', 'success')
      }
    } catch (err) {
      toast(err.message || 'Something went wrong', 'error')
      throw err // re-throw so drawer stays open
    }
  }

  async function handleDelete() {
    setDeleting(true)
    try {
      await deleteUser(delTarget.id)
      toast(`${delTarget.name} was removed`, 'info')
      setDelTarget(null)
    } catch (err) {
      toast(err.message || 'Failed to delete user', 'error')
    } finally {
      setDeleting(false)
    }
  }

  /* ── Render ──────────────────────────────────────────────── */
  return (
    <main style={styles.main}>
      {/* Page header */}
      <div style={styles.pageHeader}>
        <div>
          <h1 style={styles.pageTitle}>Members</h1>
          <p style={styles.pageSubtitle}>
            {loading ? 'Loading…' : `${users.length} user${users.length !== 1 ? 's' : ''} total`}
          </p>
        </div>
        {/* Add button (mobile also shows it here) */}
        <button onClick={openCreate} style={styles.addBtn}>
          <span style={{ fontSize: 18 }}>+</span> Add User
        </button>
      </div>

      {/* Search bar */}
      <div style={styles.searchWrap}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          style={styles.searchInput}
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, email, or phone…"
          aria-label="Search users"
        />
        {search && (
          <button style={styles.clearBtn} onClick={() => setSearch('')} aria-label="Clear search">✕</button>
        )}
      </div>

      {/* Error state */}
      {error && (
        <div style={styles.errorBox} role="alert">
          <span>⚠ {error}</span>
          <button onClick={onRetry} style={styles.retryBtn}>Retry</button>
        </div>
      )}

      {/* ── Desktop Table ── */}
      <div style={styles.tableWrap} className="desktop-table">
        <table style={styles.table}>
          <thead>
            <tr style={styles.thead}>
              <th style={styles.th}>User</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Skeleton rows while loading */}
            {loading && Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} cols={4} />)}

            {/* User rows */}
            {!loading && filtered.map(user => (
              <tr key={user.id} style={styles.tr}>
                <td style={styles.td}>
                  <Link to={`/users/${user.id}`} state={{ user }} style={styles.userCell}>
                    <Avatar name={user.name} />
                    <div>
                      <div style={styles.userName}>{user.name}</div>
                      <div style={styles.userHandle}>@{user.username || user.name.toLowerCase().replace(/\s/g,'.') }</div>
                    </div>
                  </Link>
                </td>
                <td style={styles.td}>
                  <a href={`mailto:${user.email}`} style={styles.link}>{user.email}</a>
                </td>
                <td style={styles.td}>
                  <span style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{user.phone}</span>
                </td>
                <td style={{ ...styles.td, textAlign: 'right' }}>
                  <div style={styles.rowActions}>
                    <Link to={`/users/${user.id}`} state={{ user }} style={styles.viewBtn}>View</Link>
                    <button onClick={() => openEdit(user)} style={styles.editBtn}>Edit</button>
                    <button onClick={() => setDelTarget(user)} style={styles.deleteBtn}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}

            {/* Empty state */}
            {!loading && filtered.length === 0 && (
              <tr>
                <td colSpan={4} style={styles.emptyCell}>
                  {search ? `No users match "${search}"` : 'No users yet. Add one!'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ── Mobile Cards ── */}
      <div style={styles.cardGrid} className="mobile-cards">
        {loading && Array.from({ length: 6 }).map((_, i) => (
          <div key={i} style={styles.cardSkeleton}>
            <div style={{ ...styles.skelLine, width: 40, height: 40, borderRadius: '50%' }} />
            <div style={{ flex: 1 }}>
              <div style={{ ...styles.skelLine, width: '60%', marginBottom: 8 }} />
              <div style={{ ...styles.skelLine, width: '80%' }} />
            </div>
          </div>
        ))}

        {!loading && filtered.map(user => (
          <div key={user.id} style={styles.card}>
            <Link to={`/users/${user.id}`} state={{ user }} style={styles.cardTop}>
              <Avatar name={user.name} size={44} />
              <div>
                <div style={styles.userName}>{user.name}</div>
                <div style={styles.userHandle}>{user.email}</div>
              </div>
            </Link>
            <div style={styles.cardPhone}>{user.phone}</div>
            <div style={styles.cardActions}>
              <Link to={`/users/${user.id}`} state={{ user }} style={styles.viewBtn}>View</Link>
              <button onClick={() => openEdit(user)} style={styles.editBtn}>Edit</button>
              <button onClick={() => setDelTarget(user)} style={styles.deleteBtn}>Delete</button>
            </div>
          </div>
        ))}

        {!loading && filtered.length === 0 && !error && (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '40px 0' }}>
            {search ? `No users match "${search}"` : 'No users yet.'}
          </p>
        )}
      </div>

      {/* Drawer */}
      {drawer.open && (
        <UserDrawer
          mode={drawer.mode}
          user={drawer.user}
          onSave={handleSave}
          onClose={closeDrawer}
        />
      )}

      {/* Delete modal */}
      {delTarget && (
        <DeleteModal
          user={delTarget}
          onConfirm={handleDelete}
          onClose={() => !deleting && setDelTarget(null)}
          deleting={deleting}
        />
      )}
    </main>
  )
}

// Expose openCreate for Navbar
HomePage.openCreate = null

const styles = {
  main: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '32px 24px 64px',
    animation: 'fadeIn 300ms ease',
  },
  pageHeader: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 16,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 700,
    letterSpacing: '-0.5px',
    color: 'var(--text-primary)',
  },
  pageSubtitle: {
    fontSize: 14,
    color: 'var(--text-muted)',
    marginTop: 2,
  },
  addBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius-md)',
    padding: '9px 18px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
  },
  searchWrap: {
    position: 'relative',
    marginBottom: 20,
  },
  searchIcon: {
    position: 'absolute',
    left: 13,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: 14,
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    background: 'var(--bg-card)',
    border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: 14,
    padding: '11px 40px 11px 38px',
    fontFamily: 'var(--font)',
    outline: 'none',
  },
  clearBtn: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    cursor: 'pointer',
    fontSize: 13,
    padding: 4,
  },
  errorBox: {
    background: 'var(--danger-dim)',
    border: '1px solid rgba(244,63,94,0.3)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--danger-hover)',
    padding: '14px 18px',
    marginBottom: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    fontSize: 14,
  },
  retryBtn: {
    background: 'var(--danger)',
    border: 'none',
    color: '#fff',
    borderRadius: 6,
    padding: '6px 14px',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
  },
  // Table
  tableWrap: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    overflow: 'hidden',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  thead: {
    borderBottom: '1px solid var(--border)',
    background: 'rgba(255,255,255,0.02)',
  },
  th: {
    padding: '13px 16px',
    textAlign: 'left',
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
  },
  tr: {
    borderBottom: '1px solid var(--border)',
    transition: 'background var(--transition)',
  },
  td: {
    padding: '14px 16px',
    verticalAlign: 'middle',
  },
  userCell: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    textDecoration: 'none',
    color: 'inherit',
  },
  userName: {
    fontSize: 14,
    fontWeight: 600,
    color: 'var(--text-primary)',
  },
  userHandle: {
    fontSize: 12,
    color: 'var(--text-muted)',
    marginTop: 1,
  },
  link: {
    color: 'var(--accent-hover)',
    textDecoration: 'none',
    fontSize: 14,
  },
  rowActions: {
    display: 'flex',
    gap: 8,
    justifyContent: 'flex-end',
  },
  viewBtn: {
    background: 'var(--accent-dim)',
    color: 'var(--accent-hover)',
    border: 'none',
    borderRadius: 6,
    padding: '6px 12px',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
    textDecoration: 'none',
    display: 'inline-block',
  },
  editBtn: {
    background: 'transparent',
    color: 'var(--text-secondary)',
    border: '1.5px solid var(--border)',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
  },
  deleteBtn: {
    background: 'var(--danger-dim)',
    color: 'var(--danger-hover)',
    border: 'none',
    borderRadius: 6,
    padding: '6px 12px',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
  },
  emptyCell: {
    padding: '48px 16px',
    textAlign: 'center',
    color: 'var(--text-muted)',
    fontSize: 14,
  },
  // Mobile cards
  cardGrid: {
    display: 'none',
    flexDirection: 'column',
    gap: 12,
  },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    animation: 'fadeIn 250ms ease',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    textDecoration: 'none',
    color: 'inherit',
  },
  cardPhone: {
    fontSize: 13,
    color: 'var(--text-muted)',
    paddingLeft: 2,
  },
  cardActions: {
    display: 'flex',
    gap: 8,
    borderTop: '1px solid var(--border)',
    paddingTop: 12,
  },
  cardSkeleton: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    padding: '16px',
    display: 'flex',
    gap: 12,
    alignItems: 'center',
  },
  skelLine: {
    background: 'var(--bg-card-hover)',
    borderRadius: 6,
    height: 14,
    animation: 'pulse 1.4s ease infinite',
  },
}
