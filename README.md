<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel" alt="Vercel" />
</p>

# 💡 IdeaVault — Startup Idea Discovery & Collaboration Hub

> **Your ideas, safely stored.** A platform where innovators share startup ideas, explore concepts posted by others, and engage through meaningful discussions.

### 🌐 Live Site: [https://ideavault-client-kmh1.vercel.app](https://ideavault-client-kmh1.vercel.app)

---

## 📸 Screenshots

<p align="center">
  <img src="./public/g1.png" alt="IdeaVault — Home page hero section (Light theme)" width="100%" />
</p>

<p align="center">
  <img src="./public/g2.png" alt="IdeaVault — Home page hero section (Alternate slide)" width="100%" />
</p>

---

## 📖 Overview

**IdeaVault** is a full-stack startup incubator and collaboration portal that empowers innovators to seed startup concepts, gather validation from the community, participate in detailed discussions, and track interactions — all wrapped in a polished, premium visual system with dark/light theme support.

The client is built with **Next.js 16** and **React 19**, uses **better-auth** for secure authentication (email/password + Google SSO), and communicates with a separate **Express.js + MongoDB** backend server via JWT-based token exchange.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🔐 **Authentication** | Email & password registration with dynamic complexity checks, Google Single Sign-On (SSO), and session guards protecting private routes |
| 💡 **Idea Catalog** | Browse a curated feed of startup concepts in a responsive grid with case-insensitive regex search (debounced) and instant category filtering |
| 💬 **Discussion Boards** | Comment threads under every idea with inline editing (Save/Cancel) and immediate deletion for authors |
| 📊 **Personal Dashboard (CRUD)** | "My Ideas" control center to create, update (via pre-filled modal forms), and delete your concepts with alert-dialog confirmations |
| 🔄 **Interaction Ledger** | "My Interactions" panel that maps all your comments back to their original ideas in collapsible accordion elements |
| 🎨 **Dark / Light Theme** | Global state-driven theme engine using CSS custom properties and Tailwind CSS v4 design tokens with smooth transitions |
| 👤 **User Profile** | Dedicated profile page with editable user information |
| 📱 **Responsive Design** | Fully responsive layout with a mobile-optimized navigation dropdown |
| 🚀 **Trending Ideas & FAQ** | Curated homepage sections including Trending Ideas, Innovation Engine, Founder Testimonials, and Startup FAQ |

---

## 🛠️ Technology Stack

### Frontend (Client)

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org/) | React framework with App Router, server components & React Compiler |
| [React 19](https://react.dev/) | UI library |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first CSS framework |
| [HeroUI](https://www.heroui.com/) (`@heroui/react`) | Pre-built component library (Dropdown, Avatar, Modal, etc.) |
| [better-auth](https://www.better-auth.com/) | Authentication with JWT plugin & Google OAuth |
| [react-hot-toast](https://react-hot-toast.com/) | Toast notification system |
| [React Icons](https://react-icons.github.io/react-icons/) + [Lucide React](https://lucide.dev/) | Icon libraries |
| [Raleway (Google Fonts)](https://fonts.google.com/specimen/Raleway) | Primary typeface |

### Backend (Server)

| Technology | Purpose |
|---|---|
| Node.js + Express.js | REST API server |
| MongoDB (Native Driver) | NoSQL database |
| `jose-cjs` | JWT verification against Next.js public JWKS endpoints |

---

## 📦 Dependencies

### Production Dependencies

| Package | Version |
|---|---|
| `next` | `16.2.6` |
| `react` | `19.2.4` |
| `react-dom` | `19.2.4` |
| `@heroui/react` | `^3.0.5` |
| `@heroui/styles` | `^3.0.5` |
| `better-auth` | `^1.6.11` |
| `@better-auth/mongo-adapter` | `^1.6.11` |
| `mongodb` | `^7.2.0` |
| `jose-cjs` | `^6.2.3` |
| `lucide-react` | `^1.16.0` |
| `react-icons` | `^5.6.0` |
| `react-hot-toast` | `^2.6.0` |
| `@gravity-ui/icons` | `^2.18.0` |

### Dev Dependencies

| Package | Version |
|---|---|
| `tailwindcss` | `^4` |
| `@tailwindcss/postcss` | `^4` |
| `babel-plugin-react-compiler` | `1.0.0` |
| `eslint` | `^9` |
| `eslint-config-next` | `16.2.6` |

---

## 🚀 Getting Started (Local Setup)

### Prerequisites

- **Node.js** ≥ 18.x
- **npm** (comes with Node.js)
- A **MongoDB** database (local or Atlas)
- (Optional) Google OAuth credentials for social login

### 1. Clone the repository

```bash
git clone https://github.com/RizviBR0/ideavault-client.git
cd ideavault-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root with the following keys:

```env
MONGODB_URI=your_mongodb_connection_string
GOOGLE_CLIENTID=your_google_client_id
GOOGLE_SECRET=your_google_client_secret
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=your_secret_key
NEXT_PUBLIC_SERVER_URL=http://localhost:8000
```

> **Note:** The `NEXT_PUBLIC_SERVER_URL` should point to your running backend server.

### 4. Run the development server

```bash
npm run dev
```

The app will be available at **[http://localhost:3000](http://localhost:3000)**.

### 5. Build for production (optional)

```bash
npm run build
npm start
```

---

## 🔗 Links

| Resource | URL |
|---|---|
| 🌐 **Live Site** | [https://ideavault-client-kmh1.vercel.app](https://ideavault-client-kmh1.vercel.app) |
| 📂 **Client Repository** | [https://github.com/RizviBR0/ideavault-client](https://github.com/RizviBR0/ideavault-client) |
| 📂 **Server Repository** | [https://github.com/RizviBR0/ideavault-server](https://github.com/RizviBR0/ideavault-server) |

---

<p align="center">
  Made with ❤️ using Next.js, React & Tailwind CSS
</p>
