// components/UserDrawer.jsx
// Slide-in drawer that handles both Create and Edit modes.
// Validates inputs and calls the appropriate API action.

import React, { useState, useEffect, useRef } from 'react'
import { Spinner } from './UI'

const EMPTY_FORM = { name: '', email: '', phone: '', username: '', website: '' }

export default function UserDrawer({ mode, user, onSave, onClose }) {
  // mode: 'create' | 'edit'
  const [form, setForm]       = useState(EMPTY_FORM)
  const [errors, setErrors]   = useState({})
  const [saving, setSaving]   = useState(false)
  const firstInputRef         = useRef(null)

  // Pre-fill form when editing
  useEffect(() => {
    if (mode === 'edit' && user) {
      setForm({
        name:     user.name     || '',
        email:    user.email    || '',
        phone:    user.phone    || '',
        username: user.username || '',
        website:  user.website  || '',
      })
    } else {
      setForm(EMPTY_FORM)
    }
    setErrors({})
  }, [mode, user])

  // Focus first field when drawer opens
  useEffect(() => {
    const timer = setTimeout(() => firstInputRef.current?.focus(), 80)
    return () => clearTimeout(timer)
  }, [mode])

  // Close drawer on Escape key
  useEffect(() => {
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  function validate() {
    const errs = {}
    if (!form.name.trim())  errs.name  = 'Name is required'
    if (!form.email.trim()) errs.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.phone.trim()) errs.phone = 'Phone is required'
    return errs
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setSaving(true)
    try {
      await onSave(form)
      onClose()
    } catch (err) {
      // Error is handled in parent via toast
    } finally {
      setSaving(false)
    }
  }

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }))
  }

  return (
    <>
      {/* Backdrop */}
      <div style={styles.backdrop} onClick={onClose} aria-hidden="true" />

      {/* Drawer panel */}
      <aside style={styles.drawer} role="dialog" aria-modal="true"
             aria-label={mode === 'create' ? 'Add new user' : 'Edit user'}>
        <div style={styles.drawerHeader}>
          <div>
            <p style={styles.drawerEyebrow}>{mode === 'create' ? 'New user' : 'Edit user'}</p>
            <h2 style={styles.drawerTitle}>
              {mode === 'create' ? 'Add a member' : form.name || 'Edit member'}
            </h2>
          </div>
          <button style={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate style={styles.form}>
          <div style={styles.fields}>
            <Field label="Full Name *" error={errors.name}>
              <input ref={firstInputRef} style={fieldInput(!!errors.name)}
                value={form.name} onChange={e => handleChange('name', e.target.value)}
                placeholder="e.g. Jane Doe" autoComplete="name" />
            </Field>

            <Field label="Email Address *" error={errors.email}>
              <input type="email" style={fieldInput(!!errors.email)}
                value={form.email} onChange={e => handleChange('email', e.target.value)}
                placeholder="jane@example.com" autoComplete="email" />
            </Field>

            <Field label="Phone *" error={errors.phone}>
              <input style={fieldInput(!!errors.phone)}
                value={form.phone} onChange={e => handleChange('phone', e.target.value)}
                placeholder="e.g. 555-123-4567" autoComplete="tel" />
            </Field>

            <Field label="Username">
              <input style={fieldInput(false)}
                value={form.username} onChange={e => handleChange('username', e.target.value)}
                placeholder="@janedoe" autoComplete="username" />
            </Field>

            <Field label="Website">
              <input style={fieldInput(false)}
                value={form.website} onChange={e => handleChange('website', e.target.value)}
                placeholder="https://janedoe.com" autoComplete="url" />
            </Field>
          </div>

          <div style={styles.drawerFooter}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" disabled={saving} style={styles.saveBtn}>
              {saving ? <><Spinner size={16} color="#fff" /> Saving…</> : mode === 'create' ? 'Add User' : 'Save Changes'}
            </button>
          </div>
        </form>
      </aside>
    </>
  )
}

/* ── Field wrapper ───────────────────────────────────────── */
function Field({ label, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <label style={styles.label}>{label}</label>
      {children}
      {error && <span style={styles.error}>{error}</span>}
    </div>
  )
}

const fieldInput = (hasError) => ({
  background: 'var(--bg-input)',
  border: `1.5px solid ${hasError ? 'var(--danger)' : 'var(--border)'}`,
  borderRadius: 'var(--radius-sm)',
  color: 'var(--text-primary)',
  fontSize: 14,
  padding: '10px 12px',
  width: '100%',
  outline: 'none',
  fontFamily: 'var(--font)',
  transition: 'border-color var(--transition)',
})

const styles = {
  backdrop: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    backdropFilter: 'blur(2px)',
    zIndex: 200,
    animation: 'fadeIn 150ms ease',
  },
  drawer: {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: 420,
    maxWidth: '100vw',
    background: 'var(--bg-card)',
    borderLeft: '1px solid var(--border)',
    zIndex: 201,
    display: 'flex',
    flexDirection: 'column',
    animation: 'slideInRight 220ms cubic-bezier(0.22, 1, 0.36, 1)',
    overflowY: 'auto',
  },
  drawerHeader: {
    padding: '28px 28px 20px',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
  },
  drawerEyebrow: {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--accent-hover)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    marginBottom: 4,
  },
  drawerTitle: {
    fontSize: 22,
    fontWeight: 700,
    color: 'var(--text-primary)',
    letterSpacing: '-0.3px',
  },
  closeBtn: {
    background: 'var(--bg-card-hover)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 'var(--radius-sm)',
    width: 32,
    height: 32,
    cursor: 'pointer',
    fontSize: 14,
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  form: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  fields: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px 28px',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--text-secondary)',
  },
  error: {
    fontSize: 12,
    color: 'var(--danger)',
  },
  drawerFooter: {
    padding: '20px 28px',
    borderTop: '1px solid var(--border)',
    display: 'flex',
    gap: 12,
    justifyContent: 'flex-end',
  },
  cancelBtn: {
    background: 'transparent',
    border: '1.5px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 'var(--radius-sm)',
    padding: '9px 18px',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
  },
  saveBtn: {
    background: 'var(--accent)',
    border: 'none',
    color: '#fff',
    borderRadius: 'var(--radius-sm)',
    padding: '9px 20px',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'var(--font)',
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    transition: 'background var(--transition)',
  },
}
