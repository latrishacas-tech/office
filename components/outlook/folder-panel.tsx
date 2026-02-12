"use client";

import {
  Inbox,
  FileEdit,
  Send,
  Trash2,
  AlertCircle,
  Archive,
  StickyNote,
  ChevronDown,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Folder } from "@/lib/email-data";

interface FolderPanelProps {
  folders: Folder[];
  activeFolder: string;
  onFolderChange: (folderId: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  inbox: Inbox,
  "file-edit": FileEdit,
  send: Send,
  "trash-2": Trash2,
  "alert-circle": AlertCircle,
  archive: Archive,
  "sticky-note": StickyNote,
};

export function FolderPanel({
  folders,
  activeFolder,
  onFolderChange,
}: FolderPanelProps) {
  return (
    <aside className="flex flex-col w-52 bg-sidebar border-r border-border overflow-y-auto">
      {/* New mail button */}
      <div className="p-3">
        <button className="flex items-center gap-2 w-full h-9 px-4 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary-hover transition-colors">
          <Plus className="w-4 h-4" />
          New mail
        </button>
      </div>

      {/* Folders header */}
      <div className="flex items-center px-3 py-1.5">
        <button className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors">
          <ChevronDown className="w-3 h-3" />
          Folders
        </button>
      </div>

      {/* Folder list */}
      <nav className="flex flex-col px-1" role="tree" aria-label="Folders">
        {folders.map((folder) => {
          const Icon = iconMap[folder.icon] || Inbox;
          const isActive = activeFolder === folder.id;
          return (
            <button
              key={folder.id}
              onClick={() => onFolderChange(folder.id)}
              className={cn(
                "flex items-center gap-2.5 h-8 px-3 text-sm rounded transition-colors",
                isActive
                  ? "bg-selected text-foreground font-medium"
                  : "text-sidebar-foreground hover:bg-sidebar-hover"
              )}
              role="treeitem"
              aria-selected={isActive}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span className="flex-1 text-left truncate">{folder.name}</span>
              {folder.count && folder.count > 0 && (
                <span
                  className={cn(
                    "text-xs",
                    isActive
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                  )}
                >
                  {folder.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
