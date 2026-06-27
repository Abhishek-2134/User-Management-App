// hooks/useUsers.js
// Custom hook that encapsulates all JSONPlaceholder API calls
// and manages global user state (list, loading, errors).

import { useState, useEffect, useCallback } from 'react'

const BASE_URL = 'https://jsonplaceholder.typicode.com/users'

export function useUsers() {
  const [users, setUsers]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState(null)

  // ── Fetch all users on mount ──────────────────────────────
  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(BASE_URL)
      if (!res.ok) throw new Error(`Failed to fetch users (${res.status})`)
      const data = await res.json()
      setUsers(data)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }, [])

  // ── Create a new user (POST) ──────────────────────────────
  // JSONPlaceholder echoes the body back with id: 11
  const createUser = useCallback(async (userData) => {
    const res = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    })
    if (!res.ok) throw new Error(`Failed to create user (${res.status})`)
    const created = await res.json()

    // Simulate a unique id by using timestamp since API always returns 11
    const newUser = { ...userData, id: Date.now() }
    setUsers(prev => [newUser, ...prev])
    return newUser
  }, [])

  // ── Update a user (PUT) ───────────────────────────────────
  const updateUser = useCallback(async (id, userData) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...userData }),
    })
    if (!res.ok) throw new Error(`Failed to update user (${res.status})`)

    const updated = { id, ...userData }
    setUsers(prev => prev.map(u => (u.id === id ? updated : u)))
    return updated
  }, [])

  // ── Delete a user (DELETE) ────────────────────────────────
  const deleteUser = useCallback(async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error(`Failed to delete user (${res.status})`)
    setUsers(prev => prev.filter(u => u.id !== id))
  }, [])

  return { users, loading, error, fetchUsers, createUser, updateUser, deleteUser }
}
