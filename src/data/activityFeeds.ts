export type ActivitySize = "sm" | "md";

export type ActivityEntryType = "invite" | "file" | "labels" | "comment";

export type ActivityLabelColor = "brand" | "blue" | "indigo" | "gray" | "success";

export interface ActivityLabel {
  text: string;
  color: ActivityLabelColor;
}

export interface ActivityFile {
  name: string;
  size: string;
  type: "pdf";
}

export interface ActivityEntry {
  id: string;
  user: string;
  avatarSrc: string;
  online: boolean;
  time: string;
  type: ActivityEntryType;
  actionPrefix: string;
  linkText: string;
  linkHref: string;
  actionSuffix?: string;
  file?: ActivityFile;
  labels?: ActivityLabel[];
  comment?: string;
  unread: boolean;
}

export const DEFAULT_VARIANT_ENTRIES: ActivityEntry[] = [
  {
    id: "variant-invite",
    user: "Olivia Rhye",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    online: true,
    time: "2 mins ago",
    type: "invite",
    actionPrefix: "Invited ",
    linkText: "Lana Steiner",
    linkHref: "#user-lana",
    actionSuffix: " to the team",
    unread: true,
  },
  {
    id: "variant-file",
    user: "Olivia Rhye",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    online: true,
    time: "2 mins ago",
    type: "file",
    actionPrefix: "Added a file to ",
    linkText: "Marketing site redesign",
    linkHref: "#project-redesign",
    file: {
      name: "Tech requirements.pdf",
      size: "720 KB",
      type: "pdf",
    },
    unread: true,
  },
  {
    id: "variant-labels",
    user: "Olivia Rhye",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    online: true,
    time: "2 mins ago",
    type: "labels",
    actionPrefix: "Added 3 labels to the project ",
    linkText: "Marketing site redesign",
    linkHref: "#project-redesign",
    labels: [
      { text: "Design", color: "brand" },
      { text: "Product", color: "blue" },
      { text: "Marketing", color: "indigo" },
    ],
    unread: true,
  },
  {
    id: "variant-comment",
    user: "Olivia Rhye",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    online: true,
    time: "2 mins ago",
    type: "comment",
    actionPrefix: "Commented in ",
    linkText: "Marketing site redesign",
    linkHref: "#project-redesign",
    comment:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tincidunt nunc ipsum tempor purus vitae id.",
    unread: true,
  },
];

export const DEFAULT_TIMELINE_ENTRIES: ActivityEntry[] = [
  {
    id: "timeline-1",
    user: "Olivia Rhye",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    online: true,
    time: "2 mins ago",
    type: "invite",
    actionPrefix: "Invited ",
    linkText: "Lana Steiner",
    linkHref: "#user-lana",
    actionSuffix: " to the team",
    unread: true,
  },
  {
    id: "timeline-2",
    user: "Phoenix Baker",
    avatarSrc: "/assets/avatars-users/Image-1.jpg",
    online: true,
    time: "12 mins ago",
    type: "file",
    actionPrefix: "Added a file to ",
    linkText: "Marketing site redesign",
    linkHref: "#project-redesign",
    file: {
      name: "Tech requirements.pdf",
      size: "720 KB",
      type: "pdf",
    },
    unread: true,
  },
  {
    id: "timeline-3",
    user: "Lana Steiner",
    avatarSrc: "/assets/avatars-users/Image-2.jpg",
    online: true,
    time: "1 hour ago",
    type: "labels",
    actionPrefix: "Added 3 labels to the project ",
    linkText: "Marketing site redesign",
    linkHref: "#project-redesign",
    labels: [
      { text: "Design", color: "brand" },
      { text: "Product", color: "blue" },
      { text: "Marketing", color: "indigo" },
    ],
    unread: true,
  },
  {
    id: "timeline-4",
    user: "Demi Wilkinson",
    avatarSrc: "/assets/avatars-users/Image-3.jpg",
    online: false,
    time: "3 hours ago",
    type: "comment",
    actionPrefix: "Commented in ",
    linkText: "Marketing site redesign",
    linkHref: "#project-redesign",
    comment:
      "Updated the hero spacing and typography tokens so the mobile and desktop breakpoints align cleanly.",
    unread: false,
  },
];
