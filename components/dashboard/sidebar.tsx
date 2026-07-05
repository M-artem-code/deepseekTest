"use client"

import { useState } from "react"
import {
  Search,
  Home,
  LayoutGrid,
  List,
  Boxes,
  LayoutTemplate,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  PanelLeft,
  Plus,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

const NAV = [
  { icon: Home, label: "Home", active: true },
  { icon: LayoutGrid, label: "Projects" },
  { icon: List, label: "Chats" },
  { icon: Boxes, label: "Design Systems" },
  { icon: LayoutTemplate, label: "Templates" },
]

export function Sidebar({ onClose }: { onClose?: () => void }) {
  const [favOpen, setFavOpen] = useState(true)
  const [recentOpen, setRecentOpen] = useState(true)

  return (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      {/* Org switcher */}
      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <button className="flex min-w-0 items-center gap-2 rounded-md px-1 py-1 text-sm font-semibold transition-colors hover:bg-sidebar-accent">
          <span className="h-5 w-5 shrink-0 rounded-full bg-gradient-to-br from-rose-500 to-orange-400" />
          <span className="truncate">{"o8t06-1288's projects"}</span>
          <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        </button>
        <div className="flex items-center gap-1">
          <button className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground">
            <PanelLeft className="h-4 w-4" />
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* New chat */}
      <div className="px-3">
        <button className="flex w-full items-center justify-between rounded-lg border border-sidebar-border bg-sidebar-accent/50 px-3 py-2 text-sm font-semibold transition-colors hover:bg-sidebar-accent">
          <span className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Chat
          </span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      {/* Nav */}
      <nav className="mt-4 flex flex-col gap-0.5 px-3">
        <button className="mb-1 flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground">
          <Search className="h-4 w-4" />
          Search
        </button>
        {NAV.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm transition-colors",
              active
                ? "bg-sidebar-accent font-medium text-foreground"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </nav>

      {/* Favorites */}
      <div className="mt-6 px-3">
        <button
          onClick={() => setFavOpen((v) => !v)}
          className="flex w-full items-center justify-between px-2.5 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground"
        >
          Favorites
          {favOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Recent chats */}
      <div className="mt-4 flex-1 px-3">
        <button
          onClick={() => setRecentOpen((v) => !v)}
          className="flex w-full items-center justify-between px-2.5 py-1.5 text-xs font-medium uppercase tracking-wide text-muted-foreground"
        >
          Recent Chats
          {recentOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
        </button>
        {recentOpen && (
          <div className="mt-2 rounded-lg border border-dashed border-sidebar-border px-4 py-6 text-center text-xs text-muted-foreground">
            {"You haven't created any chats yet."}
          </div>
        )}
      </div>

      {/* Promo card */}
      <div className="px-3 pb-3">
        <div className="overflow-hidden rounded-xl border border-sidebar-border bg-secondary/40">
          <div className="flex h-24 items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
            <span className="font-mono text-3xl font-bold tracking-widest text-foreground">DS 2.0</span>
          </div>
          <p className="px-3 py-2.5 text-sm font-medium text-foreground">Introducing Design Systems 2.0</p>
        </div>
      </div>

      {/* User */}
      <div className="flex items-center justify-between gap-2 border-t border-sidebar-border px-3 py-3">
        <button className="flex min-w-0 items-center gap-2 rounded-md px-1 py-1 text-sm transition-colors hover:bg-sidebar-accent">
          <span className="h-6 w-6 shrink-0 rounded-full bg-gradient-to-br from-indigo-500 to-sky-400" />
          <span className="truncate font-medium">o8t06-1288</span>
        </button>
        <span className="shrink-0 rounded-md bg-secondary px-2 py-1 text-xs font-semibold text-foreground">$10</span>
      </div>
    </div>
  )
}

