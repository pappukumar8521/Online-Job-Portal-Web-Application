# Job Portal Backend - Postman Testing Guide

Base URL: `http://localhost:8080/api`

---

## 1️⃣ Register a User (Job Seeker)

**Method**: `POST`  
**URL**: `http://localhost:8080/api/auth/register`  
**Headers**: 
```
Content-Type: application/json
```

**Body** (raw JSON):
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "ROLE_SEEKER"
}
```

**Expected Response**: `200 OK`
```
User registered successfully!
```

---

## 2️⃣ Register a Recruiter

**Method**: `POST`  
**URL**: `http://localhost:8080/api/auth/register`  
**Headers**: 
```
Content-Type: application/json
```

**Body** (raw JSON):
```json
{
  "name": "ABC Company",
  "email": "recruiter@company.com",
  "password": "password123",
  "role": "ROLE_RECRUITER"
}
```

**Expected Response**: `200 OK`
```
User registered successfully!
```

---

## 3️⃣ Login (Get JWT Token)

**Method**: `POST`  
**URL**: `http://localhost:8080/api/auth/login`  
**Headers**: 
```
Content-Type: application/json
```

**Body** (raw JSON):
```json
{
  "email": "recruiter@company.com",
  "password": "password123"
}
```

**Expected Response**: `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJyZWNydWl0ZXJAY29tcGFueS5jb20iLCJpYXQiOjE3MDQ...",
  "id": 2,
  "name": "ABC Company",
  "email": "recruiter@company.com",
  "role": "[ROLE_RECRUITER]"
}
```

**🔑 Copy the `token` value** - you'll need it for all authenticated requests!

---

## 4️⃣ Post a Job (Recruiter Only)

**Method**: `POST`  
**URL**: `http://localhost:8080/api/jobs`  
**Headers**: 
```
Content-Type: application/json
Authorization: Bearer YOUR_JWT_TOKEN_HERE
```
⚠️ Replace `YOUR_JWT_TOKEN_HERE` with the token from login response

**Body** (raw JSON):
```json
{
  "title": "Senior Java Developer",
  "description": "We are looking for an experienced Java developer with 5+ years of experience in Spring Boot and microservices.",
  "skills": "Java, Spring Boot, MySQL, REST APIs, Microservices",
  "location": "Bangalore, India"
}
```

**Expected Response**: `200 OK`
```json
{
  "id": 1,
  "title": "Senior Java Developer",
  "description": "We are looking for an experienced Java developer...",
  "skills": "Java, Spring Boot, MySQL, REST APIs, Microservices",
  "location": "Bangalore, India",
  "postedAt": "2026-01-01T12:28:00",
  "recruiter": {
    "id": 2,
    "name": "ABC Company",
    "email": "recruiter@company.com"
  }
}
```

---

## 5️⃣ Get All Jobs (Public - No Auth Needed)

**Method**: `GET`  
**URL**: `http://localhost:8080/api/jobs`  
**Headers**: None needed

**Expected Response**: `200 OK`
```json
[
  {
    "id": 1,
    "title": "Senior Java Developer",
    "description": "We are looking for...",
    "skills": "Java, Spring Boot, MySQL, REST APIs",
    "location": "Bangalore, India",
    "postedAt": "2026-01-01T12:28:00",
    "recruiter": {
      "id": 2,
      "name": "ABC Company"
    }
  }
]
```

---

## 6️⃣ Get Job by ID

**Method**: `GET`  
**URL**: `http://localhost:8080/api/jobs/1`  
**Headers**: None needed

**Expected Response**: `200 OK`
```json
{
  "id": 1,
  "title": "Senior Java Developer",
  "description": "...",
  "skills": "Java, Spring Boot...",
  "location": "Bangalore, India"
}
```

---

## 7️⃣ Apply for Job (Job Seeker Only)

**Method**: `POST`  
**URL**: `http://localhost:8080/api/jobs/apply/1`  
**Headers**: 
```
Authorization: Bearer YOUR_SEEKER_JWT_TOKEN_HERE
```
⚠️ Use the JWT token from a **Job Seeker** login

**Body**: None needed

**Expected Response**: `200 OK`
```json
{
  "id": 1,
  "job": {
    "id": 1,
    "title": "Senior Java Developer"
  },
  "seeker": {
    "id": 1,
    "name": "John Doe"
  },
  "status": "PENDING",
  "appliedAt": "2026-01-01T12:30:00"
}
```

---

## 🔧 How to Set Authorization Header in Postman

### Method 1: Manual
1. Go to **Headers** tab
2. Add new header:
   - Key: `Authorization`
   - Value: `Bearer eyJhbGciOiJIUzUxMiJ9...` (your full token)

### Method 2: Using Postman Auth Tab
1. Go to **Authorization** tab
2. Select **Type**: `Bearer Token`
3. Paste your token in the **Token** field

---

## 📋 Quick Test Flow

1. **Register a Recruiter** → Get "User registered successfully"
2. **Login as Recruiter** → Get JWT token
3. **Post a Job** (with Recruiter token) → Job created
4. **Get All Jobs** (no auth) → See your posted job
5. **Register a Job Seeker** → Get "User registered successfully"
6. **Login as Job Seeker** → Get JWT token
7. **Apply for Job** (with Seeker token) → Application submitted

---

## ⚠️ Common Errors

### 401 Unauthorized
- Missing or invalid JWT token
- Token expired (tokens expire after 24 hours)
- Using wrong role (e.g., Seeker trying to post job)

### 400 Bad Request
- Invalid JSON format
- Missing required fields
- Already applied to the same job

### 403 Forbidden
- Correct token but wrong role for the operation

---

## 💡 Tips

- **Save tokens**: Use Postman environment variables to store tokens
- **Test order**: Always register → login → get token → make authenticated requests
- **Token format**: Must be `Bearer YOUR_TOKEN` (note the space after "Bearer")
- **Role check**: RECRUITER can post jobs, SEEKER can apply

Happy Testing! 🚀
