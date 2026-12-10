# AI Email and Message Writer – Frontend

React frontend for **AI Email and Message Writer** (CSE 4104 – Software Development III, Fall 2026).
Team **CSE4104-7C-T05**, Section 7C.

## Tech stack

- React 18 (Vite)
- React Router 6
- Axios (one shared instance with the JWT token)
- Tailwind CSS 3 (colors and fonts from our Week 05 style guide)
- React Context API for login state
- react-hot-toast for messages, lucide-react for icons

## Getting started

Requirements: Node.js 18 or newer, and the backend from Week 06 running.

```bash
cd frontend
npm install
cp .env.example .env      # on Windows: copy .env.example .env
npm run dev
```

Open http://localhost:5173

`.env` contains the backend URL:

```
VITE_API_URL=http://localhost:5000/api
```

The backend must allow requests from `http://localhost:5173` (CORS).

To create a production build: `npm run build` (output in `dist/`).

## Folder structure

```
frontend/
├── public/                 favicon
├── src/
│   ├── api/                axios.js, authApi, profileApi, draftApi, aiApi
│   ├── components/
│   │   ├── layout/         AuthLayout, AppLayout, Sidebar, PageHeader
│   │   ├── routes/         ProtectedRoute, GuestRoute
│   │   └── ui/             Button, Input, Chip, SegmentedControl, Badge, Card,
│   │                       Loader, EmptyState, ConfirmDialog, Logo, Avatar
│   ├── context/            AuthContext
│   ├── hooks/              useDebounce
│   ├── pages/              Landing, Register, Login, ForgotPassword, Dashboard,
│   │                       Write, SmartReply, Proofread, History, Profile
│   ├── utils/              storage, validators, format, options
│   ├── App.jsx             routes
│   └── main.jsx
├── tailwind.config.js
└── vite.config.js
```

## Progress

- [x] Project setup, theme and reusable components
- [x] Landing page
- [x] Registration, login and forgot password with form validation
- [x] JWT authentication, protected routes and session expiry handling
- [x] App layout with sidebar, mobile menu and bottom navigation
- [x] Dashboard with draft summary from the backend
- [x] Write, Smart Reply and Proofread pages (AI responses connected in Week 08)
- [x] Draft history with search, filter, open, copy and delete
- [x] Profile settings and delete all history
- [ ] Admin dashboard

## Expected backend responses

All requests use JSON. Private requests send `Authorization: Bearer <token>`.
Errors should return `{ "success": false, "message": "..." }` and the correct status code.
express-validator errors can be returned as `errors: [{ "path": "email", "msg": "..." }]`.

| Request | Success response |
|---|---|
| `POST /auth/register` `{ fullName, email, password }` | `201 { token, user: { _id, fullName, email, role } }` – duplicate email: `409` |
| `POST /auth/login` `{ email, password }` | `200 { token, user }` – wrong details: `401`, blocked: `403` |
| `POST /auth/logout` | `200 { success: true }` |
| `POST /auth/forgot-password` `{ email }` | `200 { success: true }` |
| `GET /profile` | `{ profile: { fullName, designation, institution, idNumber, phone, defaultTone, outputLanguage } }` |
| `PUT /profile` (same fields, no email) | `{ profile }` – should also update `user.fullName` |
| `GET /drafts?search=&type=email\|message` | `{ drafts: [ { _id, title, subject, body, messageType, tone, feature, createdAt } ] }` |
| `GET /drafts/summary` | `{ summary: { total, emails, messages, thisWeek }, recent: [ ...5 drafts ] }` |
| `GET /drafts/:id` | `{ draft }` |
| `POST /drafts` `{ feature, messageType, purpose, tone, length, inputText, title, subject, body }` | `201 { draft }` |
| `DELETE /drafts/:id` and `DELETE /drafts` | `{ success: true }` |
| `POST /ai/generate` `{ idea, messageType, purpose, tone, length }` | `{ subject, body }` – not ready yet: `501` |
| `POST /ai/refine` `{ currentText, action, tone }` | `{ body }` |
| `POST /ai/reply` `{ receivedMessage, tone }` | `{ replies: [ { label, text } ] }` |
| `POST /ai/proofread` `{ text, level }` | `{ corrected, changes: [ { from, to, reason } ] }` |

Note: the `title` field was added to drafts so History can show a title for short messages
that have no subject.

## Team

| Member | ID | Role |
|---|---|---|
| Mahir Shahriar Mahi (Team Leader) | 11230321436 | Frontend Development |
| Radia Akhter Mim | 11230321490 | Backend Development |
| Tania Islam Eva | 11230321453 | Database Management |
| MD Awal Sheikh | 11240321772 | AI Integration |
