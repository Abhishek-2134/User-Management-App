// components/UI.jsx
// Shared atomic components: Spinner, SkeletonRow, Avatar, Badge

import React from 'react'

/* ── Loading Spinner ─────────────────────────────────────── */
export function Spinner({ size = 24, color = 'var(--accent)' }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        border: `2px solid transparent`,
        borderTopColor: color,
        borderRightColor: color,
        animation: 'spin 0.7s linear infinite',
        flexShrink: 0,
      }}
    />
  )
}

/* ── Skeleton row for table loading state ────────────────── */
export function SkeletonRow({ cols = 4 }) {
  return (
    <tr style={{ borderBottom: '1px solid var(--border)' }}>
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} style={{ padding: '16px' }}>
          <div style={{
            height: 14,
            borderRadius: 6,
            background: 'var(--bg-card-hover)',
            animation: 'pulse 1.4s ease infinite',
            width: i === 0 ? '60%' : i === cols - 1 ? '40%' : '80%',
          }} />
        </td>
      ))}
    </tr>
  )
}

/* ── Avatar from initials ────────────────────────────────── */
export function Avatar({ name, size = 38 }) {
  // Generate a stable hue from the name for a unique color per user
  const hue = [...name].reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 360
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()

  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: `hsl(${hue}, 60%, 30%)`,
      border: `2px solid hsl(${hue}, 60%, 45%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.38,
      fontWeight: 600,
      color: `hsl(${hue}, 80%, 85%)`,
      flexShrink: 0,
      userSelect: 'none',
    }}>
      {initials}
    </div>
  )
}

/* ── Small status badge ──────────────────────────────────── */
export function Badge({ children, variant = 'default' }) {
  const colors = {
    default: { bg: 'var(--bg-card-hover)', color: 'var(--text-secondary)' },
    accent:  { bg: 'var(--accent-dim)',    color: 'var(--accent-hover)' },
    danger:  { bg: 'var(--danger-dim)',    color: 'var(--danger-hover)' },
  }
  const { bg, color } = colors[variant] || colors.default
  return (
    <span style={{
      background: bg,
      color,
      padding: '2px 8px',
      borderRadius: 99,
      fontSize: 12,
      fontWeight: 500,
    }}>
      {children}
    </span>
  )
}
