"use client";

import {
  Search,
  Bell,
  Settings,
  HelpCircle,
  Grid3X3,
  MessageSquare,
  CircleUser,
} from "lucide-react";
import { useState } from "react";

export function TopBar() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="flex items-center h-12 bg-primary text-primary-foreground px-2 gap-2">
      {/* App launcher */}
      <button
        className="flex items-center justify-center w-10 h-10 rounded hover:bg-primary-hover transition-colors"
        aria-label="App launcher"
      >
        <Grid3X3 className="w-5 h-5" />
      </button>

      {/* Logo / App name */}
      <div className="flex items-center gap-1.5 mr-4">
        <span className="text-sm font-semibold tracking-tight">Outlook</span>
      </div>

      {/* Search bar */}
      <div className="flex-1 max-w-xl">
        <div className="flex items-center bg-white/10 hover:bg-white/15 focus-within:bg-background focus-within:text-foreground rounded-sm h-8 px-3 gap-2 transition-colors">
          <Search className="w-4 h-4 shrink-0" />
          <input
            type="text"
            placeholder="Search mail"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-primary-foreground/60 focus:placeholder:text-muted-foreground"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-0.5 ml-auto">
        <button
          className="flex items-center justify-center w-8 h-8 rounded hover:bg-primary-hover transition-colors"
          aria-label="Chat"
        >
          <MessageSquare className="w-4 h-4" />
        </button>
        <button
          className="flex items-center justify-center w-8 h-8 rounded hover:bg-primary-hover transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
        </button>
        <button
          className="flex items-center justify-center w-8 h-8 rounded hover:bg-primary-hover transition-colors"
          aria-label="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
        <button
          className="flex items-center justify-center w-8 h-8 rounded hover:bg-primary-hover transition-colors"
          aria-label="Help"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
        <button
          className="flex items-center justify-center w-8 h-8 rounded-full ml-1 bg-[#6264a7] hover:opacity-90 transition-opacity"
          aria-label="Account"
        >
          <CircleUser className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}
