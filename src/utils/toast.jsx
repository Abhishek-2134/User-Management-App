// utils/toast.jsx
// Lightweight toast system — avoids external deps.
// Provides <ToastProvider> and useToast() hook.

import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext(null)

let _id = 0

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  // Add a toast; auto-removes after `duration` ms
  const addToast = useCallback((message, type = 'success', duration = 3500) => {
    const id = ++_id
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, duration)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div style={styles.container} aria-live="polite" aria-atomic="false">
        {toasts.map(t => (
          <div key={t.id} style={{ ...styles.toast, ...styles[t.type] }}>
            <span style={styles.icon}>{icons[t.type]}</span>
            <span style={styles.msg}>{t.message}</span>
            <button style={styles.close} onClick={() => removeToast(t.id)} aria-label="Dismiss">✕</button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}

const icons = {
  success: '✓',
  error:   '✕',
  info:    'ℹ',
}

const styles = {
  container: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    maxWidth: '360px',
    width: 'calc(100vw - 48px)',
  },
  toast: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px 16px',
    borderRadius: '10px',
    backdropFilter: 'blur(8px)',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    animation: 'fadeIn 200ms ease',
    fontFamily: 'Inter, sans-serif',
    fontSize: '14px',
    fontWeight: 500,
  },
  success: {
    background: 'rgba(16, 185, 129, 0.18)',
    border: '1px solid rgba(16, 185, 129, 0.4)',
    color: '#6EE7B7',
  },
  error: {
    background: 'rgba(244, 63, 94, 0.18)',
    border: '1px solid rgba(244, 63, 94, 0.4)',
    color: '#FDA4AF',
  },
  info: {
    background: 'rgba(99, 102, 241, 0.18)',
    border: '1px solid rgba(99, 102, 241, 0.4)',
    color: '#A5B4FC',
  },
  icon: {
    fontSize: '16px',
    flexShrink: 0,
  },
  msg: {
    flex: 1,
    lineHeight: 1.4,
  },
  close: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'inherit',
    opacity: 0.6,
    fontSize: '12px',
    flexShrink: 0,
    padding: '2px',
  },
}
