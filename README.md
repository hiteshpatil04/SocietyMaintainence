# Society Maintenance Tracker

**Project Type:** MERN Stack | Full-Stack Web Application | AI-Powered Complaint Management

## 1. Project Overview

Society Maintenance Tracker is a full-stack web application designed to simplify maintenance complaint management in residential societies.

Traditional maintenance management often depends on WhatsApp groups, phone calls and manual registers, making it difficult to track complaints, assign workers and monitor resolution times.

This application provides a centralized platform where residents can raise complaints, track their progress and receive updates, while administrators can manage complaints, assign workers, publish notices and monitor maintenance activities.

The application also integrates Groq-powered AI features to simplify complaint registration and summarization.

## 2. Problem Statement

Residential societies commonly face the following challenges:

- Lack of centralized complaint management.
- Difficulty tracking complaint resolution status.
- Delayed resolution of maintenance issues.
- Manual communication between administrators and workers.
- Difficulty managing lengthy complaint descriptions.
- Lack of visibility into pending and overdue complaints.

### Proposed Solution

A centralized MERN stack application that automates complaint tracking, improves communication and provides administrators with actionable maintenance insights.

## 3. Key Features

### Resident Module

- **AI Complaint Chatbot:** Conversational interface that helps residents describe issues and automatically suggests complaint categories and descriptions.
- **Complaint Registration:** Submit maintenance complaints with relevant details and images.
- **Complaint Tracking:** Monitor complaint status and resolution history.
- **Notice Board:** View society announcements and important updates.
- **Image Uploads:** Upload supporting images using Cloudinary.
- **Authentication:** Resident registration, login and authenticated access.

### Admin Module

- **Interactive Dashboard:** Monitor open, in-progress, resolved and overdue complaints.
- **Complaint Management:** Update complaint status, priority and assignment.
- **Automated Overdue Detection:** Flag unresolved complaints that exceed the configured resolution threshold.
- **AI Complaint Summarization:** Generate concise summaries of lengthy complaints using Groq.
- **Worker Management:** Maintain a directory of maintenance workers.
- **WhatsApp Integration:** Open pre-filled WhatsApp messages for assigned workers.
- **Notice Management:** Create and manage society announcements.
- **Complaint History:** Maintain a chronological record of complaint updates.
- **Role-Based Access:** Separate administrative and resident functionality.

## 4. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| Routing | React Router |
| HTTP Client | Axios |
| Styling | Custom CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, HTTP-only Cookies |
| AI Integration | Groq API |
| Image Storage | Cloudinary |
| Email Service | Twilio SendGrid |
| Development Tool | Code0 VS Code Extension |
| Version Control | Git and GitHub |
| Frontend Deployment | Vercel |

## 5. System Architecture

The application follows a modular client-server architecture with a RESTful API.

```mermaid
flowchart TD
    A[Resident] --> C[React Frontend]
    B[Admin] --> C
    C --> D[Axios HTTP Client]
    D --> E[Express.js REST API]
    E --> F[Authentication Middleware]
    F --> G[Controllers and Services]
    G --> H[MongoDB]
    G --> I[Groq AI API]
    G --> J[Cloudinary]
    G --> K[SendGrid]
```

### Architecture Components

- **Presentation Layer:** React components and pages responsible for the user interface.
- **API Layer:** Express routes responsible for handling HTTP requests.
- **Middleware Layer:** Authentication, authorization, validation and request handling.
- **Business Logic Layer:** Controllers and services responsible for complaint management and application workflows.
- **Data Layer:** MongoDB collections managed through Mongoose.
- **External Services:** Groq, Cloudinary and SendGrid integrations.

For a detailed architectural explanation, refer to the [System Design Document](system_design.md).

## 6. Application Workflow

### Resident Complaint Workflow

1. Resident registers or logs in.
2. Resident creates a complaint manually or through the AI chatbot.
3. The application validates the complaint information.
4. Supporting images are uploaded to Cloudinary, if provided.
5. Complaint details are stored in MongoDB.
6. The complaint becomes visible in the admin dashboard.
7. The resident tracks subsequent status updates.

### Admin Complaint Workflow

1. Admin logs into the dashboard.
2. Admin reviews pending and overdue complaints.
3. Admin assigns a worker and sets the complaint priority.
4. Admin can communicate with the worker through WhatsApp.
5. Admin updates the complaint status.
6. Complaint history records the updates.
7. The resident can view the updated status.

