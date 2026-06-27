# UserFlow — User Management App

A clean, responsive CRUD application built with **React + Vite** that manages users via the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/).

## ✨ Features

- **Fetch Users** — Loads 10 users from JSONPlaceholder on mount with skeleton loading UI
- **Create User** — Slide-in drawer form with validation; POST to API
- **Edit User** — Pre-filled drawer form; PUT request to API
- **Delete User** — Confirmation modal; DELETE request to API
- **User Detail Page** — Full profile view at `/users/:id`
- **Search/Filter** — Filter users by name, email, or phone instantly
- **Toast Notifications** — Success, error, and info toasts for all actions
- **Error Handling** — Error banners with retry on API failure
- **Responsive** — Table on desktop, card stack on mobile
- **Loading Skeleton** — Animated skeleton rows while fetching
- **Accessible** — Keyboard nav, ARIA labels, focus management, reduced-motion support

## 🛠 Tech Stack

- React 18 (functional components + hooks)
- React Router v6
- Vite (build tool)
- JSONPlaceholder (mock REST API)
- Vanilla CSS (no UI library dependency)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── DeleteModal.jsx   # Confirmation dialog for deletes
│   ├── Navbar.jsx        # Top navigation bar
│   ├── UI.jsx            # Spinner, Skeleton, Avatar, Badge atoms
│   └── UserDrawer.jsx    # Slide-in form for create/edit
├── hooks/
│   └── useUsers.js       # All API calls + user state management
├── pages/
│   ├── HomePage.jsx      # User list with search, table & card views
│   └── UserDetailPage.jsx# Full user profile
├── utils/
│   └── toast.jsx         # Lightweight toast notification system
├── App.jsx               # Router + global providers
├── index.css             # Design tokens & global styles
└── main.jsx              # React entry point
```

## 🌐 Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag & drop the `dist/` folder at netlify.com/drop
```

Or connect your GitHub repo to Netlify/Vercel for automatic deploys on push.

## ⚙️ API Notes

JSONPlaceholder is a read-only mock API:
- **GET /users** — Returns real data
- **POST /users** — Echoes your data back (id always returns as 11)
- **PUT /users/:id** — Echoes your data back
- **DELETE /users/:id** — Returns `{}` (success)

The app manages state locally to reflect changes immediately, simulating a real backend.
