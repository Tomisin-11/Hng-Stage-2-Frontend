# Invoicio — Invoice Management App

A fully-featured invoice management application built with React, Tailwind CSS, and localStorage persistence. Built as a Stage 2 Frontend Challenge submission.

---

## Live Demo

🔗 [Live URL here — add after deploying to Vercel/Netlify]

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/invoicio.git
cd invoicio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview  # Preview the production build locally
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) and it will auto-deploy on every push.

---

## Features

| Feature | Status |
|---|---|
| Create invoices | ✅ |
| View invoice list | ✅ |
| View invoice detail | ✅ |
| Edit invoices | ✅ |
| Delete invoices (with confirmation modal) | ✅ |
| Save as Draft | ✅ |
| Send invoice (Draft → Pending) | ✅ |
| Mark as Paid (Pending → Paid) | ✅ |
| Filter by status (All / Draft / Pending / Paid) | ✅ |
| Form validation with error states | ✅ |
| Light / Dark mode toggle | ✅ |
| Theme persisted in localStorage | ✅ |
| Invoice data persisted in localStorage | ✅ |
| Fully responsive (mobile, tablet, desktop) | ✅ |
| Hover states on all interactive elements | ✅ |
| Toast notifications | ✅ |
| Stats dashboard (revenue, total, pending, paid) | ✅ |

---

## Architecture

```
src/
├── context/
│   ├── ThemeContext.jsx     # Dark/light mode state + localStorage sync
│   └── InvoiceContext.jsx   # Invoice CRUD state + localStorage persistence
├── hooks/
│   └── useToast.js          # Toast notification hook
├── components/
│   ├── Navbar.jsx           # Top nav with logo + theme toggle
│   ├── InvoiceList.jsx      # Invoice list page with empty state
│   ├── InvoiceDetail.jsx    # Full invoice view with actions
│   ├── InvoiceForm.jsx      # Create/edit form with validation
│   ├── DeleteModal.jsx      # Delete confirmation modal
│   ├── FilterDropdown.jsx   # Status filter dropdown
│   ├── StatusBadge.jsx      # Paid / Pending / Draft badge
│   ├── StatsBar.jsx         # Revenue + count stats cards
│   └── Toast.jsx            # Toast notification component
├── App.jsx                  # Root: wires contexts + routing state
├── main.jsx                 # Entry point
└── index.css                # CSS variables, animations, Tailwind imports
```

### State Management

- **ThemeContext** — Manages `dark` boolean, syncs with `localStorage` and `document.documentElement.classList`
- **InvoiceContext** — Manages invoices array with full CRUD, syncs to `localStorage` on every mutation
- **Local component state** — Form state, modal open/close, current view, selected invoice, filter

### Routing

No router library is used. View state is managed with a single `view` string (`'list'` | `'detail'`) in `App.jsx`, keeping the bundle minimal.

---

## Design

**Palette: Sage & Earth**

| Token | Light | Dark |
|---|---|---|
| Background | `#f5f3e8` | `#1e2119` |
| Surface | `#ffffff` | `#2a3024` |
| Primary | `#829079` | `#829079` |
| Accent | `#b9925e` | `#b9925e` |
| Danger | `#b85a40` | `#c0674a` |
| Text | `#2a2f25` | `#ede6b9` |

**Typography**
- Display: DM Serif Display (headings, logo)
- Body: DM Sans (UI text, labels)
- Mono: DM Mono (invoice IDs, amounts)

---

## Trade-offs

### localStorage over a backend
**Decision:** Data persistence uses `localStorage` rather than a Node/Express backend.  
**Why:** Keeps the project zero-config deployable (Vercel static) without a database. Data persists across page reloads and tab restores.  
**Trade-off:** Data is browser-local and not shareable across devices. A production app would need a backend + auth.

### No router library
**Decision:** View state (`list` / `detail`) is managed with `useState` instead of React Router.  
**Why:** The app has only two views. Adding React Router would increase bundle size and complexity for marginal gain.  
**Trade-off:** The URL doesn't change on navigation — users can't deep-link to a specific invoice or use browser back/forward.

### Inline styles over Tailwind utilities
**Decision:** Styling uses CSS custom properties + inline styles for dynamic theming, rather than Tailwind utility classes.  
**Why:** The dark/light mode palette changes are dynamic (CSS variables flip on class toggle). Tailwind's JIT needs class names to be static strings. CSS variables make the theme system cleaner and more maintainable.  
**Trade-off:** Some loss of Tailwind's rapid-prototyping DX for static layouts.

---

## Accessibility Notes

- All interactive elements are native `<button>` elements (never `<div onClick>`)
- All form inputs have associated `<label>` elements
- Invoice list items use `tabIndex={0}` with `onKeyDown` for keyboard navigation
- Delete modal:
  - `role="dialog"` + `aria-modal="true"` + `aria-labelledby` / `aria-describedby`
  - Focus trapped between Cancel and Delete buttons
  - Closes on `Escape` key
- Invoice form:
  - `role="dialog"` + `aria-modal="true"`
  - Closes on `Escape` key
  - First input auto-focused on open
- Error messages use `role="alert"` for screen reader announcements
- Toast uses `role="status"` + `aria-live="polite"`
- Theme toggle has descriptive `aria-label` that changes with mode
- Color contrast meets WCAG AA in both light and dark modes
- Focus visible styles on all interactive elements

---

## Improvements Beyond Requirements

- **Stats dashboard** — Revenue, total count, pending count, paid count displayed as stat cards at the top of the list
- **Toast notifications** — Contextual feedback for every action (created, updated, deleted, sent, paid)
- **Animated list** — Invoice cards fade in with staggered delay on load
- **Hover micro-interactions** — Cards slide right on hover; back button gap animates; buttons lift on hover
- **Monospace font for numbers** — Invoice IDs and amounts use DM Mono for better readability and alignment
- **Close form on backdrop click** — Clicking outside the form panel closes it
- **Disabled remove button** — The last item's remove button is disabled to prevent empty item lists

---

## Tech Stack

- **React 18** — UI framework
- **Vite** — Build tool
- **Tailwind CSS** — Base styles + utilities
- **react-icons** — SVG icon library (Feather Icons set)
- **localStorage** — Data persistence

---

## Author

Built for the Stage 2 Frontend Wizards Challenge  
Deadline: April 23, 2026
