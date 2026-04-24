# 🎓 Codekerdos — E-Learning Platform

> A full-stack 3-tier e-learning platform (like Udemy) built with **React + Node.js + MongoDB**, deployable on **AWS**.

---

## 🗂️ Repository Structure

```
codekerdos/
├── frontend/       → React app (UI — Udemy-style modern dark theme)
├── backend/        → Node.js + Express REST API
└── database/       → MongoDB schemas, indexes, seed data
```

Push each folder as a **separate GitHub repo** for clean separation:
- `github.com/yourname/codekerdos-frontend`
- `github.com/yourname/codekerdos-backend`
- `github.com/yourname/codekerdos-database`

---

## ⚡ Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- MongoDB (local) or MongoDB Atlas account
- Git

### 1️⃣ Clone & Setup Frontend
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env → set REACT_APP_API_URL=http://localhost:5000/api
npm start
# ✅ Opens http://localhost:3000
```

### 2️⃣ Setup Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env → fill MONGODB_URI, JWT_SECRET, STRIPE keys
npm run dev
# ✅ API running at http://localhost:5000
```

### 3️⃣ Seed Database
```bash
cd database
node seeds/seedDatabase.js
# ✅ Creates 6 courses + 7 test users

node migrations/createIndexes.js
# ✅ Creates all MongoDB indexes for performance
```

---

## 🔑 Test Credentials (after seeding)

| Role       | Email                        | Password       |
|------------|------------------------------|----------------|
| Admin      | admin@codekerdos.com         | Password@123   |
| Instructor | rajesh@codekerdos.com        | Password@123   |
| Student    | student@codekerdos.com       | Password@123   |

---

## 📚 Course Categories

| Category       | Icon | Description                              |
|----------------|------|------------------------------------------|
| AWS Cloud      | ☁️  | SAA-C03, DevOps Pro, Cloud Practitioner  |
| Multi Cloud    | 🌐  | AWS + Azure + GCP together               |
| DevOps         | ⚙️  | Docker, Kubernetes, Jenkins, Terraform   |
| DSA            | 🧮  | Data Structures, Algorithms, FAANG prep  |
| System Design  | 🏗️  | Scalable systems, HLD, LLD              |
| Agentic AI     | 🤖  | LangChain, AutoGen, RAG, LLM Engineering |

---

## 💳 Pricing Plans

| Plan       | Monthly | Yearly  | Features                             |
|------------|---------|---------|--------------------------------------|
| Free       | ₹0      | ₹0      | 5 free courses                       |
| Pro        | ₹999    | ₹7,999  | All 100+ courses, certificates       |
| Enterprise | ₹2,999  | ₹24,999 | Team access, mentoring, job support  |

---

## 🌩️ AWS Deployment Guide

### Architecture
```
Internet → Route 53 (DNS)
         → CloudFront (CDN)
           ├── S3 (Frontend static files)
           └── ALB (Load Balancer)
               └── ECS Fargate / EC2 (Backend API)
                   └── MongoDB Atlas / DocumentDB (Database)
                   └── S3 (Video & file storage)
```

### Frontend → AWS S3 + CloudFront
```bash
cd frontend
npm run build                          # builds to /build folder

# Upload to S3
aws s3 sync build/ s3://codekerdos-frontend --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id YOUR_DIST_ID \
  --paths "/*"
```

### Backend → AWS EC2
```bash
# On EC2 instance (Ubuntu 22.04)
sudo apt update && sudo apt install -y nodejs npm git
git clone https://github.com/yourname/codekerdos-backend.git
cd codekerdos-backend
npm install --production

# Install PM2 for process management
npm install -g pm2
pm2 start server.js --name codekerdos-api
pm2 save && pm2 startup
```

### Backend → AWS ECS Fargate (Docker)
```dockerfile
# Dockerfile (place in backend/)
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

```bash
# Build & push to ECR
aws ecr get-login-password | docker login --username AWS --password-stdin <account>.dkr.ecr.ap-south-1.amazonaws.com
docker build -t codekerdos-api .
docker tag codekerdos-api:latest <account>.dkr.ecr.ap-south-1.amazonaws.com/codekerdos-api:latest
docker push <account>.dkr.ecr.ap-south-1.amazonaws.com/codekerdos-api:latest
```

### Database → MongoDB Atlas
1. Create free cluster at https://cloud.mongodb.com
2. Network Access → Add IP: `0.0.0.0/0` (or your EC2 IP)
3. Database Access → Add user
4. Get connection string → paste into backend `.env` as `MONGODB_URI`

### Environment Variables (Backend on AWS)
Use **AWS Systems Manager Parameter Store** or **Secrets Manager**:
```bash
aws ssm put-parameter --name "/codekerdos/MONGODB_URI" --value "mongodb+srv://..." --type SecureString
aws ssm put-parameter --name "/codekerdos/JWT_SECRET" --value "your-secret" --type SecureString
aws ssm put-parameter --name "/codekerdos/STRIPE_SECRET_KEY" --value "sk_live_..." --type SecureString
```

---

## 🔗 API Endpoints

### Auth
| Method | Endpoint                  | Description         |
|--------|---------------------------|---------------------|
| POST   | /api/auth/register        | Register new user   |
| POST   | /api/auth/login           | Login               |
| GET    | /api/auth/me              | Get current user    |
| PUT    | /api/auth/update-password | Change password     |
| POST   | /api/auth/forgot-password | Send reset email    |

### Courses
| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/courses          | List/filter courses  |
| GET    | /api/courses/:id      | Single course detail |
| GET    | /api/courses/featured | Featured courses     |
| POST   | /api/courses          | Create course (inst) |
| PUT    | /api/courses/:id      | Update course        |
| DELETE | /api/courses/:id      | Delete course        |

### Enrollments
| Method | Endpoint                    | Description          |
|--------|-----------------------------|----------------------|
| POST   | /api/enrollments            | Enroll in course     |
| GET    | /api/enrollments/my         | My enrollments       |
| GET    | /api/enrollments/check/:id  | Check if enrolled    |
| PATCH  | /api/enrollments/:id/progress | Update progress    |

### Payments
| Method | Endpoint                          | Description        |
|--------|-----------------------------------|--------------------|
| POST   | /api/payments/checkout/course     | Buy a course       |
| POST   | /api/payments/checkout/subscription | Buy plan         |
| POST   | /api/payments/webhook             | Stripe webhook     |
| GET    | /api/payments/history             | Payment history    |

---

## 🛠️ Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Frontend  | React 18, React Router v6, Axios, Framer Motion |
| Backend   | Node.js, Express 4, JWT, Stripe, Nodemailer     |
| Database  | MongoDB + Mongoose                              |
| Payments  | Stripe (Checkout Sessions + Webhooks)           |
| Storage   | AWS S3 + CloudFront                             |
| Hosting   | AWS EC2 / ECS Fargate + S3 + CloudFront         |
| DNS/SSL   | AWS Route 53 + ACM                              |

---

## 📄 License
MIT © 2024 Codekerdos
