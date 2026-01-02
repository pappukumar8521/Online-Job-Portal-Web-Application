# 🌐 Job Portal Web Application

A full-stack Job Portal application built with **Spring Boot** (backend) and **React** (frontend).

## 🚀 Features

- **User Authentication** (JWT-based)
- **Role-based Access Control** (Admin, Recruiter, Job Seeker)
- **Job Posting & Management**
- **Application Tracking**
- **Responsive UI**

## 🛠️ Tech Stack

### Backend
- Java Spring Boot
- MySQL Database
- Spring Security with JWT
- JPA/Hibernate

### Frontend
- React.js
- Vite
- Axios
- React Router
- Tailwind CSS

## 📦 Installation & Setup

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8+
- Maven

### Backend Setup
```bash
cd backend
mvn clean install
# Update application.properties with your MySQL credentials
mvn spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🌍 Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project on [Vercel](https://vercel.com)
3. Deploy automatically

### Backend (Railway/Render)
1. Create account on [Railway](https://railway.app) or [Render](https://render.com)
2. Create MySQL database
3. Deploy Spring Boot application
4. Set environment variables

## 📝 Environment Variables

### Backend (`application.properties`)
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/job_portal
spring.datasource.username=your_username
spring.datasource.password=your_password
app.jwtSecret=your_jwt_secret
```

### Frontend (`.env`)
```env
VITE_API_URL=http://localhost:8080/api
```

## 👥 Authors

- Your Name

## 📄 License

MIT License
