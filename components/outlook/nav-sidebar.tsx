"use client";

import {
  Mail,
  Calendar,
  Users,
  FileText,
  CheckSquare,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavSidebarProps {
  activeNav: string;
  onNavChange: (nav: string) => void;
}

const navItems = [
  { id: "mail", icon: Mail, label: "Mail" },
  { id: "calendar", icon: Calendar, label: "Calendar" },
  { id: "people", icon: Users, label: "People" },
  { id: "files", icon: FileText, label: "Files" },
  { id: "todo", icon: CheckSquare, label: "To Do" },
  { id: "more", icon: MoreHorizontal, label: "More" },
];

export function NavSidebar({ activeNav, onNavChange }: NavSidebarProps) {
  return (
    <nav className="flex flex-col items-center w-12 bg-sidebar border-r border-border py-2 gap-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeNav === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavChange(item.id)}
            className={cn(
              "flex items-center justify-center w-10 h-10 rounded transition-colors",
              isActive
                ? "bg-selected text-primary"
                : "text-sidebar-foreground hover:bg-sidebar-hover"
            )}
            aria-label={item.label}
            title={item.label}
          >
            <Icon className="w-5 h-5" strokeWidth={isActive ? 2 : 1.5} />
          </button>
        );
      })}
    </nav>
  );
}
