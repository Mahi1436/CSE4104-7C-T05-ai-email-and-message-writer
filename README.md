
<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=180&section=header&text=AI%20Email%20and%20Message%20Writer&fontSize=32&fontAlignY=38&animation=fadeIn&fontColor=ffffff" width="100%"/>

<a href="https://readme-typing-svg.demolab.com">
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=3000&pause=1000&color=8E75FF&center=true&vCenter=true&width=650&lines=Write+Smarter.+Communicate+Better.;Powered+by+Google+Gemini+AI;Your+Smart+AI+Writing+Assistant" alt="Typing SVG"/>
</a>

**An AI-powered web application that helps users generate professional emails and messages quickly and effortlessly using Google Gemini AI.**

![AI](https://img.shields.io/badge/AI-Google_Gemini-8E75FF?style=for-the-badge)
![React](https://img.shields.io/badge/Frontend-React.js-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)

</div>

---

## 📌 1. Project Title

### 💌 AI Email and Message Writer

<div align="left">

![Course](https://img.shields.io/badge/Course-CSE_4104-2563EB?style=flat-square)
![Team](https://img.shields.io/badge/Team-CSE4104--7C--T05-7C3AED?style=flat-square)
![Section](https://img.shields.io/badge/Section-7C-059669?style=flat-square)

</div>

**Course:** CSE 4104 – Software Development III (Fall 2026)  
**Team:** CSE4104-7C-T05  
**Section:** 7C

AI Email and Message Writer is a web-based application designed to help users write clear, professional, and context-appropriate emails and short messages using Artificial Intelligence.

---

## 👥 2. Team Information

This project is developed by a team of four members as part of the Software Development III course.

| No. | Team Member Name | Student ID | Role |
|:---:|---|:---:|---|
| 🥇 1 | Mahir Shahriar Mahi (Team Leader) | 11230321436 | Frontend Development |
| 🥈 2 | Radia Akhter Mim | 11230321490 | Backend Development |
| 🥉 3 | Tania Islam Eva | 11230321453 | Database Management |
| 🤖 4 | MD Awal Sheikh | 11240321772 | AI Integration |

---

## 🎯 3. Project Objectives

The main objectives of this project are:

- ✉️ To generate complete emails and messages from short ideas.
- 🎨 To allow users to customize messages by selecting purpose, tone, and length.
- 💬 To suggest suitable replies to received messages.
- 📝 To correct grammatical errors and improve users' existing drafts.
- 🌐 To support Bangla and Banglish input for English message generation.
- 📂 To save generated drafts so users can access and reuse them later.
- 💡 To provide a simple, responsive, and user-friendly writing assistant.
- 🚀 To help users communicate more professionally and confidently.

---

## 🚀 4. Features

The application provides AI-powered writing tools along with account and draft management features.

### 🔐 4.1 User Authentication

- User registration with full name, email, and password.
- Secure login and logout functionality.
- Forgot password and password recovery through email.
- Secure access to private user accounts.

### ✍️ 4.2 AI Message Writer

- Generate complete emails and short messages from simple ideas.
- Support both Email and Short Message generation.
- Automatically generate appropriate email subjects and message bodies.
- Allow users to edit generated content before copying or saving.
- Copy generated messages with one click.
- Regenerate messages to receive alternative versions.
- Support ideas of up to 1000 characters.
- Accept English, Bangla, and Banglish input.

### 🎛️ 4.3 Purpose, Tone, and Length Options

Users can customize generated messages according to their communication needs.

**📌 Purpose:**

- Application
- Request
- Follow-up
- Complaint
- Apology
- Thank You
- Job Application

**🎭 Tone:**

- Formal
- Professional
- Friendly
- Persuasive

**📏 Length:**

- Short
- Medium
- Detailed

### ⚡ 4.4 Quick Refine

Users can improve an existing draft using one-click AI options:

- ✂️ Make Shorter
- 🎩 More Formal
- 😊 Friendlier
- 📝 Fix Grammar

### 💬 4.5 Smart Reply

- Paste a received email or message.
- Select the preferred reply tone.
- Generate three different reply suggestions.
- Select, edit, and copy a suitable reply.

### 🧠 4.6 AI Proofreading

- Check spelling and grammatical errors.
- Improve sentence structure and clarity.
- Provide three proofreading levels:
  - Fix Mistakes Only
  - Fix and Improve
  - Rewrite Professionally
- Highlight changes in corrected text.
- Display each detected change with a reason.

### 🌏 4.7 Bangla and Banglish Input Support

- Allow users to express their ideas in Bangla or Banglish.
- Convert Bangla and Banglish input into polished English emails or messages.
- Follow the profile's output-language preference where applicable.

### 📚 4.8 Draft History

- Save generated messages to personal history.
- View previously generated emails and messages.
- Search and filter saved drafts.
- Open, copy, and delete saved drafts.
- Permanently delete all personal draft history.

### 👤 4.9 User Profile

- Maintain personal profile information.
- Save and update full name, designation, institution, ID, and phone number.
- Set default writing tone and output language.
- View and manage personal account information.

### 🛡️ 4.10 Admin Panel

- Provide a separate admin login and dashboard.
- View total registered users.
- Monitor the number of generated messages.
- View active users and failed AI requests.
- Monitor statistics for today, the last 7 days, and the last 30 days.
- Search registered users by name or email.
- Block, unblock, and delete user accounts.
- Monitor system activities and AI usage.

> 🔒 **Privacy:** Administrators can view usage statistics and counts but cannot read users' private message content.

### 🤖 4.11 AI Integration Details

- **AI Platform:** Google Gemini API.
- **Node.js SDK:** `@google/genai` (official Google Gen AI SDK).
- **Default model:** `gemini-3.5-flash-lite`, configurable through `GEMINI_MODEL`.
- **Response format:** JSON mode for structured AI responses.
- **AI endpoints:**
  - `POST /api/ai/generate` — generates an email or short message.
  - `POST /api/ai/refine` — shortens, formalizes, makes a draft friendlier, or fixes grammar.
  - `POST /api/ai/reply` — generates three suggested replies.
  - `POST /api/ai/proofread` — corrects text and returns changes with reasons.
- AI endpoints are protected by the user's login token.
- Input is validated on the backend, with a maximum input length of 1000 characters.
- Gemini requests use a timeout and retry handling for temporary failures.
- AI output is parsed and checked for empty or duplicate results before it is returned.
- AI requests are recorded as successful or failed in `AIRequestLog`.
- Generated results can be edited, copied, and saved to draft history.
- Automated AI tests: 22 tests passed; a live test with a Gemini API key was completed.

---

## 🧰 5. Technology Stack

The project will use modern web technologies and AI integration tools to develop a reliable and responsive application.

| Category | Technology |
|---|---|
| 🎨 Frontend | React.js |
| ⚡ Frontend Build Tool | Vite |
| 🧭 Routing | React Router |
| 🔗 HTTP Client | Axios |
| 🖥️ Backend | Node.js |
| ⚙️ Backend Framework | Express.js |
| 🗄️ Database | MongoDB Atlas |
| 🧩 ODM | Mongoose |
| 🔐 Authentication | JWT & bcrypt |
| 🤖 AI Integration | Google Gemini API |
| 📧 Email Service | Nodemailer (SMTP) |
| 🚀 Frontend Deployment | Vercel |
| 🌐 Backend Deployment | Render |
| 📦 Version Control | GitHub |

### 🔍 Technology Overview

- **React.js:** Used to develop the interactive and responsive user interface.
- **Vite:** Provides frontend development tooling and build support.
- **Node.js:** Handles server-side operations and application logic.
- **Express.js:** Provides backend routing and API development.
- **MongoDB:** Stores user information, account details, and generated draft history.
- **Mongoose:** Manages MongoDB schemas and data operations.
- **JWT & bcrypt:** Used for authentication and password security.
- **Google Gemini API:** Powers AI-based message generation, smart replies, proofreading, and message refinement.
- **Nodemailer:** Handles email delivery for password recovery.
- **Vercel:** Used for frontend deployment.
- **Render:** Used for backend hosting and deployment.
- **GitHub:** Used for source code management and team collaboration.

---

## 📂 6. Repository Structure

The project follows a modular structure with separate AI, backend, frontend, diagrams, documents, and screenshots directories.

```text
CSE4104-7C-T05-ai-email-and-message-writer/
│
├── 📁 ai/
│   ├── README.md
│   ├── TEST_PLAN.md
│   └── prompts.md
│
├── 📁 backend/
│   ├── 📁 src/
│   │   ├── 📁 ai/
│   │   │   ├── errors.js
│   │   │   ├── gemini.js
│   │   │   ├── outputParser.js
│   │   │   ├── prompts.js
│   │   │   └── validators.js
│   │   │
│   │   ├── 📁 config/
│   │   │   └── db.js
│   │   │
│   │   ├── 📁 controllers/
│   │   │   ├── ai.controller.js
│   │   │   ├── auth.controller.js
│   │   │   ├── draft.controller.js
│   │   │   ├── health.controller.js
│   │   │   └── profile.controller.js
│   │   │
│   │   ├── 📁 middlewares/
│   │   │   └── auth.middleware.js
│   │   │
│   │   ├── 📁 models/
│   │   │   ├── AIRequestLog.js
│   │   │   ├── Draft.js
│   │   │   ├── PasswordReset.js
│   │   │   ├── Profile.js
│   │   │   └── User.js
│   │   │
│   │   ├── 📁 routes/
│   │   │   ├── admin.routes.js
│   │   │   ├── ai.routes.js
│   │   │   ├── auth.routes.js
│   │   │   ├── draft.routes.js
│   │   │   ├── health.routes.js
│   │   │   └── profile.routes.js
│   │   │
│   │   └── index.js
│   │
│   ├── 📁 test/
│   │   └── ai.test.js
│   ├── .env.example
│   ├── package-lock.json
│   └── package.json
│
├── 📁 diagrams/
│   ├── CSE4104-7C-T05_AIWorkflow.pdf
│   ├── CSE4104-7C-T05_ActivityDiagram.pdf
│   ├── CSE4104-7C-T05_ArchitectureDiagram.pdf
│   ├── CSE4104-7C-T05_ERDiagram.pdf
│   └── CSE4104-7C-T05_UseCaseDiagram.pdf
│
├── 📁 documents/
│   ├── CSE4104-7C-T05_AIIntegrationReport.pdf
│   ├── CSE4104-7C-T05_APICollection.json
│   ├── CSE4104-7C-T05_BackendProgress.pdf
│   ├── CSE4104-7C-T05_DatabaseDesign.pdf
│   ├── CSE4104-7C-T05_Proposal.pdf
│   ├── CSE4104-7C-T05_SRS.pdf
│   ├── CSE4104-7C-T05_SystemDesign.pdf
│   └── CSE4104-7C-T05_UIDesign.pdf
│
├── 📁 frontend/
│   ├── 📁 public/
│   ├── 📁 src/
│   ├── .env.example
│   ├── .gitignore
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── vite.config.js
│
├── 📁 screenshots/
│   ├── .gitkeep
│   ├── 01_ai_writer_banglish.png
│   ├── 02_quick_refine.png
│   ├── 03_smart_reply.png
│   ├── 04_ai_proofreading.png
│   └── 05_backend_integration.png
│
├── .gitignore
├── IMPLEMENTATION.md
├── README.md
├── backend.md
└── postman
```

> 📝 **Note:** The repository structure above reflects the folders and files visible in the current project screenshots.

---

## ⚙️ 7. Project Setup Instructions

Follow these instructions to set up and run the project locally.

### 📋 7.1 Prerequisites

Make sure the following tools are installed on your computer:

- [🟢 Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node.js)
- [🟠 Git](https://git-scm.com/)
- [🔵 Visual Studio Code](https://code.visualstudio.com/)
- MongoDB Atlas account
- Google Gemini API key

Verify Node.js and npm installation:

```bash
node -v
npm -v
```

Verify Git installation:

```bash
git --version
```

### 📥 7.2 Clone the Repository

Open a terminal and clone the project repository:

```bash
git clone https://github.com/Mahi1436/CSE4104-7C-T05-ai-email-and-message-writer.git
```

Navigate to the project directory:

```bash
cd CSE4104-7C-T05-ai-email-and-message-writer
```

Open the project in VS Code:

```bash
code .
```

### 🔧 7.3 Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend/` directory and configure the required environment variables according to the backend implementation.

**📄 Example configuration:**

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
GEMINI_API_KEY=your_google_gemini_api_key
```

Add the required SMTP configuration if the password recovery feature uses email delivery.

> ⚠️ **Important:** Use the actual environment variable names expected by the backend source code. Never commit real API keys, passwords, database credentials, or secrets to GitHub.

Start the backend development server:

```bash
npm run dev
```

If the project does not have a `dev` script, use the start command defined in `backend/package.json`.

### 💻 7.4 Frontend Setup

Open a new terminal from the project root and navigate to the frontend directory:

```bash
cd frontend
```

Install frontend dependencies:

```bash
npm install
```

Create a frontend `.env` file if required by the Vite configuration.

**📄 Example:**

```env
VITE_API_URL=http://localhost:5000
```

Use the correct backend URL and environment variable name required by the frontend implementation.

Start the frontend development server:

```bash
npm run dev
```

Vite will display a local URL in the terminal, usually:

```text
http://localhost:5173
```

Open the displayed URL in your browser to access the application.

### 🗄️ 7.5 Database Configuration

1. Create a MongoDB Atlas account.
2. Create a new MongoDB cluster.
3. Configure database access credentials.
4. Allow your development IP address in Network Access.
5. Copy the MongoDB connection string.
6. Add it to the backend `.env` file as required.
7. Start the backend and verify that the database connection is successful.

### 🤖 7.6 Gemini API Configuration

1. Visit [Google AI Studio](https://aistudio.google.com/).
2. Generate a Gemini API key.
3. Add the API key to the backend environment file.
4. Ensure the backend uses the official Google Gen AI SDK.
5. Test the API using a sample prompt before integrating it with the frontend.

> 🔐 **Security:** Gemini API credentials must remain on the backend. Do not expose the API key in frontend source code or public repositories.

### ▶️ 7.7 Running the Project

For local development, both servers must be running.

| Application | Command | Local URL |
|---|---|---|
| 🖥️ Backend | `npm run dev` | `http://localhost:5000` |
| 🌐 Frontend | `npm run dev` | `http://localhost:5173` |

Run each command from its respective `backend/` or `frontend/` directory.

### 🧯 7.8 Troubleshooting

- **Node/npm not recognized:** Reinstall Node.js and restart your terminal.
- **Port already in use:** Change the port in the environment configuration.
- **MongoDB connection error:** Verify the connection string, credentials, and IP allowlist.
- **Gemini API error:** Check the API key, API access, quota, and backend configuration.
- **Frontend cannot connect to backend:** Verify the API URL and backend server status.
- **Missing dependencies:** Run `npm install` inside the affected directory.

---

## 📊 8. Project Diagrams

All important system diagrams are available in the `diagrams/` folder.

| Diagram | Document |
|---|---|
| [🧠 AI Workflow Diagram](diagrams/CSE4104-7C-T05_AIWorkflow.pdf) | 📄 PDF |
| [🔄 Activity Diagram](diagrams/CSE4104-7C-T05_ActivityDiagram.pdf) | 📄 PDF |
| [🏗️ Architecture Diagram](diagrams/CSE4104-7C-T05_ArchitectureDiagram.pdf) | 📄 PDF |
| [🗃️ ER Diagram](diagrams/CSE4104-7C-T05_ERDiagram.pdf) | 📄 PDF |
| [👥 Use Case Diagram](diagrams/CSE4104-7C-T05_UseCaseDiagram.pdf) | 📄 PDF |

---

## 📚 9. Project Documents

All official project documents are available in the `documents/` folder.

| Document | File Format |
|---|---|
| [📘 Project Proposal](documents/CSE4104-7C-T05_Proposal.pdf) | PDF |
| [📋 Software Requirements Specification (SRS)](documents/CSE4104-7C-T05_SRS.pdf) | PDF |
| [🏗️ System Design Document](documents/CSE4104-7C-T05_SystemDesign%20.pdf) | PDF |
| [🎨 UI/UX Design Document](documents/CSE4104-7C-T05_UIDesign.pdf) | PDF |
| [⚙️ Backend Progress Report](documents/CSE4104-7C-T05_BackendProgress.pdf) | PDF |
| [🗄️ Database Design Document](documents/CSE4104-7C-T05_DatabaseDesign.pdf) | PDF |
| [🤖 AI Integration Report](documents/CSE4104-7C-T05_AIIntegrationReport.pdf) | PDF |
| [🧪 Postman API Collection](documents/CSE4104-7C-T05_APICollection.json) | JSON |

---

## 🎯 10. Project Scope and Limitations

### 🟢 In Scope

- Responsive web application for desktop and mobile browsers.
- User authentication and profile management.
- AI-powered message generation.
- Smart reply and proofreading.
- Bangla and Banglish input support.
- Draft history and management.
- Admin dashboard and user management.

### 🔴 Out of Scope

- Direct email sending from the application.
- Direct Gmail or WhatsApp account integration.
- Dedicated Android or iOS mobile application.
- Voice-based message input.

Users will copy their generated messages and send them through their preferred communication applications.

---

## 🚀 11. Development & Deployment

The project will be developed incrementally throughout the semester.

- ⚛️ Frontend development using React.js and Vite.
- 🖥️ Backend development using Node.js and Express.js.
- 🗄️ Database management using MongoDB Atlas and Mongoose.
- 🤖 AI integration using Google Gemini API.
- 🧪 API testing using Postman.
- 📦 Version control and collaboration using Git and GitHub.
- ▲ Frontend deployment using Vercel.
- 🌐 Backend deployment using Render.

For detailed implementation planning, see `IMPLEMENTATION.md`.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&height=120&section=footer&animation=fadeIn" width="100%"/>

### 💙 Developed with passion for innovation and AI.

**AI Email and Message Writer**

*Developed as an academic project for CSE 4104 – Software Development III (Fall 2026).*

![Made with](https://img.shields.io/badge/Made_With-Love-EC4899?style=for-the-badge)

</div>
