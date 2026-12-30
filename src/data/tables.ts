export interface MemberRow {
  id: string;
  name: string;
  email: string;
  avatarSrc: string;
  role: string;
  status: "Active" | "Offline";
  progress: number;
}

export const DEFAULT_MEMBERS: MemberRow[] = [
  {
    id: "1",
    name: "Olivia Rhye",
    email: "olivia@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    role: "Product Designer",
    status: "Active",
    progress: 80,
  },
  {
    id: "2",
    name: "Phoenix Baker",
    email: "phoenix@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image-3.jpg",
    role: "Product Manager",
    status: "Active",
    progress: 65,
  },
  {
    id: "3",
    name: "Lana Steiner",
    email: "lana@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image-4.jpg",
    role: "Frontend Developer",
    status: "Active",
    progress: 90,
  },
  {
    id: "4",
    name: "Demi Wilkinson",
    email: "demi@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image-5.jpg",
    role: "Backend Developer",
    status: "Offline",
    progress: 40,
  },
  {
    id: "5",
    name: "Candice Wu",
    email: "candice@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image-1.jpg",
    role: "Fullstack Developer",
    status: "Active",
    progress: 75,
  },
  {
    id: "6",
    name: "Natali Craig",
    email: "natali@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image-2.jpg",
    role: "UX Designer",
    status: "Offline",
    progress: 50,
  },
];

export interface TeamShowcaseRow {
  name: string;
  handle: string;
  avatarSrc: string;
  status: "Active";
  role: string;
  email: string;
}

export const TEAM_SHOWCASE_ROWS: TeamShowcaseRow[] = [
  {
    name: "Olivia Rhye",
    handle: "@olivia",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    status: "Active",
    role: "Product Designer",
    email: "olivia@untitledui.com",
  },
  {
    name: "Phoenix Baker",
    handle: "@phoenix",
    avatarSrc: "/assets/avatars-users/Image-3.jpg",
    status: "Active",
    role: "Product Manager",
    email: "phoenix@untitledui.com",
  },
  {
    name: "Lana Steiner",
    handle: "@lana",
    avatarSrc: "/assets/avatars-users/Image-4.jpg",
    status: "Active",
    role: "Frontend Developer",
    email: "lana@untitledui.com",
  },
  {
    name: "Demi Wilkinson",
    handle: "@demi",
    avatarSrc: "/assets/avatars-users/Image-5.jpg",
    status: "Active",
    role: "Backend Developer",
    email: "demi@untitledui.com",
  },
];

export interface CustomerShowcaseRow {
  initials: string;
  initialsBg: string;
  name: string;
  domain: string;
  status: "Customer" | "Churned";
  aboutTitle: string;
  aboutDesc: string;
  avatars: string[];
  extraUsers: string;
  licenseUse: number;
}

export const CUSTOMERS_SHOWCASE_ROWS: CustomerShowcaseRow[] = [
  {
    initials: "EP",
    initialsBg: "bg-indigo-600",
    name: "Ephemeral",
    domain: "ephemeral.io",
    status: "Customer",
    aboutTitle: "Content curating app",
    aboutDesc: "Brings all your news into one place",
    avatars: [
      "/assets/avatars-users/Image.jpg",
      "/assets/avatars-users/Image-1.jpg",
      "/assets/avatars-users/Image-2.jpg",
    ],
    extraUsers: "+5",
    licenseUse: 70,
  },
  {
    initials: "S3",
    initialsBg: "bg-brand-600",
    name: "Stack3d Lab",
    domain: "stack3dlab.com",
    status: "Churned",
    aboutTitle: "Design software",
    aboutDesc: "Super lightweight design app",
    avatars: [
      "/assets/avatars-users/Image-3.jpg",
      "/assets/avatars-users/Image-4.jpg",
      "/assets/avatars-users/Image-5.jpg",
    ],
    extraUsers: "+5",
    licenseUse: 60,
  },
  {
    initials: "WS",
    initialsBg: "bg-sky-600",
    name: "Warpspeed",
    domain: "getwarpspeed.com",
    status: "Customer",
    aboutTitle: "Data prediction",
    aboutDesc: "AI and machine learning data",
    avatars: [
      "/assets/avatars-users/Image-6.jpg",
      "/assets/avatars-users/Image-7.jpg",
      "/assets/avatars-users/Image-8.jpg",
    ],
    extraUsers: "+5",
    licenseUse: 30,
  },
];

export interface InvoiceShowcaseRow {
  id: string;
  date: string;
  status: "Paid" | "Refunded" | "Cancelled";
  customerName: string;
  customerEmail: string;
  avatarSrc: string;
  purchase: string;
}

export const INVOICES_SHOWCASE_ROWS: InvoiceShowcaseRow[] = [
  {
    id: "#3066",
    date: "Jan 6, 2027",
    status: "Paid",
    customerName: "Olivia Rhye",
    customerEmail: "olivia@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image.jpg",
    purchase: "Monthly subscription",
  },
  {
    id: "#3062",
    date: "Jan 5, 2027",
    status: "Refunded",
    customerName: "Candice Wu",
    customerEmail: "candice@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image-6.jpg",
    purchase: "Monthly subscription",
  },
  {
    id: "#3060",
    date: "Jan 4, 2027",
    status: "Cancelled",
    customerName: "Drew Cano",
    customerEmail: "drew@untitledui.com",
    avatarSrc: "/assets/avatars-users/Image-2.jpg",
    purchase: "Monthly subscription",
  },
];

export interface FileShowcaseRow {
  badge: "PDF" | "JPG" | "MP4";
  badgeBg: string;
  name: string;
  size: string;
  dateUploaded: string;
  lastUpdated: string;
  uploadedBy: string;
}

export const FILES_SHOWCASE_ROWS: FileShowcaseRow[] = [
  {
    badge: "PDF",
    badgeBg: "bg-error-600",
    name: "Tech requirements.pdf",
    size: "200 KB",
    dateUploaded: "Jan 4, 2027",
    lastUpdated: "Jan 4, 2027",
    uploadedBy: "olivia@untitledui.com",
  },
  {
    badge: "JPG",
    badgeBg: "bg-brand-600",
    name: "Dashboard screenshot.jpg",
    size: "720 KB",
    dateUploaded: "Jan 4, 2027",
    lastUpdated: "Jan 4, 2027",
    uploadedBy: "phoenix@untitledui.com",
  },
  {
    badge: "MP4",
    badgeBg: "bg-indigo-600",
    name: "Dashboard prototype recording.mp4",
    size: "16 MB",
    dateUploaded: "Jan 2, 2027",
    lastUpdated: "Jan 2, 2027",
    uploadedBy: "lana@untitledui.com",
  },
];
