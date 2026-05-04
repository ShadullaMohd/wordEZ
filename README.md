# WriteEZ – Student Document & Resume Builder

WriteEZ is a premium, student-focused productivity tool for creating formatted assignments, resumes, notes, and documents quickly and efficiently. Built with the modern React + Express + Prisma stack.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS 3, Redux Toolkit, Framer Motion, React-Quill, pdf-lib (client-side PDF generation)
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** JWT (JSON Web Tokens) with bcrypt hashing
- **Security:** Helmet, Zod input validation (skeleton ready)

---

## Workspace Structure

- `/client` - React frontend application
- `/server` - Express backend API
- `/prisma` - Database schema and migrations
- `/docs` - Documentation

---

## Getting Started

### Prerequisites

1. Node.js (v18+ recommended)
2. PostgreSQL (Ensure you have a local instance running or a cloud DB URL like Supabase/Neon)

### 1. Environment Variables

Create a `.env` file in the **root** and **server** directories using `.env.example` as a template.

The critical variable in `.env` is:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/writeez?schema=public"
```

### 2. Database Setup

Navigate to your workspace root (or where `schema.prisma` is located) and generate the Prisma client/tables.

```bash
cd d:\WordEZ
npx prisma generate
npx prisma db push
```

*Note: `db push` will automatically create the tables in your PostgreSQL database based on the schema.*

### 3. Backend Setup

```bash
cd server
npm run dev
```

The backend server will run on `http://localhost:5000` (or the port defined in `.env`).

### 4. Frontend Setup

In a new terminal window:

```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:5173`.

---

## Core Features Implemented

1. **Premium Dashboard:** Modern SaaS UI with Framer Motion animations.
2. **Advanced Rich Text Editor:** Heavily customized Quill editor with Focus Mode capability and Word Count.
3. **Resume Builder:** Split view with live preview rendering and template switching (Modern vs Classic).
4. **Assignment Generator:** Multi-step wizard to auto-format academic documents with templates.
5. **Smart Notes System:** Highlight filtering (Revision Mode) and tagging system.
6. **Theme Support:** Native Dark/Light mode syncing with Tailwind CSS.
7. **Offline Status:** Native browser offline detection in the header.

---

## Future Improvements

- **Connect API:** Hook up the Redux slices (currently using mock JWT logic) to the fully scaffolded Express/Prisma backend.
- **Client-side PDF Engine:** We've stubbed `handleExportPDF`. Use the installed `pdf-lib` to grab the HTML canvas/text and render directly to PDF format on the browser side.
- **Caching & IndexedDB:** Currently offline mode triggers a UI state change. Implementation of real Offline Caching requires hooking `idb` into the save actions.
- **AI Assist:** Hook the editor up to OpenAI or Google Gemini for sentence rewriting inside the focus mode.
