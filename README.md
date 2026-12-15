NexusFlow -- Visual IoT Telemetry & Rule Engine
1. Project Overview
NexusFlow is a MERN-based Visual IoT Telemetry and Rule Engine. It
allows users to create visual workflows for monitoring IoT sensor data,
processing values, checking conditions, and generating alerts
automatically.

The platform provides a visual workflow builder where users can connect
different nodes to create automated IoT data-processing pipelines.

Example workflow:

Turbine Sensor → Moving Average → Math → Condition → Alert / Webhook
2. Key Features
- Visual workflow creation using React Flow.
- Workflow creation, retrieval, updating, and deletion.
- Workflow activation and deactivation.
- MongoDB database integration.
- Workflow validation and compilation.
- Dynamic rule execution in compiled node order.
- Moving-average calculation.
- Mathematical operations on sensor values.
- Condition-based alert generation.
- Real-time telemetry handling through Socket.IO and RxJS.
- Saving generated alerts in MongoDB.
- Webhook notifications using Axios.
- Backend unit testing and API testing using Postman.
3. Technologies Used
  Technology            Purpose
  React.js              Frontend development
React Flow            Visual workflow builder
Node.js               Backend runtime
Express.js            REST API development
MongoDB               Database
Mongoose              Database modeling
Socket.IO             Real-time communication
RxJS                  Reactive telemetry processing
Axios                 HTTP requests for webhooks
Postman               API and event testing
Node.js Test Runner   Backend unit testing
4. Project Structure
The project is organized into frontend and backend parts. The backend
contains routes, controllers, models, services, workflow-engine modules,
socket handlers, and tests. Adjust this overview if the repository
folder names change.
NexusFlow/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── engine/
│   │   ├── validator.js
│   │   ├── compiler.js
│   │   ├── condition.js
│   │   ├── operators.js
│   │   ├── ruleExecutor.js
│   │   └── webhook.js
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── sockets/
│   ├── tests/
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
5. Backend Installation and Setup
Prerequisites
- Node.js and npm
- MongoDB running locally or a MongoDB connection string
- Postman (for API testing)
Install dependencies
Open a terminal in the backend project folder and run:
npm install
Configure environment variables
Create a .env file in the backend root directory:
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/nexusflow
CLIENT_URL=http://localhost:5173
NODE_ENV=development
WEBHOOK_ALLOWED_HOSTS=webhook.site
WEBHOOK_ALLOWED_HOSTS contains the permitted webhook hostname.
Configure it according to the webhook service you intend to use.
Start the backend
From the backend project folder, run:
node server.js
The verified startup messages are:
MongoDB connected successfully
NexusFlow server running on port 5000
6. Backend API Endpoints
  Method   Endpoint                          Description
  POST     /api/workflows                  Create a workflow
GET      /api/workflows                  Get all workflows
GET      /api/workflows/:id              Get a single workflow
PUT      /api/workflows/:id              Update a workflow
DELETE   /api/workflows/:id              Delete a workflow
POST     /api/workflows/:id/activate     Activate a workflow
POST     /api/workflows/:id/deactivate   Deactivate a workflow

These endpoints were tested using Postman for workflow creation,
retrieval, updating, deletion, activation, and deactivation.
7. Rule Engine Functionality
7.1 Workflow Validator
- Checks whether workflow nodes and edges are valid.
- Checks node references and supported node types.
- Validates condition operators and workflow structure.
7.2 Workflow Compiler
- Determines the correct node execution order using topological
  sorting.
- Detects cycles in the workflow graph.
7.3 Condition Evaluator
Supports these operators:
- greaterThan
- lessThan
- equalTo
- greaterThanOrEqual
- lessThanOrEqual
7.4 Moving Average
Calculates an average from sensor readings to help smooth fluctuating
values.
7.5 Math Node
Supports mathematical operations such as addition, subtraction,
multiplication, and division, according to the configured node
operation.
7.6 Dynamic Rule Executor
- Validates the workflow and telemetry input.
- Checks that the incoming sensor ID matches the workflow sensor.
- Executes nodes in compiled order.
- Processes sensor values, math operations, and conditions.
- Generates alerts when configured conditions are satisfied.
7.7 Real-Time Telemetry and Alerts
- Receives telemetry through the Socket.IO telemetry:send event.
- Processes telemetry using the telemetry service and workflow
  execution service.
- Finds active workflows matching the incoming sensor ID.
- Saves generated alerts in MongoDB.
- Emits real-time execution and alert events through Socket.IO.
7.8 Webhook Integration
- Sends HTTP POST requests using Axios.
- Accepts HTTPS webhook URLs.
- Checks the hostname against the configured allowlist.
- Uses a request timeout and handles webhook responses and failures.
- Sends the configured alert message, severity, sensor value, and node
  information.
8. Testing
Run all backend tests
From the backend project folder:
node --test
Latest verified result:

  Test Result     Count
  Total tests        17
Passed             17
Failed              0

The passing tests cover workflow compilation and cycle detection,
condition evaluation, moving average, alert generation, math-node
execution, webhook missing-URL failure handling, telemetry validation
and publishing, subscriber delivery, and workflow validation.
API and integration testing
Postman was used to test:
- Workflow CRUD APIs.
- Workflow activation and deactivation.
- Real-time telemetry submission through Socket.IO.
- Alert generation and saving in MongoDB.
- Webhook delivery to a test webhook endpoint.
A webhook test confirmed delivery of the configured message and
critical severity when the condition was satisfied.

Ten repeated GET requests to /api/workflows were also checked
successfully as a basic repeated-request check. This is not a formal
load or stress test.
9. Development Progress
Week 1 -- Backend API Development
- Configured the Node.js and Express.js environment.
- Established the MongoDB connection.
- Created the Workflow database model.
- Developed workflow CRUD REST APIs.
- Implemented workflow activation and deactivation.
- Organized backend code using routes, controllers, and services.
- Tested APIs using Postman.
Week 2 -- Workflow Engine Development
- Implemented workflow validation.
- Developed the workflow compiler using topological sorting.
- Implemented cycle detection.
- Developed condition evaluation logic.
- Implemented moving-average calculations.
- Added mathematical node execution.
- Developed dynamic rule execution.
- Added webhook integration using Axios.
- Created automated unit tests.
Week 3 -- Real-Time Telemetry and Alert Integration
- Integrated telemetry publishing and subscription handling.
- Connected incoming sensor data with matching active workflows.
- Integrated workflow execution with telemetry processing.
- Implemented alert saving in MongoDB.
- Added Socket.IO events for telemetry, workflow execution results,
  and new alerts.
- Tested telemetry processing and alert generation.
Week 4 -- Testing, Integration, and Finalization
- Verified webhook delivery using a test endpoint.
- Tested workflow CRUD APIs and activation/deactivation using Postman.
- Ran the complete backend unit-test suite: 17 passed, 0 failed.
- Checked repeated GET requests as a basic request-handling check.
- Documentation and further performance testing can be continued as
  remaining finalization work.
10. Team Contributions
This project is developed collaboratively by a four-member team.

  Member     Responsibility
  Member 1   Frontend Dashboard
Member 2   Visual Workflow Builder
Member 3   Backend APIs and Rule Engine
Member 4   Database and Real-Time Telemetry
11. Project Status
The backend APIs, core workflow engine, real-time telemetry processing,
alert saving, and webhook delivery have been implemented and tested. The
current backend test suite reports 17 passing tests and no failures.
Further performance/load testing and final end-to-end review can be
carried out as part of project finalization. 