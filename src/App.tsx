import React from "react"

import { useLocation, useNavigate } from "react-router-dom"
import { useState, useCallback, useEffect } from "react"
import {
  Monitor,
  FolderOpen,
  Globe,
  Trash2,
  Palette,
} from "lucide-react"
import { XPWindow } from "./components/xp/window"
import { Taskbar } from "./components/xp/taskbar"
import { StartMenu } from "./components/xp/start-menu"
import {
  MyComputerContent,
  MyDocumentsContent,
  InternetExplorerContent,
  OutlookContent,
  GamesContent,
  ControlPanelContent,
} from "./components/window-contents/window-contents"
import NewtonRaphson from "./components/window-contents/NewtonRaphson"
import EulerMejorado from "./components/window-contents/EulerMejorado"
import RungeKutta from "./components/window-contents/RungeKutta"

interface OpenWindow {
  id: string
  title: string
  icon: React.ReactNode
  position: { x: number; y: number }
}

const desktopIcons = [
  {/*{ id: "mycomputer", title: "My Computer", icon: <Monitor className="w-8 h-8 text-[#f4d03f]" /> },
  { id: "documents", title: "My Documents", icon: <FolderOpen className="w-8 h-8 text-[#f4d03f]" /> },
  { id: "internet", title: "Internet Explorer", icon: <Globe className="w-8 h-8 text-[#00bfff]" /> },
  { id: "trash", title: "Recycle Bin", icon: <Trash2 className="w-8 h-8 text-gray-400" /> }*/},
  { id: "newton_rhapson", title: "Newton Rhapson", icon: <Globe className="w-8 h-8 text-[#00bfff]" /> },
  { id: "euler_mejorado", title: "Improved Euler", icon: <Monitor className="w-8 h-8 text-[#f4d03f]" /> },
  { id: "runge_kutta", title: "Runge Kutta", icon: <FolderOpen className="w-8 h-8 text-[#f4d03f]" /> },
]

function getWindowContent(id: string) {
  switch (id) {
    case "mycomputer":
      return <MyComputerContent />
    case "documents":
      return <MyDocumentsContent />
    case "internet":
      return <InternetExplorerContent />
    case "email":
      return <OutlookContent />
    case "games":
      return <GamesContent />
    case "settings":
      return <ControlPanelContent />
    case "newton_rhapson":
      return <NewtonRaphson />
    case "euler_mejorado":
      return <EulerMejorado />
    case "runge_kutta":
      return <RungeKutta />
    default:
      return <div className="p-4 text-gray-500">Content not available</div>
  }
}

export default function WindowsXPDesktop() {
  const [openWindows, setOpenWindows] = useState<OpenWindow[]>([])
  const [activeWindow, setActiveWindow] = useState<string | null>(null)
  const [isStartOpen, setIsStartOpen] = useState(false)
  const location = useLocation();

  const openWindow = useCallback((id: string, title: string, icon: React.ReactNode) => {
    const existingWindow = openWindows.find((w) => w.id === id)
    if (existingWindow) {
      setActiveWindow(id)
      return
    }

    const offset = openWindows.length * 30
    const newWindow: OpenWindow = {
      id,
      title,
      icon,
      position: { x: 100 + offset, y: 50 + offset },
    }
    setOpenWindows((prev) => [...prev, newWindow])
    setActiveWindow(id)

  }, [openWindows])

  useEffect(() => {
    if (location.pathname === '/newton') {
      openWindow('newton_rhapson', 'Calculadora Newton-Raphson', <Palette className="w-8 h-8" />)
    }
  }, [location.pathname])

  const closeWindow = useCallback((id: string) => {
    setOpenWindows((prev) => prev.filter((w) => w.id !== id))
    if (activeWindow === id) {
      setActiveWindow(openWindows.length > 1 ? openWindows[openWindows.length - 2]?.id || null : null)
    }
  }, [activeWindow, openWindows])

  const focusWindow = useCallback((id: string) => {
    setActiveWindow(id)
  }, [])

  const handleDesktopIconDoubleClick = (id: string, title: string, icon: React.ReactNode) => {
    openWindow(id, title, icon)
  }

  return (
    <div
      className="h-screen w-screen overflow-hidden relative"
      style={{
        backgroundImage: "url('xp-bliss.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Desktop Icons */}
      <div className="absolute top-4 left-4 flex flex-col gap-4">
        {desktopIcons.map((icon) => (
          <button
            key={icon.id}
            className="flex flex-col items-center gap-1 p-2 rounded hover:bg-white/20 cursor-pointer group text-center w-20"
            onDoubleClick={() => handleDesktopIconDoubleClick(icon.id, icon.title, icon.icon)}
          >
            <div className="drop-shadow-lg">{icon.icon}</div>
            <span className="text-white text-xs font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] text-center leading-tight">
              {icon.title}
            </span>
          </button>
        ))}
      </div>

      {/* Windows */}
      {openWindows.map((window) => (
        <XPWindow
          key={window.id}
          title={window.title}
          icon={window.icon}
          onClose={() => closeWindow(window.id)}
          isActive={activeWindow === window.id}
          onFocus={() => focusWindow(window.id)}
          initialPosition={window.position}
        >
          {getWindowContent(window.id)}
        </XPWindow>
      ))}

      {/* Start Menu */}
      {isStartOpen && (
        <StartMenu
          onOpenApp={(id, title, icon) => openWindow(id, title, icon)}
          onClose={() => setIsStartOpen(false)}
        />
      )}

      {/* Taskbar */}
      <Taskbar
        openWindows={openWindows.map((w) => ({ id: w.id, title: w.title, icon: w.icon }))}
        activeWindow={activeWindow}
        onWindowClick={focusWindow}
        onStartClick={() => setIsStartOpen(!isStartOpen)}
        isStartOpen={isStartOpen}
      />
    </div>
  )
}
