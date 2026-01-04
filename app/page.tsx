'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Github, Linkedin, Mail, ExternalLink, Code, Network, GraduationCap, Wrench, MapPin, Sun, Moon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { MatrixBackground } from '@/components/matrix-background'

interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  image?: string
  tags: string[]
  github?: string
  demo?: string
  featured: boolean
  order: number
  createdAt: string
  updatedAt: string
}

interface Skill {
  id: string
  name: string
  category: string
  level: number
  icon?: string
  order: number
  createdAt: string
  updatedAt: string
}

interface Document {
  id: string
  title: string
  description: string
  fileName: string
  filePath: string
  fileType: string
  fileSize: number
  downloadCount: number
  public: boolean
  order: number
  createdAt: string
  updatedAt: string
}

interface ProfileData {
  profile: Record<string, string>
  skills: Skill[]
  projects: Project[]
  documents: Document[]
}

export default function HomePage() {
  const { theme, setTheme } = useTheme()
  const [portfolioData, setPortfolioData] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPortfolioData()
  }, [])

  const fetchPortfolioData = async () => {
    try {
      const res = await fetch('/api/portfolio')
      const data = await res.json()
      setPortfolioData(data)
    } catch (error) {
      console.error('Error fetching portfolio:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.get('name'),
          email: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        }),
      })

      if (res.ok) {
        alert('Message sent successfully!')
        e.currentTarget.reset()
      } else {
        alert('Failed to send message')
      }
    } catch (error) {
      alert('An error occurred')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted">
        <div className="text-center">
          <div className="text-2xl font-bold mb-4">Loading Portfolio...</div>
          <div className="h-2 w-48 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary animate-pulse"></div>
          </div>
        </div>
      </div>
    )
  }

  const { profile = {}, skills = [], projects = [] } = portfolioData || {}

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 relative">
      <MatrixBackground />
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-lg border-b z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold flex items-center gap-2">
            <span>{profile['profile.name'] || 'Portfolio'}</span>
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="#about" className="hover:text-primary transition-colors">
              About
            </Link>
            <Link href="#skills" className="hover:text-primary transition-colors">
              Skills
            </Link>
            <Link href="#documents" className="hover:text-primary transition-colors">
              Documents
            </Link>
            <Link href="#projects" className="hover:text-primary transition-colors">
              Projects
            </Link>
            <Link href="#contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
            <Link href="/admin">
              <Button variant="outline" size="sm">Admin</Button>
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
            >
              <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="mb-4">
            <Badge variant="secondary" className="text-sm">
              {profile['profile.title'] || 'Education ICT Specialist'}
            </Badge>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            {profile['profile.name'] || 'Welcome to My Portfolio'}
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {profile['profile.bio'] || 'Full-stack developer passionate about building modern web applications and solving complex problems with elegant solutions.'}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button size="lg" asChild>
              <Link href="#projects">View Projects</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="#contact">Get in Touch</Link>
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-4">
            {profile['github.url'] && (
              <Button variant="outline" size="icon" asChild>
                <a href={profile['github.url']} target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
            )}
            {profile['profile.linkedin.url'] && (
              <Button variant="outline" size="icon" asChild>
                <a href={profile['profile.linkedin.url']} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
            )}
            {profile['profile.email'] && (
              <Button variant="outline" size="icon" asChild>
                <a href={`mailto:${profile['profile.email']}`}>
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            )}
          </div>
          {profile['profile.location'] && (
            <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{profile['profile.location']}</span>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">About Me</h2>
          <Card className="overflow-hidden">
            <div className="p-8">
              <div className="prose max-w-none">
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  {profile['profile.bio'] || 'I\'m a passionate developer with expertise in modern web technologies. I love creating beautiful, functional applications that solve real-world problems. With a strong foundation in both frontend and backend development, I bring ideas to life through clean code and thoughtful design.'}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <GraduationCap className="h-5 w-5" />
                      Education & ICT
                    </h3>
                    <p className="text-muted-foreground">
                      {profile['profile.role.education'] || profile['profile.expertise.education'] || 'Integrating technology in educational environments and developing ICT solutions for educational institutions.'}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      Software Development
                    </h3>
                    <p className="text-muted-foreground">
                      {profile['profile.role.developer'] || profile['profile.expertise.software'] || 'Building modern web applications with React, Next.js, TypeScript, and other cutting-edge technologies.'}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Network className="h-5 w-5" />
                      Network Administration
                    </h3>
                    <p className="text-muted-foreground">
                      {profile['profile.role.network'] || profile['profile.expertise.networking'] || 'Managing and securing network infrastructure with a focus on reliability and performance.'}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                      <Wrench className="h-5 w-5" />
                      ICT Systems
                    </h3>
                    <p className="text-muted-foreground">
                      {profile['profile.role.ict'] || profile['profile.expertise.ict'] || 'Implementing and maintaining comprehensive ICT solutions for organizations of all sizes.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Skills & Expertise</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <Card key={skill.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle>{skill.name}</CardTitle>
                    <Badge variant="outline">{skill.category}</Badge>
                  </div>
                  <CardDescription>
                    Proficiency: {skill.level}%
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="w-full bg-muted rounded-full h-2.5">
                    <div 
                      className="bg-primary h-2.5 rounded-full" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Section */}
      <section id="documents" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Documents & Resources</h2>
          
          {portfolioData?.documents && portfolioData.documents.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioData.documents.map((document) => (
                <Card key={document.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{document.title}</CardTitle>
                      <Badge variant="outline">{document.fileType.split('/')[1].toUpperCase()}</Badge>
                    </div>
                    <CardDescription>
                      {document.description || 'No description'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center text-sm text-muted-foreground">
                      <span>{(document.fileSize / 1024).toFixed(2)} KB</span>
                      <span>{document.downloadCount} downloads</span>
                    </div>
                    <Button 
                      className="w-full mt-4" 
                      variant="outline" 
                      onClick={() => window.location.href = `/api/documents/${document.id}`}
                    >
                      Download
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">
                  No documents available yet. Check back later!
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Featured Projects</h2>
          
          {projects.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">
                  No projects yet. Sign in to the admin dashboard to add your first project!
                </p>
                <Button asChild className="mt-4">
                  <Link href="/admin">Go to Admin Dashboard</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <Button variant="outline" size="sm" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      )}
                      {project.demo && (
                        <Button size="sm" asChild>
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Demo
                          </a>
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Get in Touch</h2>
          <Card>
            <CardHeader>
              <CardTitle>Send me a message</CardTitle>
              <CardDescription>
                {profile['profile.email'] ? `I'll get back to you at ${profile['profile.email']}` : "I'll get back to you as soon as possible"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="your@email.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" name="subject" placeholder="What's this about?" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <textarea
                    id="message"
                    name="message"
                    className="w-full min-h-[120px] px-3 py-2 rounded-md border border-input bg-background"
                    placeholder="Your message..."
                    required
                  />
                </div>
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-background">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} {profile['profile.name'] || 'My Portfolio'}. Built with Next.js and Neon.</p>
        </div>
      </footer>
    </div>
  )
}
