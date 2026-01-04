import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

// GET profile information
export async function GET() {
  try {
    const profile = await prisma.siteConfig.findMany({
      where: {
        key: {
          in: [
            'profile.name',
            'profile.title',
            'profile.bio',
            'profile.role.education',
            'profile.role.developer',
            'profile.role.network',
            'profile.role.ict',
            'profile.expertise.software',
            'profile.expertise.networking',
            'profile.expertise.education',
            'profile.expertise.ict',
            'profile.github.username',
            'profile.github.url',
            'profile.github.description',
            'profile.linkedin.url',
            'profile.twitter.url',
            'profile.email',
            'profile.phone',
            'profile.location'
          ]
        }
      }
    })

    const profileData: Record<string, string> = {}
    profile.forEach((item: { key: string; value: string }) => {
      profileData[item.key] = item.value
    })

    return NextResponse.json(profileData)
  } catch (error) {
    console.error('Error fetching profile:', error)
    // Return empty object instead of error to prevent complete failure
    return NextResponse.json({})
  }
}

// PUT update profile information (admin only)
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
    
    // Update or create profile settings
    for (const [key, value] of Object.entries(body)) {
      if (typeof value === 'string') {
        await prisma.siteConfig.upsert({
          where: { key },
          update: { value },
          create: { key, value }
        })
      }
    }

    return NextResponse.json({ message: 'Profile updated successfully' })
  } catch (error) {
    console.error('Error updating profile:', error)
    return NextResponse.json(
      { error: 'Failed to update profile' },
      { status: 500 }
    )
  }
}
