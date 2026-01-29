"use client"

import React from "react"

import { useState, useEffect } from "react"
import {
  Monitor,
  FolderOpen,
  Globe,
  Mail,
  Gamepad2,
  Settings,
  Volume2,
} from "lucide-react"

interface TaskbarProps {
  openWindows: { id: string; title: string; icon: React.ReactNode }[]
  activeWindow: string | null
  onWindowClick: (id: string) => void
  onStartClick: () => void
  isStartOpen: boolean
}

export function Taskbar({
  openWindows,
  activeWindow,
  onWindowClick,
  onStartClick,
  isStartOpen,
}: TaskbarProps) {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-r from-[#235cdc] via-[#2f6eec] to-[#235cdc] flex items-center px-1 z-[100]">
      {/* Start Button */}
      <button
        onClick={onStartClick}
        className={`h-8 px-3 rounded-r-xl flex items-center gap-1.5 text-white font-bold text-sm shadow-md transition-all ${
          isStartOpen
            ? "bg-gradient-to-b from-[#1d4da6] to-[#0a246a] shadow-inner"
            : "bg-gradient-to-b from-[#3a9d3a] to-[#2d7d2d] hover:from-[#4aad4a] hover:to-[#3d8d3d]"
        }`}
      >
        <div className="w-5 h-5 relative">
          <div className="absolute inset-0 grid grid-cols-2 gap-0.5">
            <div className="bg-red-500 rounded-tl" />
            <div className="bg-green-500 rounded-tr" />
            <div className="bg-blue-500 rounded-bl" />
            <div className="bg-yellow-500 rounded-br" />
          </div>
        </div>
        <span className="italic drop-shadow-md">start</span>
      </button>

      {/* Quick Launch */}
      <div className="flex items-center gap-0.5 ml-2 px-2 border-l border-r border-[#1b4db5] h-7">
        <button className="w-6 h-6 flex items-center justify-center hover:bg-[#3d7cf7] rounded">
          <Monitor className="w-4 h-4 text-white" />
        </button>
        <button className="w-6 h-6 flex items-center justify-center hover:bg-[#3d7cf7] rounded">
          <Globe className="w-4 h-4 text-[#00bfff]" />
        </button>
        <button className="w-6 h-6 flex items-center justify-center hover:bg-[#3d7cf7] rounded">
          <Mail className="w-4 h-4 text-[#fff]" />
        </button>
      </div>

      {/* Open Windows */}
      <div className="flex-1 flex items-center gap-1 px-2 overflow-hidden">
        {openWindows.map((window) => (
          <button
            key={window.id}
            onClick={() => onWindowClick(window.id)}
            className={`h-7 min-w-[140px] max-w-[200px] px-2 rounded flex items-center gap-1.5 text-white text-xs truncate transition-all ${
              activeWindow === window.id
                ? "bg-gradient-to-b from-[#1a4db5] to-[#2a5dc5] shadow-inner border border-[#0a3da5]"
                : "bg-gradient-to-b from-[#3c81f3] to-[#2b6de3] hover:from-[#4c91ff] hover:to-[#3b7df3] border border-[#5591f5]"
            }`}
          >
            <span className="w-4 h-4 flex-shrink-0">{window.icon}</span>
            <span className="truncate">{window.title}</span>
          </button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-2 h-full px-3 bg-gradient-to-b from-[#0f6ad4] to-[#0c5ab4] border-l border-[#1b6dd9]">
        <Volume2 className="w-4 h-4 text-white" />
        <Settings className="w-4 h-4 text-white" />
        <div className="text-white text-xs font-medium">
          {time.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          })}
        </div>
      </div>
    </div>
  )
}

export const taskbarApps = [
  {
    id: "mycomputer",
    title: "My Computer",
    icon: <Monitor className="w-full h-full text-[#f4d03f]" />,
  },
  {
    id: "documents",
    title: "My Documents",
    icon: <FolderOpen className="w-full h-full text-[#f4d03f]" />,
  },
  {
    id: "internet",
    title: "Internet Explorer",
    icon: <Globe className="w-full h-full text-[#00bfff]" />,
  },
  {
    id: "email",
    title: "Outlook Express",
    icon: <Mail className="w-full h-full text-[#3498db]" />,
  },
  {
    id: "games",
    title: "Games",
    icon: <Gamepad2 className="w-full h-full text-[#e74c3c]" />,
  },
  {
    id: "settings",
    title: "Control Panel",
    icon: <Settings className="w-full h-full text-[#95a5a6]" />,
  },
]
