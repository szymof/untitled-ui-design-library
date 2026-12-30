export interface CommandUserItem {
  id: string;
  name: string;
  handle: string;
  avatar: string;
}

export interface CommandIntegrationItem {
  id: string;
  name: string;
  domain: string;
  icon: string;
}

export type CommandDemoCategory = "all" | "users" | "actions" | "integrations";

export interface CommandDemoItem {
  id: string;
  category: Exclude<CommandDemoCategory, "all">;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  handle?: string;
  avatar?: string;
  image?: string;
  icon?: string;
  shortcut?: string;
  badgeLabel?: string;
  badgeColor?: "brand" | "gray";
}

export interface CommandModalItem {
  id: string;
  title: string;
  subtitle: string;
  icon?: string;
  avatar?: string;
  image?: string;
  shortcut?: string;
}

export const COMMAND_RECENT_USERS: CommandUserItem[] = [
  { id: "recent-phoenix", name: "Phoenix Baker", handle: "@phoenix", avatar: "/assets/avatars-users/Image.jpg" },
  { id: "recent-olivia", name: "Olivia Rhye", handle: "@olivia", avatar: "/assets/avatars-users/Image-1.jpg" },
];

export const COMMAND_TEAM_USERS: CommandUserItem[] = [
  { id: "team-phoenix", name: "Phoenix Baker", handle: "@phoenix", avatar: "/assets/avatars-users/Image.jpg" },
  { id: "team-olivia", name: "Olivia Rhye", handle: "@olivia", avatar: "/assets/avatars-users/Image-1.jpg" },
  { id: "team-lana", name: "Lana Steiner", handle: "@lana", avatar: "/assets/avatars-users/Image-2.jpg" },
  { id: "team-demi", name: "Demi Wilkinson", handle: "@demi", avatar: "/assets/avatars-users/Image-3.jpg" },
  { id: "team-candice", name: "Candice Wu", handle: "@candice", avatar: "/assets/avatars-users/Image-4.jpg" },
  { id: "team-natali", name: "Natali Craig", handle: "@natali", avatar: "/assets/avatars-users/Image-5.jpg" },
];

export const COMMAND_INTEGRATIONS: CommandIntegrationItem[] = [
  { id: "github", name: "GitHub", domain: "github.com", icon: "/assets/misc-icons/app-icons/github.svg" },
  { id: "linear", name: "Linear", domain: "linear.app", icon: "/assets/misc-icons/app-icons/linear.svg" },
  { id: "figma", name: "Figma", domain: "figma.com", icon: "/assets/misc-icons/app-icons/figma.svg" },
  { id: "zapier", name: "Zapier", domain: "zapier.com", icon: "/assets/misc-icons/app-icons/zapier.svg" },
  { id: "notion", name: "Notion", domain: "notion.so", icon: "/assets/misc-icons/app-icons/notion.svg" },
  { id: "slack", name: "Slack", domain: "slack.com", icon: "/assets/misc-icons/app-icons/slack.svg" },
  { id: "dropbox", name: "Dropbox", domain: "dropbox.com", icon: "/assets/misc-icons/app-icons/dropbox.svg" },
];

export const COMMAND_DEMO_CATEGORIES: Array<{ id: CommandDemoCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "users", label: "Users" },
  { id: "actions", label: "Actions" },
  { id: "integrations", label: "Integrations" },
];

export const COMMAND_DEMO_ITEMS: CommandDemoItem[] = [
  {
    id: "olivia",
    category: "users",
    title: "Olivia Rhye",
    handle: "@olivia",
    subtitle: "@olivia · Product Designer",
    description: "I'm a Product Designer and Webflow Developer based in Melbourne, Australia.",
    avatar: "/assets/avatars-users/Image-1.jpg",
    image: "/assets/avatars-users/Image-1.jpg",
    badgeLabel: "User",
    badgeColor: "brand",
    cta: "View portfolio",
  },
  {
    id: "phoenix",
    category: "users",
    title: "Phoenix Baker",
    handle: "@phoenix",
    subtitle: "@phoenix · Engineering Lead",
    description: "Leading core platform architecture and developer tooling in San Francisco.",
    avatar: "/assets/avatars-users/Image.jpg",
    image: "/assets/avatars-users/Image.jpg",
    badgeLabel: "User",
    badgeColor: "brand",
    cta: "View profile",
  },
  {
    id: "new-doc",
    category: "actions",
    title: "Create new document",
    subtitle: "⌘N · Quick action",
    description: "Start a blank collaborative document in your active workspace.",
    icon: "files/files-02",
    shortcut: "⌘N",
    cta: "Run command",
  },
  {
    id: "invite",
    category: "actions",
    title: "Invite colleagues",
    subtitle: "⌘I · Team action",
    description: "Send workspace invitations by email or shareable invite link.",
    icon: "users/users-02",
    shortcut: "⌘I",
    cta: "Invite team",
  },
  {
    id: "linear",
    category: "integrations",
    title: "Linear",
    handle: "linear.app",
    subtitle: "linear.app · Issue tracking",
    description: "Linear helps streamline software projects, sprints, tasks, and bug tracking.",
    image: "/assets/misc-icons/app-icons/linear.svg",
    badgeLabel: "App",
    badgeColor: "gray",
    cta: "View integration",
  },
  {
    id: "figma",
    category: "integrations",
    title: "Figma",
    handle: "figma.com",
    subtitle: "figma.com · Design",
    description: "Sync design tokens, components, and live frame previews with your team.",
    image: "/assets/misc-icons/app-icons/figma.svg",
    badgeLabel: "App",
    badgeColor: "gray",
    cta: "View integration",
  },
  {
    id: "github",
    category: "integrations",
    title: "GitHub",
    handle: "github.com",
    subtitle: "github.com · Code",
    description: "Link pull requests, commits, and automated deployment previews.",
    image: "/assets/misc-icons/app-icons/github.svg",
    badgeLabel: "App",
    badgeColor: "gray",
    cta: "View integration",
  },
];

export const COMMAND_MODAL_ITEMS: CommandModalItem[] = [
  {
    id: "modal-new-doc",
    title: "Create new document",
    subtitle: "⌘N",
    icon: "files/files-02",
    shortcut: "⌘N",
  },
  {
    id: "modal-invite",
    title: "Invite colleagues",
    subtitle: "⌘I",
    icon: "users/users-02",
    shortcut: "⌘I",
  },
  {
    id: "modal-olivia",
    title: "Olivia Rhye",
    subtitle: "@olivia",
    avatar: "/assets/avatars-users/Image-1.jpg",
  },
  {
    id: "modal-linear",
    title: "Linear",
    subtitle: "linear.app",
    image: "/assets/misc-icons/app-icons/linear.svg",
  },
];
