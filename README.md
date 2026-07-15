<div align="center">

# ✅ Full-Stack Todo Web App

A simple, no-login todo web app built with **React** and **PHP + MySQL**.

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

</div>

---

## 📖 About

No account, no login — just tasks. Instead of a full auth system, the backend tracks your tasks using a **visitor ID cookie**, so you get your own private task list without ever signing up.

This is a full-stack **web app** — run the frontend and backend locally to use it in your browser.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📝 **Task Management** | Add, edit, check off, and delete tasks |
| 📊 **Stats Dashboard** | See total, completed, and pending task counts at a glance |
| 🍪 **Visitor Tracking** | No login required — a visitor cookie keeps your task list private |
| 🌙 **Dark UI** | Responsive, dark-themed interface built with Tailwind CSS |

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- Tailwind CSS
- Vite

**Backend**
- PHP (Apache web server / XAMPP)
- MySQL Database

---

## 📂 Project Structure

```
todo-list/
├── client/                      # React frontend code
│   ├── public/                  # Favicon & assets
│   ├── src/
│   │   ├── main.jsx             # React entry point
│   │   ├── App.jsx              # App layout and routes
│   │   ├── layout/               # Header & Footer
│   │   ├── pages/                # Main page (Index.jsx)
│   │   ├── components/           # TodoItem, CreateTodo, Overview
│   │   └── services/             # todoService.js (API requests)
│   └── package.json
│
└── server/                      # PHP backend code
    ├── api/todos/                # API files (create, read, update, delete)
    ├── config/                   # DB connection and SQL schema
    └── middleware/                # CORS and visitor cookie middleware
```

---

## 🚀 Setup Instructions

### 1️⃣ Database Setup
1. Open **phpMyAdmin**.
2. Create a new database named `todolist`.
3. Import the SQL tables using `server/config/schema.sql`.

### 2️⃣ Backend Server Setup
1. Move the project folder into your local server directory (e.g. `htdocs` for XAMPP).
2. Copy `server/config/env.example.php` and rename it to `env.php`.
3. Open `server/config/env.php` and update it with your local MySQL credentials.
4. Start **Apache** and **MySQL** in your XAMPP control panel.

### 3️⃣ Frontend App Setup
1. Open your terminal in the `client` directory.
2. Run the following commands:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local web address (usually `http://localhost:5173`) in your browser. 🎉