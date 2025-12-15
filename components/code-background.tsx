"use client"

import { useEffect, useRef } from "react"

export function CodeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const codeSnippets = [
      "function()",
      "const",
      "=>",
      "{",
      "}",
      "import",
      "export",
      "async",
      "await",
      "return",
      "if",
      "else",
      "map",
      "filter",
      "reduce",
      "useState",
      "useEffect",
      "interface",
      "type",
      "class",
      "//",
      "/*",
      "*/",
      "=>",
      "===",
      "!==",
    ]

    class CodeChar {
      x: number
      y: number
      text: string
      speed: number
      opacity: number

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height - canvas.height
        this.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)]
        this.speed = Math.random() * 0.5 + 0.2
        this.opacity = Math.random() * 0.3 + 0.1
      }

      update() {
        this.y += this.speed
        if (this.y > canvas.height) {
          this.y = -20
          this.x = Math.random() * canvas.width
          this.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)]
        }
      }

      draw() {
        if (!ctx) return
        ctx.fillStyle = `rgba(139, 92, 246, ${this.opacity})`
        ctx.font = '14px "JetBrains Mono", monospace'
        ctx.fillText(this.text, this.x, this.y)
      }
    }

    const chars: CodeChar[] = []
    for (let i = 0; i < 50; i++) {
      chars.push(new CodeChar())
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      chars.forEach((char) => {
        char.update()
        char.draw()
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-30" />
}
