import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

// GET GitHub configuration
export async function GET() {
  try {
    const githubConfig = await prisma.siteConfig.findMany({
      where: {
        key: {
          in: [
            'github.username',
            'github.url',
            'github.description',
            'github.featured_repos'
          ]
        }
      }
    })

    const config: Record<string, string> = {}
    githubConfig.forEach((item: { key: string; value: string }) => {
      config[item.key] = item.value
    })

    return NextResponse.json(config)
  } catch (error) {
    console.error('Error fetching GitHub config:', error)
    // Return empty object instead of error to prevent complete failure
    return NextResponse.json({})
  }
}

// PUT update GitHub configuration (admin only)
export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session || session.user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    
    // Update or create GitHub settings
    for (const [key, value] of Object.entries(body)) {
      if (typeof value === 'string') {
        await prisma.siteConfig.upsert({
          where: { key },
          update: { value },
          create: { key, value }
        })
      }
    }

    return NextResponse.json({ message: 'GitHub configuration updated successfully' })
  } catch (error) {
    console.error('Error updating GitHub config:', error)
    return NextResponse.json(
      { error: 'Failed to update GitHub configuration' },
      { status: 500 }
    )
  }
}
