"use client";

import {
  Reply,
  ReplyAll,
  Forward,
  MoreHorizontal,
  Trash2,
  Archive,
  Flag,
  Paperclip,
  Star,
  Printer,
} from "lucide-react";
import type { Email } from "@/lib/email-data";

interface ReadingPaneProps {
  email: Email | null;
}

export function ReadingPane({ email }: ReadingPaneProps) {
  if (!email) {
    return (
      <main className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-muted-foreground"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <p className="text-sm text-muted-foreground">
            Select an email to read
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 flex flex-col bg-background overflow-hidden">
      {/* Action toolbar */}
      <div className="flex items-center gap-0.5 px-4 py-2 border-b border-border">
        <ActionButton icon={Reply} label="Reply" />
        <ActionButton icon={ReplyAll} label="Reply all" />
        <ActionButton icon={Forward} label="Forward" />
        <div className="w-px h-5 bg-border mx-1" role="separator" />
        <ActionButton icon={Trash2} label="Delete" />
        <ActionButton icon={Archive} label="Archive" />
        <ActionButton icon={Flag} label="Flag" />
        <ActionButton icon={Printer} label="Print" />
        <div className="ml-auto">
          <ActionButton icon={MoreHorizontal} label="More actions" />
        </div>
      </div>

      {/* Email content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-3xl px-6 py-5">
          {/* Subject */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <h1 className="text-xl font-semibold text-foreground leading-snug">
              {email.subject}
            </h1>
            <div className="flex items-center gap-1 shrink-0 mt-1">
              {email.isStarred && (
                <Star className="w-4 h-4 text-warning fill-warning" />
              )}
            </div>
          </div>

          {/* Sender info */}
          <div className="flex items-start gap-3 mb-6">
            <div
              className="flex items-center justify-center w-10 h-10 rounded-full shrink-0 text-sm font-semibold text-primary-foreground"
              style={{ backgroundColor: email.from.color }}
            >
              {email.from.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-semibold text-foreground">
                  {email.from.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {"<"}
                  {email.from.email}
                  {">"}
                </span>
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">
                To: {email.to}
              </div>
              <div className="text-xs text-muted-foreground">
                {email.date} at {email.time}
              </div>
            </div>
          </div>

          {/* Attachment bar */}
          {email.hasAttachment && (
            <div className="flex items-center gap-2 p-3 mb-4 bg-muted rounded border border-border">
              <Paperclip className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-foreground">
                {email.subject.replace(/\s/g, "_").substring(0, 20)}.pdf
              </span>
              <span className="text-xs text-muted-foreground">128 KB</span>
              <button className="ml-auto text-xs text-primary hover:underline">
                Download
              </button>
            </div>
          )}

          {/* Email body */}
          <article
            className="prose prose-sm max-w-none text-foreground leading-relaxed [&_p]:mb-3 [&_ul]:mb-3 [&_ul]:pl-5 [&_li]:mb-1 [&_a]:text-primary [&_strong]:text-foreground"
            dangerouslySetInnerHTML={{ __html: email.body }}
          />

          {/* Quick reply */}
          <div className="mt-8 pt-4 border-t border-border">
            <div className="flex items-center gap-3 p-3 border border-border rounded bg-muted hover:bg-accent transition-colors cursor-text">
              <Reply className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground">
                Reply to {email.from.name}...
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function ActionButton({
  icon: Icon,
  label,
}: {
  icon: React.ElementType;
  label: string;
}) {
  return (
    <button
      className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors"
      aria-label={label}
      title={label}
    >
      <Icon className="w-4 h-4" />
      <span className="hidden lg:inline">{label}</span>
    </button>
  );
}
