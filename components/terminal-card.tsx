"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { useState, useEffect } from "react"

interface TerminalCardProps {
  title: string
  commands: string[]
  delay?: number
}

export function TerminalCard({ title, commands, delay = 2000 }: TerminalCardProps) {
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    if (!isTyping) {
      const timer = setTimeout(() => {
        const nextIndex = (currentCommandIndex + 1) % commands.length
        setCurrentCommandIndex(nextIndex)
        setCurrentText("")
        setIsTyping(true)
      }, delay)
      return () => clearTimeout(timer)
    }

    const command = commands[currentCommandIndex]
    if (currentText.length < command.length) {
      const timer = setTimeout(() => {
        setCurrentText(command.slice(0, currentText.length + 1))
      }, 50)
      return () => clearTimeout(timer)
    } else {
      setIsTyping(false)
    }
  }, [currentText, currentCommandIndex, isTyping, commands, delay])

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-accent/20 overflow-hidden group hover:border-accent/40 transition-colors">
      <CardHeader className="bg-muted/30 border-b border-border/50 py-3 px-4">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs font-mono text-muted-foreground">{title}</span>
        </div>
      </CardHeader>
      <CardContent className="p-4 font-mono text-sm">
        <div className="flex items-center gap-2">
          <span className="text-accent">$</span>
          <span className="text-foreground">{currentText}</span>
          <span className="inline-block w-2 h-4 bg-accent animate-pulse" />
        </div>
      </CardContent>
    </Card>
  )
}
