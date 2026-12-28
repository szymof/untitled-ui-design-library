export interface NavTab {
  id: string;
  label: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  tabs?: NavTab[];
  status?: "ready" | "planned";
}

export interface NavGroup {
  id: string;
  label: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "foundations",
    label: "Foundations",
    items: [
      {
        id: "colors",
        label: "Colors",
        href: "/foundations/colors/",
        tabs: [
          { id: "colors", label: "Colors" },
          { id: "gradients", label: "Gradients" },
          { id: "notes", label: "Notes" },
        ],
      },
      {
        id: "typography",
        label: "Typography",
        href: "/foundations/typography/",
        tabs: [
          { id: "typography", label: "Typography" },
          { id: "notes", label: "Notes" },
        ],
      },
      {
        id: "spacing-radius-grids",
        label: "Spacing, Radius & Grids",
        href: "/foundations/spacing-radius-grids/",
        tabs: [
          { id: "spacing", label: "Spacing" },
          { id: "radius", label: "Radius" },
          { id: "containers", label: "Containers & Widths" },
          { id: "grid-layouts", label: "Grid Layouts" },
          { id: "notes", label: "Notes" },
        ],
      },
      {
        id: "effect-styles",
        label: "Effect Styles",
        href: "/foundations/effect-styles/",
        tabs: [
          { id: "shadows", label: "Shadows" },
          { id: "focus-rings", label: "Focus Rings" },
          { id: "blurs", label: "Backdrop Blurs" },
          { id: "notes", label: "Notes" },
        ],
      },
      {
        id: "icons",
        label: "Icons",
        href: "/foundations/icons/",
        tabs: [
          { id: "icons", label: "Icons" },
          { id: "notes", label: "Notes" },
        ],
      },
      {
        id: "logos",
        label: "Logos",
        href: "/foundations/logos/",
        tabs: [
          { id: "logos", label: "Logos" },
          { id: "notes", label: "Notes" },
        ],
      },
      {
        id: "misc-icons",
        label: "Misc Icons",
        href: "/foundations/misc-icons/",
        tabs: [
          { id: "featured-icons", label: "Featured icons" },
          { id: "miscellaneous-icons", label: "Miscellaneous icons" },
          { id: "social-icons", label: "Social icons" },
          { id: "integration-icons", label: "Integration icons" },
          { id: "cursors", label: "Cursors" },
          { id: "country-flag-icons", label: "Country flag icons" },
          { id: "payment-method-icons", label: "Payment method icons" },
          { id: "app-icons", label: "App icons" },
        ],
      },
    ],
  },
  {
    id: "base-components",
    label: "Base Components",
    items: [
      {
        id: "buttons",
        label: "Buttons",
        href: "/base-components/buttons/",
        tabs: [
          { id: "buttons", label: "Buttons" },
          { id: "social", label: "Social buttons" },
          { id: "mobile-app-stores", label: "Mobile app store buttons" },
          { id: "notes", label: "Notes" },
        ],
      },
      { id: "badges", label: "Badges", href: "/base-components/badges/" },
      { id: "button-groups", label: "Button groups", href: "/base-components/button-groups/" },
      {
        id: "avatars",
        label: "Avatars",
        href: "/base-components/avatars/",
        tabs: [
          { id: "avatars", label: "Avatars" },
          { id: "users", label: "Users" },
          { id: "notes", label: "Notes" },
        ],
      },
      { id: "checkboxes", label: "Checkboxes", href: "/base-components/checkboxes/" },
      { id: "dropdowns", label: "Dropdowns", href: "/base-components/dropdowns/" },
      {
        id: "inputs",
        label: "Inputs",
        href: "/base-components/inputs/",
        tabs: [
          { id: "inputs", label: "Input fields" },
          { id: "verification", label: "Verification code" },
        ],
      },
      {
        id: "progress-indicators",
        label: "Progress indicators",
        href: "/base-components/progress-indicators/",
        tabs: [
          { id: "bars", label: "Progress bars" },
          { id: "circles", label: "Progress circles" },
        ],
      },
      { id: "radio-groups", label: "Radio groups", href: "/base-components/radio-groups/" },
      { id: "select", label: "Select", href: "/base-components/select/" },
      { id: "sliders", label: "Sliders", href: "/base-components/sliders/" },
      { id: "tags", label: "Tags", href: "/base-components/tags/" },
      { id: "toggles", label: "Toggles", href: "/base-components/toggles/" },
      { id: "tooltips", label: "Tooltips", href: "/base-components/tooltips/" },
      { id: "video-players", label: "Video players", href: "/base-components/video-players/" },
    ],
  },
  {
    id: "shared-assets",
    label: "Shared Assets",
    items: [
      { id: "banners", label: "Banners", href: "/shared-assets/banners/" },
      {
        id: "background-patterns",
        label: "Background Patterns",
        href: "/shared-assets/background-patterns/",
        tabs: [
          { id: "background-patterns", label: "Background Patterns" },
          { id: "background-overlay", label: "Background overlay" },
        ],
      },
      {
        id: "login-signup-pages",
        label: "Log in & sign up pages",
        href: "/shared-assets/login-signup-pages/",
        tabs: [
          { id: "login", label: "Log in" },
          { id: "signup", label: "Sign up" },
          { id: "forgot-password", label: "Forgot password" },
          { id: "email-verification", label: "Email verification" },
        ],
      },
      { id: "404-pages", label: "404 pages", href: "/shared-assets/404-pages/" },
      {
        id: "misc-assets",
        label: "Misc Assets",
        href: "/shared-assets/misc-assets/",
        tabs: [
          { id: "credit-cards", label: "Credit cards" },
          { id: "screen-mockup", label: "Screen mockup" },
          { id: "device-mockups", label: "Device mockups" },
          { id: "section-divider", label: "Section divider" },
        ],
      },
    ],
  },
  {
    id: "marketing-components",
    label: "Marketing Components",
    items: [
      {
        id: "blog-sections",
        label: "Blog Sections",
        href: "/marketing-components/blog-sections/",
        tabs: [
          { id: "blog-page-headers", label: "Blog page headers" },
          { id: "blog-cards", label: "Blog cards" },
          { id: "blog-sections", label: "Blog sections" },
        ],
      },
    ],
  },
  {
    id: "application-components",
    label: "Application Components",
    items: [
      { id: "activity-feeds", label: "Activity feeds", href: "/application-components/activity-feeds/" },
      { id: "alerts", label: "Alerts", href: "/application-components/alerts/" },
      {
        id: "application-navigation",
        label: "Application navigation",
        href: "/application-components/application-navigation/",
        tabs: [
          { id: "header", label: "Header navigation" },
          { id: "sidebar", label: "Sidebar navigation" },
        ],
      },
      { id: "breadcrumbs", label: "Breadcrumbs", href: "/application-components/breadcrumbs/" },
      { id: "calendar", label: "Calendar", href: "/application-components/calendar/" },
      { id: "card-headers", label: "Card headers", href: "/application-components/card-headers/" },
      {
        id: "charts",
        label: "Charts",
        href: "/application-components/charts/",
        tabs: [
          { id: "line-bar-charts", label: "Line & bar charts" },
          { id: "activity-gauges", label: "Activity gauges" },
          { id: "pie-charts", label: "Pie charts" },
        ],
      },
      { id: "code-snippets", label: "Code snippets", href: "/application-components/code-snippets/" },
      { id: "command-menus", label: "Command menus", href: "/application-components/command-menus/" },
      { id: "content-dividers", label: "Content dividers", href: "/application-components/content-dividers/" },
      { id: "date-pickers", label: "Date pickers", href: "/application-components/date-pickers/" },
      {
        id: "empty-states",
        label: "Empty states",
        href: "/application-components/empty-states/",
        tabs: [
          { id: "empty-states", label: "Empty states" },
          { id: "notes", label: "Notes" },
        ],
      },
      { id: "file-upload", label: "File upload", href: "/application-components/file-upload/" },
      { id: "inline-ctas", label: "Inline CTAs", href: "/application-components/inline-ctas/" },
      { id: "loading-indicators", label: "Loading indicators", href: "/application-components/loading-indicators/" },
      { id: "messaging", label: "Messaging", href: "/application-components/messaging/" },
      { id: "metrics", label: "Metrics", href: "/application-components/metrics/" },
      { id: "modals", label: "Modals", href: "/application-components/modals/" },
      { id: "page-headers", label: "Page headers", href: "/application-components/page-headers/" },
      {
        id: "pagination",
        label: "Pagination",
        href: "/application-components/pagination/",
        tabs: [
          { id: "pagination", label: "Pagination" },
          { id: "carousels", label: "Carousels" },
        ],
      },
      { id: "progress-steps", label: "Progress steps", href: "/application-components/progress-steps/" },
      { id: "section-footers", label: "Section footers", href: "/application-components/section-footers/" },
      { id: "section-headers", label: "Section headers", href: "/application-components/section-headers/" },
      { id: "slideout-menus", label: "Slideout menus", href: "/application-components/slideout-menus/" },
      {
        id: "tables",
        label: "Tables",
        href: "/application-components/tables/",
        tabs: [
          { id: "tables", label: "Tables" },
          { id: "cells", label: "Table cells" },
          { id: "empty", label: "Empty states" },
          { id: "notes", label: "Notes" },
        ],
      },
      {
        id: "tabs",
        label: "Tabs",
        href: "/application-components/tabs/",
        tabs: [
          { id: "horizontal", label: "Horizontal" },
          { id: "vertical", label: "Vertical" },
        ],
      },
      { id: "tree-views", label: "Tree views", href: "/application-components/tree-views/" },
    ],
  },
];