## 7. Database Schema

MongoDB is used for persistent data storage through Mongoose models.

### User

Stores resident and administrator account information.

- name
- email
- password
- role
- flatNumber
- isEmailVerified

### Complaint

Stores maintenance complaint information.

- title
- description
- category
- status
- priority
- images
- isOverdue
- overdueSince
- raisedBy
- assignedTo

### ComplaintHistory

Maintains the complaint activity history.

- complaint
- status
- note
- actor
- timestamp

### Worker

Stores maintenance worker information.

- name
- phone
- skills
- isActive

### Notice

Stores society announcements.

- title
- content
- type
- expiresAt

### Settings

Stores configurable application settings, including complaint categories and overdue thresholds.

### Collection Relationships

```mermaid
erDiagram
    USER ||--o{ COMPLAINT : raises
    WORKER ||--o{ COMPLAINT : assigned_to
    COMPLAINT ||--o{ COMPLAINT_HISTORY : has
    USER ||--o{ COMPLAINT_HISTORY : performs
```

## 8. AI Integration

The application integrates the Groq API to provide AI-assisted maintenance management.

### AI Complaint Chatbot

Residents can describe maintenance problems using natural language.

Example:

> There is water leaking from the bathroom pipe in my flat.

The chatbot can suggest:

- **Category:** Plumbing
- **Title:** Bathroom pipe leakage
- **Description:** Water leakage from the bathroom pipe requires inspection and repair.

The resident can review the suggested information before submitting the complaint.

### AI Complaint Summarization

Administrators can generate concise summaries of lengthy complaint descriptions to understand the issue more quickly.

### AI Provider

- Groq API
- Llama-family language model
- Structured complaint suggestions
- Natural-language processing

The AI features assist users with complaint creation and review. Final complaint submission and administrative decisions remain under user control.

## 9. Code0 AI-Assisted Development

### Overview

Code0, a VS Code extension developed by Frigga Cloud, was used during the development of Society Maintenance Tracker to assist with application development, code understanding, debugging, testing and code quality improvement.

The development approach combines AI-assisted recommendations with independent developer review and manual validation.

Code0 was treated as a development assistant rather than a replacement for engineering judgment.

### Development Activities

#### Activity 1: PR Reviewer – Code Quality Review

**Objective:** Review the application structure and identify opportunities for improving maintainability.

**Task:**
- Review React components and Express controllers.
- Identify duplicated logic and inconsistent naming.
- Review separation of responsibilities between routes, controllers and models.

**How Code0 helped:**

The PR Reviewer can provide suggestions for improving readability, modularity and consistency across the application.

**Independent verification:**
- Review each suggested change before applying it.
- Check that existing API contracts remain unchanged.
- Run the application after making changes.
- Verify that resident and admin workflows still function.

**Outcome:** Improved understanding of application architecture and maintainability practices.

#### Activity 2: Bug Hunter – Application Debugging

**Objective:** Identify and resolve functional issues across frontend and backend integration.

**Task:**
- Investigate API request failures.
- Review frontend-to-backend communication.
- Identify issues in environment configuration and AI API integration.

**How Code0 helped:**

The Bug Hunter can assist in tracing application errors, identifying their causes and suggesting possible fixes.

**Independent verification:**
- Reproduce the reported issue.
- Inspect terminal logs and browser network responses.
- Apply and review the appropriate fix.
- Retest the affected functionality.

**Outcome:** Improved debugging methodology and application reliability.

#### Activity 3: Test Writer – Workflow Testing

**Objective:** Validate the major application workflows and common error conditions.

**Task:**
- Identify test cases for authentication.
- Test complaint creation and status updates.
- Validate admin and resident workflows.
- Check invalid and missing input handling.

**How Code0 helped:**

The Test Writer can assist in identifying normal, negative and edge-case test scenarios.

**Independent verification:**
- Execute the generated or suggested test cases.
- Verify actual API responses.
- Confirm database changes in MongoDB.
- Retest failed scenarios after corrections.

**Outcome:** Better coverage of important application workflows and validation scenarios.

#### Activity 4: Git Helper – Version Control and Repository Management

