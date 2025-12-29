"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ArrowUp, ArrowDown, Eye, Layers } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const MAX_STACK_SIZE = 8

export default function StackVisualization() {
  const [stack, setStack] = useState<number[]>([])
  const [inputValue, setInputValue] = useState("")
  const [animating, setAnimating] = useState<"push" | "pop" | "peek" | null>(null)
  const { toast } = useToast()

  const handlePush = () => {
    const value = Number.parseInt(inputValue)

    if (!inputValue || isNaN(value)) {
      toast({
        title: "Invalid Input",
        description: "Please enter a valid number",
        variant: "destructive",
      })
      return
    }

    if (stack.length >= MAX_STACK_SIZE) {
      toast({
        title: "Stack Overflow!",
        description: `Stack is full. Maximum size is ${MAX_STACK_SIZE}`,
        variant: "destructive",
      })
      return
    }

    setAnimating("push")
    setTimeout(() => {
      setStack([...stack, value])
      setInputValue("")
      setAnimating(null)
      toast({
        title: "Pushed!",
        description: `Added ${value} to the top of the stack`,
      })
    }, 300)
  }

  const handlePop = () => {
    if (stack.length === 0) {
      toast({
        title: "Stack Underflow!",
        description: "Stack is empty. Cannot pop.",
        variant: "destructive",
      })
      return
    }

    setAnimating("pop")
    const poppedValue = stack[stack.length - 1]

    setTimeout(() => {
      setStack(stack.slice(0, -1))
      setAnimating(null)
      toast({
        title: "Popped!",
        description: `Removed ${poppedValue} from the top`,
      })
    }, 300)
  }

  const handlePeek = () => {
    if (stack.length === 0) {
      toast({
        title: "Stack is Empty",
        description: "No element to peek at",
        variant: "destructive",
      })
      return
    }

    setAnimating("peek")
    const topValue = stack[stack.length - 1]

    setTimeout(() => {
      setAnimating(null)
      toast({
        title: "Peek",
        description: `Top element is ${topValue}`,
      })
    }, 500)
  }

  const handleClear = () => {
    setStack([])
    toast({
      title: "Stack Cleared",
      description: "All elements removed",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-teal-950/10">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Layers className="w-10 h-10 text-teal-500" />
            <h1 className="text-4xl md:text-5xl font-bold text-balance">Stack Operations</h1>
          </div>
          <p className="text-muted-foreground text-lg text-balance">
            Visualize LIFO (Last In, First Out) data structure operations
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls Section */}
          <Card className="p-6 space-y-6">
            <div>
              <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">Controls</h2>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Enter a number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handlePush()}
                    className="flex-1"
                  />
                  <Button onClick={handlePush} disabled={animating !== null} className="bg-teal-600 hover:bg-teal-700">
                    <ArrowUp className="w-4 h-4 mr-2" />
                    Push
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={handlePop}
                    disabled={animating !== null}
                    variant="outline"
                    className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground bg-transparent"
                  >
                    <ArrowDown className="w-4 h-4 mr-2" />
                    Pop
                  </Button>
                  <Button onClick={handlePeek} disabled={animating !== null} variant="outline">
                    <Eye className="w-4 h-4 mr-2" />
                    Peek
                  </Button>
                </div>

                <Button onClick={handleClear} disabled={animating !== null} variant="secondary" className="w-full">
                  Clear Stack
                </Button>
              </div>
            </div>

            {/* Info Section */}
            <div className="space-y-4 pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Stack Size:</span>
                <span className="font-mono font-semibold text-lg">
                  {stack.length} / {MAX_STACK_SIZE}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Top Element:</span>
                <span className="font-mono font-semibold text-lg">
                  {stack.length > 0 ? stack[stack.length - 1] : "N/A"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Status:</span>
                <span
                  className={`font-semibold ${
                    stack.length === 0
                      ? "text-destructive"
                      : stack.length === MAX_STACK_SIZE
                        ? "text-amber-500"
                        : "text-teal-500"
                  }`}
                >
                  {stack.length === 0 ? "Empty" : stack.length === MAX_STACK_SIZE ? "Full" : "Active"}
                </span>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-3 pt-4 border-t">
              <h3 className="text-sm font-semibold text-muted-foreground">Operations:</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <ArrowUp className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold">Push:</span> Add element to top of stack
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <ArrowDown className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold">Pop:</span> Remove and return top element
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Eye className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold">Peek:</span> View top element without removing
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Stack Visualization */}
          <Card className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Stack Visualization</h2>

            <div className="relative">
              {/* Stack Container */}
              <div className="flex flex-col-reverse gap-2 min-h-[500px] justify-start">
                {stack.length === 0 ? (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <div className="text-center">
                      <Layers className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Stack is empty</p>
                      <p className="text-sm">Push elements to get started</p>
                    </div>
                  </div>
                ) : (
                  stack.map((value, index) => {
                    const isTop = index === stack.length - 1
                    const isPeeking = isTop && animating === "peek"
                    const isPopping = isTop && animating === "pop"
                    const isPushing = isTop && animating === "push"

                    return (
                      <div
                        key={`${value}-${index}`}
                        className={`
                          relative p-4 rounded-lg font-mono text-2xl font-bold
                          flex items-center justify-center
                          transition-all duration-300
                          ${isTop ? "bg-teal-500 text-white" : "bg-muted text-muted-foreground"}
                          ${isPeeking ? "scale-110 ring-4 ring-teal-300" : ""}
                          ${isPopping ? "translate-x-full opacity-0" : ""}
                          ${isPushing ? "animate-in slide-in-from-bottom-4" : ""}
                        `}
                        style={{
                          minHeight: "70px",
                        }}
                      >
                        <span>{value}</span>
                        {isTop && (
                          <div className="absolute -right-2 -top-2 bg-foreground text-background text-xs px-2 py-1 rounded-full font-sans">
                            TOP
                          </div>
                        )}
                        <div className="absolute -left-8 text-xs text-muted-foreground font-sans">[{index}]</div>
                      </div>
                    )
                  })
                )}
              </div>

              {/* Base line */}
              <div className="mt-4 h-1 bg-border rounded-full" />
              <div className="text-center mt-2 text-sm text-muted-foreground">Base</div>
            </div>
          </Card>
        </div>

        {/* Algorithm Complexity Info */}
        <Card className="mt-8 p-6">
          <h2 className="text-xl font-semibold mb-4">Time Complexity</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center">
                <ArrowUp className="w-6 h-6 text-teal-500" />
              </div>
              <div>
                <div className="font-semibold">Push</div>
                <div className="text-sm text-muted-foreground font-mono">O(1)</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                <ArrowDown className="w-6 h-6 text-destructive" />
              </div>
              <div>
                <div className="font-semibold">Pop</div>
                <div className="text-sm text-muted-foreground font-mono">O(1)</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold">Peek</div>
                <div className="text-sm text-muted-foreground font-mono">O(1)</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
