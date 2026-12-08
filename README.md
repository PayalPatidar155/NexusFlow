## Project Overview

NexusFlow is a Visual IoT Telemetry and Rule Engine built using the MERN stack. It allows users to create visual workflows for monitoring IoT sensor data and generating alerts based on predefined conditions.

The platform provides a visual workflow builder where users can connect different nodes to create automated IoT data-processing pipelines.

**Example Workflow:**

`Turbine Sensor → Moving Average → Math → Condition → Alert / Webhook`

## Key Features

- Visual workflow creation using React Flow.
- Backend REST API development.
- Workflow creation, retrieval, updating, and deletion.
- Workflow activation and deactivation.
- MongoDB database integration.
- Workflow validation and compilation.
- Dynamic rule execution.
- Moving average calculation.
- Mathematical operations on sensor values.
- Condition-based alert generation.
- Webhook integration.
- Unit testing of backend rule-engine functionality.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| React Flow | Visual workflow builder |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| Socket.IO | Real-time communication |
| RxJS | Reactive data processing |
| Axios | HTTP requests for webhooks |
| Postman | API testing |
| Node.js Test Runner | Unit testing |

## Project Structure

```text
NexusFlow/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── engine/
│   │   ├── validator.js
│   │   ├── compiler.js
│   │   ├── condition.js
│   │   ├── operators.js
│   │   ├── ruleExecutor.js
│   │   └── webhook.js
│   │
│   ├── tests/
│   │   ├── ruleExecutor.test.js
│   │   └── validator.test.js
│   │
│   ├── .env
│   ├── package.json
│   └── README.md
│
└── frontend/
```

*Note: Adjust the folder structure above to match the actual repository.*

## Backend Installation and Setup

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project folder

```bash
cd NexusFlow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the backend root directory.

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/nexusflow
CLIENT_URL=http://localhost:5173
NODE_ENV=development
WEBHOOK_ALLOWED_HOSTS=
```

`CLIENT_URL` is the frontend URL. The backend uses it for Socket.IO and Express CORS configuration.

For webhook requests, configure `WEBHOOK_ALLOWED_HOSTS` with permitted HTTPS hostnames, separated by commas.

### 5. Start the backend server

```bash
npm run dev
```

## Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/workflows` | Create a workflow |
| GET | `/api/workflows` | Get all workflows |
| GET | `/api/workflows/:id` | Get a single workflow |
| PUT | `/api/workflows/:id` | Update a workflow |
| DELETE | `/api/workflows/:id` | Delete a workflow |
| POST | `/api/workflows/:id/activate` | Activate a workflow |
| POST | `/api/workflows/:id/deactivate` | Deactivate a workflow |

## Rule Engine Functionality

### 1. Workflow Validator
- Checks whether nodes and edges are valid.
- Detects duplicate node IDs.
- Checks source and target node references.
- Rejects unsupported node types.
- Validates condition operators.

### 2. Workflow Compiler
- Uses Kahn's Algorithm for topological sorting.
- Generates the node execution order.
- Detects cycles in the workflow graph.

### 3. Condition Evaluator
Supports the following operators:

- greaterThan
- lessThan
- equalTo
- greaterThanOrEqual
- lessThanOrEqual

### 4. Moving Average
- Calculates the average of sensor readings.
- Supports sliding-window calculations using RxJS operators.

### 5. Math Node
Supports:
- Addition
- Subtraction
- Multiplication
- Division

### 6. Dynamic Rule Executor
- Executes workflow nodes in compiled order.
- Processes sensor values.
- Performs mathematical calculations.
- Evaluates conditions.
- Generates alerts when conditions pass.

### 7. Webhook Integration
- Sends HTTP POST requests using Axios.
- Uses HTTPS-only webhook URLs.
- Supports hostname allowlisting.
- Includes request timeout and response handling.

## Backend Development Progress

### Week 1 – Backend API Development

- Configured Node.js and Express.js environment.
- Established MongoDB connection.
- Created the Workflow database model.
- Developed workflow CRUD REST APIs.
- Implemented workflow activation and deactivation.
- Organized backend code using routes, controllers, and services.
- Tested APIs using Postman.

