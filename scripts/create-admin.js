const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')
const readline = require('readline')

const prisma = new PrismaClient()

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function question(query) {
  return new Promise(resolve => rl.question(query, resolve))
}

async function createAdminUser() {
  try {
    console.log('\n🔐 Create Admin User\n')

    const email = await question('Enter admin email: ')
    const password = await question('Enter admin password: ')
    const name = await question('Enter admin name (optional): ')

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      console.log('\n❌ User with this email already exists!')
      process.exit(1)
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create admin user
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name: name || email.split('@')[0],
        role: 'admin'
      }
    })

    console.log('\n✅ Admin user created successfully!')
    console.log(`\nEmail: ${user.email}`)
    console.log(`Name: ${user.name}`)
    console.log(`Role: ${user.role}`)
    console.log('\nYou can now sign in at: http://localhost:3000/auth/signin\n')

  } catch (error) {
    console.error('\n❌ Error creating admin user:', error.message)
  } finally {
    await prisma.$disconnect()
    rl.close()
  }
}

createAdminUser()