**Objective:** Maintain a clean and organized GitHub repository.

**Task:**
- Organize project changes.
- Prepare meaningful commit messages.
- Review files before committing.
- Maintain appropriate `.gitignore` rules.

**How Code0 helped:**

The Git Helper can assist with understanding Git changes, organizing commits and preparing repository updates.

**Independent verification:**
- Review changes using Git diff.
- Ensure environment files and API credentials are excluded.
- Confirm that the correct files are included in commits.
- Verify the final repository contents on GitHub.

**Outcome:** Improved version control discipline and repository organization.

#### Activity 5: Security Reviewer – Application Review

**Objective:** Review authentication and application access controls.

**Task:**
- Review authentication and role-based access implementation.
- Review input validation and error responses.
- Check environment variable usage and credential handling.

**How Code0 helped:**

The Security Reviewer can highlight areas requiring additional developer attention.

**Independent verification:**
- Review recommendations against the actual implementation.
- Verify that resident accounts cannot access admin-only functionality.
- Confirm that private credentials are not committed to GitHub.
- Validate authentication behavior through normal application workflows.

**Outcome:** Improved awareness of application security and access-control requirements.

### AI-Assisted Development Principles

- AI-generated suggestions are reviewed before implementation.
- Developers remain responsible for all final code.
- Application functionality is independently validated.
- Sensitive credentials are kept outside the repository.
- AI recommendations are evaluated against project requirements.

## 10. Project Structure

```text
society-maintenance-tracker/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── scripts/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   ├── .env.example
│   └── package.json
│
├── screenshots/
├── system_design.md
├── .gitignore
└── README.md
```

## 11. Local Setup and Installation

### Prerequisites

- Node.js 18 or later, compatible with project dependencies.
- npm
- MongoDB Community Server or MongoDB Atlas.
- Groq API key.
- Cloudinary account for image uploads.
- SendGrid API key for email functionality.
- Git.

### Step 1: Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd society-maintenance-tracker
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

GROQ_API_KEY=your_groq_api_key

SENDGRID_API_KEY=your_sendgrid_api_key
```

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Do not commit `.env` files or actual API credentials to GitHub.

### Step 5: Seed the Admin Account

Run the following command from the backend directory:

```bash
node scripts/seedAdmin.js
```

Check the terminal output for the generated administrator credentials.

### Step 6: Start the Backend

```bash
cd backend
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Step 7: Start the Frontend

Open a separate terminal.

