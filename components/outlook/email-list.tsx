"use client";

import {
  Filter,
  Star,
  Paperclip,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Email } from "@/lib/email-data";

interface EmailListProps {
  emails: Email[];
  selectedEmailId: string | null;
  onEmailSelect: (emailId: string) => void;
}

export function EmailList({
  emails,
  selectedEmailId,
  onEmailSelect,
}: EmailListProps) {
  return (
    <section className="flex flex-col w-80 min-w-72 bg-background border-r border-border">
      {/* List header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foreground">Focused</h2>
          <span className="text-sm text-muted-foreground">Other</span>
        </div>
        <button
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Filter"
        >
          <Filter className="w-3.5 h-3.5" />
          Filter
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>

      {/* Email items */}
      <div
        className="flex-1 overflow-y-auto"
        role="listbox"
        aria-label="Messages"
      >
        {emails.map((email) => {
          const isSelected = selectedEmailId === email.id;
          return (
            <button
              key={email.id}
              onClick={() => onEmailSelect(email.id)}
              className={cn(
                "flex gap-3 w-full text-left px-4 py-3 border-b border-border transition-colors",
                isSelected
                  ? "bg-selected border-l-2 border-l-selected-border"
                  : "hover:bg-muted border-l-2 border-l-transparent",
                !email.isRead && "bg-background"
              )}
              role="option"
              aria-selected={isSelected}
            >
              {/* Avatar */}
              <div
                className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 text-xs font-semibold text-primary-foreground mt-0.5"
                style={{ backgroundColor: email.from.color }}
              >
                {email.from.initials}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "text-sm truncate",
                      !email.isRead
                        ? "font-semibold text-unread"
                        : "text-foreground"
                    )}
                  >
                    {email.from.name}
                  </span>
                  <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
                    {email.time}
                  </span>
                </div>
                <div
                  className={cn(
                    "text-sm truncate",
                    !email.isRead
                      ? "font-semibold text-unread"
                      : "text-foreground"
                  )}
                >
                  {email.subject}
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-xs text-muted-foreground truncate">
                    {email.preview}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    {email.hasAttachment && (
                      <Paperclip className="w-3 h-3 text-muted-foreground" />
                    )}
                    {email.isStarred && (
                      <Star className="w-3 h-3 text-warning fill-warning" />
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
