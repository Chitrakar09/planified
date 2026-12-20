# ✨ Planified — Make Every Day Count

**Live Demo:** [planified.vercel.app](https://planified.vercel.app/)

Planified is a simple, responsive task manager for organizing your day and staying on top of deadlines. Create tasks, set priorities and due dates, track progress, and quickly find what needs your attention. Your tasks and profile stay saved in your browser.

---

## 🧭 Table of Contents

- [✨ About the Project](#-about-the-project)
- [🚀 Features](#-features)
- [🛠 Tech Stack](#-tech-stack)
- [📁 Folder Structure](#-folder-structure)
- [⚙️ Getting Started](#-getting-started)
- [📦 Installation & Setup](#-installation--setup)
- [💻 Usage](#-usage)
- [🧭 Navigation](#-navigation)
- [🚢 Deployment](#-deployment)
- [🔗 Connect With Me](#-connect-with-me)
- [📄 License](#-license)

---

## ✨ About the Project

Planified is a personal productivity app built to make task planning straightforward. Its dashboard highlights today's, upcoming, and overdue tasks, while dedicated task lists help you search, filter, sort, and review your work.

The app runs entirely in the browser: tasks and your username are stored in `localStorage`. There is no account service or remote database, so your data remains specific to the browser and device where you use Planified.

---

## 🚀 Features

- ✅ **Task management:** Create, edit, and delete tasks
- 🏷️ **Statuses and priorities:** Track tasks as Todo, Ongoing, or Completed, with Low, Medium, and High priority
- 📅 **Due dates:** See today's, upcoming, and overdue work at a glance
- 📊 **Dashboard:** View task totals and completion progress
- 🔎 **Search and filters:** Find tasks by title or description and filter by status, priority, or due date
- ↕️ **Sorting and pagination:** Organize task lists and page through results
- 👤 **Personalized profile:** Set and update the name displayed in the app
- 🧹 **Data management:** Delete all tasks from Settings with a confirmation step
- 📱 **Responsive interface:** Use the app on desktop and mobile
- 💾 **Browser storage:** Keep tasks and profile details between visits on the same browser

---

## 🛠 Tech Stack

- **React 19** with **TypeScript**
- **Vite 8** for development and production builds
- **Tailwind CSS 4** for styling
- **React Router 8** for client-side routing
- **Lucide React** for icons
- **Browser `localStorage`** for persistence

---

## 📁 Folder Structure

```text
src/
├── App.tsx
├── main.tsx
├── index.css
├── components/
│   ├── common/
│   ├── customUi/
│   ├── dashboard/
│   ├── layout/
│   └── taskPage/
├── contexts/
│   ├── taskContext.ts
│   └── userContext.ts
├── lib/
│   ├── cn.ts
│   ├── format.ts
│   └── taskConfig.ts
├── pages/
│   ├── HomePage.tsx
│   ├── SettingsPage.tsx
│   └── TaskListPage.tsx
└── utils/
    ├── pageConfig.ts
    ├── pageStatHelper.ts
    ├── taskFilterHelpers.ts
    ├── taskHelpers.ts
    └── types/
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js compatible with Vite 8 (Node.js 20.19+ or 22.12+)
- npm
- Git

---

## 📦 Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/Chitrakar09/planified.git
cd planified
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite (typically [http://localhost:5173](http://localhost:5173)).

No environment variables or backend services are required.

---

## 💻 Usage

Available npm scripts:

```bash
npm run dev      # Start the Vite development server
npm run build    # Type-check and create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

Enter a username when prompted, then add tasks from the dashboard or task-list pages. Each task can have a description, status, priority, and due date. Use Settings to update your username or delete all tasks.

> **Data note:** Planified stores information in this browser's local storage. It is not synced between devices, and clearing this browser's site data will remove it.

---

## 🧭 Navigation

| Route | Description |
| --- | --- |
| `/` | Dashboard with task statistics and today's, upcoming, and overdue tasks |
| `/all` | Search and manage all tasks |
| `/today` | Tasks due today |
| `/upcoming` | Tasks with future due dates |
| `/overdue` | Tasks past their due date |
| `/completed` | Completed tasks |
| `/settings` | Update your username or delete all tasks |

---

## 🚢 Deployment

The production build is suitable for Vercel and other static hosting providers:

```bash
npm run build
```

Vercel deployment is configured in `vercel.json`, including a rewrite to `index.html` so client-side routes work when opened directly.

---

## 🔗 Connect With Me

I’m **Pratyush Chitrakar**, a CSIT student at TU and a passionate web developer.

- 🌐 Website: [pratyushchitrakar.com.np](https://www.pratyushchitrakar.com.np/)
- 📫 Email: [chitrakarpratyush@gmail.com](mailto:chitrakarpratyush@gmail.com)
- 💼 LinkedIn: [@pratyush-chitrakar](https://www.linkedin.com/in/pratyush-chitrakar/)
- 💻 GitHub: [@Chitrakar09](https://github.com/Chitrakar09)
- 📸 Instagram: [@chitrakar_09](https://www.instagram.com/chitrakar_09)
- 📘 Facebook: [@Chitrakar Piyush](https://www.facebook.com/chitrakar09)

---

## 📄 License

No license file is currently included in this repository.

---

**Made with ❤️ using React, TypeScript, and Vite.**

> _Plan it. Do it. Feel the progress._
