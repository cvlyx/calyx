import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// GET all portfolio data
export async function GET() {
  try {
    // Get profile information
    const profileConfig = await prisma.siteConfig.findMany({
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

    // Get GitHub configuration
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

    // Get skills
    const skills = await prisma.skill.findMany({
      orderBy: { order: 'asc' }
    })

    // Get featured projects
    const projects = await prisma.project.findMany({
      where: { featured: true },
      orderBy: { order: 'asc' }
    })

    // Get public documents
    let documents = [];
    try {
      documents = await prisma.document.findMany({
        where: { public: true },
        orderBy: { order: 'asc' }
      });
    } catch (error) {
      console.error('Error fetching documents for portfolio:', error);
      documents = [];
    }

    // Combine profile and GitHub configs
    const profile: Record<string, string> = {}
    const allConfigs = [...profileConfig, ...githubConfig]
    allConfigs.forEach((item: { key: string; value: string }) => {
      profile[item.key] = item.value
    })

    return NextResponse.json({
      profile,
      skills,
      projects,
      documents
    })
  } catch (error) {
    console.error('Error fetching portfolio:', error)
    // Return empty data instead of error to prevent complete failure
    return NextResponse.json({
      profile: {},
      skills: [],
      projects: [],
      documents: []
    })
  }
}
