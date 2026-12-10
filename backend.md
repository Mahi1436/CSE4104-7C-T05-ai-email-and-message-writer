# Backend Documentation (`backend/`)

**Project:** AI Email and Message Writer (`CSE4104-7C-T05`)  
**Runtime / Module Type:** Node.js (ES Modules — `"type": "module"`)

---

## 1. Overview & Tech Stack

The backend is built with **Express 5** and **MongoDB (Mongoose)** using a modular MVC-style layout (`config/`, `models/`, `middlewares/`, `controllers/`, `routes/`).

| Package | Version | Purpose | Status in Code |
|---|---|---|---|
| `express` | `^5.3.0` | HTTP server & routing | Active |
| `mongoose` | `^9.12.3` | MongoDB ODM & schemas | Active |
| `dotenv` | `^18.0.9` | Environment variable loading | Active |
| `cors` | `^2.8.6` | Cross-origin resource sharing | Active |
| `bcryptjs` | `^3.0.3` | Password hashing & comparison | Active |
| `jsonwebtoken` | `^9.0.3` | JWT signing & verification | Active |
| `@google/genai` | `^3.7.0` | Google Gemini SDK | Installed (not yet wired) |
| `helmet` | `^8.3.0` | Security headers | Installed (not yet mounted in `index.js`) |
| `morgan` | `^1.12.1` | HTTP request logger | Installed (not yet mounted in `index.js`) |
| `nodemon` | `^3.1.14` | Dev auto-reload (`npm run dev`) | Dev dependency |

---

## 2. Directory Structure

```text
backend/
├── .env.example
├── package.json
├── package-lock.json
└── src/
    ├── index.js
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── ai.controller.js
    │   ├── auth.controller.js
    │   ├── draft.controller.js
    │   ├── health.controller.js
    │   └── profile.controller.js
    ├── middlewares/
    │   └── auth.middleware.js
    ├── models/
    │   ├── AIRequestLog.js
    │   ├── Draft.js
    │   ├── PasswordReset.js
    │   ├── Profile.js
    │   └── User.js
    └── routes/
        ├── admin.routes.js
        ├── ai.routes.js
        ├── auth.routes.js
        ├── draft.routes.js
        ├── health.routes.js
        └── profile.routes.js
```

---

## 3. Server Entry Point & Database Configuration

### `src/index.js`
- Loads `.env` via `dotenv.config()`.
- Reads `PORT` (defaults to `5000`).
- Applies `cors()` and `express.json()` middlewares.
- Mounts route modules:
  - `/api/health` → `health.routes.js`
  - `/api/auth` → `auth.routes.js`
  - `/api/ai` → `ai.routes.js`
  - `/api/profile` → `profile.routes.js`
  - `/api/drafts` → `draft.routes.js`
  - `/api/admin` → `admin.routes.js`
- Connects to MongoDB via `connectDB()` before calling `app.listen(PORT)`.

### `src/config/db.js`
- Reads `process.env.MONGO_URI`; exits with code `1` if undefined or if connection fails.
- Logs host on connection and warns on `disconnected` events.

### Environment Variables
Defined in `.env.example`:
- `NODE_ENV=development`
- `PORT=5000`
- `MONGO_URI=mongodb://127.0.0.1:27017/ai-email-writer`

Additional variable required at runtime (used in `auth.controller.js` and `auth.middleware.js`):
- `JWT_SECRET` — secret key for signing and verifying 7-day JWTs.

### NPM Scripts (`package.json`)
- `npm run dev` — runs `nodemon src/index.js`
- `npm start` — runs `node src/index.js`

---

## 4. Middlewares (`src/middlewares/auth.middleware.js`)

| Middleware | Behavior |
|---|---|
| `protect` | Checks `Authorization: Bearer <token>`. Verifies JWT using `process.env.JWT_SECRET` and attaches decoded payload (`{ id, role }`) to `req.user`. Returns `401` if missing or invalid/expired. |
| `adminOnly` | Checks `req.user && req.user.role === 'admin'`. Returns `403` (`Access denied. Admin only.`) otherwise. |

---

## 5. Database Models (`src/models/`)

### `User` (`User.js`)
| Field | Type / Constraints |
|---|---|
| `fullName` | `String`, required, minlength `2`, maxlength `60`, trimmed |
| `email` | `String`, required, unique, lowercase |
| `password` | `String`, required, minlength `8`, `select: false` |
| `role` | `String`, enum `['user', 'admin']`, default `'user'` |
| `status` | `String`, enum `['active', 'blocked']`, default `'active'` |
| `timestamps` | `createdAt`, `updatedAt` |

### `Profile` (`Profile.js`)
| Field | Type / Constraints |
|---|---|
| `user` | `ObjectId` ref `User`, required, unique |
| `designation` | `String`, maxlength `80`, default `''` |
| `institution` | `String`, maxlength `120`, default `''` |
| `idNumber` | `String`, maxlength `30`, default `''` |
| `phone` | `String`, default `''` |
| `defaultTone` | `String`, enum `['Formal', 'Professional', 'Friendly', 'Persuasive']`, default `'Formal'` |
| `outputLanguage` | `String`, enum `['English', 'Bangla']`, default `'English'` |