### Week 2 – Workflow Engine Development

- Implemented workflow validation.
- Developed workflow compiler using topological sorting.
- Implemented cycle detection.
- Developed condition evaluation logic.
- Implemented moving average calculations.
- Added mathematical node execution.
- Developed dynamic rule execution.
- Added webhook integration using Axios.
- Created unit tests for rule-engine functionality.

## Testing

NexusFlow uses the built-in Node.js Test Runner for backend unit testing.

### Run Rule Executor Tests

```bash
node --test tests/ruleExecutor.test.js
```

**Currently verified test cases:**

| Test Case | Result |
|---|---|
| Alert generation above threshold | Passed |
| No alert below threshold | Passed |
| Moving average calculation | Passed |
| Math node execution | Passed |
| Webhook failure when URL is missing | Passed |

**Latest verified result:**
- Total tests: 5
- Passed: 5
- Failed: 0

### Run Validator Tests

```bash
node --test tests/validator.test.js
```

**Currently verified test case:**
- Valid workflow acceptance – Passed.

Additional validator and compiler test cases are planned, including duplicate node IDs, missing source nodes, missing target nodes, unknown node types, invalid condition operators, and valid graph compilation.

### Testing Tools

- Postman – REST API testing.
- Node.js Test Runner – Unit testing.
- Git and GitHub – Version control and collaboration.

## Future Enhancements

- Complete validator and compiler test coverage.
- Integrate live IoT telemetry streams.
- Connect the rule engine with real-time sensor data.
- Store generated alerts in MongoDB.
- Integrate Socket.IO for real-time dashboard updates.
- Complete frontend and backend integration.
- Verify actual webhook delivery.
- Perform performance and load testing.

## Team Contributions

This project is developed collaboratively by a four-member team.

| Member | Responsibility |
|---|---|
| Member 1 | Frontend Dashboard |
| Member 2 | Visual Workflow Builder |
| Member 3 | Backend APIs and Rule Engine |
| Member 4 | Database and Real-Time Telemetry |

## Project Status

The backend foundation and core rule-engine functionality have been implemented. Initial unit tests have passed successfully. Further testing, real-time telemetry integration, and complete frontend-backend integration are ongoing.

---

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

## ✅ Progress

| Week | Status | Work |
| --- | --- | --- |
| 🧱 Week 1 | ✅ Done | Setup, Sidebar, Navbar, Dashboard |
| 📄 Week 2 | ✅ Done | All pages with dummy data |
| 🔌 Week 3 | ⏳ Next | Backend + live data |
| 🚀 Week 4 | ⏳ Next | Integration, testing, demo |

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

## ▶️ How to Run

```bash
git clone <your-repo-url>
cd nexusflow-frontend
npm install
npm run dev
```

Open 👉 http://localhost:5173

## 📁 Folders

- 🧩 `src/components`: reusable parts
- 📄 `src/pages`: one file per page
- 🧱 `src/layouts`: sidebar + navbar frame
- 🗂️ `src/data`: dummy data
- 🔌 `src/services`: API code (Week 3)

## 📸 Screenshots

![Dashboard](screenshots/dashboard.png)
![Devices](screenshots/devices.png)
![Live Telemetry](screenshots/telemetry.png)
![Alerts](screenshots/alerts.png)
![Workflows](screenshots/workflows.png)
![Settings](screenshots/settings.png)
![Login](screenshots/login.png)

## 🔜 Next (Week 3–4)

- 🔌 Connect backend APIs
- ⚡ Real-time data with Socket.IO
- ⏳ Loading and error messages
- 🔀 Add Member 2's workflow builder
- 🧪 Testing and final demo

## 👥 Team

| Member | Role |
| --- | --- |
| 👤 Member 1 | 🎨 Frontend (this repo) |
| 👤 Member 2 | 🔀 Workflow builder |
| 👤 Member 3 | 🗄️ Backend |
| 👤 Member 4 | [role] |