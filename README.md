# 📄 AI Resume Analyzer

An AI-powered Resume Analyzer built using the MERN stack that helps users evaluate and improve their resumes through automated analysis, scoring, and personalized recommendations.

## 🚀 Features

- Upload resume (PDF/DOCX)
- Resume parsing and text extraction
- ATS (Applicant Tracking System) score analysis
- Skill extraction from resume
- Missing skills detection
- Resume improvement suggestions
- Job matching recommendations
- User authentication using JWT
- Dashboard for analysis history

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB

### Authentication
- JWT (JSON Web Token)

### AI Integration
- OpenAI API

---

## 📂 Project Structure

```bash
resume-analyzer/
├── frontend/
├── backend/
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   ├── server.js
│   └── .env
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/CodewithNeel20/resume-analyzer.git
```

### Install Dependencies

Frontend:

```bash
cd frontend
npm install
```

Backend:

```bash
cd backend
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file inside `backend`.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_key
```

⚠️ Never upload `.env` to GitHub.

---

## ▶️ Run Project

Backend:

```bash
npm run server
```

Frontend:

```bash
npm start
```

---

## 🎯 Future Improvements

- AI-generated resume rewriting
- Interview preparation assistant
- Resume templates
- Multi-language support
- Resume comparison

---

## 👨‍💻 Author

Developed by **Neel**