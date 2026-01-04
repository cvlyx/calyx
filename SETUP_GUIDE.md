# Portfolio Setup Guide

This is your clean, modern portfolio with an admin dashboard backed by a Neon PostgreSQL database.

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Neon Database

1. Go to [Neon Console](https://console.neon.tech)
2. Create a new project
3. Copy your database connection string
4. It should look like: `postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require`

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Database - Get this from your Neon project
DATABASE_URL="postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"

# NextAuth Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-a-random-secret-here"

# Node Environment
NODE_ENV="development"
```

To generate a secure `NEXTAUTH_SECRET`, run:
```bash
openssl rand -base64 32
```

Or on Windows PowerShell:
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

### 4. Initialize Database

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma db push

# (Optional) Open Prisma Studio to view your database
npx prisma studio
```

### 5. Create Admin User

You need to create an admin user manually in the database first. You can use Prisma Studio:

1. Run `npx prisma studio`
2. Click on the "User" model
3. Add a new record with:
   - email: your-email@example.com
   - password: Use a hashed password (see below)
   - name: Your Name
   - role: admin

To generate a hashed password, create a temporary script:

```javascript
// hash-password.js
const bcrypt = require('bcrypt');

async function hashPassword(password) {
  const hash = await bcrypt.hash(password, 12);
  console.log('Hashed password:', hash);
}

hashPassword('your-desired-password');
```

Run it: `node hash-password.js`

### 6. Start Development Server

```bash
npm run dev
```

Visit:
- **Homepage**: http://localhost:3000
- **Admin Dashboard**: http://localhost:3000/admin
- **Sign In**: http://localhost:3000/auth/signin

## 📁 Project Structure

```
TECH-GENESIS/
├── app/
│   ├── api/              # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── projects/     # Projects CRUD
│   │   └── contact/      # Contact form
│   ├── admin/            # Admin dashboard
│   ├── auth/             # Auth pages (signin)
│   ├── layout.tsx        # Root layout with SessionProvider
│   └── page.tsx          # Homepage
├── components/
│   └── ui/               # Reusable UI components
├── lib/
│   ├── prisma.ts         # Prisma client
│   └── auth.ts           # Auth utilities
├── prisma/
│   └── schema.prisma     # Database schema
├── types/
│   └── next-auth.d.ts    # NextAuth type definitions
└── .env                  # Environment variables (create this)
```

## 📊 Database Models

- **User**: Admin authentication
- **Project**: Portfolio projects
- **Skill**: Your skills and technologies
- **Experience**: Work experience entries
- **Contact**: Contact form submissions
- **SiteConfig**: General site configuration

## 🔐 Authentication

The app uses NextAuth.js with credentials provider:
- Sign in at `/auth/signin`
- Admin dashboard requires `role: 'admin'`
- Session management with JWT

## 🎨 Admin Dashboard Features

- ✅ Project management (CRUD)
- ✅ View contact form submissions
- ✅ Protected routes with authentication
- ⏳ Skills management (ready to implement)
- ⏳ Experience management (ready to implement)

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

Make sure to update `NEXTAUTH_URL` in production:
```env
NEXTAUTH_URL="https://your-domain.vercel.app"
```

## 🔧 Common Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Prisma commands
npx prisma studio          # Open database GUI
npx prisma generate        # Generate Prisma Client
npx prisma db push         # Push schema to database
npx prisma migrate dev     # Create migration
```

## 📝 Next Steps

1. Install dependencies
2. Set up Neon database and get connection string
3. Configure `.env` file
4. Run Prisma migrations
5. Create your admin user
6. Start developing your portfolio!

## 🆘 Need Help?

- Database issues: Check your `DATABASE_URL` in `.env`
- Auth issues: Verify `NEXTAUTH_SECRET` is set
- Module errors: Run `npm install` again

Enjoy building your portfolio! 🎉
