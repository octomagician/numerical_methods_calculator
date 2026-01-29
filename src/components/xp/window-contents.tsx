"use client"

import {
  HardDrive,
  Disc,
  FolderOpen,
  FileText,
  ImageIcon,
  Music,
  Film,
  Globe,
  Search,
  Gamepad2,
  Spade,
  Grid3X3,
  Bomb,
  Settings,
  Monitor,
  Palette,
  Shield,
  Users,
} from "lucide-react"

export function NewtonRhapsonContent() {
  const drives = [
    { icon: <HardDrive className="w-10 h-10 text-gray-600" />, name: "Local Disk (C:)", space: "30 GB free of 80 GB" },
    { icon: <Disc className="w-10 h-10 text-gray-400" />, name: "CD Drive (D:)", space: "No disc" },
  ]

  const folders = [
    { icon: <FolderOpen className="w-8 h-8 text-yellow-500" />, name: "Shared Documents" },
    { icon: <FolderOpen className="w-8 h-8 text-yellow-500" />, name: "User's Documents" },
  ]

  return (
    <div className="p-4">
      <h3 className="text-xs font-bold text-[#316ac5] mb-2">Hard Disk Drives</h3>
      <div className="flex gap-4 mb-4">
        {drives.map((drive, i) => (
          <div key={i} className="flex items-center gap-3 p-2 hover:bg-[#316ac5]/10 rounded cursor-pointer">
            {drive.icon}
            <div>
              <div className="text-sm font-medium">{drive.name}</div>
              <div className="text-xs text-gray-500">{drive.space}</div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-xs font-bold text-[#316ac5] mb-2">Files Stored on This Computer</h3>
      <div className="flex gap-4">
        {folders.map((folder, i) => (
          <div key={i} className="flex items-center gap-2 p-2 hover:bg-[#316ac5]/10 rounded cursor-pointer">
            {folder.icon}
            <span className="text-sm">{folder.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function MyDocumentsContent() {
  const files = [
    { icon: <FileText className="w-8 h-8 text-blue-600" />, name: "Report.doc" },
    { icon: <FileText className="w-8 h-8 text-green-600" />, name: "Budget.xls" },
    { icon: <ImageIcon className="w-8 h-8 text-purple-500" />, name: "Vacation.jpg" },
    { icon: <Music className="w-8 h-8 text-orange-500" />, name: "Song.mp3" },
    { icon: <Film className="w-8 h-8 text-red-500" />, name: "Video.avi" },
    { icon: <FolderOpen className="w-8 h-8 text-yellow-500" />, name: "Projects" },
  ]

  return (
    <div className="p-4">
      <div className="grid grid-cols-4 gap-4">
        {files.map((file, i) => (
          <div key={i} className="flex flex-col items-center gap-1 p-2 hover:bg-[#316ac5]/10 rounded cursor-pointer">
            {file.icon}
            <span className="text-xs text-center">{file.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function InternetExplorerContent() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 p-2 bg-[#f1f1f1] border-b">
        <Globe className="w-4 h-4 text-[#00bfff]" />
        <input
          type="text"
          defaultValue="https://www.msn.com"
          className="flex-1 px-2 py-1 text-sm border rounded"
        />
        <button className="px-3 py-1 bg-[#ece9d8] border rounded text-sm hover:bg-[#ddd]">Go</button>
        <Search className="w-4 h-4 text-gray-500 cursor-pointer" />
      </div>
      <div className="flex-1 flex items-center justify-center bg-white text-gray-400">
        <div className="text-center">
          <Globe className="w-16 h-16 mx-auto mb-2 text-[#00bfff]" />
          <p>Internet Explorer</p>
          <p className="text-sm">The page cannot be displayed</p>
        </div>
      </div>
    </div>
  )
}

export function OutlookContent() {
  const emails = [
    { from: "Microsoft", subject: "Welcome to Windows XP!", date: "Today" },
    { from: "Support", subject: "Your account is ready", date: "Yesterday" },
    { from: "Newsletter", subject: "Weekly updates", date: "Mar 15" },
  ]

  return (
    <div className="flex h-full">
      <div className="w-32 bg-[#ece9d8] border-r p-2">
        <div className="text-xs font-bold mb-2">Folders</div>
        <div className="text-xs p-1 bg-[#316ac5] text-white rounded">Inbox (3)</div>
        <div className="text-xs p-1 hover:bg-gray-200 rounded cursor-pointer">Outbox</div>
        <div className="text-xs p-1 hover:bg-gray-200 rounded cursor-pointer">Sent Items</div>
        <div className="text-xs p-1 hover:bg-gray-200 rounded cursor-pointer">Drafts</div>
      </div>
      <div className="flex-1">
        <div className="border-b bg-[#f5f5f5] p-1 text-xs font-bold grid grid-cols-3">
          <span>From</span>
          <span>Subject</span>
          <span>Date</span>
        </div>
        {emails.map((email, i) => (
          <div key={i} className="grid grid-cols-3 p-2 text-xs hover:bg-[#316ac5]/10 cursor-pointer border-b">
            <span className="font-medium">{email.from}</span>
            <span>{email.subject}</span>
            <span className="text-gray-500">{email.date}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function GamesContent() {
  const games = [
    { icon: <Spade className="w-10 h-10 text-black" />, name: "Solitaire" },
    { icon: <Grid3X3 className="w-10 h-10 text-blue-600" />, name: "Minesweeper" },
    { icon: <Gamepad2 className="w-10 h-10 text-green-600" />, name: "Pinball" },
    { icon: <Bomb className="w-10 h-10 text-red-500" />, name: "FreeCell" },
  ]

  return (
    <div className="p-4">
      <h3 className="text-sm font-bold text-[#316ac5] mb-4">Games</h3>
      <div className="grid grid-cols-4 gap-4">
        {games.map((game, i) => (
          <div key={i} className="flex flex-col items-center gap-2 p-3 hover:bg-[#316ac5]/10 rounded cursor-pointer">
            {game.icon}
            <span className="text-xs">{game.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ControlPanelContent() {
  const settings = [
    { icon: <Monitor className="w-8 h-8 text-blue-600" />, name: "Display" },
    { icon: <Palette className="w-8 h-8 text-purple-500" />, name: "Appearance" },
    { icon: <Shield className="w-8 h-8 text-yellow-600" />, name: "Security" },
    { icon: <Users className="w-8 h-8 text-green-600" />, name: "User Accounts" },
    { icon: <Settings className="w-8 h-8 text-gray-600" />, name: "System" },
  ]

  return (
    <div className="p-4">
      <h3 className="text-sm font-bold text-[#316ac5] mb-4">Pick a category</h3>
      <div className="grid grid-cols-3 gap-4">
        {settings.map((setting, i) => (
          <div key={i} className="flex items-center gap-3 p-3 hover:bg-[#316ac5]/10 rounded cursor-pointer">
            {setting.icon}
            <span className="text-sm text-[#316ac5] hover:underline">{setting.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
