// App.jsx
// Root component: sets up React Router, global state via useUsers hook,
// and injects ToastProvider for notifications.

import React, { useRef } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastProvider } from './utils/toast'
import { useUsers } from './hooks/useUsers'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import UserDetailPage from './pages/UserDetailPage'

// Inner component that has access to router context
function AppRoutes() {
  const { users, loading, error, fetchUsers, createUser, updateUser, deleteUser } = useUsers()

  // Ref to trigger "Add User" from Navbar
  const homePageRef = useRef(null)

  return (
    <>
      {/* Responsive styles injected globally for table/card toggle */}
      <style>{`
        @media (max-width: 680px) {
          .desktop-table { display: none !important; }
          .mobile-cards  { display: flex !important; }
        }
        /* Hover effects */
        tr:hover td { background: var(--bg-card-hover); }
        a[style*="color: var(--text-muted)"]:hover { color: var(--text-secondary) !important; }
        /* Layout fix for detail page on mobile */
        @media (max-width: 680px) {
          .detail-layout { grid-template-columns: 1fr !important; }
          .profile-sticky { position: static !important; }
        }
      `}</style>

      <Navbar onAddUser={() => homePageRef.current?.()} />

      <Routes>
        <Route path="/" element={
          <HomePage
            users={users}
            loading={loading}
            error={error}
            onRetry={fetchUsers}
            createUser={createUser}
            updateUser={updateUser}
            deleteUser={deleteUser}
            // Pass a setter so Navbar can trigger Add drawer
            registerOpen={(fn) => { homePageRef.current = fn }}
          />
        } />
        <Route path="/users/:id" element={
          <UserDetailPage
            updateUser={updateUser}
            deleteUser={deleteUser}
          />
        } />
        {/* 404 fallback */}
        <Route path="*" element={
          <div style={{ textAlign:'center', padding:'80px 24px', color:'var(--text-muted)' }}>
            <p style={{ fontSize: 48 }}>404</p>
            <p>Page not found.</p>
            <a href="/" style={{ color:'var(--accent)', marginTop:16, display:'inline-block' }}>Go home →</a>
          </div>
        } />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AppRoutes />
      </ToastProvider>
    </BrowserRouter>
  )
}
