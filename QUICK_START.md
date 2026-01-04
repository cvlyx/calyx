# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- A Neon account (free tier available)

## Setup Steps

### 1. Get Your Neon Database URL

1. Go to https://console.neon.tech
2. Sign up or log in
3. Click "New Project"
4. Copy the connection string (it looks like `postgresql://...`)

### 2. Create Environment File

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit `.env` and add:
```env
DATABASE_URL="your-neon-connection-string-here"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run-command-below-to-generate"
NODE_ENV="development"
```

Generate `NEXTAUTH_SECRET`:
```powershell
# On Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))
```

### 3. Initialize Database

```bash
# Generate Prisma Client
npm run db:generate

# Create database tables
npm run db:push
```

### 4. Create Your Admin Account

```bash
npm run create-admin
```

Follow the prompts to create your admin user.

### 5. Start Development Server

```bash
npm run dev
```

## Access Your Portfolio

- **Homepage**: http://localhost:3000
- **Admin Login**: http://localhost:3000/auth/signin  
- **Admin Dashboard**: http://localhost:3000/admin (after login)

## Next Steps

1. **Sign in to Admin Dashboard**
   - Go to http://localhost:3000/auth/signin
   - Use the credentials you just created

2. **Add Your First Project**
   - In the admin dashboard, go to "Projects" tab
   - Click "Add New Project"
   - Fill in project details and mark as "Featured" to show on homepage

3. **Customize Your Portfolio**
   - Edit `app/page.tsx` to update your bio and information
   - Update social media links in the hero section
   - Modify colors and styling in `app/globals.css`

4. **Add Content**
   - Projects (visible on homepage)
   - Skills and technologies
   - Work experience
   - View contact messages

## Common Issues

### "Cannot connect to database"
- Check your `DATABASE_URL` in `.env`
- Make sure your Neon database is active
- Verify the connection string is correct

### "Module not found" errors
- Run `npm install` again
- Run `npm run db:generate`

### "Unauthorized" when accessing admin
- Make sure you created an admin user with `npm run create-admin`
- Verify you're signing in with the correct email and password

## Production Deployment

When ready to deploy:

1. Push your code to GitHub
2. Deploy to Vercel:
   - Import your GitHub repository
   - Add environment variables (same as `.env`)
   - Update `NEXTAUTH_URL` to your production domain
3. Deploy!

## Tips

- Use `npm run db:studio` to view and edit database directly
- Keep your `.env` file secure and never commit it
- The admin dashboard is at `/admin` - bookmark it!

## Need More Help?

See the full [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.

---

Happy building! 🚀
