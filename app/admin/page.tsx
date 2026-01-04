'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/hooks/use-toast'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Github, Code, Network, GraduationCap, Wrench, Mail, Phone, MapPin, User, Settings, FileText, Upload, Download, Trash2, Eye, Sun, Moon } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { toast } = useToast()
  const { theme, setTheme } = useTheme()
  const [projects, setProjects] = useState<any[]>([])
  const [contacts, setContacts] = useState<any[]>([])
  const [skills, setSkills] = useState<any[]>([])
  const [profile, setProfile] = useState<any>({})
  const [github, setGithub] = useState<any>({})
  const [documents, setDocuments] = useState<any[]>([])
  const [newSkill, setNewSkill] = useState({ name: '', category: 'Software Development', level: 75 })
  const [newProject, setNewProject] = useState({ title: '', description: '', github: '', demo: '', featured: false })
  const [newDocument, setNewDocument] = useState({
    title: '',
    description: '',
    file: null as File | null,
    public: true
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      toast({
        title: 'Error',
        description: 'Please sign in to access the admin dashboard',
        variant: 'destructive',
      })
    }
    if (session && session.user?.role !== 'admin') {
      router.push('/')
      toast({
        title: 'Error',
        description: 'Access denied. Admin privileges required.',
        variant: 'destructive',
      })
    }
  }, [status, session, router])

  useEffect(() => {
    if (status === 'authenticated' && session?.user?.role === 'admin') {
      fetchProjects()
      fetchContacts()
      fetchSkills()
      fetchProfile()
      fetchGithub()
      fetchDocuments()
    }
  }, [session, status])

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects')
      const data = await res.json()
      setProjects(data)
    } catch (error) {
      console.error('Error fetching projects:', error)
    }
  }

  const fetchContacts = async () => {
    try {
      const res = await fetch('/api/contact')
      const data = await res.json()
      setContacts(data)
    } catch (error) {
      console.error('Error fetching contacts:', error)
    }
  }

  const fetchSkills = async () => {
    try {
      const res = await fetch('/api/skills')
      const data = await res.json()
      setSkills(data)
    } catch (error) {
      console.error('Error fetching skills:', error)
    }
  }

  const fetchProfile = async () => {
    try {
      const res = await fetch('/api/profile')
      const data = await res.json()
      setProfile(data)
    } catch (error) {
      console.error('Error fetching profile:', error)
    }
  }

  const fetchGithub = async () => {
    try {
      const res = await fetch('/api/github')
      const data = await res.json()
      setGithub(data)
    } catch (error) {
      console.error('Error fetching GitHub config:', error)
    }
  }

  const updateProfile = async () => {
    try {
      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })
      if (res.ok) {
        toast({
          title: 'Success',
          description: 'Profile updated successfully',
        })
      }
    } catch (error) {
      console.error('Error updating profile:', error)
      toast({
        title: 'Error',
        description: 'Failed to update profile',
        variant: 'destructive',
      })
    }
  }

  const updateGithub = async () => {
    try {
      const res = await fetch('/api/github', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(github),
      })
      if (res.ok) {
        toast({
          title: 'Success',
          description: 'GitHub configuration updated successfully',
        })
      }
    } catch (error) {
      console.error('Error updating GitHub config:', error)
      toast({
        title: 'Error',
        description: 'Failed to update GitHub configuration',
        variant: 'destructive',
      })
    }
  }

  const addSkill = async () => {
    try {
      const res = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSkill),
      })
      if (res.ok) {
        const skill: any = await res.json()
        setSkills([...skills, skill])
        setNewSkill({ name: '', category: 'Software Development', level: 75 })
        toast({
          title: 'Success',
          description: 'Skill added successfully',
        })
      }
    } catch (error) {
      console.error('Error adding skill:', error)
      toast({
        title: 'Error',
        description: 'Failed to add skill',
        variant: 'destructive',
      })
    }
  }

  const deleteSkill = async (id: string) => {
    try {
      const res = await fetch(`/api/skills?id=${id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        setSkills(skills.filter((s: any) => s.id !== id))
        toast({
          title: 'Success',
          description: 'Skill deleted successfully',
        })
      }
    } catch (error) {
      console.error('Error deleting skill:', error)
      toast({
        title: 'Error',
        description: 'Failed to delete skill',
        variant: 'destructive',
      })
    }
  }

  const fetchDocuments = async () => {
    try {
      const res = await fetch('/api/documents?admin=true')
      if (res.ok) {
        const data = await res.json()
        setDocuments(Array.isArray(data) ? data : [])
      } else {
        const errorData = await res.json()
        console.error('Error fetching documents:', errorData)
        setDocuments([])
      }
    } catch (error) {
      console.error('Error fetching documents:', error)
      setDocuments([])
    }
  }

  const addDocument = async () => {
    if (!newDocument.file || !newDocument.title) {
      toast({
        title: 'Error',
        description: 'Please select a file and enter a title',
        variant: 'destructive',
      })
      return
    }

    try {
      const formData = new FormData()
      formData.append('file', newDocument.file)
      formData.append('title', newDocument.title)
      formData.append('description', newDocument.description)
      formData.append('public', newDocument.public.toString())

      const res = await fetch('/api/documents', {
        method: 'POST',
        body: formData,
      })

      if (res.ok) {
        const document = await res.json()
        setDocuments([...documents, document])
        setNewDocument({
          title: '',
          description: '',
          file: null,
          public: true
        })
        toast({
          title: 'Success',
          description: 'Document uploaded successfully',
        })
      } else {
        const error = await res.json()
        toast({
          title: 'Error',
          description: error.error || 'Failed to upload document',
          variant: 'destructive',
        })
      }
    } catch (error) {
      console.error('Error uploading document:', error)
      toast({
        title: 'Error',
        description: 'Failed to upload document',
        variant: 'destructive',
      })
    }
  }

  const deleteDocument = async (id: string) => {
    try {
      const res = await fetch(`/api/documents?id=${id}`, {
        method: 'DELETE',
      })
      if (res.ok) {
        setDocuments(documents.filter((d: any) => d.id !== id))
        toast({
          title: 'Success',
          description: 'Document deleted successfully',
        })
      }
    } catch (error) {
      console.error('Error deleting document:', error)
      toast({
        title: 'Error',
        description: 'Failed to delete document',
        variant: 'destructive',
      })
    }
  }

  if (status === 'loading') {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (status === 'unauthenticated' || (session && session.user?.role !== 'admin')) {
    return null
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your portfolio content</p>
        </div>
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

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="github">GitHub</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="contacts">Messages</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{projects.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {contacts.filter((c: any) => !c.read).length}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Projects</h2>
            <Button>Add New Project</Button>
          </div>
          <div className="grid gap-4">
            {projects.map((project: any) => (
              <Card key={project.id}>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="destructive" size="sm">Delete</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Skills & Expertise</h2>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Add New Skill</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="skill-name">Skill Name</Label>
                  <Input 
                    id="skill-name"
                    value={newSkill.name}
                    onChange={(e) => setNewSkill({...newSkill, name: e.target.value})}
                    placeholder="e.g., React, TypeScript, Network Security"
                  />
                </div>
                <div>
                  <Label htmlFor="skill-category">Category</Label>
                  <Select 
                    value={newSkill.category}
                    onValueChange={(value) => setNewSkill({...newSkill, category: value})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Software Development">Software Development</SelectItem>
                      <SelectItem value="Networking">Networking</SelectItem>
                      <SelectItem value="Education ICT">Education ICT</SelectItem>
                      <SelectItem value="General ICT">General ICT</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <Button onClick={addSkill}>Add Skill</Button>
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4">
            {skills.map((skill: any) => (
              <Card key={skill.id}>
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>{skill.name}</span>
                    <Badge variant="secondary">{skill.category}</Badge>
                  </CardTitle>
                  <CardDescription>
                    Proficiency: {skill.level}%
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button 
                      variant="destructive" 
                      size="sm" 
                      onClick={() => deleteSkill(skill.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <h2 className="text-2xl font-bold">Profile Information</h2>
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your profile information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="profile-name">Full Name</Label>
                    <Input 
                      id="profile-name"
                      value={(profile as any)['profile.name'] || ''}
                      onChange={(e) => setProfile({...profile, 'profile.name': e.target.value})}
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="profile-title">Professional Title</Label>
                    <Input 
                      id="profile-title"
                      value={(profile as any)['profile.title'] || ''}
                      onChange={(e) => setProfile({...profile, 'profile.title': e.target.value})}
                      placeholder="e.g., Education ICT Specialist"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="profile-bio">Biography</Label>
                  <Textarea 
                    id="profile-bio"
                    value={(profile as any)['profile.bio'] || ''}
                    onChange={(e) => setProfile({...profile, 'profile.bio': e.target.value})}
                    placeholder="Tell us about yourself"
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="profile-email">Email</Label>
                    <Input 
                      id="profile-email"
                      value={(profile as any)['profile.email'] || ''}
                      onChange={(e) => setProfile({...profile, 'profile.email': e.target.value})}
                      placeholder="your@email.com"
                    />
                    <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                      <Mail className="h-4 w-4" /> Contact email
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="profile-phone">Phone</Label>
                    <Input 
                      id="profile-phone"
                      value={(profile as any)['profile.phone'] || ''}
                      onChange={(e) => setProfile({...profile, 'profile.phone': e.target.value})}
                      placeholder="Your phone number"
                    />
                    <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                      <Phone className="h-4 w-4" /> Contact phone
                    </p>
                  </div>
                </div>
                <div>
                  <Label htmlFor="profile-location">Location</Label>
                  <Input 
                    id="profile-location"
                    value={(profile as any)['profile.location'] || ''}
                    onChange={(e) => setProfile({...profile, 'profile.location': e.target.value})}
                    placeholder="City, Country"
                  />
                  <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                    <MapPin className="h-4 w-4" /> Your location
                    </p>
                </div>
                <div className="flex justify-end">
                  <Button onClick={updateProfile}>Update Profile</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="github" className="space-y-4">
          <h2 className="text-2xl font-bold">GitHub Configuration</h2>
          <Card>
            <CardHeader>
              <CardTitle>GitHub Profile</CardTitle>
              <CardDescription>Configure your GitHub integration</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="github-username">GitHub Username</Label>
                  <Input 
                    id="github-username"
                    value={(github as any)['github.username'] || ''}
                    onChange={(e) => setGithub({...github, 'github.username': e.target.value})}
                    placeholder="your-github-username"
                  />
                  <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                    <Github className="h-4 w-4" /> Your GitHub username
                  </p>
                </div>
                <div>
                  <Label htmlFor="github-url">GitHub Profile URL</Label>
                  <Input 
                    id="github-url"
                    value={(github as any)['github.url'] || ''}
                    onChange={(e) => setGithub({...github, 'github.url': e.target.value})}
                    placeholder="https://github.com/username"
                  />
                  <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                    <Github className="h-4 w-4" /> Your GitHub profile URL
                  </p>
                </div>
                <div>
                  <Label htmlFor="github-description">GitHub Description</Label>
                  <Textarea 
                    id="github-description"
                    value={(github as any)['github.description'] || ''}
                    onChange={(e) => setGithub({...github, 'github.description': e.target.value})}
                    placeholder="Describe your GitHub activity"
                    rows={3}
                  />
                  <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                    <Code className="h-4 w-4" /> Description for GitHub section
                  </p>
                </div>
                <div className="flex justify-end">
                  <Button onClick={updateGithub}>Update GitHub Config</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Documents</h2>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Upload New Document</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="document-title">Title</Label>
                  <Input 
                    id="document-title"
                    value={newDocument.title}
                    onChange={(e) => setNewDocument({...newDocument, title: e.target.value})}
                    placeholder="Document title"
                  />
                </div>
                <div>
                  <Label htmlFor="document-file">File</Label>
                  <Input 
                    id="document-file"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      setNewDocument({...newDocument, file});
                    }}
                  />
                  <p className="text-sm text-muted-foreground mt-1">
                    Supported formats: PDF, DOC, DOCX
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <Label htmlFor="document-description">Description</Label>
                <Textarea 
                  id="document-description"
                  value={newDocument.description}
                  onChange={(e) => setNewDocument({...newDocument, description: e.target.value})}
                  placeholder="Document description"
                  rows={3}
                />
              </div>
              <div className="mt-4 flex items-center space-x-2">
                <Checkbox 
                  id="document-public"
                  checked={newDocument.public}
                  onCheckedChange={(checked: any) => setNewDocument({...newDocument, public: Boolean(checked as boolean)})}
                />
                <Label htmlFor="document-public">Make public</Label>
              </div>
              <div className="mt-4 flex justify-end">
                <Button onClick={addDocument}>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Document
                </Button>
              </div>
            </CardContent>
          </Card>
          <div className="grid gap-4">
            {documents && documents.length > 0 ? (
              documents.map((document: any) => (
                <Card key={document.id}>
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>{document.title}</span>
                    <div className="flex gap-2">
                      <Badge variant="outline">{document.fileType.split('/')[1].toUpperCase()}</Badge>
                      {document.public ? (
                        <Badge variant="secondary">Public</Badge>
                      ) : (
                        <Badge variant="outline">Private</Badge>
                      )}
                    </div>
                  </CardTitle>
                  <CardDescription>
                    {document.description || 'No description'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-muted-foreground">
                      Size: {(document.fileSize / 1024).toFixed(2)} KB • 
                      Downloads: {document.downloadCount}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => window.open(`/api/documents/${document.id}`, '_blank')}>
                        <Eye className="h-4 w-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => window.location.href = `/api/documents/${document.id}`}>
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm" 
                        onClick={() => deleteDocument(document.id)}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">
                    No documents uploaded yet. Upload your first document using the form above!
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-4">
          <h2 className="text-2xl font-bold">Contact Messages</h2>
          <div className="grid gap-4">
            {contacts.map((contact: any) => (
              <Card key={contact.id}>
                <CardHeader>
                  <CardTitle className="flex justify-between items-center">
                    <span>{contact.name}</span>
                    {!contact.read && (
                      <span className="text-sm bg-blue-500 text-white px-2 py-1 rounded">New</span>
                    )}
                  </CardTitle>
                  <CardDescription>
                    {contact.email} • {contact.subject}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{contact.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(contact.createdAt).toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
              <CardDescription>Manage your portfolio settings</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Settings coming soon...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
