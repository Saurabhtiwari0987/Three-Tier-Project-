# Codekerdos — Database Layer

This folder contains all database schemas, migrations, and seed scripts.

## 📁 Folder Structure

```
database/
├── schemas/          # Mongoose schema documentation (mirrors backend models)
├── migrations/       # Version-controlled schema migrations
├── seeds/            # Seed data for development & testing
└── README.md
```

## 🚀 Quick Setup

### 1. Local MongoDB (Development)
```bash
# Install MongoDB 7.x
brew install mongodb-community   # macOS
sudo apt install mongodb         # Ubuntu

# Start MongoDB
brew services start mongodb-community   # macOS
sudo systemctl start mongod             # Ubuntu

# Connection string
MONGODB_URI=mongodb://localhost:27017/codekerdos
```

### 2. MongoDB Atlas (Production)
1. Go to https://cloud.mongodb.com
2. Create a free cluster (M0 — 512 MB free)
3. Add DB user: Database Access → Add New User
4. Whitelist IP: Network Access → Add IP (0.0.0.0/0 for AWS)
5. Get connection string: Clusters → Connect → Drivers
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/codekerdos?retryWrites=true&w=majority
```

### 3. Seed the Database
```bash
cd backend
npm run seed
```

## 🗄️ Collections Overview

| Collection   | Purpose                              |
|-------------|--------------------------------------|
| users        | Registered users, roles, plans       |
| courses      | Course catalog with sections/lessons |
| enrollments  | User ↔ course mappings + progress    |
| reviews      | Course ratings and comments          |
| payments     | Stripe payment records               |

## 🔗 AWS DocumentDB (Alternative to Atlas)
For production on AWS, you can use Amazon DocumentDB (MongoDB-compatible):
```
MONGODB_URI=mongodb://<user>:<pass>@<cluster>.docdb.amazonaws.com:27017/codekerdos?tls=true&tlsCAFile=global-bundle.pem&replicaSet=rs0&readPreference=secondaryPreferred&retryWrites=false
```