```bash
cd frontend
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 12. Application Access

### Administrator

Use the administrator account created through the seed script.

Administrators can:

- View dashboard analytics.
- Manage complaints.
- Assign workers.
- Update complaint status.
- Publish notices.
- Monitor overdue complaints.

### Resident

Select the registration option on the login page to create a resident account.

Residents can:

- Raise complaints.
- Upload supporting images.
- Use the AI chatbot.
- Track complaint progress.
- View society notices.

## 13. REST API Documentation

Base URL: `/api`

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /auth/register | Register a resident |
| POST | /auth/login | Authenticate a user |
| POST | /auth/logout | End the session |
| GET | /auth/me | Get current user profile |

### Complaint Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /complaints | List complaints |
| POST | /complaints | Create complaint |
| GET | /complaints/stats | Dashboard statistics |
| GET | /complaints/:id | Complaint details |
| PATCH | /complaints/:id/status | Update status |
| PATCH | /complaints/:id/assign | Assign worker or priority |
| PATCH | /complaints/:id/overdue | Update overdue flag |

### AI Services

| Method | Endpoint | Description |
|---|---|---|
| POST | /complaints/ai-suggest | Generate complaint suggestions |
| POST | /complaints/ai-summarize | Summarize complaint description |

### Admin Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /admin/workers | List workers |
| POST | /admin/workers | Add worker |
| GET | /admin/users | List residents |

### Notice Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /notices | Retrieve active notices |
| POST | /notices | Create notice |
| DELETE | /notices/:id | Delete notice |

## 14. Testing and Validation

The following test scenarios cover the major application workflows.

| Test ID | Test Scenario | Expected Result |
|---|---|---|
| TC01 | Resident registration | Account created successfully |
| TC02 | Valid login | User authenticated |
| TC03 | Invalid login | Appropriate error displayed |
| TC04 | Complaint creation | Complaint stored in MongoDB |
| TC05 | Missing complaint details | Validation error returned |
| TC06 | Image upload | Image stored in Cloudinary |
| TC07 | Complaint status update | Status and history updated |
| TC08 | Worker assignment | Worker linked to complaint |
| TC09 | AI complaint suggestion | Suggested complaint details returned |
| TC10 | AI summarization | Concise summary generated |
| TC11 | Overdue complaint | Complaint flagged as overdue |
| TC12 | Notice creation | Notice visible to residents |
| TC13 | Resident accessing admin functionality | Access denied |
| TC14 | Complaint filtering | Matching complaints displayed |
| TC15 | Logout | Authentication session cleared |

### Testing Approach

- Manual end-to-end workflow testing.
- REST API response validation.
- MongoDB data persistence verification.
- Frontend and backend integration testing.
- Positive and negative input testing.
- Role-based access validation.
- External API failure handling.

## 15. Error Handling and Validation

The application is designed to handle common failure scenarios, including:

- Missing or invalid form inputs.
- Invalid authentication credentials.
- Unauthorized requests.
- Invalid complaint identifiers.
- Database connection failures.
- External API failures.
- Image upload errors.
- AI service rate limits.

Meaningful error responses help users understand the problem without exposing sensitive internal information.

## 16. Screenshots

### Login and Registration

<p align="center">
  <img src="Screenshot 2026-12-19 223548.png" width="800" alt="Login Page"/>
</p>
<p align="center">
  <img src="Screenshot 2026-12-19 223533.png" width="800" alt="Registration Page"/>
</p>

### Resident Dashboard

<p align="center">
  <img src="Screenshot 2026-12-19 222319.png" width="800" alt="Resident Dashboard"/>
</p>

### AI Complaint Chatbot

<p align="center">
  <img src="Screenshot 2026-12-19 222859.png" width="800" alt="AI Complaint Chatbot"/>
</p>

### Complaint Registration and Tracking

<p align="center">
  <img src="Screenshot 2026-12-19 223001.png" width="800" alt="Complaint Registration"/>
</p>
<p align="center">
  <img src="Screenshot 2026-12-19 223015.png" width="800" alt="Complaint Tracking"/>
</p>

### Admin Dashboard

<p align="center">
  <img src="Screenshot 2026-12-19 223053.png" width="800" alt="Admin Dashboard"/>
</p>

### Worker Assignment

<p align="center">
  <img src="Screenshot 2026-12-19 223218.png" width="800" alt="Worker Assignment"/>
</p>
<p align="center">
  <img src="Screenshot 2026-12-19 223357.png" width="800" alt="Worker Management"/>
</p>

### Society Notice Board

<p align="center">
  <img src="Screenshot 2026-12-19 223420.png" width="800" alt="Society Notice Board"/>
</p>
<p align="center">
  <img src="Screenshot 2026-12-19 223451.png" width="800" alt="Notice Management"/>
</p>

## 17. Known Limitations

- AI functionality depends on Groq API availability and rate limits.
- Image uploads depend on Cloudinary availability.
- Email delivery depends on SendGrid configuration and recipient email filtering.
- WhatsApp communication opens a pre-filled message rather than automatically sending messages.
- The application currently focuses on residential society maintenance workflows.
- Automated test coverage can be expanded in future versions.

## 18. Future Enhancements

- Real-time notifications using Socket.IO.
- Automated email and push notifications.
- Advanced maintenance analytics.
- Worker-specific login and task dashboards.
- Automated testing using Jest and Supertest.
- Multi-society management.
- Complaint resolution time prediction.
- Mobile-responsive improvements.
- Exportable maintenance reports.

## 19. Learning Outcomes

This project provided practical experience in:

- Full-stack MERN application development.
- RESTful API design and integration.
- MongoDB schema design and data relationships.
- JWT authentication and role-based access.
- Third-party API integration.
- AI-powered application development.
- Debugging and workflow validation.
- Git and GitHub version control.
- AI-assisted software development using Code0.
- Application deployment and documentation.

## 20. Author

**Hitesh Patil**

B.Tech – Mechanical Engineering

Vishwakarma Institute of Information Technology (VIIT), Pune

Software Development | Full Stack Development | Generative AI

---

Built using the MERN stack with AI-assisted development using Code0.
