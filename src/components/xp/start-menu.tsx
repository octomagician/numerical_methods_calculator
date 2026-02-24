"use client"

import React from "react"

import {
  Monitor,
  FolderOpen,
  Globe,
  Mail,
  Gamepad2,
  Settings,
  Power,
  User,
  HelpCircle,
  Search,
  Play,
} from "lucide-react"

interface StartMenuProps {
  onOpenApp: (id: string, title: string, icon: React.ReactNode) => void
  onClose: () => void
}

export function StartMenu({ onOpenApp, onClose }: StartMenuProps) {
  const pinnedApps = [
    {
      id: "internet",
      title: "Internet Explorer",
      icon: <Globe className="w-8 h-8 text-[#00bfff]" />,
      subtitle: "Internet",
    },
    {
      id: "email",
      title: "Outlook Express",
      icon: <Mail className="w-8 h-8 text-[#3498db]" />,
      subtitle: "E-mail",
    },
  ]

  const allPrograms = [
    {
      id: "mycomputer",
      title: "My Computer",
      icon: <Monitor className="w-6 h-6 text-[#f4d03f]" />,
    },
    {
      id: "documents",
      title: "My Documents",
      icon: <FolderOpen className="w-6 h-6 text-[#f4d03f]" />,
    },
    {
      id: "games",
      title: "Games",
      icon: <Gamepad2 className="w-6 h-6 text-[#e74c3c]" />,
    },
    {
      id: "settings",
      title: "Control Panel",
      icon: <Settings className="w-6 h-6 text-[#95a5a6]" />,
    },
  ]

  const rightSideItems = [
    { icon: <FolderOpen className="w-5 h-5" />, title: "My Documents" },
    { icon: <FolderOpen className="w-5 h-5 text-green-600" />, title: "My Pictures" },
    { icon: <FolderOpen className="w-5 h-5 text-purple-600" />, title: "My Music" },
    { icon: <Monitor className="w-5 h-5" />, title: "My Computer" },
    { icon: <Settings className="w-5 h-5" />, title: "Control Panel" },
  ]

  return (
    <>
      <div className="fixed inset-0 z-[90]" onClick={onClose} />
      <div className="absolute bottom-10 left-0 w-[380px] bg-[#d4e2f9] rounded-tr-lg shadow-2xl z-[95] overflow-hidden border-2 border-[#0054e3]">
        {/* Header with User */}
        <div className="h-14 bg-gradient-to-r from-[#0a246a] via-[#0f4fc5] to-[#235cdc] flex items-center px-3 gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#fff] to-[#ccc] rounded-lg flex items-center justify-center shadow-lg border-2 border-[#235cdc]">
            <User className="w-6 h-6 text-[#0054e3]" />
          </div>
          <span className="text-white font-bold text-sm drop-shadow-md">Ana Luisa De León Azpilcueta</span>
        </div>

        {/* Main Content */}
        <div className="flex">
          {/* Left Side - Programs */}
          <div className="w-[200px] bg-white p-2">
            {/* Pinned Apps */}
            {pinnedApps.map((app) => (
              <button
                key={app.id}
                onClick={() => {
                  onOpenApp(app.id, app.title, app.icon)
                  onClose()
                }}
                className="w-full flex items-center gap-3 p-2 hover:bg-[#316ac5] hover:text-white rounded cursor-pointer text-left"
              >
                {app.icon}
                <div>
                  <div className="font-bold text-sm">{app.title}</div>
                  <div className="text-xs text-gray-500 hover:text-white/80">{app.subtitle}</div>
                </div>
              </button>
            ))}

            <div className="border-t border-gray-300 my-2" />

            {/* Recent/All Programs */}
            {allPrograms.map((app) => (
              <button
                key={app.id}
                onClick={() => {
                  onOpenApp(app.id, app.title, app.icon)
                  onClose()
                }}
                className="w-full flex items-center gap-2 p-1.5 hover:bg-[#316ac5] hover:text-white rounded cursor-pointer text-left"
              >
                {app.icon}
                <span className="text-sm">{app.title}</span>
              </button>
            ))}

            <div className="border-t border-gray-300 my-2" />

            {/* All Programs */}
            <button className="w-full flex items-center justify-between p-2 hover:bg-[#316ac5] hover:text-white rounded cursor-pointer text-left">
              <span className="font-bold text-sm">All Programs</span>
              <Play className="w-3 h-3 fill-current" />
            </button>
          </div>

          {/* Right Side */}
          <div className="flex-1 bg-[#d4e2f9] p-2">
            {rightSideItems.map((item, index) => (
              <button
                key={index}
                className="w-full flex items-center gap-2 p-1.5 hover:bg-[#316ac5] hover:text-white rounded cursor-pointer text-left"
              >
                {item.icon}
                <span className="text-sm font-semibold">{item.title}</span>
              </button>
            ))}

            <div className="border-t border-[#a4c4f4] my-2" />

            <button className="w-full flex items-center gap-2 p-1.5 hover:bg-[#316ac5] hover:text-white rounded cursor-pointer text-left">
              <HelpCircle className="w-5 h-5 text-[#316ac5]" />
              <span className="text-sm">Help and Support</span>
            </button>
            <button className="w-full flex items-center gap-2 p-1.5 hover:bg-[#316ac5] hover:text-white rounded cursor-pointer text-left">
              <Search className="w-5 h-5" />
              <span className="text-sm">Search</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="h-10 bg-gradient-to-r from-[#3068d4] to-[#235cdc] flex items-center justify-end px-3 gap-2">
          <button className="flex items-center gap-1 px-3 py-1 hover:bg-[#4a88f4] rounded text-white text-sm">
            <Power className="w-4 h-4 text-red-400" />
            <span>Turn Off Computer</span>
          </button>
        </div>
      </div>
    </>
  )
}
