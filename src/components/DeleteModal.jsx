// components/DeleteModal.jsx
// Confirmation dialog before deleting a user.

import React, { useEffect, useRef } from 'react'
import { Avatar } from './UI'

export default function DeleteModal({ user, onConfirm, onClose, deleting }) {
  const cancelRef = useRef(null)

  // Focus cancel button for safety (keyboard users)
  useEffect(() => {
    cancelRef.current?.focus()
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <>
      <div style={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div style={styles.modal} role="alertdialog" aria-modal="true"
           aria-labelledby="del-title" aria-describedby="del-desc">
        <div style={styles.iconWrap}>
          <span style={styles.warningIcon}>⚠</span>
        </div>
        <h2 id="del-title" style={styles.title}>Delete user?</h2>
        <p id="del-desc" style={styles.desc}>
          You're about to remove <strong style={{ color: 'var(--text-primary)' }}>{user.name}</strong> from the system.
          This action cannot be undone.
        </p>
        <div style={styles.actions}>
          <button ref={cancelRef} onClick={onClose} style={styles.cancelBtn} disabled={deleting}>
            Cancel
          </button>
          <button onClick={onConfirm} style={styles.deleteBtn} disabled={deleting}>
            {deleting ? 'Deleting…' : 'Yes, delete'}
          </button>
        </div>
      </div>
    </>
  )
}

const styles = {
  backdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.65)',
    backdropFilter: 'blur(3px)',
    zIndex: 300,
    animation: 'fadeIn 150ms ease',
  },
  modal: {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 380,
    maxWidth: 'calc(100vw - 40px)',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '32px 28px 28px',
    zIndex: 301,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: 12,
    animation: 'fadeIn 180ms ease',
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: '50%',
    background: 'var(--danger-dim)',
    border: '2px solid rgba(244, 63, 94, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 22,
    marginBottom: 4,
  },
  warningIcon: { filter: 'hue-rotate(0deg)' },
  title: {
    fontSize: 20,
    fontWeight: 700,
    color: 'var(--text-primary)',
  },
  desc: {
    fontSize: 14,
    color: 'var(--text-secondary)',
    lineHeight: 1.55,
  },
  actions: {
    marginTop: 8,
    display: 'flex',
    gap: 12,
    width: '100%',
  },
  cancelBtn: {
    flex: 1,
    background: 'transparent',
    border: '1.5px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 'var(--radius-sm)',
    padding: '10px',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
  },
  deleteBtn: {
    flex: 1,
    background: 'var(--danger)',
    border: 'none',
    color: '#fff',
    borderRadius: 'var(--radius-sm)',
    padding: '10px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
    transition: 'background var(--transition)',
  },
}
