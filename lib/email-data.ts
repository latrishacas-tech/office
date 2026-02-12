export interface Email {
  id: string;
  from: {
    name: string;
    email: string;
    initials: string;
    color: string;
  };
  to: string;
  subject: string;
  preview: string;
  body: string;
  date: string;
  time: string;
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
  folder: string;
  category?: string;
}

export interface Folder {
  id: string;
  name: string;
  icon: string;
  count?: number;
}

export const folders: Folder[] = [
  { id: "inbox", name: "Inbox", icon: "inbox", count: 3 },
  { id: "drafts", name: "Drafts", icon: "file-edit" },
  { id: "sent", name: "Sent Items", icon: "send" },
  { id: "deleted", name: "Deleted Items", icon: "trash-2" },
  { id: "junk", name: "Junk Email", icon: "alert-circle" },
  { id: "archive", name: "Archive", icon: "archive" },
  { id: "notes", name: "Notes", icon: "sticky-note" },
];

export const emails: Email[] = [
  {
    id: "1",
    from: {
      name: "Sarah Chen",
      email: "sarah.chen@contoso.com",
      initials: "SC",
      color: "#0f6cbd",
    },
    to: "me@outlook.com",
    subject: "Q4 Budget Review - Action Required",
    preview:
      "Hi team, Please review the attached Q4 budget proposal before our meeting on Friday. Key changes include...",
    body: `<p>Hi team,</p>
<p>Please review the attached Q4 budget proposal before our meeting on Friday. Key changes include:</p>
<ul>
<li>15% increase in marketing allocation for the new product launch</li>
<li>Consolidated IT spending across departments</li>
<li>New line items for sustainability initiatives</li>
</ul>
<p>I'd appreciate your feedback by EOD Thursday so I can incorporate any changes before our discussion.</p>
<p>Thanks,<br/>Sarah Chen<br/>Finance Director</p>`,
    date: "Feb 12",
    time: "9:42 AM",
    isRead: false,
    isStarred: true,
    hasAttachment: true,
    folder: "inbox",
    category: "Finance",
  },
  {
    id: "2",
    from: {
      name: "Microsoft Teams",
      email: "noreply@teams.microsoft.com",
      initials: "MT",
      color: "#6264a7",
    },
    to: "me@outlook.com",
    subject: "You have a new meeting invitation",
    preview:
      "Alex Morgan has invited you to a meeting: Weekly Design Sync - Tomorrow at 10:00 AM...",
    body: `<p>Alex Morgan has invited you to a meeting:</p>
<p><strong>Weekly Design Sync</strong><br/>Tomorrow at 10:00 AM - 10:30 AM<br/>Microsoft Teams Meeting</p>
<p>Notes: Let's review the latest mockups for the dashboard redesign. Please come prepared with your feedback on the navigation changes.</p>
<p><a href="#">Join Microsoft Teams Meeting</a></p>`,
    date: "Feb 12",
    time: "9:15 AM",
    isRead: false,
    isStarred: false,
    hasAttachment: false,
    folder: "inbox",
  },
  {
    id: "3",
    from: {
      name: "James Wilson",
      email: "j.wilson@contoso.com",
      initials: "JW",
      color: "#d13438",
    },
    to: "me@outlook.com",
    subject: "Re: Project Milestone Update",
    preview:
      "Great progress on the deliverables! I've updated the timeline to reflect the new dates. Can we sync...",
    body: `<p>Great progress on the deliverables! I've updated the timeline to reflect the new dates.</p>
<p>Can we sync briefly this afternoon to discuss the resource allocation for Phase 2? I think we may need to bring in an additional developer given the expanded scope.</p>
<p>Also, the client was very pleased with the last demo - nice work from the entire team.</p>
<p>Best,<br/>James</p>`,
    date: "Feb 12",
    time: "8:30 AM",
    isRead: false,
    isStarred: false,
    hasAttachment: false,
    folder: "inbox",
  },
  {
    id: "4",
    from: {
      name: "LinkedIn",
      email: "notifications@linkedin.com",
      initials: "LI",
      color: "#0a66c2",
    },
    to: "me@outlook.com",
    subject: "5 new profile views this week",
    preview:
      "See who viewed your profile this week. Your profile has been getting attention from recruiters at...",
    body: `<p>Your weekly profile insights are ready.</p>
<p><strong>5 people viewed your profile</strong></p>
<p>Your profile has been getting attention from recruiters and professionals in the tech industry. See who's interested in your background.</p>
<p>You also appeared in 42 searches this week.</p>`,
    date: "Feb 11",
    time: "6:00 PM",
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    folder: "inbox",
  },
  {
    id: "5",
    from: {
      name: "Maya Patel",
      email: "maya.patel@contoso.com",
      initials: "MP",
      color: "#107c10",
    },
    to: "me@outlook.com",
    subject: "New Brand Guidelines - Final Version",
    preview:
      "Hi everyone, The final brand guidelines document is now ready. You can find it in the shared...",
    body: `<p>Hi everyone,</p>
<p>The final brand guidelines document is now ready. You can find it in the shared drive under Marketing > Brand 2026.</p>
<p>Key updates in this version:</p>
<ul>
<li>Updated color palette with accessibility improvements</li>
<li>New icon set for digital products</li>
<li>Revised tone of voice guidelines</li>
<li>Photography style guide</li>
</ul>
<p>Please start using these guidelines for all new materials effective immediately.</p>
<p>Thanks,<br/>Maya Patel<br/>Brand Manager</p>`,
    date: "Feb 11",
    time: "3:22 PM",
    isRead: true,
    isStarred: true,
    hasAttachment: true,
    folder: "inbox",
  },
  {
    id: "6",
    from: {
      name: "David Kim",
      email: "d.kim@contoso.com",
      initials: "DK",
      color: "#ca5010",
    },
    to: "me@outlook.com",
    subject: "Server Maintenance - Saturday 2 AM",
    preview:
      "Hi all, Scheduled maintenance window for production servers this Saturday from 2 AM to 6 AM EST...",
    body: `<p>Hi all,</p>
<p>Scheduled maintenance window for production servers this Saturday from 2 AM to 6 AM EST.</p>
<p><strong>What to expect:</strong></p>
<ul>
<li>Brief service interruption (estimated 30 minutes)</li>
<li>Database migration to new cluster</li>
<li>Security patch deployment</li>
</ul>
<p>No action needed from your side. I'll send an all-clear notification once maintenance is complete.</p>
<p>David Kim<br/>Infrastructure Lead</p>`,
    date: "Feb 11",
    time: "1:45 PM",
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    folder: "inbox",
  },
  {
    id: "7",
    from: {
      name: "Outlook Team",
      email: "no-reply@microsoft.com",
      initials: "OT",
      color: "#0f6cbd",
    },
    to: "me@outlook.com",
    subject: "Tips to get the most out of Outlook",
    preview:
      "Welcome! Here are some tips to help you be more productive with Outlook. Try focused inbox to...",
    body: `<p>Welcome!</p>
<p>Here are some tips to help you be more productive with Outlook:</p>
<ul>
<li><strong>Focused Inbox</strong> - Automatically sorts your most important emails</li>
<li><strong>Quick Steps</strong> - Automate common actions with a single click</li>
<li><strong>Schedule Send</strong> - Write now, send later at the perfect time</li>
<li><strong>My Day</strong> - See your calendar and tasks alongside your email</li>
</ul>
<p>The Outlook Team</p>`,
    date: "Feb 10",
    time: "10:00 AM",
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    folder: "inbox",
  },
  {
    id: "8",
    from: {
      name: "Rebecca Torres",
      email: "r.torres@contoso.com",
      initials: "RT",
      color: "#8764b8",
    },
    to: "me@outlook.com",
    subject: "Team Offsite - Agenda and Logistics",
    preview:
      "Hi team, I'm excited to share the finalized agenda for our upcoming offsite next month. Please...",
    body: `<p>Hi team,</p>
<p>I'm excited to share the finalized agenda for our upcoming offsite next month.</p>
<p><strong>Day 1 - Strategy & Vision</strong></p>
<ul>
<li>9:00 AM - Welcome & Keynote</li>
<li>10:30 AM - Breakout Sessions</li>
<li>12:00 PM - Lunch</li>
<li>1:30 PM - Workshop: OKR Planning</li>
<li>4:00 PM - Team Building Activity</li>
</ul>
<p>Please confirm your attendance by Friday.</p>
<p>Best,<br/>Rebecca Torres<br/>People Operations</p>`,
    date: "Feb 10",
    time: "8:15 AM",
    isRead: true,
    isStarred: false,
    hasAttachment: true,
    folder: "inbox",
  },
];
