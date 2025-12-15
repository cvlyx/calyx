"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CodeBackground } from "@/components/code-background"
import { TerminalCard } from "@/components/terminal-card"
import {
  ArrowRight,
  Code2,
  Cpu,
  Globe,
  Lock,
  Rocket,
  Server,
  Smartphone,
  Wifi,
  Mail,
  MapPin,
  Phone,
  Github,
  Linkedin,
  Twitter,
  Terminal,
  Braces,
  GitBranch,
  Database,
  Cloud,
} from "lucide-react"
import { useState, useEffect } from "react"

export default function TechGenesisPortfolio() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen relative">
      <CodeBackground />

      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-xl border-b border-accent/20" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center rotate-45">
                  <Terminal className="w-5 h-5 text-white -rotate-45" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-accent to-primary rounded-lg blur opacity-20 group-hover:opacity-40 transition" />
              </div>
              <div>
                <span className="font-bold text-lg font-mono">TECH GENESIS</span>
                <div className="text-[10px] text-muted-foreground font-mono">~/dev/innovation</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {["about", "services", "projects", "technologies", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-sm font-mono font-medium text-muted-foreground hover:text-accent transition-colors relative group"
                >
                  <span className="relative z-10">{`<${item}/>`}</span>
                  <span className="absolute inset-0 bg-accent/10 scale-0 group-hover:scale-100 transition-transform rounded" />
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg border border-accent/20 hover:bg-accent/10 transition-colors"
            >
              <Terminal className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-accent/20 bg-background/95 backdrop-blur-xl">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {["about", "services", "projects", "technologies", "contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-mono font-medium hover:bg-accent/10 transition-colors"
                  >
                    {`<${item}/>`}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-mono text-accent">System.status === "online"</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
              <span className="font-mono text-muted-foreground">const</span> future{" "}
              <span className="font-mono text-muted-foreground">=</span>
              <br />
              <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent animate-gradient">
                innovate()
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed font-mono">
              <span className="text-accent">{"// "}</span>Transforming businesses through cutting-edge Web3, blockchain,
              IoT, and full-stack development
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                size="lg"
                className="group bg-gradient-to-r from-accent to-primary hover:opacity-90 transition-opacity font-mono"
                onClick={() => scrollToSection("contact")}
              >
                <Terminal className="w-4 h-4 mr-2" />
                Start Project
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="font-mono border-accent/30 hover:bg-accent/10 bg-transparent"
                onClick={() => scrollToSection("services")}
              >
                <Code2 className="w-4 h-4 mr-2" />
                View Services
              </Button>
            </div>

            {/* Animated Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 max-w-4xl mx-auto">
              {[
                { label: "Projects", value: "50+", icon: GitBranch },
                { label: "Technologies", value: "30+", icon: Braces },
                { label: "Clients", value: "25+", icon: Globe },
                { label: "Years", value: "1+", icon: Rocket },
              ].map((stat, i) => (
                <Card
                  key={i}
                  className="bg-card/30 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all group"
                >
                  <CardContent className="p-4 text-center">
                    <stat.icon className="w-6 h-6 mx-auto mb-2 text-accent group-hover:scale-110 transition-transform" />
                    <div className="text-2xl font-bold font-mono text-accent">{stat.value}</div>
                    <div className="text-xs text-muted-foreground font-mono">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <Badge variant="outline" className="font-mono border-accent/30 text-accent">
                  <Code2 className="w-3 h-3 mr-1" />
                  About.tsx
                </Badge>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
                <span className="font-mono text-muted-foreground text-2xl">{"// "}</span>
                <br />
                Building The Future
              </h2>

              <div className="space-y-4 text-muted-foreground leading-relaxed border-l-2 border-accent/30 pl-4">
                <p className="font-mono text-sm">
                  <span className="text-accent">TECH GENESIS MALAWI</span> is a leading full-stack technology company
                  headquartered in Mzuzu, Malawi. We combine global-standard engineering with deep local insights to
                  build next-generation digital solutions across Africa.
                </p>
                <p className="font-mono text-sm">
                  Founded by <span className="text-accent">Walusungu Chirwa</span> in 2024, we pioneer innovative
                  solutions through Web3, blockchain, IoT, and cutting-edge full-stack development.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {["Blockchain", "Web3", "IoT", "Full-Stack", "Cloud-Native", "DevSecOps"].map((tech, i) => (
                  <Badge key={i} variant="secondary" className="font-mono bg-accent/10 text-accent border-accent/20">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <TerminalCard
                title="~/tech-genesis/core-values"
                commands={[
                  "npm run innovation --mode=cutting-edge",
                  "git commit -m 'feat: future-forward solutions'",
                  "docker-compose up excellence",
                  "kubectl apply -f innovation.yaml",
                ]}
              />

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Rocket, title: "Innovation", desc: "Web3 & Blockchain" },
                  { icon: Code2, title: "Excellence", desc: "Clean Code" },
                  { icon: Lock, title: "Security", desc: "DevSecOps" },
                  { icon: Globe, title: "Impact", desc: "Global Scale" },
                ].map((item, i) => (
                  <Card
                    key={i}
                    className="bg-card/30 backdrop-blur-sm border-accent/20 hover:border-accent/40 transition-all group hover:scale-105"
                  >
                    <CardContent className="p-4">
                      <item.icon className="w-8 h-8 text-accent mb-2 group-hover:scale-110 transition-transform" />
                      <div className="font-mono font-bold text-sm">{item.title}</div>
                      <div className="text-xs text-muted-foreground font-mono">{item.desc}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-muted/20">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="font-mono border-accent/30 text-accent">
              <Server className="w-3 h-3 mr-1" />
              Services.tsx
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
              <span className="font-mono text-muted-foreground">{"// "}</span>What We Build
            </h2>
            <p className="text-lg text-muted-foreground font-mono max-w-2xl mx-auto">
              Full-stack solutions powered by modern technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Server className="w-8 h-8" />,
                title: "TechGen Gateway",
                description:
                  "Secure payment gateway for Malawi with local and international payment methods. REST APIs with OAuth 2.0.",
                tags: ["API", "Payment", "Security"],
              },
              {
                icon: <Code2 className="w-8 h-8" />,
                title: "API Development",
                description:
                  "Robust RESTful and GraphQL APIs with comprehensive documentation, rate limiting, and OAuth 2.0.",
                tags: ["REST", "GraphQL", "OAuth"],
              },
              {
                icon: <Smartphone className="w-8 h-8" />,
                title: "Mobile Development",
                description:
                  "Native and cross-platform mobile apps using Flutter and React Native for iOS and Android.",
                tags: ["Flutter", "React Native", "Mobile"],
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Web Applications",
                description:
                  "Progressive, responsive web platforms using React.js, Next.js, and Vue.js with exceptional performance.",
                tags: ["React", "Next.js", "Vue.js"],
              },
              {
                icon: <Wifi className="w-8 h-8" />,
                title: "IoT Solutions",
                description:
                  "End-to-end IoT ecosystems for smart agriculture, industrial automation, and smart cities.",
                tags: ["IoT", "MQTT", "Edge Computing"],
              },
              {
                icon: <Lock className="w-8 h-8" />,
                title: "Cybersecurity",
                description:
                  "Enterprise security including penetration testing, vulnerability assessments, and zero-trust architecture.",
                tags: ["Security", "Pentesting", "SIEM"],
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group bg-card/30 backdrop-blur-sm border-accent/20 hover:border-accent transition-all hover:scale-105 overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/20 to-transparent rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-accent mb-4 group-hover:scale-110 transition-transform border border-accent/20">
                    {service.icon}
                  </div>
                  <CardTitle className="font-mono">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="leading-relaxed mb-4 font-mono text-xs">
                    {service.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag, i) => (
                      <Badge key={i} variant="outline" className="text-xs font-mono border-accent/30 text-accent">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="font-mono border-accent/30 text-accent">
              <GitBranch className="w-3 h-3 mr-1" />
              Projects.tsx
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
              <span className="font-mono text-muted-foreground">{"// "}</span>Featured Work
            </h2>
            <p className="text-lg text-muted-foreground font-mono max-w-2xl mx-auto">
              Blockchain & decentralized technology solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "DeFi Platform",
                category: "Blockchain & DeFi",
                description: "Decentralized finance platform with lending, borrowing, and yield farming",
                tags: ["Solidity", "Ethereum", "Web3.js"],
                stats: { users: "5K+", tvl: "$2M+", apy: "12%" },
              },
              {
                title: "NFT Marketplace",
                category: "NFT & Digital Assets",
                description: "Multi-chain NFT marketplace with advanced trading features",
                tags: ["ERC-721", "IPFS", "Polygon"],
                stats: { nfts: "10K+", volume: "$500K", chains: "3" },
              },
              {
                title: "DAO Platform",
                category: "Governance & DAOs",
                description: "Complete DAO management with voting and treasury features",
                tags: ["Governance", "Smart Contracts", "DAO"],
                stats: { daos: "25+", members: "1K+", proposals: "500+" },
              },
            ].map((project, index) => (
              <Card
                key={index}
                className="group bg-card/30 backdrop-blur-sm border-accent/20 hover:border-accent transition-all overflow-hidden"
              >
                <div className="relative h-48 bg-gradient-to-br from-accent/10 via-primary/10 to-accent/5 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 left-4 w-24 h-24 border border-accent rounded-lg rotate-12 group-hover:rotate-45 transition-transform duration-500" />
                    <div className="absolute bottom-4 right-4 w-32 h-32 border border-primary rounded-lg -rotate-12 group-hover:-rotate-45 transition-transform duration-500" />
                  </div>
                  <Cpu className="w-16 h-16 text-accent group-hover:scale-110 transition-transform relative z-10" />
                </div>
                <CardHeader>
                  <Badge variant="secondary" className="w-fit mb-2 font-mono text-xs bg-accent/10 text-accent">
                    {project.category}
                  </Badge>
                  <CardTitle className="group-hover:text-accent transition-colors font-mono">{project.title}</CardTitle>
                  <CardDescription className="leading-relaxed font-mono text-xs">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <Badge key={i} variant="outline" className="text-xs font-mono border-accent/30">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-accent/20">
                    {Object.entries(project.stats).map(([key, value], i) => (
                      <div key={i} className="text-center">
                        <div className="font-mono text-sm font-bold text-accent">{value}</div>
                        <div className="text-[10px] text-muted-foreground font-mono">{key}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section id="technologies" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-muted/20">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="font-mono border-accent/30 text-accent">
              <Database className="w-3 h-3 mr-1" />
              Stack.tsx
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
              <span className="font-mono text-muted-foreground">{"// "}</span>Tech Stack
            </h2>
            <p className="text-lg text-muted-foreground font-mono max-w-2xl mx-auto">Modern technologies we master</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                category: "Web 3.0 & Blockchain",
                icon: <Braces className="w-5 h-5" />,
                skills: ["Web 3.0 Development", "Blockchain", "Solidity", "Ethereum"],
              },
              {
                category: "Frontend",
                icon: <Code2 className="w-5 h-5" />,
                skills: ["React.js / Next.js", "Vue.js / Nuxt.js", "Tailwind CSS", "TypeScript"],
              },
              {
                category: "Backend & Cloud",
                icon: <Server className="w-5 h-5" />,
                skills: ["Node.js / NestJS", "Python / Django", "Go & Rust", "Kubernetes"],
              },
              {
                category: "DevOps & Cloud",
                icon: <Cloud className="w-5 h-5" />,
                skills: ["AWS / Azure / GCP", "Docker", "CI/CD", "Terraform"],
              },
              {
                category: "IoT & Embedded",
                icon: <Wifi className="w-5 h-5" />,
                skills: ["ESP32", "Raspberry Pi", "MQTT / CoAP", "Edge Computing"],
              },
              {
                category: "Cybersecurity",
                icon: <Lock className="w-5 h-5" />,
                skills: ["Penetration Testing", "Zero-Trust", "SIEM / SOC", "Security Audits"],
              },
              {
                category: "Mobile",
                icon: <Smartphone className="w-5 h-5" />,
                skills: ["iOS (Swift)", "Android (Kotlin)", "React Native", "Flutter"],
              },
              {
                category: "Database",
                icon: <Database className="w-5 h-5" />,
                skills: ["PostgreSQL", "MongoDB", "Redis", "Supabase"],
              },
            ].map((tech, index) => (
              <Card
                key={index}
                className="bg-card/30 backdrop-blur-sm border-accent/20 hover:border-accent/60 transition-all group hover:scale-105"
              >
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-accent border border-accent/20">
                      {tech.icon}
                    </div>
                  </div>
                  <CardTitle className="text-base font-mono">{tech.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tech.skills.map((skill, i) => (
                      <li key={i} className="text-sm text-muted-foreground font-mono flex items-start gap-2">
                        <span className="text-accent mt-0.5">{">"}</span>
                        <span className="leading-relaxed">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="font-mono border-accent/30 text-accent">
              <Mail className="w-3 h-3 mr-1" />
              Contact.tsx
            </Badge>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-balance">
              <span className="font-mono text-muted-foreground">{"// "}</span>Let's Connect
            </h2>
            <p className="text-lg text-muted-foreground font-mono max-w-2xl mx-auto">
              Ready to start your next project?
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-card/30 backdrop-blur-sm border-accent/20">
              <CardHeader>
                <CardTitle className="font-mono">Get In Touch</CardTitle>
                <CardDescription className="font-mono text-xs">
                  <span className="text-accent">{"// "}</span>Reach out for project inquiries
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-medium">Email</div>
                    <a
                      href="mailto:walusunguchirwa@gmail.com"
                      className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
                    >
                      walusunguchirwa@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-medium">Phone</div>
                    <a
                      href="tel:+265881717050"
                      className="font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
                    >
                      +265 88 17 17 050
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 group">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-medium">Location</div>
                    <p className="font-mono text-xs text-muted-foreground">Mzuzu, Malawi</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/30 backdrop-blur-sm border-accent/20">
              <CardHeader>
                <CardTitle className="font-mono">Social Links</CardTitle>
                <CardDescription className="font-mono text-xs">
                  <span className="text-accent">{"// "}</span>Follow our work
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { icon: Github, label: "GitHub", handle: "@techgenesis" },
                  { icon: Linkedin, label: "LinkedIn", handle: "Tech Genesis Malawi" },
                  { icon: Twitter, label: "Twitter", handle: "@techgenesismw" },
                ].map((social, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center gap-3 p-3 rounded-lg border border-accent/20 hover:bg-accent/10 hover:border-accent transition-all group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                      <social.icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="font-mono text-sm font-medium">{social.label}</div>
                      <div className="font-mono text-xs text-muted-foreground">{social.handle}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                  </button>
                ))}

                <div className="pt-4">
                  <Button
                    className="w-full bg-gradient-to-r from-accent to-primary hover:opacity-90 transition-opacity font-mono"
                    size="lg"
                  >
                    <Terminal className="w-4 h-4 mr-2" />
                    Start a Project
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-accent/20 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center rotate-45">
                <Terminal className="w-4 h-4 text-white -rotate-45" />
              </div>
              <span className="font-mono text-sm text-muted-foreground">
                © 2025 Tech Genesis Malawi <span className="text-accent">{"// "}</span>All rights reserved
              </span>
            </div>
            <div className="font-mono text-xs text-muted-foreground">
              Built with <span className="text-accent">{"<"}</span>code<span className="text-accent">{">"}</span> and{" "}
              <span className="text-accent">innovation</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
