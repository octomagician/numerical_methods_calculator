"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { X, Minus, Square } from "lucide-react"

interface WindowProps {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  onClose: () => void
  isActive: boolean
  onFocus: () => void
  initialPosition?: { x: number; y: number }
}

export function XPWindow({
  title,
  icon,
  children,
  onClose,
  isActive,
  onFocus,
  initialPosition = { x: 100, y: 50 },
}: WindowProps) {
  const [position, setPosition] = useState(initialPosition)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isMaximized, setIsMaximized] = useState(false)
  const windowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && !isMaximized) {
        setPosition({
          x: e.clientX - dragOffset.x,
          y: e.clientY - dragOffset.y,
        })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragOffset, isMaximized])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (windowRef.current) {
      const rect = windowRef.current.getBoundingClientRect()
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
      setIsDragging(true)
      onFocus()
    }
  }

  return (
    <div
      ref={windowRef}
      className={`absolute flex flex-col shadow-2xl ${isMaximized ? "inset-0 bottom-10" : "w-[1000px] h-[500px]"}`}
      style={
        isMaximized
          ? { zIndex: isActive ? 50 : 40 }
          : { left: position.x, top: position.y, zIndex: isActive ? 50 : 40 }
      }
      onClick={onFocus}
    >
      {/* Title Bar */}
      <div
        className={`h-8 rounded-t-lg flex items-center justify-between px-1 cursor-move select-none ${
          isActive
            ? "bg-gradient-to-r from-[#0a246a] via-[#0f4fc5] to-[#0a246a]"
            : "bg-gradient-to-r from-[#7a96c8] via-[#9ab5e4] to-[#7a96c8]"
        }`}
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-1.5 text-white text-xs font-bold">
          <span className="w-4 h-4 flex items-center justify-center">{icon}</span>
          <span className="drop-shadow-md">{title}</span>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            className="w-5 h-5 bg-gradient-to-b from-[#3a7ce8] to-[#1d4da6] rounded-sm flex items-center justify-center hover:from-[#4a8cf8] hover:to-[#2d5db6] border border-white/30"
            onClick={(e) => {
              e.stopPropagation()
            }}
          >
            <Minus className="w-3 h-3 text-white" />
          </button>
          <button
            className="w-5 h-5 bg-gradient-to-b from-[#3a7ce8] to-[#1d4da6] rounded-sm flex items-center justify-center hover:from-[#4a8cf8] hover:to-[#2d5db6] border border-white/30"
            onClick={(e) => {
              e.stopPropagation()
              setIsMaximized(!isMaximized)
            }}
          >
            <Square className="w-2.5 h-2.5 text-white" />
          </button>
          <button
            className="w-5 h-5 bg-gradient-to-b from-[#e87a57] to-[#b13a1a] rounded-sm flex items-center justify-center hover:from-[#f88a67] hover:to-[#c14a2a] border border-white/30"
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
          >
            <X className="w-3 h-3 text-white" />
          </button>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="h-6 bg-[#ece9d8] flex items-center px-2 text-xs border-b border-[#aaa]">
        <span className="px-2 hover:bg-[#316ac5] hover:text-white cursor-pointer">File</span>
        <span className="px-2 hover:bg-[#316ac5] hover:text-white cursor-pointer">Edit</span>
        <span className="px-2 hover:bg-[#316ac5] hover:text-white cursor-pointer">View</span>
        <span className="px-2 hover:bg-[#316ac5] hover:text-white cursor-pointer">Help</span>
      </div>

      {/* Content */}
      <div className="flex-1 bg-white overflow-auto border-x-2 border-b-2 border-[#0054e3] rounded-b">
        {children}
      </div>
    </div>
  )
}
