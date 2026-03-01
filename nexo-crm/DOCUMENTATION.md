# NexoCRM Frontend - Complete Project Documentation

> **For new interns:** This document covers everything you need to understand and contribute to the NexoCRM frontend project. Read it top to bottom before touching any code.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Getting Started](#2-getting-started)
3. [Tech Stack](#3-tech-stack)
4. [Project Structure](#4-project-structure)
5. [Entry Point & App Bootstrap](#5-entry-point--app-bootstrap)
6. [Design System (index.css)](#6-design-system-indexcss)
7. [Styling with Tailwind CSS](#7-styling-with-tailwind-css)
8. [Routing](#8-routing)
9. [Authentication System](#9-authentication-system)
10. [API Layer](#10-api-layer)
11. [State Management](#11-state-management)
12. [Components Guide](#12-components-guide)
13. [Pages Guide](#13-pages-guide)
14. [Type Definitions](#14-type-definitions)
15. [Utility Functions](#15-utility-functions)
16. [Custom Hooks](#16-custom-hooks)
17. [Current Implementation Status](#17-current-implementation-status)
18. [Common Patterns & Conventions](#18-common-patterns--conventions)
19. [Next Tasks for New Interns](#19-next-tasks-for-new-interns)

---

## 1. Completed Tasks

- Login/logout with JWT authentication
- Sidebar + header layout with collapsible navigation
- Leads list view with search, filtering by status, pagination, and dynamic columns from API schema
- Protected routes (you must be logged in to access the dashboard)

**What's coming next:**
- Kanban board for leads
- Lead detail view, create/edit/delete leads
- Task management
- Follow-ups, Quotes, Customers pages


---

## 2. Getting Started

### Prerequisites
- **Node.js** v18+ (recommended: latest LTS)
- **npm** (comes with Node.js)
- Access to the backend API at `https://dev.clozr.tech/api` (or a local backend)

### Setup
```bash
# 1. Clone the repository
git clone <repo-url>
cd nexocrm-frontend-react/nexo-crm

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app runs at `http://localhost:5173` by default (Vite dev server).

### Available Scripts
| Script | Command | What it does |
|--------|---------|--------------|
| `dev` | `npm run dev` | Start Vite dev server with hot reload |
| `build` | `npm run build` | TypeScript check + production build |
| `lint` | `npm run lint` | Run ESLint on the codebase |
| `preview` | `npm run preview` | Preview the production build locally |

### Environment Variables
Create a `.env` file in the `nexo-crm/` directory (optional):
```env
# Set to 'true' in dev to use Vite's built-in proxy (avoids CORS issues)
VITE_USE_PROXY=true
VITE_API_BASE_URL=https://dev.clozr.tech/api
```
If not set, the app defaults to `https://dev.clozr.tech/api`.

---

## 3. Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| **React** | 19.2.0 | UI framework |
| **TypeScript** | ~5.9.3 | Type safety |
| **Vite** | 7.3.1 | Build tool & dev server |
| **React Router DOM** | 7.13.0 | Client-side routing |
| **Tailwind CSS** | 4.2.0 | Utility-first CSS styling |
| **Lucide React** | 0.575.0 | Icon library |
| **Axios** | 1.13.5 | Listed as dependency (but project uses custom `fetch` wrapper) |
| **PostCSS** | 8.5.6 | CSS transformation pipeline |
| **ESLint** | 9.39.1 | Code linting |

### Key Decisions
- **No Redux/Zustand**: The project uses React Context API for global state (authentication only). Other state is component-local.
- **Custom fetch wrapper** instead of raw Axios: See `src/api/fetch-client.ts`.
- **Tailwind CSS v4** with PostCSS plugin (not the older `@tailwind` directives approach).

---

## 4. Project Structure

```
nexo-crm/
├── public/                       # Static assets
├── src/
│   ├── api/                      # API communication layer
│   │   ├── config.ts             # Base URL, timeout, HTTP status codes
│   │   ├── fetch-client.ts       # HTTP client with JWT token management
│   │   └── endpoints/            # Endpoint functions grouped by domain
│   │       ├── index.ts          # Re-exports all endpoint modules
│   │       ├── auth.ts           # Login, logout, refresh, get current user
│   │       ├── leads.ts          # Leads CRUD + schema + statuses
│   │       └── tasks.ts          # (empty - to be implemented)
│   │
│   ├── components/               # Reusable UI components
│   │   ├── common/               # Generic components (Button, Searchbar, etc.)
│   │   │   ├── Button.tsx        # Multi-variant button
│   │   │   ├── Searchbar.tsx     # Search input with icon
│   │   │   ├── Input.tsx         # (empty - to be implemented)
│   │   │   └── Badge.tsx         # (empty - to be implemented)
│   │   │
│   │   ├── layout/               # Layout shell components
│   │   │   ├── AppLayout.tsx     # Main layout: sidebar + header + <Outlet>
│   │   │   ├── Header.tsx        # Top bar with breadcrumbs & user menu
│   │   │   └── Sidebar.tsx       # Collapsible nav sidebar
│   │   │
│   │   ├── shared/               # Feature-level shared components
│   │   │   ├── list/
│   │   │   │   └── DataTable.tsx # Generic data table with pagination
│   │   │   └── kanban/           # (empty files - to be implemented)
│   │   │       ├── KanbanBoard.tsx
│   │   │       ├── KanbanColumn.tsx
│   │   │       └── LeadCard.tsx
│   │   │
│   │   └── ui/                   # Standalone UI widgets
│   │       └── Dropdown.tsx      # Dropdown select component
│   │
│   ├── context/                  # React Context providers
│   │   ├── AuthContext.tsx        # Auth state, login/logout logic
│   │   └── auth-context-value.ts # createContext definition
│   │
│   ├── hooks/                    # Custom React hooks
│   │   ├── index.ts              # Re-exports
│   │   ├── useAuth.ts            # Access auth context (useAuth, useIsAuthenticated, useUser)
│   │   ├── useLeads.ts           # (empty - to be implemented)
│   │   ├── useDebounce.ts        # (empty - to be implemented)
│   │   └── useTask.ts            # (empty - to be implemented)
│   │
│   ├── pages/                    # Route-level page components
│   │   ├── auth/
│   │   │   └── LoginPage.tsx     # Login form
│   │   └── dashboard/
│   │       ├── index.tsx          # Dashboard home (placeholder)
│   │       └── crm/
│   │           ├── LeadsPage.tsx      # ✅ Fully implemented
│   │           ├── TaskPage.tsx       # Placeholder
│   │           ├── FollowupsPage.tsx  # Placeholder
│   │           ├── QuotesPage.tsx     # Placeholder
│   │           └── CustomersPage.tsx  # Placeholder
│   │
│   ├── routes/
│   │   └── AppRouter.tsx         # All route definitions + auth guards
│   │
│   ├── types/                    # TypeScript type/interface definitions
│   │   ├── index.ts              # Re-exports
│   │   ├── api.ts                # ApiResponse<T>, PaginatedResponse<T>
│   │   ├── auth.ts               # LoginPayload, AuthResponse, AuthState
│   │   ├── user.ts               # User, UserProfile, Organization
│   │   ├── lead.ts               # Lead, LeadStage, LeadFilters
│   │   ├── task.ts               # Task
│   │   ├── customer.ts           # Customer, Contact
│   │   ├── quote.ts              # Quote
│   │   └── followup.ts           # FollowUp
│   │
│   ├── utils/                    # Pure utility functions
│   │   ├── index.ts              # Re-exports
│   │   ├── formatters.ts         # Date, currency, phone formatters
│   │   └── validators.ts         # Email, phone, string validators
│   │
│   ├── constants/
│   │   └── index.ts              # (empty - for future constants)
│   │
│   ├── main.tsx                  # React DOM entry point
│   ├── App.tsx                   # Root component (AuthProvider + Router)
│   ├── index.css                 # Global styles & design tokens
│   └── App.css                   # (empty)
│
├── package.json                  # Dependencies & scripts
├── vite.config.ts                # Vite config with API proxy
├── tailwind.config.js            # Tailwind theme customization
├── postcss.config.js             # PostCSS plugins
├── tsconfig.json                 # TypeScript base config
├── tsconfig.app.json             # TypeScript app-specific config
└── eslint.config.js              # ESLint rules
```

### How to find things quickly
- **"Where does the app start?"** → `src/main.tsx` → `src/App.tsx`
- **"Where are routes defined?"** → `src/routes/AppRouter.tsx`
- **"Where are API calls made?"** → `src/api/endpoints/*.ts`
- **"Where is the auth logic?"** → `src/context/AuthContext.tsx` + `src/api/endpoints/auth.ts`
- **"How do I add a new page?"** → Create in `src/pages/`, add route in `AppRouter.tsx`
- **"What design tokens exist?"** → `src/index.css` (`:root` CSS variables,all colors text sizes etc are resides in index.css as variables )

---

## 5. Entry Point & App Bootstrap

The application boots in this order:

```
index.html
  └── src/main.tsx              ← React DOM render
        └── <App />             ← src/App.tsx
              └── <AuthProvider> ← Wraps entire app with auth context
                    └── <AppRouter /> ← All routing lives here
```

### `main.tsx`
```tsx
import { createRoot } from 'react-dom/client'
import './index.css'       // Global styles & design tokens loaded first
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(<App />)
```

**Note:** React Strict Mode is NOT enabled (no `<StrictMode>` wrapper). This means effects run once, not twice.

### `App.tsx`
```tsx
function App() {
  return (
    <AuthProvider>      {/* Global auth state */}
      <AppRouter />     {/* All routes */}
    </AuthProvider>
  );
}
```

---

## 6. Design System (index.css)

The file `src/index.css` is the **foundation of the entire visual design**. It defines CSS custom properties (design tokens) that are used by both Tailwind classes and inline styles throughout the app.

### How it works

```css
@import "tailwindcss";  /* Tailwind v4 single import */
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
```

All design tokens live inside `:root { }`:

### Color Tokens

| Variable | Value | Usage |
|----------|-------|-------|
| `--bg` | `#ffff` | Page background |
| `--surface` | `#ffffff` | Card/container backgrounds |
| `--surface-muted` | `#f2f5f9` | Muted/secondary surfaces (table headers, hover states) |
| `--border` | `#e2e8f0` | Default borders |
| `--border-strong` | `#cbd5e1` | Emphasized borders |
| `--text` | `#0f172a` | Primary text (nearly black) |
| `--text-muted` | `#475569` | Secondary text |
| `--text-subtle` | `#64748b` | Tertiary/hint text |
| `--primary` | `#00113B` | Brand/primary color (dark navy) |
| `--primary-strong` | `#1d4ed8` | Active/hover primary |
| `--primary-soft` | `#e0edff` | Light primary background (selected rows) |
| `--success` | `#16a34a` | Success states (green) |
| `--warning` | `#f59e0b` | Warning states (amber) |
| `--danger` | `#dc2626` | Error/danger states (red) |
| `--info` | `#0ea5e9` | Info states (blue) |

### Sidebar-Specific Tokens

| Variable | Value | Usage |
|----------|-------|-------|
| `--sidebar-text` | `#4A5565` | Sidebar nav text |
| `--sidebar-active` | `#152856` | Active sidebar item |
| `--sidebar-bg` | `#f6f8fb` | Sidebar background |
| `--sidebar-width` | `236px` | Expanded sidebar width |
| `--sidebar-collapsed-width` | `72px` | Collapsed sidebar width |

### Typography Tokens

| Variable | Value | Usage |
|----------|-------|-------|
| `--font-family` | `'Manrope', system fonts` | Global font |
| `--font-size-title` | `20px` | Page titles |
| `--font-size-section` | `18px` | Section headings |
| `--font-size-body` | `14px` | Body text |
| `--font-size-meta` | `12px` | Small/metadata text |
| `--font-size-nav` | `14px` | Navigation labels |
| `--font-size-button` | `16px` | Button text |

### Font Weight Tokens

| Variable | Value | Usage |
|----------|-------|-------|
| `--font-weight-regular` | `400` | Normal text |
| `--font-weight-medium` | `500` | Slightly emphasized |
| `--font-weight-semibold` | `600` | Headings, labels |
| `--font-weight-bold` | `700` | Strong emphasis |
| `--font-weight-extrabold` | `800` | Page/section titles |

### Component Tokens

#### Inputs & Forms
| Variable | Value |
|----------|-------|
| `--input-height` | `40px` |
| `--input-dense-height` | `44px` |
| `--input-radius` | `8px` |
| `--input-padding` | `16px` |
| `--input-text-size` | `12px` |

#### Buttons
| Variable | Value |
|----------|-------|
| `--button-primary-height` | `44px` |
| `--button-radius` | `4px` |
| `--button-text-size` | `16px` |

#### Cards
| Variable | Value |
|----------|-------|
| `--card-radius` | `12px` |
| `--card-padding` | `16px` |
| `--card-stroke` | `1px` |

#### Table
| Variable | Value |
|----------|-------|
| `--table-header-height` | `45px` |
| `--table-cell-height` | `50px` |
| `--table-header-size` | `14px` |
| `--table-cell-size` | `14px` |
| `--table-status-pill-width` | `100px` |
| `--table-status-pill-height` | `23px` |

#### Shadows
| Variable | Value |
|----------|-------|
| `--shadow-sm` | `0 1px 2px rgba(15, 23, 42, 0.08)` |
| `--shadow-md` | `0 6px 20px rgba(15, 23, 42, 0.12)` |
| `--ring` | `0 0 0 3px rgba(37, 99, 235, 0.18)` |

### Typography Utility Classes

These CSS classes are defined in `index.css` and can be used alongside Tailwind:

```css
.text-title    → 20px, extrabold (page titles)
.text-section  → 18px, extrabold (section headings)
.text-body     → 14px, regular (body text)
.text-meta     → 12px, regular (metadata/captions)
.text-nav      → 14px (navigation labels)
```

### Custom Scrollbar

The `.custom-scrollbar` class provides a thin, minimal scrollbar:
- 5px width
- Light gray thumb with hover darkening
- Works in both Webkit browsers and Firefox

### How to use design tokens in components

```tsx
// In Tailwind classes (using CSS variable syntax):
<div className="bg-(--surface) text-(--text) border-(--border)">

// In inline styles:
<div style={{ height: 'var(--table-cell-height)' }}>

// In custom CSS:
.my-class { background-color: var(--primary); }
```

---

## 7. Styling with Tailwind CSS

### Tailwind v4 Setup

This project uses **Tailwind CSS v4** with the PostCSS plugin approach:

- `postcss.config.js` includes `@tailwindcss/postcss` and `autoprefixer`
- `tailwind.config.js` extends the default theme with custom colors from CSS variables
- `index.css` starts with `@import "tailwindcss"` (the v4 way, not the old `@tailwind base/components/utilities`)

### Using CSS Variables with Tailwind

The project uses a special Tailwind v4 syntax to reference CSS variables:

```tsx
// Correct syntax in this project:
className="bg-(--surface)"       // background from CSS var
className="text-(--text-muted)"  // text color from CSS var
className="border-(--border)"    // border color from CSS var

// Standard Tailwind classes also work:
className="flex items-center gap-2 p-4 rounded-lg"
```

### Common patterns in this codebase

```tsx
// Card container
"bg-(--surface) border border-(--border) rounded-(--card-radius) p-(--card-padding)"

// Muted text
"text-(--text-muted)"

// Hover state
"hover:bg-(--surface-muted)"

// Primary button look
"bg-(--primary) text-white"

// Responsive patterns
"flex flex-col sm:flex-row"
"hidden sm:inline"
"px-2 sm:px-4"
```

---

## 8. Routing

All routes are defined in `src/routes/AppRouter.tsx`.

### Route Map

```
URL                              Component        Auth Required?
─────────────────────────────────────────────────────────────────
/login                           LoginPage        No (redirects to /dashboard if logged in)
/dashboard                       DashboardPage    Yes
/dashboard/crm/leads             LeadsPage        Yes
/dashboard/crm/tasks             TaskPage         Yes
/dashboard/crm/followups         FollowupsPage    Yes
/dashboard/crm/quotes            QuotesPage       Yes
/dashboard/crm/customers         CustomersPage    Yes
/* (anything else)               → /login          Redirect
```

### How route protection works

1. **`AuthRoute` wrapper** (for `/login`): If the user IS authenticated, redirect to `/dashboard`. Otherwise, show the login page.

2. **`AppLayout` wrapper** (for `/dashboard/*`): Checks `isAuthenticated` from `useAuth()`. If not authenticated, redirects to `/login`. If authenticated, renders the sidebar + header + `<Outlet />` for child routes.

### Adding a new protected route

```tsx
// In AppRouter.tsx, inside the <Route element={<AppLayout />}> block:
<Route path="/dashboard/crm/new-page" element={<NewPage />} />
```

Then add the sidebar link in `Sidebar.tsx` under the CRM accordion items.

---

## 9. Authentication System

### Architecture

```
LoginPage → authAPI.login() → API server → JWT tokens stored in localStorage
                                          → User stored in AuthContext

AppLayout → checks isAuthenticated from AuthContext
          → if false → redirect to /login

fetchApi() → attaches Bearer token to every request
           → if 401 → auto-refresh token → retry request
           → if refresh fails → clear tokens → user must re-login
```

### Token Storage

| Key | Where | What |
|-----|-------|------|
| `auth_access_token` | localStorage | JWT access token (short-lived) |
| `auth_refresh_token` | localStorage | JWT refresh token (long-lived) |

### Auth Context (`src/context/AuthContext.tsx`)

Provides these values to all components:

```typescript
{
  isAuthenticated: boolean    // Is the user logged in?
  user: User | null           // Current user data
  loading: boolean            // Is auth state being determined?
  error: string | null        // Last auth error message
  login(email, password)      // Login function
  logout()                    // Logout function
  refreshAuth()               // Re-fetch user data
  clearError()                // Clear error message
}
```

### Using Auth in Components

```tsx
import { useAuth } from '../hooks/useAuth';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();

  // Or for simpler checks:
  // const isLoggedIn = useIsAuthenticated();
  // const currentUser = useUser();
}
```

### Login Flow (step by step)

1. User enters email + password on `LoginPage`
2. `LoginPage` calls `login(email, password)` from `useAuth()`
3. `AuthContext.login()` calls `authAPI.login({ email, password })`
4. `auth.ts` sends `POST /v1/auth/login/` via `fetchApi`
5. On success: tokens are stored in localStorage, user object goes into context
6. `AppRouter` detects `isAuthenticated = true`, redirects to `/dashboard`

### Auto-Refresh Flow

1. Any API call returns 401
2. `fetchApi` calls `refreshAccessToken()` (only once even if multiple calls fail simultaneously)
3. Sends `POST /v1/auth/login/refresh/` with the refresh token
4. If successful: updates access token, retries the original request
5. If refresh fails: clears all tokens, user must log in again

---

## 10. API Layer

### Overview

The API layer has 3 parts:
1. **`config.ts`** - Base URL, timeouts, HTTP status constants
2. **`fetch-client.ts`** - The HTTP wrapper that handles auth, errors, timeouts
3. **`endpoints/*.ts`** - Domain-specific API functions

### API Configuration (`src/api/config.ts`)

```typescript
API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dev.clozr.tech/api'

API_CONFIG = {
  baseUrl: API_BASE_URL,
  timeout: 30000,  // 30 seconds
  headers: { 'Content-Type': 'application/json' }
}
```

### Fetch Client (`src/api/fetch-client.ts`)

The `fetchApi<T>()` function is the core HTTP wrapper. Every API call goes through it.

```typescript
fetchApi<T>(
  endpoint: string,       // e.g., '/v1/crm/leads/'
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  body?: unknown,         // Request body (auto-serialized to JSON)
  options?: {
    skipAuth?: boolean,   // Don't attach Bearer token
    skipRefresh?: boolean // Don't auto-refresh on 401
  }
): Promise<T>
```

**What it does automatically:**
- Prepends the base URL to the endpoint
- Adds `Authorization: Bearer <token>` header (unless `skipAuth`)
- Sets 30-second timeout
- On 401: tries to refresh the token and retry
- Throws `ApiError` on non-OK responses
- Returns parsed JSON

### Auth Endpoints (`src/api/endpoints/auth.ts`)

```typescript
authAPI.login({ email, password })   // POST /v1/auth/login/
authAPI.getCurrentUser()              // GET /v1/auth/me/
authAPI.logout()                      // POST /v1/auth/logout/
authAPI.refreshToken()                // POST /v1/auth/login/refresh/
```

### Leads Endpoints (`src/api/endpoints/leads.ts`)

```typescript
// List leads with pagination, search, and filtering
leadsAPI.listLeads({
  page: 1,
  page_size: 10,
  search: 'John',
  status_name: 'New',
  ordering: '-created_at'
})

// Get available lead statuses (for tabs/filters)
leadsAPI.getLeadStatuses()

// Get table schema (columns, widths, visibility, order)
leadsAPI.getLeadsSchema('list')

// CRUD operations
leadsAPI.getLead(id)
leadsAPI.createLead(data)
leadsAPI.updateLead(id, data)
leadsAPI.deleteLead(id)
```

### Adding a new endpoint module

1. Create `src/api/endpoints/your-domain.ts`
2. Import `fetchApi` from the fetch client
3. Define and export your API functions:

```typescript
import { fetchApi } from '../fetch-client';

export const yourDomainAPI = {
  list: (params?: Record<string, unknown>) => {
    const queryString = params ? '?' + new URLSearchParams(params as any).toString() : '';
    return fetchApi<YourResponseType>(`/v1/your-domain/${queryString}`);
  },

  getById: (id: number) =>
    fetchApi<YourItemType>(`/v1/your-domain/${id}/`),

  create: (data: CreatePayload) =>
    fetchApi<YourItemType>('/v1/your-domain/', 'POST', data),
};
```

4. Export from `src/api/endpoints/index.ts`

---

## 11. State Management

### Global State: React Context (Auth only)

The ONLY global state is authentication, managed via `AuthContext`. This keeps things simple.

```
AuthProvider (wraps entire app)
  ├── isAuthenticated
  ├── user
  ├── loading
  ├── error
  └── login / logout / refreshAuth / clearError
```

### Local State: useState in components

All other state is local to the component that needs it:

**LeadsPage state:**
```typescript
searchQuery        // Current search text
activeTab          // Selected status tab ('all', 'New', 'Qualified', etc.)
viewType           // 'list' or 'kanban'
currentPage        // Current pagination page
pageSize           // Items per page (10, 25, 50, 100)
selectedRows       // Array of selected row IDs
leads              // Array of lead data from API
totalLeads         // Total count from API (for pagination)
loading            // Loading spinner flag
tabs               // Array of tab definitions (from API statuses)
leadStatuses       // Raw status data from API
tabCounts          // Count per status tab
schema             // Column schema from API
```

### When to add a new Context

Only add a new Context if data truly needs to be shared across many unrelated components. For a single page with its own data, use local state.

---

## 12. Components Guide

### Common Components (`src/components/common/`)

#### Button (`Button.tsx`)

Reusable button with three variants:

```tsx
<Button variant="primary" icon={<Plus size={18} />} onClick={handleAdd}>
  Add Lead
</Button>

<Button variant="secondary" onClick={handleCancel}>
  Cancel
</Button>

<Button variant="outline" disabled>
  Disabled
</Button>
```

**Props:**
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Button text/content |
| `onClick` | function | - | Click handler |
| `variant` | `'primary' \| 'secondary' \| 'outline'` | `'primary'` | Visual style |
| `icon` | ReactNode | - | Icon element to show before text |
| `disabled` | boolean | `false` | Disabled state |
| `className` | string | - | Additional CSS classes |
| `fullWidth` | boolean | `false` | Take full container width |

#### Searchbar (`Searchbar.tsx`)

Search input with a magnifying glass icon:

```tsx
<Searchbar
  placeholder="Search Leads..."
  value={searchQuery}
  onChange={setSearchQuery}
  className="flex-1"
/>
```

### Layout Components (`src/components/layout/`)

#### AppLayout (`AppLayout.tsx`)

The main shell layout for all authenticated pages. Renders:
- Sidebar (left)
- Header (top)
- Page content via `<Outlet />` (center)

Handles:
- Auth check (redirects to /login if unauthenticated)
- Sidebar collapse state
- Mobile overlay menu

#### Header (`Header.tsx`)

Top navigation bar with:
- Breadcrumb trail (auto-generated from URL path)
- Notification bell icon
- User avatar with dropdown menu (shows user name, logout button)

#### Sidebar (`Sidebar.tsx`)

Left navigation panel with:
- Logo area
- Dashboard link
- CRM section (accordion) with sub-items: Leads, Tasks, Follow Ups, Quotes, Customers
- Collapse/expand toggle
- Active route highlighting
- Mobile overlay mode

**To add a new sidebar item**, edit the `crmItems` array in `Sidebar.tsx`:

```tsx
const crmItems = [
  { label: 'Leads', icon: Users, path: '/dashboard/crm/leads' },
  { label: 'Tasks', icon: CheckSquare, path: '/dashboard/crm/tasks' },
  // Add your new item here:
  { label: 'Reports', icon: BarChart, path: '/dashboard/crm/reports' },
];
```

### Shared Components (`src/components/shared/`)

#### DataTable (`DataTable.tsx`)

A **generic, reusable data table** component. This is the most important shared component.

```tsx
<DataTable<Lead>
  columns={columns}           // Column definitions
  data={leads}                // Array of row data
  loading={loading}           // Show loading spinner
  showCheckbox={true}         // Show row selection checkboxes
  pagination={{               // Pagination config
    page: currentPage,
    pageSize: pageSize,
    total: totalLeads,
    onPageChange: setCurrentPage,
    onPageSizeChange: setPageSize,
  }}
  onRowClick={handleRowClick}
  selectedRows={selectedRows}
  onSelectRows={setSelectedRows}
/>
```

**Column definition:**

```typescript
interface Column<T> {
  key: string;                    // Field name in the data object
  label: string | ReactNode;     // Column header text (or JSX like an icon)
  width?: string;                // CSS width (e.g., '120px')
  sortable?: boolean;            // Show sort indicator (not yet implemented)
  render?: (value, row, index) => ReactNode;  // Custom cell renderer
}
```

**Example column:**
```tsx
{
  key: 'status',
  label: 'STATUS',
  width: '120px',
  render: (value) => (
    <span className="px-2 py-1 rounded-full bg-green-100 text-green-800">
      {value as string}
    </span>
  ),
}
```

**Features:**
- Checkbox selection (single + select all with indeterminate state)
- Pagination with first/prev/next/last buttons + page size selector
- Row hover highlighting
- Empty state ("No data found")
- Loading state (spinner)
- Fully responsive

**Important:** The data type `T` must have an optional `id` field (`{ id?: string | number }`). This is used for row selection.

### UI Components (`src/components/ui/`)

#### Dropdown (`Dropdown.tsx`)

A custom dropdown select with icon support:

```tsx
<Dropdown
  options={[
    { label: 'List view', value: 'list', icon: <List size={18} /> },
    { label: 'Kanban view', value: 'kanban', icon: <LayoutGrid size={18} /> },
  ]}
  value={viewType}
  onChange={(value) => setViewType(value)}
/>
```

---

## 13. Pages Guide

### LoginPage (`src/pages/auth/LoginPage.tsx`)

- Email + password form
- Show/hide password toggle
- Client-side validation (empty fields check)
- Displays API error messages
- On success: redirects to `/dashboard` via auth context

### DashboardPage (`src/pages/dashboard/index.tsx`)

Currently just a welcome placeholder. This is where dashboard widgets/charts will go.

### LeadsPage (`src/pages/dashboard/crm/LeadsPage.tsx`)

**The most fully-implemented page.** Here's how it works:

#### On Mount:
1. Fetches **schema** from API (`leadsAPI.getLeadsSchema('list')`) - defines which columns to show, their order, and widths
2. Fetches **lead statuses** from API (`leadsAPI.getLeadStatuses()`) - builds the filter tabs dynamically

#### Data Flow:
1. When page/search/tab changes → `fetchLeads()` is called
2. API returns paginated results → mapped to table rows with serial numbers
3. Columns are built dynamically from schema (or fall back to defaults)
4. Status badges get colors from the API (not hardcoded)

#### Key features:
- **Search**: Filters leads by search query (sent to API)
- **Status tabs**: Filter by lead status (New, Qualified, etc.) - tabs built from API data
- **Pagination**: Page navigation + page size selector
- **Dynamic columns**: Column config comes from API schema, so backend can control what's visible
- **View toggle**: List vs Kanban dropdown (Kanban is placeholder)
- **Row actions**: View (eye icon) and more options (3-dot menu) - handlers are placeholder TODOs
- **Row selection**: Checkboxes for bulk actions

#### TODO in LeadsPage:
```
handleImportLeads()  → Implement CSV/Excel import
handleAddLead()      → Implement add lead modal/form
handleRowClick()     → Navigate to lead detail page
handleViewLead()     → Open lead detail view
handleActionsMenu()  → Context menu (edit, delete, assign)
```

### Placeholder Pages

`TaskPage`, `FollowupsPage`, `QuotesPage`, `CustomersPage` are all empty placeholders returning basic JSX. They follow the same URL pattern and are ready to be built out.

---

## 14. Type Definitions

All types live in `src/types/`. Each domain has its own file.

### API Types (`types/api.ts`)

```typescript
// Standard API response wrapper
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Paginated list response (used by leads list, etc.)
interface PaginatedResponse<T> {
  count: number;       // Total items
  next: string | null; // Next page URL
  previous: string | null;
  results: T[];        // Current page items
}
```

### Auth Types (`types/auth.ts`)

```typescript
interface LoginPayload { email: string; password: string; }
interface AuthResponse { access_token: string; refresh_token: string; user: User; }
interface AuthState { isAuthenticated: boolean; user: User | null; loading: boolean; error: string | null; }
```

### User Types (`types/user.ts`)

```typescript
interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  profile: UserProfile;
  organizations: Organization[];
}
```

### Lead Types (`types/lead.ts`)

```typescript
type LeadStage = 'new' | 'qualified' | 'proposal' | 'won' | 'lost';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company: string;
  stage: LeadStage;
  score: number;
  assignedTo?: string;
  // ... more fields
}
```

**Note:** The `Lead` type in `types/lead.ts` represents the frontend model. The API returns a different shape (`LeadApiResponse` defined in `api/endpoints/leads.ts`) which is then mapped.

### Other Domain Types

| File | Types | Description |
|------|-------|-------------|
| `task.ts` | `Task` | id, title, description, dueDate, status, assignedTo, leadId |
| `customer.ts` | `Contact`, `Customer` | Base contact + status |
| `quote.ts` | `Quote` | id, leadId, amount, description, validUntil, status |
| `followup.ts` | `FollowUp` | id, leadId, date, type, notes, status |

---

## 15. Utility Functions

### Formatters (`src/utils/formatters.ts`)

```typescript
formatCurrency(1500)        → "₹1,500.00"   // INR format
formatDate('2025-01-15')    → "15/01/2025"   // en-IN date
formatDateTime('2025-...')  → "15/01/2025, 10:30:00 am"
formatPhone('9876543210')   → "98765-43210"
capitalize('hello world')  → "Hello world"
statusLabel('in_progress') → "In Progress"
```

### Validators (`src/utils/validators.ts`)

```typescript
isValidEmail('test@example.com')  → true
isValidPhone('9876543210')        → true (10 digits)
isNotEmpty('  hello  ')           → true
isNotEmpty('')                    → false
```

---

## 16. Custom Hooks

### `useAuth()` - Full auth context access

```typescript
const { isAuthenticated, user, loading, error, login, logout, refreshAuth, clearError } = useAuth();
```

### `useIsAuthenticated()` - Boolean auth check

```typescript
const isLoggedIn = useIsAuthenticated(); // true or false
```

### `useUser()` - Current user data

```typescript
const user = useUser(); // User object or null
```

### Empty hooks (to be implemented)

- `useLeads()` - Will encapsulate leads fetching/caching logic
- `useDebounce()` - Will debounce search input to reduce API calls
- `useTask()` - Will manage task state

---

## 17. Current Implementation Status

### Fully Implemented ✅

| Feature | Location |
|---------|----------|
| JWT Authentication (login, logout, auto-refresh) | `context/AuthContext.tsx`, `api/fetch-client.ts` |
| Login page with validation | `pages/auth/LoginPage.tsx` |
| App layout (sidebar + header) | `components/layout/*` |
| Sidebar with collapsible CRM navigation | `components/layout/Sidebar.tsx` |
| Header with breadcrumbs & user menu | `components/layout/Header.tsx` |
| Route protection | `routes/AppRouter.tsx` |
| Leads list view (search, filter, paginate, dynamic columns) | `pages/dashboard/crm/LeadsPage.tsx` |
| Generic DataTable component | `components/shared/list/DataTable.tsx` |
| Button, Searchbar, Dropdown components | `components/common/*`, `components/ui/*` |
| Formatters & validators | `utils/*` |
| Type definitions for all domains | `types/*` |

### Placeholder / Empty 🔲

| Feature | Location | What's needed |
|---------|----------|---------------|
| Dashboard page | `pages/dashboard/index.tsx` | Add widgets, charts, stats |
| Tasks page | `pages/dashboard/crm/TaskPage.tsx` | Full CRUD similar to Leads |
| Follow-ups page | `pages/dashboard/crm/FollowupsPage.tsx` | Full CRUD |
| Quotes page | `pages/dashboard/crm/QuotesPage.tsx` | Full CRUD |
| Customers page | `pages/dashboard/crm/CustomersPage.tsx` | Full CRUD |
| Kanban board | `components/shared/kanban/*` | Drag-and-drop board |
| Lead detail view | - | Modal or new page |
| Add/Edit lead form | - | Form modal |
| Tasks API endpoints | `api/endpoints/tasks.ts` | API functions |
| Input component | `components/common/Input.tsx` | Reusable form input |
| Badge component | `components/common/Badge.tsx` | Status badge |
| useLeads hook | `hooks/useLeads.ts` | Data fetching hook |
| useDebounce hook | `hooks/useDebounce.ts` | Search debouncing |
| useTask hook | `hooks/useTask.ts` | Task data hook |

---

## 18. Common Patterns & Conventions

### File Naming
- **Components**: PascalCase (`DataTable.tsx`, `LeadsPage.tsx`)
- **Hooks**: camelCase with `use` prefix (`useAuth.ts`)
- **Utilities**: camelCase (`formatters.ts`, `validators.ts`)
- **Types**: camelCase (`auth.ts`, `lead.ts`)
- **API endpoints**: camelCase (`leads.ts`, `auth.ts`)

### Import Style
```tsx
// React imports first
import { useState, useEffect } from 'react';

// Third-party imports
import { Plus, Upload } from 'lucide-react';

// Internal type imports (use `type` keyword)
import type { Column } from '../components/shared/list/DataTable';
import type { Lead } from '../types';

// Internal module imports
import { leadsAPI } from '../api/endpoints/leads';
import Button from '../components/common/Button';
```

### Component Pattern

Components follow this structure:
```tsx
// 1. Imports
import { useState } from 'react';

// 2. Type definitions
interface MyComponentProps { ... }

// 3. Component function (default export)
export default function MyComponent({ prop1, prop2 }: MyComponentProps) {
  // 4. State
  const [value, setValue] = useState('');

  // 5. Effects
  useEffect(() => { ... }, []);

  // 6. Helper functions
  const handleClick = () => { ... };

  // 7. JSX return
  return <div>...</div>;
}
```

### CSS Variable Usage in Tailwind

This project uses Tailwind v4's parenthetical syntax to reference CSS variables:

```tsx
// Use CSS variables with Tailwind:
className="bg-(--surface)"           // ✅ Correct
className="text-(--text-muted)"      // ✅ Correct
className="border-(--border)"        // ✅ Correct

// DO NOT use bracket notation (that's Tailwind v3 syntax):
className="bg-[var(--surface)]"      // ❌ Don't use this
```

### API Call Pattern

All API calls follow this pattern:
1. Set loading state
2. Try the API call
3. Update data state on success
4. Catch errors (ignore AbortError)
5. Set loading false in `finally`

```tsx
const fetchData = async () => {
  setLoading(true);
  try {
    const response = await someAPI.list({ page, search });
    setData(response.results);
    setTotal(response.count);
  } catch (error) {
    if (error instanceof Error && error.name !== 'AbortError') {
      console.error('Error:', error);
    }
  } finally {
    setLoading(false);
  }
};
```

### Cleanup Pattern for Effects

```tsx
useEffect(() => {
  let isMounted = true;

  const fetchData = async () => {
    const result = await api.getData();
    if (!isMounted) return; // Prevent state update on unmounted component
    setData(result);
  };

  fetchData();
  return () => { isMounted = false; };
}, []);
```

---

## 19. Next Tasks for New Interns

Here are the most likely tasks you'll work on, roughly in order of priority:

### 1. Implement Kanban View for Leads
- Files: `components/shared/kanban/KanbanBoard.tsx`, `KanbanColumn.tsx`, `LeadCard.tsx`
- The toggle already exists in `LeadsPage.tsx` (viewType state)
- Columns should be lead statuses from API
- Cards should show lead summary info
- Consider using a drag-and-drop library

### 2. Build Lead Detail View
- Create a detail page or modal that shows all lead information
- Wire up the existing `handleViewLead()` in LeadsPage
- Route: `/dashboard/crm/leads/:id`

### 3. Build Add/Edit Lead Form
- Create a form component (modal or page)
- Wire up `handleAddLead()` in LeadsPage
- Use `leadsAPI.createLead()` and `leadsAPI.updateLead()`

### 4. Implement Tasks Page
- Fill in `TaskPage.tsx` following the LeadsPage pattern
- Implement `api/endpoints/tasks.ts` with proper API calls
- Build the `useTask` hook
- Reuse `DataTable` component

### 5. Implement useDebounce Hook
- Search currently fires on every keystroke
- Implement debouncing (300ms delay) to reduce API calls
- Apply to search inputs across the app

### 6. Build Dashboard Widgets
- Add stats cards (total leads, leads by status, conversion rate)
- Add charts (leads over time, pipeline funnel)
- Consider using a charting library (e.g., Recharts, Chart.js)

### 7. Implement Remaining Pages
- Follow-ups, Quotes, Customers pages
- All follow the same pattern as LeadsPage
- Use DataTable + API endpoints

### Tips for new interns
- **Always check existing patterns first.** LeadsPage is your reference implementation.
- **Use the design tokens from index.css.** Don't hardcode colors or sizes.
- **Keep API calls in `api/endpoints/`.** Never call `fetch()` directly from components.
- **Types go in `src/types/`.** Export them from `index.ts`.
- **Test in the browser after every change.** Vite hot-reloads instantly.
- **Check the terminal for TypeScript errors.** The build (`npm run build`) catches type issues.

---

## Quick Reference Card

| I want to... | Go to... |
|---------------|----------|
| Change the theme colors | `src/index.css` → `:root` variables |
| Add a new page | `src/pages/` + `src/routes/AppRouter.tsx` |
| Add a sidebar link | `src/components/layout/Sidebar.tsx` → `crmItems` |
| Add a new API endpoint | `src/api/endpoints/` |
| Add a new type | `src/types/` → export from `index.ts` |
| Add a reusable component | `src/components/common/` or `shared/` |
| Add a utility function | `src/utils/` |
| Change the font | `src/index.css` → `--font-family` |
| Debug an API call | Check browser DevTools Network tab + console logs from `fetchApi` |
| Change the API base URL | `.env` file → `VITE_API_BASE_URL` |

---

*Last updated: February 2026*
