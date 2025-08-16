"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Eraser, Check } from "lucide-react"

interface SignaturePadProps {
  onChange: (dataUrl: string | null) => void
  width?: number
  height?: number
  className?: string
}

export function SignaturePad({ onChange, width = 400, height = 200, className = "" }: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [hasSignature, setHasSignature] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Set canvas size with device pixel ratio for better quality
    const dpr = window.devicePixelRatio || 1
    canvas.width = width * dpr
    canvas.height = height * dpr

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Scale context according to device pixel ratio
    ctx.scale(dpr, dpr)

    // Set canvas styling
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.strokeStyle = "#000000"

    // Clear canvas initially
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [width, height])

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    setIsDrawing(true)
    setHasSignature(true)

    // Get correct position based on event type
    const { offsetX, offsetY } = getEventPosition(e, canvas)

    ctx.beginPath()
    ctx.moveTo(offsetX, offsetY)
  }

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Prevent scrolling on touch devices
    e.preventDefault()

    // Get correct position based on event type
    const { offsetX, offsetY } = getEventPosition(e, canvas)

    ctx.lineTo(offsetX, offsetY)
    ctx.stroke()
  }

  const stopDrawing = () => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.closePath()
    setIsDrawing(false)

    // Verificar que onChange es una función antes de llamarla
    if (typeof onChange === "function") {
      onChange(hasSignature ? canvas.toDataURL("image/png") : null)
    }
  }

  const clearSignature = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    setHasSignature(false)
    if (typeof onChange === "function") {
      onChange(null)
    }
  }

  // Helper function to get correct position for both mouse and touch events
  const getEventPosition = (e: React.MouseEvent | React.TouchEvent, canvas: HTMLCanvasElement) => {
    const rect = canvas.getBoundingClientRect()

    if ("touches" in e) {
      // Touch event
      const touch = e.touches[0]
      return {
        offsetX: touch.clientX - rect.left,
        offsetY: touch.clientY - rect.top,
      }
    } else {
      // Mouse event
      return {
        offsetX: e.nativeEvent.offsetX,
        offsetY: e.nativeEvent.offsetY,
      }
    }
  }

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="border border-gray-300 rounded-md mb-2 bg-white">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          style={{ width: `${width}px`, height: `${height}px`, touchAction: "none" }}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="outline" size="sm" onClick={clearSignature}>
          <Eraser className="h-4 w-4 mr-1" /> Limpiar
        </Button>
        {hasSignature && (
          <Button
            type="button"
            size="sm"
            onClick={() => {
              if (typeof onChange === "function") {
                onChange(canvasRef.current?.toDataURL("image/png") || null)
              }
            }}
          >
            <Check className="h-4 w-4 mr-1" /> Confirmar
          </Button>
        )}
      </div>
    </div>
  )
}
