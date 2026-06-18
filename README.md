# 🎓 LearnHub - Online Course Platform

LearnHub is a full-featured, responsive Online Course Platform built using the MERN stack (MongoDB, Express, React, Node.js). It provides a complete educational ecosystem supporting course discovery, learning tracking, enrollment administration, secure checkout, and role-based portals for students and administrators.

---

## 🌟 Key Features

### 🧑‍🎓 Student Experience
* **Course Discovery:** Interactive landing page and search-friendly course catalogs with categorical filtering.
* **Curriculum Player:** Rich interactive video player to watch chapters, keep track of completion, and view module lists.
* **Progress Tracking:** Automatic recalculation of percentage course completion on video view updates.
* **Dashboard & Profile:** Personalized student learning portal to view active enrollments, resume learning, and manage account details.
* **Payments integration:** Seamless checkout utilizing Razorpay with built-in mock validation bypass for testing.
* **Authentication:** Secure login, registration, email verification, and password reset flows with JWT.

### 👑 Administrator Control Panel
* **Course Management:** Create, read, update, and delete courses. Manage course modules, pricing, level tags, and details.
* **User Administration:** Complete viewer panel to promote users, manage verification status, and perform general checks.
* **Enrollment Management:** Track student enrollment statistics and assign courses directly.
* **Metrics Dashboard:** High-level summary statistics showing total revenue, enrolled students, active courses, and recent enrollments.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19, Vite, Tailwind CSS, React Router DOM 7, Lucide Icons, Axios |
| **Backend** | Node.js, Express, MongoDB, Mongoose ODM |
| **Services** | JWT (JSON Web Tokens), Nodemailer (SMTP), Razorpay SDK |

---

## 🚀 Getting Started

### 📋 Prerequisites
Ensure you have the following installed on your local development machine:
* [Node.js](https://nodejs.org/) (v16.x or higher recommended)
* [MongoDB](https://www.mongodb.com/try/download/community) (running locally or a MongoDB Atlas URI)

---

### 📂 Directory Structure
```
synent-task8-Online-Course-Platform-yash/
├── client/          # Frontend React + Vite application
└── server/          # Backend Express API & database scripts
```

---

### 🔌 Backend Installation & Setup

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the `server` directory by copying the provided template:
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and configure the variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/learnhub
   JWT_SECRET=supersecretkey_learnhub_12345
   CLIENT_URL=http://localhost:5173

   # Leave blank to use mock bypass payment flow (automatic success for evaluation)
   RAZORPAY_KEY_ID=
   RAZORPAY_KEY_SECRET=

   # Leave blank to print email bodies to the server console (perfect for development)
   SMTP_HOST=
   SMTP_PORT=587
   SMTP_USER=
   SMTP_PASS=
   SMTP_FROM=noreply@learnhub.com
   ```

4. **Seed the Database (Optional but Recommended):**
   Seed the database with mock courses, users, and admin credentials:
   ```bash
   npm run seed
   ```
   *This seeds a default admin account:*
   * **Admin Email:** `admin@learnhub.com`
   * **Admin Password:** `AdminPassword123`

5. **Start the API Server:**
   ```bash
   npm run dev
   ```
   The backend server will launch on `http://localhost:5000`.

---

### 💻 Frontend Installation & Setup

1. **Navigate to the client directory:**
   ```bash
   cd client
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```
   The application will launch in your default browser on `http://localhost:5173`.

---

## 🔒 Evaluation / Testing Accounts
You can seed the database to automatically generate the following testing credentials:

### 👨‍💼 Admin Account
* **Email:** `admin@learnhub.com`
* **Password:** `AdminPassword123`

### 🧑‍🎓 Student Account
* **Email:** `student@learnhub.com`
* **Password:** `StudentPassword123`

---

## 📝 License
This project is for educational and internship evaluation purposes.