### `Draft` (`Draft.js`)
| Field | Type / Constraints |
|---|---|
| `user` | `ObjectId` ref `User`, required |
| `feature` | `String`, enum `['write', 'smart_reply', 'proofread']`, default `'write'` |
| `messageType` | `String`, enum `['email', 'message']`, default `'email'` |
| `purpose` | `String`, default `'Request'` |
| `tone` | `String`, enum `['Formal', 'Professional', 'Friendly', 'Persuasive']`, default `'Formal'` |
| `length` | `String`, enum `['Short', 'Medium', 'Detailed']`, default `'Medium'` |
| `inputText` | `String`, required, maxlength `1000` |
| `subject` | `String`, maxlength `200`, default `''` |
| `body` | `String`, required, maxlength `5000` |
| `timestamps` | `createdAt`, `updatedAt` |

**Indexes:** `{ user: 1, createdAt: -1 }` and `{ user: 1, messageType: 1 }`.

### `PasswordReset` (`PasswordReset.js`)
| Field | Type / Constraints |
|---|---|
| `user` | `ObjectId` ref `User`, required |
| `tokenHash` | `String`, required |
| `expiresAt` | `Date`, required (TTL index with `expireAfterSeconds: 0`) |
| `used` | `Boolean`, default `false` |

### `AIRequestLog` (`AIRequestLog.js`)
| Field | Type / Constraints |
|---|---|
| `user` | `ObjectId` ref `User`, required |
| `feature` | `String`, enum `['generate', 'refine', 'reply', 'proofread']`, required |
| `status` | `String`, enum `['success', 'failed']`, required |
| `timestamps` | `createdAt`, `updatedAt` |

---

## 6. API Endpoints

### Health (`/api/health`)
| Method | Endpoint | Auth | Controller | Behavior |
|---|---|---|---|---|
| `GET` | `/api/health` | Public | `healthCheck` | Returns `200` with `{ success: true, message: 'AI Study Assistant API is running', timestamp }`. |

### Authentication (`/api/auth`)
| Method | Endpoint | Auth | Controller | Behavior |
|---|---|---|---|---|
| `POST` | `/api/auth/register` | Public | `register` | Validates `fullName`, `email` (must contain `@`), and `password` (min 8 chars). Checks duplicate email (`409`), hashes password with `bcryptjs` (salt rounds `10`), creates `User` and an associated `Profile`, and returns `201` with a 7-day JWT. |
| `POST` | `/api/auth/login` | Public | `login` | Looks up user by lowercase email with `+password`, rejects `status === 'blocked'` (`403`), verifies password with `bcrypt.compare`, and returns `200` with `token` and `{ id, fullName, role }`. |

### Profile (`/api/profile`)
| Method | Endpoint | Auth | Controller | Behavior |
|---|---|---|---|---|
| `GET` | `/api/profile` | `protect` | `getProfile` | Fetches the user's `Profile` populated with `user` (`fullName`, `email`, `role`). Returns `404` if missing. |
| `PUT` | `/api/profile` | `protect` | `updateProfile` | Updates `defaultTone`, `outputLanguage`, `designation`, `institution`, `idNumber`, and `phone` and returns the updated profile. |

### Drafts (`/api/drafts`)
| Method | Endpoint | Auth | Controller | Behavior |
|---|---|---|---|---|
| `POST` | `/api/drafts` | `protect` | `saveDraft` | Validates `inputText` and `body` (`400` if missing), saves a `Draft` owned by `req.user.id`, and returns `201`. |
| `GET` | `/api/drafts` | `protect` | `getDrafts` | Returns all drafts for `req.user.id` sorted newest first (`createdAt: -1`) along with `count`. |
| `DELETE` | `/api/drafts/:id` | `protect` | `deleteDraft` | Deletes draft matching `_id` and `user: req.user.id`; returns `404` if not found. |

### AI (`/api/ai`) — Placeholder
| Method | Endpoint | Auth | Controller | Behavior |
|---|---|---|---|---|
| `POST` | `/api/ai/generate` | `protect` | `generateMessage` | Currently a stub returning `501` (`{ success: false, message: 'AI feature coming soon' }`). |

### Admin (`/api/admin`) — Placeholder
| Method | Endpoint | Auth | Handler | Behavior |
|---|---|---|---|---|
| `GET` | `/api/admin/stats` | `protect`, `adminOnly` | Inline route handler | Currently a stub returning `200` (`{ success: true, message: 'Admin stats' }`). |

---

## 7. Implementation Status Summary

### Built & Functional
- Express app setup, MongoDB connection (`db.js`), and `/api/health` endpoint.
- All 5 Mongoose schemas (`User`, `Profile`, `Draft`, `PasswordReset`, `AIRequestLog`).
- JWT protection (`protect`) and role guard (`adminOnly`).
- User registration (auto-creating a `Profile` record) and login with blocked-account check.
- Profile retrieval and update endpoints.
- Draft creation, listing, and deletion endpoints scoped to the authenticated user.

### Prepared / Pending Implementation
- **AI Integration (`@google/genai`):** `POST /api/ai/generate` is stubbed (`501`); refine, smart-reply, proofreading endpoints, and logging via `AIRequestLog` are not yet implemented.
- **Password Recovery:** `PasswordReset` model is defined, but forgot/reset password routes and email sending are not yet implemented.
- **Profile Password Change & User Info Update:** No password-change endpoint or `fullName` update in `profile.controller.js`.
- **Draft Search / Pagination / Clear-All:** `GET /api/drafts` currently returns all drafts without pagination/search filters, and there is no `GET /api/drafts/:id` or `DELETE /api/drafts` (delete all).
- **Admin Features:** `GET /api/admin/stats` is a stub; user listing, search, block/unblock, user deletion, and `AIRequestLog` aggregations are not yet implemented.
- **Security & Logging Middleware:** `helmet` and `morgan` are in `package.json` but not yet registered in `src/index.js`; `.env.example` does not yet list `JWT_SECRET` or `GEMINI_API_KEY`.
