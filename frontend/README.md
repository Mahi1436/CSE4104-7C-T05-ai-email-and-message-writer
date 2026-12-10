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

## Pages

| Page | URL | Access |
|---|---|---|
| Landing | `/` | Everyone |
| Registration, Login, Forgot password | `/register`, `/login`, `/forgot-password` | Visitors |
| Dashboard | `/dashboard` | Logged-in users |
| Write (AI interaction) | `/write` (`/write?draft=<id>` opens a saved draft) | Logged-in users |
| Smart Reply | `/smart-reply` | Logged-in users |
| Proofread | `/proofread` | Logged-in users |
| History | `/history` | Logged-in users |
| Profile Settings | `/profile` | Logged-in users |
| Admin Dashboard | `/admin` | Admin only |
| Not found | any other URL | Everyone |

## Folder structure

```
frontend/
├── public/                 favicon
├── src/
│   ├── api/                axios.js, authApi, profileApi, draftApi, aiApi, adminApi
│   ├── components/
│   │   ├── layout/         AuthLayout, AppLayout, AdminLayout, Sidebar, PageHeader
│   │   ├── routes/         ProtectedRoute, GuestRoute, AdminRoute
│   │   └── ui/             Button, Input, Chip, SegmentedControl, Badge, Card,
│   │                       Loader, EmptyState, ConfirmDialog, Logo, Avatar
│   ├── context/            AuthContext
│   ├── hooks/              useDebounce
│   ├── pages/              Landing, Register, Login, ForgotPassword, Dashboard,
│   │                       Write, SmartReply, Proofread, History, Profile, NotFound
│   ├── pages/admin/        AdminDashboard
│   ├── utils/              storage, validators, format, options
│   ├── App.jsx             routes
│   └── main.jsx
├── tailwind.config.js
├── vercel.json             single-page app routing for Vercel
└── vite.config.js
```

## Features

- **Authentication:** registration, login, logout and forgot password. The JWT token is saved
  and added to every request. Expired sessions log the user out automatically.
- **Protected routes:** visitors are sent to the login page, normal users cannot open the admin page.
- **Form validation:** required fields, email format, password rules and clear error messages.
- **Responsive design:** sidebar on desktop, menu drawer on tablet, bottom navigation on mobile.
- **User experience:** loading indicators, success and error messages, empty states and
  confirmation dialogs before deleting.
- **AI pages:** Write, Smart Reply and Proofread send requests to the backend. Until the Gemini
  API is connected (Week 08), the backend answers `501` and the page shows a “coming soon”
  message. Users can still write and save messages themselves.

## Deployment (Vercel)

1. Import the repository in Vercel and set the root directory to `frontend`.
2. Add the environment variable `VITE_API_URL` with the live backend URL.
3. `vercel.json` makes page refreshes work on every route.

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
| `GET /admin/stats?range=today\|7d\|30d` | `{ stats: { totalUsers, newUsers, messagesGenerated, activeUsers, failedRequests, failedRate, daily: [ { label, count } ], featureUsage: { write, reply, proofread } } }` |
| `GET /admin/users?search=` | `{ users: [ { _id, fullName, email, role, status, createdAt, messageCount } ] }` |
| `PATCH /admin/users/:id/status` `{ status }` | `{ success: true }` |
| `DELETE /admin/users/:id` | `{ success: true }` |

## Team

| Member | ID | Role |
|---|---|---|
| Mahir Shahriar Mahi (Team Leader) | 11230321436 | Frontend Development |
| Radia Akhter Mim | 11230321490 | Backend Development |
| Tania Islam Eva | 11230321453 | Database Management |
| MD Awal Sheikh | 11240321772 | AI Integration |
