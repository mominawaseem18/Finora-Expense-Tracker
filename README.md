 Finora – Expense Tracker

Finora is a modern expense tracking web application designed to help users manage their income and expenses efficiently. It provides an intuitive dashboard to monitor financial activities, organize transactions, and keep track of overall financial balance.

Built with Next.js, React, Node.js, Express.js, and MongoDB, Finora offers a seamless experience with real-time frontend and backend communication.

---

 Features

- **Dashboard Overview** – View total balance, income, and expenses.
- **Income Tracking** – Add and manage income transactions.
- **Expense Tracking** – Record and organize daily expenses.
- **Transaction Management** – Add, edit, and delete transactions.
- **Transaction History** – View previously recorded financial activities.
- **Financial Summary** – Monitor income, expenses, and available balance.
- **MongoDB Integration** – Store and retrieve transaction data.
- **Responsive Design** – Clean and user-friendly interface.

##  Tech Stack

| Technology | Purpose              |
| ---------- | -------------------- |
| Next.js    | Frontend Framework   |
| React.js   | UI Development       |
| JavaScript | Programming Language |
| Node.js    | Backend Runtime      |
| Express.js | Backend Framework    |
| MongoDB    | Database             |
| Mongoose   | Database Management  |
| REST API   | API Communication    |

##  Project Structure

```text
Finora-Expense-Tracker/
│
├── app/                 # Next.js application
├── backend/             # Express.js backend
├── components/          # Reusable UI components
├── lib/                 # Utility functions
├── public/              # Static assets
│
├── package.json
├── next.config.mjs
├── tsconfig.json
└── 
```

##  Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/mominawaseem18/Finora-Expense-Tracker.git
```

### 2. Navigate to the Project Directory

```bash
cd Finora-Expense-Tracker
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create `.env.local` in the root directory:

```env
NEXT_PUBLIC_API_URL=your_backend_api_url
```

Create `.env` inside the backend folder:

```env
MONGO_URL=your_mongodb_connection_string
PORT=5000
```

**Important:** Never upload environment files or database credentials to GitHub.

### 5. Start the Frontend

```bash
npm run dev
```

### 6. Start the Backend

Open a separate terminal:

```bash
cd backend
npm install
npm run dev
```

Use the available backend script if its command differs.

##  Database

Finora uses MongoDB to store income and expense transactions. Mongoose is used for database connectivity and data operations.

##  Future Enhancements

- AI-powered expense insights
- Monthly expense reports
- Budget planning
- Advanced financial analytics
- Smart spending recommendations

##  Developer

**Momna Waseem**

GitHub: [@mominawaseem18](https://github.com/mominawaseem18)

---

