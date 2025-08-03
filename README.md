# 🩺 NirogGyan - Healthcare Appointment Booking

NirogGyan is a modern healthcare appointment booking web application built using React. Users can browse doctors, search by name or specialization, view profiles, and book appointments. The UI is styled with Material UI (MUI) and designed to be clean and responsive.

---

## 🧰 Tools / Libraries Used

- **React.js** – Frontend UI library
- **React Router DOM** – Routing between pages
- **Material UI (MUI)** – UI components and icons
- **JavaScript (ES6+)**
- **HTML5 & CSS3**
- **Git & GitHub**

---

## 📦 Installed NPM Packages

```bash
npm install
npm install react-router-dom
npm install @mui/material @emotion/react @emotion/styled
npm install @mui/icons-material
```

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/nirogyan-booking-healthcare.git
cd nirogyan-booking-healthcare
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm start
```

Visit the app in your browser: `http://localhost:3000`

---

## ✨ Features

- 🔍 Search doctors by name or specialization
- 👨‍⚕️ View detailed doctor profiles
- 📅 Book appointments via form
- 🔁 Route-based navigation using React Router
- 🧩 Clean and responsive UI with MUI
- 🚨 Form validation and submission confirmation alerts

---

## 🐞 Challenges Faced & Solutions

| Challenge | Solution |
|----------|----------|
| Search input not updating when cleared | Used `useEffect` with state to dynamically filter and reset doctors list on input change |
| Accessing doctor details from dynamic route | Used `useParams()` from React Router to extract `:id` from URL |
| Managing conditional rendering | Checked `Object.keys(doctor).length === 0` to display loader or doctor details appropriately |

---