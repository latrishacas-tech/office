"use client";

import { useState } from "react";
import { TopBar } from "./top-bar";
import { NavSidebar } from "./nav-sidebar";
import { FolderPanel } from "./folder-panel";
import { EmailList } from "./email-list";
import { ReadingPane } from "./reading-pane";
import { emails, folders, type Email } from "@/lib/email-data";

export function OutlookClient() {
  const [activeNav, setActiveNav] = useState("mail");
  const [activeFolder, setActiveFolder] = useState("inbox");
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>("1");

  const filteredEmails = emails.filter((e) => e.folder === activeFolder);
  const selectedEmail: Email | null =
    filteredEmails.find((e) => e.id === selectedEmailId) ?? null;

  return (
    <div className="flex flex-col h-screen">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <NavSidebar activeNav={activeNav} onNavChange={setActiveNav} />
        <FolderPanel
          folders={folders}
          activeFolder={activeFolder}
          onFolderChange={setActiveFolder}
        />
        <EmailList
          emails={filteredEmails}
          selectedEmailId={selectedEmailId}
          onEmailSelect={setSelectedEmailId}
        />
        <ReadingPane email={selectedEmail} />
      </div>
    </div>
  );
}
