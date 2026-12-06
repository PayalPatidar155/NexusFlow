<h1 align="center">⚡ NexusFlow – Frontend</h1>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Build-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Status-Week%202%20Done-success" />
  <img src="https://img.shields.io/badge/Data-Dummy-orange" />
</p>

> 🌐 A website to watch IoT sensor data (🌡️ temperature, 📈 pressure) and create alert rules without coding.
> This repo has the **frontend** part.

---

## ✅ Progress

| Week | Status | Work |
| --- | --- | --- |
| 🧱 Week 1 | ✅ Done | Setup, Sidebar, Navbar, Dashboard |
| 📄 Week 2 | ✅ Done | All pages with dummy data |
| 🔌 Week 3 | ⏳ Next | Backend + live data |
| 🚀 Week 4 | ⏳ Next | Integration, testing, demo |

---

## 🧱 Week 1 – Foundation

- ⚙️ React + Vite + Tailwind setup
- 🧭 Sidebar, Navbar and routing
- 📊 Dashboard:
  - 🔢 4 KPI cards (Total Sensors, Active Sensors, Active Rules, Critical Alerts)
  - 🌡️ Temperature chart
  - 📈 Pressure chart
  - 🔔 Recent Alerts
  - 🖥️ Device Status table
- 📱 Works on mobile and desktop

## 📄 Week 2 – All Pages

- 🔐 Login and Register
- 🖥️ Devices: search, filter, add device
- ⚡ Live Telemetry: live-style readings
- 🔀 Workflows: rule list and preview
- 🚨 Alerts: filters and Resolve button
- ⚙️ Settings: limits, switches, Save and Reset
- 🧩 Reusable components

> ℹ️ All pages use **dummy data** for now.

---

## 🛠️ Tech Used

| Tool | Why |
| --- | --- |
| ⚛️ React + Vite | Build the website |
| 🎨 Tailwind CSS | Design |
| 🧭 React Router | Page navigation |
| 📊 Recharts | Charts |
| 🔣 Lucide React | Icons |
| 🌐 Axios | API calls (Week 3) |
| 🔴 Socket.IO Client | Live data (Week 3) |

---

## ▶️ How to Run

```bash
git clone <your-repo-url>
cd nexusflow-frontend
npm install
npm run dev
```

Open 👉 http://localhost:5173

---

## 📁 Folders

- 🧩 `src/components`: reusable parts
- 📄 `src/pages`: one file per page
- 🧱 `src/layouts`: sidebar + navbar frame
- 🗂️ `src/data`: dummy data
- 🔌 `src/services`: API code (Week 3)

---

## 📸 Screenshots

![Dashboard](screenshots/dashboard.png)
![Devices](screenshots/devices.png)
![Live Telemetry](screenshots/telemetry.png)
![Alerts](screenshots/alerts.png)
![Workflows](screenshots/workflows.png)
![Settings](screenshots/settings.png)
![Login](screenshots/login.png)

---

## 🔜 Next (Week 3–4)

- 🔌 Connect backend APIs
- ⚡ Real-time data with Socket.IO
- ⏳ Loading and error messages
- 🔀 Add Member 2's workflow builder
- 🧪 Testing and final demo

---

## 👥 Team

| Member | Role |
| --- | --- |
| 👤 Member 1 | 🎨 Frontend (this repo) |
| 👤 Member 2 | 🔀 Workflow builder |
| 👤 Member 3 | 🗄️ Backend |
| 👤 Member 4 | [role] |
