import { hydrateIcons } from "./icons.js";

const htmlModules = import.meta.glob(
  [
    "/base-components/*.html",
    "/foundations/*.html",
    "/shared-assets/*.html",
    "/marketing-components/**/*.html",
    "/application-components/*.html",
  ],
  { query: "?raw", import: "default" }
);

const ROUTES = [
  {
    group: "Foundations",
    items: [
      {
        id: "colors",
        label: "Colors",
        tabs: [
          { id: "colors", label: "Colors", file: "/foundations/colors.html" },
          { id: "gradients", label: "Gradients", file: "/foundations/colors.gradients.html" },
          { id: "notes", label: "Notes", file: "/foundations/colors.notes.html" },
        ],
      },
      {
        id: "typography",
        label: "Typography",
        tabs: [
          { id: "typography", label: "Typography", file: "/foundations/typography.html" },
          { id: "notes", label: "Notes", file: "/foundations/typography.notes.html" },
        ],
      },
      {
        id: "spacing-radius-grids",
        label: "Spacing, Radius & Grids",
        tabs: [
          { id: "spacing", label: "Spacing", file: "/foundations/spacing-radius-grids.html" },
          { id: "radius", label: "Radius", file: "/foundations/spacing-radius-grids.radius.html" },
          { id: "containers", label: "Containers & Widths", file: "/foundations/spacing-radius-grids.containers.html" },
          { id: "grid-layouts", label: "Grid Layouts", file: "/foundations/spacing-radius-grids.grid-layouts.html" },
          { id: "notes", label: "Notes", file: "/foundations/spacing-radius-grids.notes.html" },
        ],
      },
      {
        id: "effect-styles",
        label: "Effect Styles",
        tabs: [
          { id: "effect-styles", label: "Shadows", file: "/foundations/effect-styles.html" },
          { id: "focus-rings", label: "Focus Rings", file: "/foundations/effect-styles.focus_rings.html" },
          { id: "blurs", label: "Backdrop Blurs", file: "/foundations/effect-styles.blurs.html" },
          { id: "notes", label: "Notes", file: "/foundations/effect-styles.notes.html" },
        ],
      },
      {
        id: "icons",
        label: "Icons",
        tabs: [
          { id: "icons", label: "Icons", file: "/foundations/icons.html" },
          { id: "notes", label: "Notes", file: "/foundations/icons.notes.html" },
        ],
      },
      {
        id: "logos",
        label: "Logos",
        tabs: [
          { id: "logos", label: "Logos", file: "/foundations/logos.html" },
          { id: "notes", label: "Notes", file: "/foundations/logos.notes.html" },
        ],
      },
      {
        id: "misc-icons",
        label: "Misc Icons",
        tabs: [
          { id: "featured-icons", label: "Featured icons", file: "/foundations/misc-icons.html" },
          { id: "miscellaneous-icons", label: "Miscellaneous icons", file: "/foundations/misc-icons.miscellaneous.html" },
          { id: "social-icons", label: "Social icons", file: "/foundations/misc-icons.social.html" },
          { id: "integration-icons", label: "Integration icons", file: "/foundations/misc-icons.integration.html" },
          { id: "cursors", label: "Cursors", file: "/foundations/misc-icons.cursors.html" },
          { id: "country-flag-icons", label: "Country flag icons", file: "/foundations/misc-icons.country-flags.html" },
          { id: "payment-method-icons", label: "Payment method icons", file: "/foundations/misc-icons.payment-methods.html" },
          { id: "app-icons", label: "App icons", file: "/foundations/misc-icons.app.html" },
        ],
      },
    ],
  },
  {
    group: "Base Components",
    items: [
      {
        id: "buttons",
        label: "Buttons",
        tabs: [
          { id: "buttons", label: "Buttons", file: "/base-components/buttons.html" },
          { id: "social", label: "Social buttons", file: "/base-components/buttons.social.html" },
          { id: "mobile-app-stores", label: "Mobile app store buttons", file: "/base-components/buttons.mobile-app-stores.html" },
          { id: "notes", label: "Notes", file: "/base-components/buttons.notes.html" },
        ],
      },
      {
        id: "badges",
        label: "Badges",
        tabs: [
          { id: "badges", label: "Badges", file: "/base-components/badges.html" },
        ],
      },
      {
        id: "button-groups",
        label: "Button groups",
        tabs: [
          { id: "button-groups", label: "Button groups", file: "/base-components/button-groups.html" },
        ],
      },
      {
        id: "avatars",
        label: "Avatars",
        tabs: [
          { id: "avatars", label: "Avatars", file: "/base-components/avatars.html" },
          { id: "users", label: "Users", file: "/base-components/avatars.users.html" },
          { id: "notes", label: "Notes", file: "/base-components/avatars.notes.html" },
        ],
      },
      {
        id: "checkboxes",
        label: "Checkboxes",
        tabs: [
          { id: "checkboxes", label: "Checkboxes", file: "/base-components/checkboxes.html" },
        ],
      },
      {
        id: "dropdowns",
        label: "Dropdowns",
        tabs: [
          { id: "dropdowns", label: "Dropdowns", file: "/base-components/dropdowns.html" },
        ],
      },
      {
        id: "inputs",
        label: "Inputs",
        tabs: [
          { id: "inputs", label: "Input fields", file: "/base-components/inputs.html" },
          { id: "verification", label: "Verification code", file: "/base-components/inputs.verification.html" },
        ],
      },
      {
        id: "progress-indicators",
        label: "Progress indicators",
        tabs: [
          { id: "bars", label: "Progress bars", file: "/base-components/progress-indicators.html" },
          { id: "circles", label: "Progress circles", file: "/base-components/progress-indicators.circles.html" },
        ],
      },
      {
        id: "radio-groups",
        label: "Radio groups",
        tabs: [
          { id: "radio-groups", label: "Radio groups", file: "/base-components/radio-groups.html" },
        ],
      },
      {
        id: "select",
        label: "Select",
        tabs: [
          { id: "select", label: "Select", file: "/base-components/select.html" },
        ],
      },
      {
        id: "sliders",
        label: "Sliders",
        tabs: [
          { id: "sliders", label: "Sliders", file: "/base-components/sliders.html" },
        ],
      },
      {
        id: "tags",
        label: "Tags",
        tabs: [
          { id: "tags", label: "Tags", file: "/base-components/tags.html" },
        ],
      },
      {
        id: "toggles",
        label: "Toggles",
        tabs: [
          { id: "toggles", label: "Toggles", file: "/base-components/toggles.html" },
        ],
      },
      {
        id: "tooltips",
        label: "Tooltips",
        tabs: [
          { id: "tooltips", label: "Tooltips", file: "/base-components/tooltips.html" },
        ],
      },
      {
        id: "video-players",
        label: "Video players",
        tabs: [
          { id: "video-players", label: "Video players", file: "/base-components/video-players.html" },
        ],
      },
    ],
  },
  {
    group: "Shared Assets",
    items: [
      {
        id: "banners",
        label: "Banners",
        tabs: [
          { id: "banners", label: "Banners", file: "/shared-assets/banners.html" },
        ],
      },
      {
        id: "background-patterns",
        label: "Background Patterns",
        tabs: [
          { id: "background-patterns", label: "Background Patterns", file: "/shared-assets/background-patterns.html" },
          { id: "background-overlay", label: "Background overlay", file: "/shared-assets/background-overlay.html" },
        ],
      },
      {
        id: "login-signup-pages",
        label: "Log in & sign up pages",
        tabs: [
          { id: "login", label: "Log in", file: "/shared-assets/login-signup-pages.html" },
          { id: "signup", label: "Sign up", file: "/shared-assets/login-signup-pages.signup.html" },
          { id: "forgot-password", label: "Forgot password", file: "/shared-assets/login-signup-pages.forgot-password.html" },
          { id: "email-verification", label: "Email verification", file: "/shared-assets/login-signup-pages.email-verification.html" },
        ],
      },
      {
        id: "404-pages",
        label: "404 pages",
        tabs: [
          { id: "404-pages", label: "404 pages", file: "/shared-assets/404-pages.html" },
        ],
      },
      {
        id: "misc-assets",
        label: "Misc Assets",
        tabs: [
          { id: "credit-cards", label: "Credit cards", file: "/shared-assets/misc-assets.html" },
          { id: "screen-mockup", label: "Screen mockup", file: "/shared-assets/misc-assets.screen-mockup.html" },
          { id: "device-mockups", label: "Device mockups", file: "/shared-assets/misc-assets.device-mockups.html" },
          { id: "section-divider", label: "Section divider", file: "/shared-assets/misc-assets.section-divider.html" },
        ],
      },
    ],
  },
  {
    group: "Marketing Components",
    items: [
      {
        id: "blog-sections",
        label: "Blog Sections",
        tabs: [
          { id: "blog-page-headers", label: "Blog page headers", file: "/marketing-components/blog-sections/blog-page-headers.html" },
          { id: "blog-cards", label: "Blog cards", file: "/marketing-components/blog-sections/blog-cards.html" },
          { id: "blog-sections", label: "Blog sections", file: "/marketing-components/blog-sections/blog-sections.html" },
        ],
      },
    ],
  },
  {
    group: "Application Components",
    items: [
      {
        id: "activity-feeds",
        label: "Activity feeds",
        tabs: [
          { id: "activity-feeds", label: "Activity feeds", file: "/application-components/activity-feeds.html" },
        ],
      },
      {
        id: "alerts",
        label: "Alerts",
        tabs: [
          { id: "alerts", label: "Alerts", file: "/application-components/alerts.html" },
        ],
      },
      {
        id: "application-navigation",
        label: "Application navigation",
        tabs: [
          { id: "header", label: "Header navigation", file: "/application-components/application-navigation.header.html" },
          { id: "sidebar", label: "Sidebar navigation", file: "/application-components/application-navigation.sidebar.html" },
        ],
      },
      {
        id: "breadcrumbs",
        label: "Breadcrumbs",
        tabs: [
          { id: "breadcrumbs", label: "Breadcrumbs", file: "/application-components/breadcrumbs.html" },
        ],
      },
      {
        id: "calendar",
        label: "Calendar",
        tabs: [
          { id: "calendar", label: "Calendar", file: "/application-components/calendar.html" },
        ],
      },
      {
        id: "card-headers",
        label: "Card headers",
        tabs: [
          { id: "card-headers", label: "Card headers", file: "/application-components/card-headers.html" },
        ],
      },
      {
        id: "charts",
        label: "Charts",
        tabs: [
          { id: "line-bar-charts", label: "Line & bar charts", file: "/application-components/charts.lines-and-bards.html" },
          { id: "activity-gauges", label: "Activity gauges", file: "/application-components/charts.activity-gauages.html" },
          { id: "pie-charts", label: "Pie charts", file: "/application-components/charts.pie-charts.html" },
        ],
      },
      {
        id: "code-snippets",
        label: "Code snippets",
        tabs: [
          { id: "code-snippets", label: "Code snippets", file: "/application-components/code-snippets.html" },
        ],
      },
      {
        id: "command-menus",
        label: "Command menus",
        tabs: [
          { id: "command-menus", label: "Command menus", file: "/application-components/command-menus.html" },
        ],
      },
      {
        id: "content-dividers",
        label: "Content dividers",
        tabs: [
          { id: "content-dividers", label: "Content dividers", file: "/application-components/content-dividers.html" },
        ],
      },
      {
        id: "date-pickers",
        label: "Date pickers",
        tabs: [
          { id: "date-pickers", label: "Date pickers", file: "/application-components/date-pickers.html" },
        ],
      },
      {
        id: "empty-states",
        label: "Empty states",
        tabs: [
          { id: "empty-states", label: "Empty states", file: "/application-components/empty-states.html" },
          { id: "notes", label: "Notes", file: "/application-components/empty-states.notes.html" },
        ],
      },
      {
        id: "file-upload",
        label: "File upload",
        tabs: [
          { id: "file-upload", label: "File upload", file: "/application-components/file-upload.html" },
        ],
      },
      {
        id: "inline-ctas",
        label: "Inline CTAs",
        tabs: [
          { id: "inline-ctas", label: "Inline CTAs", file: "/application-components/inline-ctas.html" },
        ],
      },
      {
        id: "loading-indicators",
        label: "Loading indicators",
        tabs: [
          { id: "loading-indicators", label: "Loading indicators", file: "/application-components/loading-indicators.html" },
        ],
      },
      {
        id: "messaging",
        label: "Messaging",
        tabs: [
          { id: "messaging", label: "Messaging", file: "/application-components/messaging.html" },
        ],
      },
      {
        id: "metrics",
        label: "Metrics",
        tabs: [
          { id: "metrics", label: "Metrics", file: "/application-components/metrics.html" },
        ],
      },
      {
        id: "modals",
        label: "Modals",
        tabs: [
          { id: "modals", label: "Modals", file: "/application-components/modals.html" },
        ],
      },
      {
        id: "page-headers",
        label: "Page headers",
        tabs: [
          { id: "page-headers", label: "Page headers", file: "/application-components/page-headers.html" },
        ],
      },
      {
        id: "pagination",
        label: "Pagination",
        tabs: [
          { id: "pagination", label: "Pagination", file: "/application-components/pagination.html" },
          { id: "carousels", label: "Carousels", file: "/application-components/pagination.carousels.html" },
        ],
      },
      {
        id: "progress-steps",
        label: "Progress steps",
        tabs: [
          { id: "progress-steps", label: "Progress steps", file: "/application-components/progress-steps.html" },
        ],
      },
      {
        id: "section-footers",
        label: "Section footers",
        tabs: [
          { id: "section-footers", label: "Section footers", file: "/application-components/section-footers.html" },
        ],
      },
      {
        id: "section-headers",
        label: "Section headers",
        tabs: [
          { id: "section-headers", label: "Section headers", file: "/application-components/section-headers.html" },
        ],
      },
      {
        id: "slideout-menus",
        label: "Slideout menus",
        tabs: [
          { id: "slideout-menus", label: "Slideout menus", file: "/application-components/slideout-menus.html" },
        ],
      },
      {
        id: "tables",
        label: "Tables",
        tabs: [
          { id: "tables", label: "Tables", file: "/application-components/tables.html" },
          { id: "cells", label: "Table cells", file: "/application-components/tables.cells.html" },
          { id: "empty", label: "Empty states", file: "/application-components/tables.empty.html" },
          { id: "notes", label: "Notes", file: "/application-components/tables.notes.html" },
        ],
      },
      {
        id: "tabs",
        label: "Tabs",
        tabs: [
          { id: "horizontal", label: "Horizontal", file: "/application-components/tabs.horizontal.html" },
          { id: "vertical", label: "Vertical", file: "/application-components/tabs.vertical.html" },
        ],
      },
      {
        id: "tree-views",
        label: "Tree views",
        tabs: [
          { id: "tree-views", label: "Tree views", file: "/application-components/tree-views.html" },
        ],
      },
    ],
  },
];

const allItems = ROUTES.flatMap((g) => g.items);

const navEl = document.getElementById("sidebar-nav");
const pageTitleEl = document.getElementById("page-title");
const pagePathEl = document.getElementById("page-path");
const pageTabsEl = document.getElementById("page-tabs");
const previewViewportEl = document.getElementById("preview-viewport");
const previewStageEl = document.getElementById("preview-stage");
const previewRootEl = document.getElementById("preview-root");

let currentRouteId = null;
let currentTabId = null;

function renderSidebar(activeId) {
  navEl.innerHTML = ROUTES.map(
    (group) => `
    <div>
      <p class="mb-1.5 px-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
        ${group.group}
      </p>
      <ul class="space-y-0.5">
        ${group.items
          .map((item) => {
            const isActive = item.id === activeId;
            return `
            <li>
              <a
                href="#/${item.id}"
                class="flex items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                }"
              >
                <span>${item.label}</span>
              </a>
            </li>`;
          })
          .join("")}
      </ul>
    </div>`
  ).join("");
}

function renderTabs(route, activeTabId) {
  pageTabsEl.innerHTML = route.tabs
    .map((tab) => {
      const isActive = tab.id === activeTabId;
      return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        data-tab="${tab.id}"
        class="border-b-2 px-3 py-2 text-sm font-medium transition ${
          isActive
            ? "border-brand-600 text-brand-700"
            : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900"
        }"
      >
        ${tab.label}
      </button>`;
    })
    .join("");
}

let lastViewportWidth = -1;
let lastRootHeight = -1;
let fitScaleRaf = 0;

function scheduleFitScale() {
  if (fitScaleRaf) return;
  fitScaleRaf = requestAnimationFrame(() => {
    fitScaleRaf = 0;
    applyFitScale();
  });
}

function applyFitScale() {
  previewStageEl.style.width = "";
  previewStageEl.style.height = "";
  previewRootEl.style.transform = "";
  previewRootEl.style.width = "";
  previewRootEl.style.height = "";
  previewRootEl.style.setProperty("--preview-scale", "1");

  if (previewViewportEl.clientWidth === 0) return;

  const firstChild = previewRootEl.firstElementChild;
  if (!firstChild) return;

  const styles = getComputedStyle(previewViewportEl);
  const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
  const availableWidth = Math.max(previewViewportEl.clientWidth - padX, 1);

  const naturalWidth = Math.max(firstChild.scrollWidth, previewRootEl.scrollWidth);
  const scale = naturalWidth > availableWidth ? availableWidth / naturalWidth : 1;
  previewRootEl.style.setProperty("--preview-scale", String(scale));

  if (scale < 1) {
    previewRootEl.style.width = `${naturalWidth}px`;
    const naturalHeight = Math.max(firstChild.scrollHeight, previewRootEl.scrollHeight);
    const scaledWidth = Math.floor(naturalWidth * scale);
    const scaledHeight = Math.ceil(naturalHeight * scale);

    previewRootEl.style.transform = `scale(${scale})`;
    previewStageEl.style.width = `${scaledWidth}px`;
    previewStageEl.style.height = `${scaledHeight}px`;
  }

  lastViewportWidth = previewViewportEl.clientWidth;
  lastRootHeight = previewRootEl.scrollHeight;
}

async function renderActiveTab(route, tabId) {
  const tab = route.tabs.find((t) => t.id === tabId) || route.tabs[0];
  currentTabId = tab.id;

  renderTabs(route, tab.id);
  pagePathEl.textContent = tab.file.replace(/^\//, "");

  const loader = htmlModules[tab.file];
  previewRootEl.innerHTML = loader
    ? await loader()
    : `<p class="p-6 text-sm text-red-600">Nie znaleziono pliku: ${tab.file}</p>`;
  await hydrateIcons(previewRootEl);
  previewRootEl.querySelectorAll("[data-indeterminate]").forEach((el) => {
    el.indeterminate = true;
  });
  previewRootEl.querySelectorAll("[data-demo-upload-scope]").forEach((scope) => {
    renderDemoFileUpload(scope);
  });

  previewRootEl.querySelectorAll("[data-demo-video]").forEach((player) => {
    const video = player.querySelector("[data-demo-video-el]");
    if (!video) return;
    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
    const syncUi = () => {
      const playing = !video.paused && !video.ended;
      const overlay = player.querySelector("[data-demo-video-overlay]");
      const playIcon = player.querySelector("[data-demo-video-icon-play]");
      const pauseIcon = player.querySelector("[data-demo-video-icon-pause]");
      if (overlay) overlay.classList.toggle("hidden", playing);
      if (playIcon) playIcon.classList.toggle("hidden", playing);
      if (pauseIcon) pauseIcon.classList.toggle("hidden", !playing);

      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 10;
      const cur = video.currentTime || 0;
      const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
      const fill = player.querySelector("[data-demo-video-fill]");
      const scrub = player.querySelector("[data-demo-video-scrub]");
      const curEl = player.querySelector("[data-demo-video-cur]");
      const remEl = player.querySelector("[data-demo-video-rem]");
      if (fill) fill.style.width = `${pct}%`;
      if (scrub && document.activeElement !== scrub) scrub.value = String(Math.round(pct));
      if (curEl) curEl.textContent = fmt(cur);
      if (remEl) remEl.textContent = `-${fmt(Math.max(0, dur - cur))}`;
    };
    video.addEventListener("loadedmetadata", syncUi);
    video.addEventListener("timeupdate", syncUi);
    video.addEventListener("play", syncUi);
    video.addEventListener("pause", syncUi);
    video.addEventListener("ended", syncUi);
    syncUi();
  });

  previewRootEl.querySelectorAll("[data-demo-dp-scope]").forEach((scope) => {
    renderDemoDatePicker(scope);
  });
  previewRootEl.querySelectorAll("[data-demo-pagination-scope]").forEach((scope) => {
    renderDemoPagination(scope);
  });
  previewRootEl.querySelectorAll("[data-demo-carousel-scope]").forEach((scope) => {
    renderDemoCarousel(scope);
  });
  previewRootEl.querySelectorAll("[data-demo-progress-steps-scope]").forEach((scope) => {
    renderDemoProgress(scope);
  });

  requestAnimationFrame(applyFitScale);
}

async function loadRoute() {
  const hashId = window.location.hash.replace(/^#\/?/, "");
  const route = allItems.find((i) => i.id === hashId) || allItems[0];

  if (route.id !== currentRouteId) {
    currentRouteId = route.id;
    currentTabId = route.tabs[0].id;
  }

  renderSidebar(route.id);
  pageTitleEl.textContent = route.label;

  await renderActiveTab(route, currentTabId);
}

pageTabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-tab]");
  if (!btn) return;
  const route = allItems.find((i) => i.id === currentRouteId) || allItems[0];
  renderActiveTab(route, btn.dataset.tab);
});

previewRootEl.addEventListener("click", (e) => {
  const loadingBtn = e.target.closest("[data-demo-loading]");
  if (loadingBtn && !loadingBtn.disabled && loadingBtn.dataset.loadingActive !== "true") {
    const originalHtml = loadingBtn.innerHTML;
    loadingBtn.dataset.loadingActive = "true";
    loadingBtn.setAttribute("aria-busy", "true");
    const isIconOnly = loadingBtn.dataset.demoLoading === "icon";
    const spinner =
      '<svg class="size-5 shrink-0 loading-spinner" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M10 2.5C5.85786 2.5 2.5 5.85786 2.5 10C2.5 14.1421 5.85786 17.5 10 17.5C14.1421 17.5 17.5 14.1421 17.5 10" stroke="currentColor" stroke-width="1.67" stroke-linecap="round"/>' +
      "</svg>";
    loadingBtn.innerHTML = isIconOnly ? spinner : `${spinner}<span>Submitting...</span>`;
    setTimeout(() => {
      loadingBtn.innerHTML = originalHtml;
      delete loadingBtn.dataset.loadingActive;
      loadingBtn.removeAttribute("aria-busy");
    }, 1500);
    return;
  }

  const copyBtn = e.target.closest("[data-demo-copy]");
  if (copyBtn) {
    const tip = copyBtn.parentElement?.querySelector("[data-demo-tooltip]");
    if (tip) {
      const originalText = tip.dataset.originalText || tip.textContent;
      tip.dataset.originalText = originalText;
      tip.textContent = "Copied!";
      setTimeout(() => {
        tip.textContent = originalText;
      }, 1400);
    }
    return;
  }

  const closeBtn = e.target.closest("[data-demo-close]");
  if (closeBtn) {
    const status = closeBtn.parentElement?.querySelector("[data-demo-close-status]");
    if (status) {
      status.textContent = "Dismissed";
      setTimeout(() => {
        status.textContent = "Open";
      }, 1400);
    }
    return;
  }

  const badgeCloseBtn = e.target.closest("[data-demo-badge-close]");
  if (badgeCloseBtn) {
    const badgeEl = badgeCloseBtn.closest(".badge");
    if (badgeEl) {
      badgeEl.style.opacity = "0.25";
      setTimeout(() => {
        badgeEl.style.opacity = "";
      }, 1200);
    }
    return;
  }

  const tagCloseBtn = e.target.closest("[data-demo-tag-close]");
  if (tagCloseBtn) {
    const tagEl = tagCloseBtn.closest(".tag-chip");
    if (tagEl) {
      tagEl.style.opacity = "0.25";
      setTimeout(() => {
        tagEl.style.opacity = "";
      }, 1200);
    }
    return;
  }

  const videoToggle = e.target.closest("[data-demo-video-play]");
  if (videoToggle) {
    const player = videoToggle.closest("[data-demo-video]");
    const video = player?.querySelector("[data-demo-video-el]");
    if (video) {
      if (video.paused || video.ended) video.play();
      else video.pause();
    }
    return;
  }

  const videoMute = e.target.closest("[data-demo-video-mute]");
  if (videoMute) {
    const player = videoMute.closest("[data-demo-video]");
    const video = player?.querySelector("[data-demo-video-el]");
    if (video) {
      video.muted = !video.muted;
      videoMute.style.opacity = video.muted ? "0.55" : "1";
    }
    return;
  }

  const videoSpeed = e.target.closest("[data-demo-video-speed]");
  if (videoSpeed) {
    const player = videoSpeed.closest("[data-demo-video]");
    const video = player?.querySelector("[data-demo-video-el]");
    const speeds = [1, 1.5, 2];
    const cur = video ? video.playbackRate : 1;
    const next = speeds[(speeds.indexOf(cur) + 1) % speeds.length];
    if (video) video.playbackRate = next;
    videoSpeed.textContent = `${next}x`;
    return;
  }

  const videoPip = e.target.closest("[data-demo-video-pip]");
  if (videoPip) {
    const video = videoPip.closest("[data-demo-video]")?.querySelector("[data-demo-video-el]");
    if (video && document.pictureInPictureEnabled) {
      if (document.pictureInPictureElement) document.exitPictureInPicture();
      else video.requestPictureInPicture?.();
    }
    return;
  }

  const videoFs = e.target.closest("[data-demo-video-fullscreen]");
  if (videoFs) {
    const player = videoFs.closest("[data-demo-video]");
    if (document.fullscreenElement) document.exitFullscreen?.();
    else player?.requestFullscreen?.();
    return;
  }

  const groupBtn = e.target.closest("[data-demo-btn-group] .btn-group-item");
  if (groupBtn) {
    const group = groupBtn.closest("[data-demo-btn-group]");
    group?.querySelectorAll(".btn-group-item").forEach((el) => {
      el.setAttribute("aria-pressed", el === groupBtn ? "true" : "false");
    });
    return;
  }

  const ddTrigger = e.target.closest("[data-demo-dropdown-trigger]");
  if (ddTrigger) {
    const wrapper = ddTrigger.closest("[data-demo-dropdown]");
    const panel = wrapper?.querySelector("[data-demo-dropdown-panel]");
    if (panel) {
      const willOpen = panel.classList.contains("hidden");
      previewRootEl.querySelectorAll("[data-demo-dropdown-panel]").forEach((p) => {
        p.classList.add("hidden");
        p.closest("[data-demo-dropdown]")
          ?.querySelector("[data-demo-dropdown-trigger]")
          ?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        panel.classList.remove("hidden");
        ddTrigger.setAttribute("aria-expanded", "true");
      }
      requestAnimationFrame(applyFitScale);
    }
    return;
  }

  const ddItem = e.target.closest("[data-demo-dropdown-panel] .dropdown-item");
  if (ddItem) {
    const wrapper = ddItem.closest("[data-demo-dropdown]");
    const panel = wrapper?.querySelector("[data-demo-dropdown-panel]");
    const trigger = wrapper?.querySelector("[data-demo-dropdown-trigger]");
    const selectVal = ddItem.dataset.demoSelectValue;
    if (selectVal) {
      const labelEl = trigger?.querySelector("[data-demo-dropdown-label]");
      if (labelEl) labelEl.textContent = selectVal;
      const symbolVal = ddItem.dataset.demoCurrencySymbol;
      if (symbolVal) {
        const symEl = wrapper?.closest(".input-control")?.querySelector("[data-demo-currency-symbol]");
        if (symEl) symEl.textContent = symbolVal;
      }
    }
    if (panel) panel.classList.add("hidden");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    requestAnimationFrame(applyFitScale);
    if (!ddItem.hasAttribute("data-demo-nav-item")) return;
  }

  if (!e.target.closest("[data-demo-dropdown]")) {
    let closedAny = false;
    previewRootEl.querySelectorAll("[data-demo-dropdown-panel]:not(.hidden)").forEach((p) => {
      p.classList.add("hidden");
      p.closest("[data-demo-dropdown]")
        ?.querySelector("[data-demo-dropdown-trigger]")
        ?.setAttribute("aria-expanded", "false");
      closedAny = true;
    });
    if (closedAny) requestAnimationFrame(applyFitScale);
  }

  const selTrigger = e.target.closest("[data-demo-select-trigger]");
  if (selTrigger) {
    const wrapper = selTrigger.closest("[data-demo-select]");
    const panel = wrapper?.querySelector("[data-demo-select-panel]");
    if (panel) {
      const willOpen = panel.classList.contains("hidden");
      previewRootEl.querySelectorAll("[data-demo-select-panel]").forEach((p) => {
        p.classList.add("hidden");
        p.closest("[data-demo-select]")
          ?.querySelector("[data-demo-select-trigger]")
          ?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        panel.classList.remove("hidden");
        selTrigger.setAttribute("aria-expanded", "true");
      }
      requestAnimationFrame(applyFitScale);
    }
    return;
  }

  const selOpt = e.target.closest("[data-demo-select-option]");
  if (selOpt) {
    const wrapper = selOpt.closest("[data-demo-select]");
    const panel = wrapper?.querySelector("[data-demo-select-panel]");
    const trigger = wrapper?.querySelector("[data-demo-select-trigger]");
    wrapper?.querySelectorAll("[data-demo-select-option]").forEach((o) => {
      o.setAttribute("aria-selected", o === selOpt ? "true" : "false");
    });
    const nameEl = trigger?.querySelector("[data-demo-select-name]");
    const handleEl = trigger?.querySelector("[data-demo-select-handle]");
    if (nameEl) {
      nameEl.textContent = selOpt.dataset.demoName || "";
      nameEl.classList.remove("text-neutral-500");
      nameEl.classList.add("text-neutral-900", "font-medium");
    }
    if (handleEl) handleEl.textContent = selOpt.dataset.demoHandle || "";
    const searchInput = wrapper?.querySelector("[data-demo-select-search]");
    if (searchInput) searchInput.value = selOpt.dataset.demoName || "";
    if (panel) panel.classList.add("hidden");
    if (trigger) trigger.setAttribute("aria-expanded", "false");
    requestAnimationFrame(applyFitScale);
    if (!ddItem.hasAttribute("data-demo-nav-item")) return;
  }

  if (!e.target.closest("[data-demo-select]")) {
    let closedSel = false;
    previewRootEl.querySelectorAll("[data-demo-select-panel]:not(.hidden)").forEach((p) => {
      p.classList.add("hidden");
      p.closest("[data-demo-select]")
        ?.querySelector("[data-demo-select-trigger]")
        ?.setAttribute("aria-expanded", "false");
      closedSel = true;
    });
    if (closedSel) requestAnimationFrame(applyFitScale);
  }

  const bannerDismiss = e.target.closest("[data-demo-banner-dismiss]");
  if (bannerDismiss) {
    const scope = bannerDismiss.closest("[data-demo-banner-scope]");
    const banner = scope?.querySelector("[data-demo-banner]");
    const resetBtn = scope?.querySelector("[data-demo-banner-reset]");
    const status = scope?.querySelector("[data-demo-banner-status]");
    if (banner) banner.classList.add("hidden");
    if (resetBtn) resetBtn.classList.remove("hidden");
    if (status) {
      status.textContent = "Banner dismissed.";
      status.classList.remove("hidden");
    }
    requestAnimationFrame(applyFitScale);
    return;
  }

  const calEventBtn = e.target.closest("[data-demo-calendar-event]");
  if (calEventBtn) {
    const scope = calEventBtn.closest("[data-demo-calendar-scope]");
    scope?.querySelectorAll("[data-demo-calendar-event]").forEach((el) => {
      el.classList.remove("ring-2", "ring-brand-500");
    });
    calEventBtn.classList.add("ring-2", "ring-brand-500");
    const titleEl = scope?.querySelector("[data-demo-calendar-detail-title]");
    const timeEl = scope?.querySelector("[data-demo-calendar-detail-time]");
    const guestsEl = scope?.querySelector("[data-demo-calendar-detail-guests]");
    const notesEl = scope?.querySelector("[data-demo-calendar-detail-notes]");
    if (titleEl) titleEl.textContent = calEventBtn.dataset.eventTitle || "";
    if (timeEl) timeEl.textContent = calEventBtn.dataset.eventTime || "";
    if (guestsEl) guestsEl.textContent = calEventBtn.dataset.eventGuests || "";
    if (notesEl) notesEl.textContent = calEventBtn.dataset.eventNotes || "";
    return;
  }

  const calViewBtn = e.target.closest("[data-demo-calendar-view]");
  if (calViewBtn) {
    const scope = calViewBtn.closest("[data-demo-calendar-scope]");
    const targetView = calViewBtn.dataset.demoCalendarView;
    scope?.querySelectorAll("[data-demo-calendar-view]").forEach((btn) => {
      const active = btn === calViewBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    scope?.querySelectorAll("[data-demo-calendar-panel]").forEach((panel) => {
      const isMatch = panel.dataset.demoCalendarPanel === targetView;
      panel.classList.toggle("hidden", !isMatch);
      if (panel.dataset.demoCalendarPanel === "month") {
        panel.classList.toggle("grid", isMatch);
      } else {
        panel.classList.toggle("flex", isMatch);
      }
    });
    const titleEl = scope?.querySelector("[data-demo-calendar-title]");
    const viewName = calViewBtn.textContent?.trim() || "Month view";
    if (titleEl) titleEl.textContent = `January 2027 — ${viewName}`;
    requestAnimationFrame(applyFitScale);
    return;
  }

  const accordionTrigger = e.target.closest("[data-demo-accordion-trigger]");
  if (accordionTrigger) {
    const wrapper = accordionTrigger.closest("[data-demo-accordion]");
    const panel = wrapper?.querySelector("[data-demo-accordion-panel]");
    const chevron = accordionTrigger.querySelector("[data-demo-accordion-chevron]");
    const nextExpanded = accordionTrigger.getAttribute("aria-expanded") !== "true";
    accordionTrigger.setAttribute("aria-expanded", String(nextExpanded));
    panel?.classList.toggle("hidden", !nextExpanded);
    chevron?.classList.toggle("rotate-180", nextExpanded);
    requestAnimationFrame(applyFitScale);
    return;
  }

  const navItem = e.target.closest("[data-demo-nav-item], [data-demo-subnav-item]");
  if (navItem) {
    const scope = navItem.closest("[data-demo-nav-scope]");
    const isSub = navItem.hasAttribute("data-demo-subnav-item");
    const attr = isSub ? "data-demo-subnav-item" : "data-demo-nav-item";
    scope?.querySelectorAll(`[${attr}]`).forEach((el) => {
      const active = el === navItem;
      el.classList.toggle("bg-neutral-50", active);
      el.classList.toggle("text-neutral-900", active);
      el.classList.toggle("text-neutral-700", !active);
      if (active) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
    const activePrimary = scope?.querySelector('[data-demo-nav-item][aria-current="page"]')?.dataset.demoNavItem;
    const activeSub = scope?.querySelector('[data-demo-subnav-item][aria-current="page"]')?.dataset.demoSubnavItem;
    const labelEl = scope?.querySelector("[data-demo-nav-active-label]");
    if (labelEl) {
      labelEl.textContent = activeSub ? `${activePrimary} / ${activeSub}` : activePrimary || "";
    }
    return;
  }

  const activityToggle = e.target.closest("[data-demo-activity-toggle]");
  if (activityToggle) {
    const scope = activityToggle.closest("[data-demo-activity-scope]");
    const item = activityToggle.closest("[data-demo-activity-item]");
    const dot = activityToggle.querySelector("[data-demo-activity-dot]");
    if (item && dot) {
      const nextUnread = item.dataset.unread !== "true";
      item.dataset.unread = String(nextUnread);
      dot.classList.toggle("bg-success-500", nextUnread);
      dot.classList.toggle("bg-neutral-200", !nextUnread);
      const count = scope?.querySelectorAll('[data-demo-activity-item][data-unread="true"]').length ?? 0;
      const counter = scope?.querySelector("[data-demo-activity-counter]");
      if (counter) counter.textContent = `${count} unread`;
    }
    return;
  }

  const activityMarkAll = e.target.closest("[data-demo-activity-mark-all]");
  if (activityMarkAll) {
    const scope = activityMarkAll.closest("[data-demo-activity-scope]");
    scope?.querySelectorAll("[data-demo-activity-item]").forEach((item) => {
      item.dataset.unread = "false";
      const dot = item.querySelector("[data-demo-activity-dot]");
      dot?.classList.remove("bg-success-500");
      dot?.classList.add("bg-neutral-200");
    });
    const counter = scope?.querySelector("[data-demo-activity-counter]");
    if (counter) counter.textContent = "0 unread";
    return;
  }

  const bannerReset = e.target.closest("[data-demo-banner-reset]");
  if (bannerReset) {
    const scope = bannerReset.closest("[data-demo-banner-scope]");
    const banner = scope?.querySelector("[data-demo-banner]");
    const status = scope?.querySelector("[data-demo-banner-status]");
    if (banner) banner.classList.remove("hidden");
    bannerReset.classList.add("hidden");
    if (status) {
      status.textContent = "";
      status.classList.add("hidden");
    }
    requestAnimationFrame(applyFitScale);
    return;
  }

  const bannerAction = e.target.closest("[data-demo-banner-action]");
  if (bannerAction) {
    e.preventDefault();
    const scope = bannerAction.closest("[data-demo-banner-scope]");
    const status = scope?.querySelector("[data-demo-banner-status]");
    if (bannerAction.hasAttribute("data-demo-banner-close-on-action")) {
      scope?.querySelector("[data-demo-banner]")?.classList.add("hidden");
      scope?.querySelector("[data-demo-banner-reset]")?.classList.remove("hidden");
    }
    if (status) {
      status.textContent = bannerAction.dataset.demoBannerAction || "";
      status.classList.remove("hidden");
    }
    requestAnimationFrame(applyFitScale);
    return;
  }

  const bgBtn = e.target.closest("[data-demo-bg-src]");
  if (bgBtn) {
    const scope = bgBtn.closest("[data-demo-bg-scope]");
    const img = scope?.querySelector("[data-demo-bg-img]");
    if (img) {
      img.setAttribute("src", bgBtn.dataset.demoBgSrc || "");
      const isContain = bgBtn.dataset.demoBgMode === "contain";
      img.classList.toggle("object-contain", isContain);
      img.classList.toggle("object-cover", !isContain);
    }
    scope?.querySelectorAll("[data-demo-bg-src]").forEach((btn) => {
      const active = btn === bgBtn;
      btn.classList.toggle("btn-primary", active);
      btn.classList.toggle("btn-secondary", !active);
    });
    return;
  }

  const overlayVariantBtn = e.target.closest("[data-demo-overlay-variant]");
  if (overlayVariantBtn) {
    const scope = overlayVariantBtn.closest("[data-demo-overlay-scope]");
    const backdrop = scope?.querySelector("[data-demo-overlay-backdrop]");
    const variant = overlayVariantBtn.dataset.demoOverlayVariant;
    if (backdrop && variant) {
      backdrop.classList.remove("bg-overlay-default", "bg-overlay-subtle", "bg-overlay-heavy", "bg-overlay-solid", "bg-overlay-light");
      backdrop.classList.add(variant);
      backdrop.classList.remove("hidden");
    }
    scope?.querySelectorAll("[data-demo-overlay-variant]").forEach((btn) => {
      const active = btn === overlayVariantBtn;
      btn.classList.toggle("btn-primary", active);
      btn.classList.toggle("btn-secondary", !active);
    });
    const status = scope?.querySelector("[data-demo-overlay-status]");
    if (status) status.textContent = "Modal is open. Background interactions are disabled.";
    return;
  }

  const overlayOpen = e.target.closest("[data-demo-overlay-open]");
  if (overlayOpen) {
    const scope = overlayOpen.closest("[data-demo-overlay-scope]");
    scope?.querySelector("[data-demo-overlay-backdrop]")?.classList.remove("hidden");
    const status = scope?.querySelector("[data-demo-overlay-status]");
    if (status) status.textContent = "Modal is open. Background interactions are disabled.";
    return;
  }

  const overlayConfirm = e.target.closest("[data-demo-overlay-confirm]");
  if (overlayConfirm) {
    const scope = overlayConfirm.closest("[data-demo-overlay-scope]");
    scope?.querySelector("[data-demo-overlay-backdrop]")?.classList.add("hidden");
    const status = scope?.querySelector("[data-demo-overlay-status]");
    if (status) status.textContent = "Changes published. Modal closed.";
    return;
  }

  const overlayClose = e.target.closest("[data-demo-overlay-close]");
  if (overlayClose || (e.target.matches("[data-demo-overlay-backdrop]") && !e.target.closest("[data-demo-overlay-dialog]"))) {
    const scope = e.target.closest("[data-demo-overlay-scope]");
    scope?.querySelector("[data-demo-overlay-backdrop]")?.classList.add("hidden");
    const status = scope?.querySelector("[data-demo-overlay-status]");
    if (status) status.textContent = "Modal is closed. Underlying controls are interactive.";
    return;
  }

  const pwToggle = e.target.closest("[data-demo-password-toggle]");
  if (pwToggle) {
    const input = previewRootEl.querySelector(pwToggle.dataset.demoPasswordToggle);
    if (input) {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      pwToggle.textContent = show ? "Hide" : "Show";
    }
    return;
  }

  const flowNext = e.target.closest("[data-demo-flow-next]");
  if (flowNext) {
    const scope = flowNext.closest("[data-demo-flow-scope]");
    const nextStep = flowNext.dataset.demoFlowNext;
    scope?.querySelectorAll("[data-demo-flow-step]").forEach((step) => {
      step.classList.toggle("hidden", step.dataset.demoFlowStep !== nextStep);
    });
    requestAnimationFrame(applyFitScale);
    return;
  }

  const cardThemeBtn = e.target.closest("[data-demo-card-theme]");
  if (cardThemeBtn) {
    const scope = cardThemeBtn.closest("[data-demo-card-scope]");
    const card = scope?.querySelector("[data-demo-card-preview]");
    const theme = cardThemeBtn.dataset.demoCardTheme;
    if (card && theme) {
      card.classList.remove("credit-card-brand", "credit-card-dark", "credit-card-glass", "credit-card-sunset");
      card.classList.add(theme);
    }
    scope?.querySelectorAll("[data-demo-card-theme]").forEach((btn) => {
      const active = btn === cardThemeBtn;
      btn.classList.toggle("btn-primary", active);
      btn.classList.toggle("btn-secondary", !active);
    });
    return;
  }

  const setActivePie = (scope, nextIdx) => {
    if (!scope) return;
    scope.dataset.activePie = nextIdx;
    scope.querySelectorAll("[data-demo-pie-slice]").forEach((slice) => {
      const match = !nextIdx || slice.dataset.demoPieSlice === nextIdx;
      slice.classList.toggle("opacity-30", !match);
    });
    scope.querySelectorAll("[data-demo-pie-btn]").forEach((btn) => {
      const active = Boolean(nextIdx) && btn.dataset.demoPieBtn === nextIdx;
      btn.classList.toggle("border-brand-500", active);
      btn.classList.toggle("bg-brand-50", active);
      btn.classList.toggle("bg-white", !active);
    });
    const activeBtn = nextIdx ? scope.querySelector(`[data-demo-pie-btn="${nextIdx}"]`) : null;
    const nameEl = scope.querySelector("[data-demo-pie-name]");
    const pctEl = scope.querySelector("[data-demo-pie-pct]");
    const clearBtn = scope.querySelector("[data-demo-pie-clear]");
    if (nameEl) nameEl.textContent = activeBtn ? activeBtn.dataset.label : "Total";
    if (pctEl) pctEl.textContent = activeBtn ? activeBtn.dataset.pct : "100%";
    if (clearBtn) clearBtn.classList.toggle("hidden", !nextIdx);
  };

  const chartModeBtn = e.target.closest("[data-demo-chart-mode]");
  if (chartModeBtn) {
    const scope = chartModeBtn.closest("[data-demo-chart-scope]");
    const mode = chartModeBtn.dataset.demoChartMode;
    scope?.querySelectorAll("[data-demo-chart-mode]").forEach((btn) => {
      const active = btn === chartModeBtn;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("bg-neutral-50", active);
      btn.classList.toggle("text-neutral-900", active);
    });
    scope?.querySelectorAll("[data-demo-chart-view]").forEach((view) => {
      view.classList.toggle("hidden", view.dataset.demoChartView !== mode);
    });
    return;
  }

  const chartSeriesBtn = e.target.closest("[data-demo-chart-series]");
  if (chartSeriesBtn) {
    const scope = chartSeriesBtn.closest("[data-demo-chart-scope]");
    const series = chartSeriesBtn.dataset.demoChartSeries;
    const nextPressed = chartSeriesBtn.getAttribute("aria-pressed") !== "true";
    chartSeriesBtn.setAttribute("aria-pressed", nextPressed ? "true" : "false");
    chartSeriesBtn.classList.toggle("opacity-50", !nextPressed);
    scope?.querySelectorAll(`[data-demo-chart-view="bar"] [data-demo-series-el="${series}"]`).forEach((el) => {
      el.classList.toggle("hidden", !nextPressed);
    });
    scope?.querySelectorAll('[data-demo-chart-view="bar"] .w-7').forEach((stack) => {
      const topVisible = [...stack.children].find((el) => !el.classList.contains("hidden"));
      [...stack.children].forEach((el) => el.classList.toggle("rounded-t-sm", el === topVisible));
    });
    scope?.querySelectorAll(`[data-demo-chart-view="line"] [data-demo-series-el="${series}"]`).forEach((el) => {
      el.classList.toggle("opacity-0", !nextPressed);
    });
    const currentPoint =
      scope?.querySelector('[data-demo-chart-point][aria-current="true"]') ??
      scope?.querySelector("[data-demo-chart-point]:last-child");
    updateChartTooltip(scope, currentPoint);
    return;
  }

  const chartPoint = e.target.closest("[data-demo-chart-point]");
  if (chartPoint) {
    updateChartTooltip(chartPoint.closest("[data-demo-chart-scope]"), chartPoint);
    return;
  }

  const gaugePresetBtn = e.target.closest("[data-demo-gauge-preset]");
  if (gaugePresetBtn) {
    const scope = gaugePresetBtn.closest("[data-demo-gauge-scope]");
    const values = (gaugePresetBtn.dataset.demoGaugePreset || "").split(",").map(Number);
    values.forEach((val, idx) => {
      const seriesIdx = String(idx + 1);
      const rangeEl = scope?.querySelector(`[data-demo-gauge-range="${seriesIdx}"]`);
      const ringEl = scope?.querySelector(`[data-demo-gauge-ring="${seriesIdx}"]`);
      const labelEl = scope?.querySelector(`[data-demo-gauge-val="${seriesIdx}"]`);
      if (rangeEl) rangeEl.value = String(val);
      if (ringEl) ringEl.setAttribute("stroke-dasharray", `${val} 100`);
      if (labelEl) labelEl.textContent = `${val}%`;
    });
    const avg = values.length
      ? Math.round((values.reduce((sum, v) => sum + v, 0) / (values.length * 100)) * 1485)
      : 1000;
    const formatted = avg.toLocaleString("en-US");
    const totalEl = scope?.querySelector("[data-demo-gauge-total]");
    const svgEl = scope?.querySelector("[data-demo-gauge-svg]");
    if (totalEl) totalEl.textContent = formatted;
    if (svgEl) svgEl.setAttribute("aria-label", `Activity gauge showing ${formatted} active users`);
    return;
  }

  const pieClearBtn = e.target.closest("[data-demo-pie-clear]");
  if (pieClearBtn) {
    setActivePie(pieClearBtn.closest("[data-demo-pie-scope]"), "");
    return;
  }

  const pieTrigger = e.target.closest("[data-demo-pie-btn], [data-demo-pie-slice]");
  if (pieTrigger) {
    const scope = pieTrigger.closest("[data-demo-pie-scope]");
    const idx = pieTrigger.dataset.demoPieBtn ?? pieTrigger.dataset.demoPieSlice;
    const nextIdx = scope?.dataset.activePie === idx ? "" : idx;
    setActivePie(scope, nextIdx);
    return;
  }

  const link = e.target.closest('a[href^="#"]:not([href^="#/"])');
  if (!link) return;
  const href = link.getAttribute("href");
  if (!href || href === "#") return;
  e.preventDefault();
  const target = previewRootEl.querySelector(href);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

const resizeObserver = new ResizeObserver(() => {
  if (
    previewViewportEl.clientWidth !== lastViewportWidth ||
    previewRootEl.scrollHeight !== lastRootHeight
  ) {
    scheduleFitScale();
  }
});
resizeObserver.observe(previewViewportEl);
resizeObserver.observe(previewRootEl);

previewRootEl.addEventListener("input", (e) => {
  const cardInput = e.target.closest("[data-demo-card-input]");
  if (cardInput) {
    const scope = cardInput.closest("[data-demo-card-scope]");
    const key = cardInput.dataset.demoCardInput;
    const out = scope?.querySelector(`[data-demo-card-out="${key}"]`);
    if (out) {
      out.textContent = cardInput.value || (key === "holder" ? "OLIVIA RHYE" : key === "exp" ? "06/28" : "1234 1234 1234 1234");
    }
    return;
  }

  const pwInput = e.target.closest("[data-demo-pw-input]");
  if (pwInput) {
    const scope = pwInput.closest("[data-demo-auth-form]");
    const val = pwInput.value;
    const lenRule = scope?.querySelector('[data-demo-pw-rule="length"]');
    const specRule = scope?.querySelector('[data-demo-pw-rule="special"]');
    const hasLen = val.length >= 8;
    const hasSpec = /[^A-Za-z0-9]/.test(val);
    if (lenRule) {
      lenRule.classList.toggle("text-brand-700", hasLen);
      lenRule.classList.toggle("font-medium", hasLen);
      lenRule.classList.toggle("text-neutral-500", !hasLen);
    }
    if (specRule) {
      specRule.classList.toggle("text-brand-700", hasSpec);
      specRule.classList.toggle("font-medium", hasSpec);
      specRule.classList.toggle("text-neutral-500", !hasSpec);
    }
    return;
  }

  const videoScrub = e.target.closest("[data-demo-video-scrub]");
  if (videoScrub) {
    const player = videoScrub.closest("[data-demo-video]");
    const video = player?.querySelector("[data-demo-video-el]");
    const pct = Number(videoScrub.value);
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = (pct / 100) * video.duration;
    }
    return;
  }

  const dualRange = e.target.closest("[data-demo-slider] .slider-native");
  if (dualRange) {
    const scope = dualRange.closest("[data-demo-slider]");
    const minEl = scope.querySelector("[data-demo-slider-min]");
    const maxEl = scope.querySelector("[data-demo-slider-max]");
    let minVal = Number(minEl.value);
    let maxVal = Number(maxEl.value);
    if (minVal > maxVal) {
      if (dualRange === minEl) minVal = maxVal;
      else maxVal = minVal;
      minEl.value = String(minVal);
      maxEl.value = String(maxVal);
    }
    const fill = scope.querySelector("[data-demo-slider-fill]");
    if (fill) {
      fill.style.left = `${minVal}%`;
      fill.style.width = `${maxVal - minVal}%`;
    }
    const minLbl = scope.querySelector("[data-demo-slider-min-label]");
    const maxLbl = scope.querySelector("[data-demo-slider-max-label]");
    if (minLbl) {
      minLbl.textContent = `${minVal}%`;
      minLbl.style.left = `${minVal}%`;
    }
    if (maxLbl) {
      maxLbl.textContent = `${maxVal}%`;
      maxLbl.style.left = `${maxVal}%`;
    }
    const summary = scope.querySelector("[data-demo-slider-summary]");
    if (summary) summary.textContent = `${minVal}% – ${maxVal}%`;
    return;
  }

  const selSearch = e.target.closest("[data-demo-select-search]");
  if (selSearch) {
    const wrapper = selSearch.closest("[data-demo-select]");
    const panel = wrapper?.querySelector("[data-demo-select-panel]");
    if (panel) panel.classList.remove("hidden");
    const q = selSearch.value.trim().toLowerCase();
    wrapper?.querySelectorAll("[data-demo-select-option]").forEach((opt) => {
      const text = (opt.dataset.demoName || "").toLowerCase();
      opt.classList.toggle("hidden", Boolean(q) && !text.includes(q));
    });
    requestAnimationFrame(applyFitScale);
    return;
  }

  const range = e.target.closest("[data-demo-progress-range]");
  if (range) {
    const val = Number(range.value);
    const scope = range.closest("[data-demo-progress-scope]");
    scope?.querySelectorAll("[data-demo-progress-fill]").forEach((el) => {
      el.style.width = `${val}%`;
    });
    scope?.querySelectorAll("[data-demo-progress-label]").forEach((el) => {
      el.textContent = `${val}%`;
    });
    scope?.querySelectorAll("[data-demo-circle-fill]").forEach((el) => {
      const len = Number(el.dataset.arcLength || 0);
      el.style.strokeDashoffset = String(len * (1 - val / 100));
    });
    return;
  }

  const gaugeRange = e.target.closest("[data-demo-gauge-range]");
  if (gaugeRange) {
    const scope = gaugeRange.closest("[data-demo-gauge-scope]");
    const idx = gaugeRange.dataset.demoGaugeRange;
    const val = Number(gaugeRange.value);
    const ring = scope?.querySelector(`[data-demo-gauge-ring="${idx}"]`);
    if (ring) ring.setAttribute("stroke-dasharray", `${val} 100`);
    const label = scope?.querySelector(`[data-demo-gauge-val="${idx}"]`);
    if (label) label.textContent = `${val}%`;
    const ranges = [...(scope?.querySelectorAll("[data-demo-gauge-range]") ?? [])];
    const avg = ranges.length
      ? Math.round((ranges.reduce((sum, r) => sum + Number(r.value), 0) / (ranges.length * 100)) * 1485)
      : 1000;
    const formatted = avg.toLocaleString("en-US");
    const totalEl = scope?.querySelector("[data-demo-gauge-total]");
    const svgEl = scope?.querySelector("[data-demo-gauge-svg]");
    if (totalEl) totalEl.textContent = formatted;
    if (svgEl) svgEl.setAttribute("aria-label", `Activity gauge showing ${formatted} active users`);
    return;
  }

  const otp = e.target.closest("[data-demo-otp] .otp-box");
  if (!otp) return;
  if (otp.value.length >= 1) {
    const boxes = [...otp.closest("[data-demo-otp]").querySelectorAll(".otp-box")];
    const idx = boxes.indexOf(otp);
    if (idx >= 0 && idx < boxes.length - 1) boxes[idx + 1].focus();
  }
});

const updateChartTooltip = (scope, point) => {
  if (!scope || !point) return;
  const activeSeries = new Set(
    [...scope.querySelectorAll('[data-demo-chart-series][aria-pressed="true"]')].map(
      (btn) => btn.dataset.demoChartSeries
    )
  );
  const dateEl = scope.querySelector("[data-demo-chart-tip-date]");
  const tipEl = scope.querySelector("[data-demo-chart-tooltip]");
  if (dateEl) dateEl.textContent = point.dataset.month || "";
  ["1", "2", "3"].forEach((s) => {
    const row = scope.querySelector(`[data-demo-chart-tip-row="${s}"]`);
    const valEl = scope.querySelector(`[data-demo-chart-tip-s${s}]`);
    const isVisible = activeSeries.has(s);
    if (row) row.classList.toggle("hidden", !isVisible);
    if (valEl) valEl.textContent = Number(point.dataset[`s${s}`] || 0).toLocaleString("en-US");
  });
  if (tipEl) {
    tipEl.classList.toggle("hidden", activeSeries.size === 0);
    const idx = Number(point.dataset.index ?? 11);
    const pct = Math.min(92, Math.max(8, ((idx + 0.5) / 12) * 100));
    tipEl.style.left = `${pct}%`;
  }
  scope.querySelectorAll("[data-demo-chart-point]").forEach((btn) => {
    const isCurrent = btn === point;
    btn.setAttribute("aria-current", isCurrent ? "true" : "false");
    const crosshair = btn.querySelector("[data-demo-chart-crosshair]");
    if (crosshair) {
      crosshair.classList.toggle("opacity-100", isCurrent);
      crosshair.classList.toggle("opacity-0", !isCurrent);
    }
  });
};

const syncChartPointHover = (e) => {
  const chartPoint = e.target.closest("[data-demo-chart-point]");
  if (chartPoint) updateChartTooltip(chartPoint.closest("[data-demo-chart-scope]"), chartPoint);
};

previewRootEl.addEventListener("mouseover", syncChartPointHover);
previewRootEl.addEventListener("focusin", syncChartPointHover);

previewRootEl.addEventListener("keydown", (e) => {
  const pieSlice = e.target.closest("[data-demo-pie-slice]");
  if (pieSlice && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    pieSlice.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    return;
  }
  const otp = e.target.closest("[data-demo-otp] .otp-box");
  if (!otp || e.key !== "Backspace" || otp.value) return;
  const boxes = [...otp.closest("[data-demo-otp]").querySelectorAll(".otp-box")];
  const idx = boxes.indexOf(otp);
  if (idx > 0) boxes[idx - 1].focus();
});

previewRootEl.addEventListener("submit", (e) => {
  const calForm = e.target.closest("[data-demo-calendar-form]");
  if (calForm) {
    e.preventDefault();
    const scope = calForm.closest("[data-demo-calendar-scope]");
    const input = calForm.querySelector("[data-demo-calendar-input]");
    const text = input?.value.trim();
    if (!scope || !text) return;
    scope.querySelectorAll("[data-demo-calendar-events]").forEach((list) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "px-2 py-1 rounded bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-1 text-xs text-left cursor-pointer";
      item.setAttribute("data-demo-calendar-event", "");
      item.dataset.eventTitle = text;
      item.dataset.eventTime = "Friday, Jan 8, 2027 · 3:00 PM – 4:00 PM";
      item.dataset.eventGuests = "3 guests · 3 yes";
      item.dataset.eventNotes = `Custom event added to Friday, Jan 8: ${text}.`;
      const titleSpan = document.createElement("span");
      titleSpan.className = "font-semibold text-emerald-700 truncate";
      titleSpan.textContent = text;
      const timeSpan = document.createElement("span");
      timeSpan.className = "text-emerald-600 shrink-0";
      timeSpan.textContent = "3:00 PM";
      item.append(titleSpan, timeSpan);
      list.append(item);
    });
    input.value = "";
    requestAnimationFrame(applyFitScale);
    return;
  }

  const activityForm = e.target.closest("[data-demo-activity-form]");
  if (activityForm) {
    e.preventDefault();
    const scope = activityForm.closest("[data-demo-activity-scope]");
    const list = scope?.querySelector("[data-demo-activity-list]");
    const input = activityForm.querySelector("[data-demo-activity-input]");
    const text = input?.value.trim();
    if (!list || !text) return;

    const li = document.createElement("li");
    li.className = "flex items-stretch gap-3";
    li.setAttribute("data-demo-activity-item", "");
    li.dataset.unread = "true";
    li.innerHTML = `
      <div class="flex flex-col items-center gap-1.5 pb-1.5">
        <div class="avatar avatar-md shrink-0">
          <img src="/assets/avatars-users/Image.jpg" alt="Olivia Rhye" class="avatar-img" />
          <span class="avatar-status avatar-status-md avatar-status-online" aria-label="Online"></span>
        </div>
        <div class="w-0.5 flex-1 bg-neutral-200 rounded-full" aria-hidden="true"></div>
      </div>
      <div class="flex-1 pb-8 flex flex-col gap-3">
        <div class="flex flex-col">
          <div class="flex items-center gap-2">
            <span class="text-sm font-medium text-neutral-700 leading-5">Olivia Rhye</span>
            <time class="text-xs font-normal text-neutral-600 leading-4">Just now</time>
          </div>
          <p class="text-sm font-normal text-neutral-600 leading-5">Commented in <a href="#project-redesign" class="font-medium text-brand-700 hover:underline">Marketing site redesign</a></p>
        </div>
        <div class="px-3 py-2.5 bg-white rounded-tr-lg rounded-bl-lg rounded-br-lg border border-neutral-200 text-sm font-normal text-neutral-700 leading-5" data-demo-activity-comment-body></div>
      </div>
      <button type="button" class="size-5 inline-flex items-center justify-center rounded-full hover:bg-neutral-100 shrink-0 mt-0.5" data-demo-activity-toggle aria-label="Toggle unread status">
        <span class="size-2 rounded-full bg-success-500" data-demo-activity-dot></span>
      </button>
    `;
    li.querySelector("[data-demo-activity-comment-body]").textContent = `“${text}”`;
    list.prepend(li);
    input.value = "";
    const count = scope?.querySelectorAll('[data-demo-activity-item][data-unread="true"]').length ?? 0;
    const counter = scope?.querySelector("[data-demo-activity-counter]");
    if (counter) counter.textContent = `${count} unread`;
    requestAnimationFrame(applyFitScale);
    return;
  }

  const authForm = e.target.closest("[data-demo-auth-form]");
  if (authForm) {
    e.preventDefault();
    const status = authForm.querySelector("[data-demo-auth-status]");
    const query = authForm.querySelector('input[type="email"], input[type="search"]')?.value.trim();
    const prefix = authForm.dataset.demoAuthForm || "Submitted";
    if (status) {
      status.textContent = query ? `${prefix}: ${query}` : prefix;
      status.classList.remove("hidden");
    }
    requestAnimationFrame(applyFitScale);
    return;
  }

  const bannerForm = e.target.closest("[data-demo-banner-form]");
  if (!bannerForm) return;
  e.preventDefault();
  const scope = bannerForm.closest("[data-demo-banner-scope]");
  const input = bannerForm.querySelector('input[type="email"]');
  const status = scope?.querySelector("[data-demo-banner-status]");
  if (status && input) {
    status.textContent = `Subscribed: ${input.value.trim()}`;
    status.classList.remove("hidden");
    input.value = "";
  }
  requestAnimationFrame(applyFitScale);
});

window.addEventListener("hashchange", loadRoute);
loadRoute();

// Code snippets: Invoker Commands copy-to-clipboard + interactive demo controls
const copyTimers = new WeakMap();
let lastCopyAnnouncement = "";

function reportCopyStatus(button, ok) {
  const tip = button.nextElementSibling;
  if (!tip) return;
  clearTimeout(copyTimers.get(button));
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");
  let message = ok ? "Copied" : "Copy failed";
  if (message === lastCopyAnnouncement) message += "\u00A0";
  lastCopyAnnouncement = message;
  tip.textContent = "";
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");
  requestAnimationFrame(() => {
    tip.textContent = message;
  });
  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute("data-copied");
      button.removeAttribute("data-failed");
      tip.textContent = "";
    }, 2000)
  );
}

function legacyCopyText(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

async function copyElementText(button, target) {
  if (!button || !target) return;
  const text = target.matches("input, textarea") ? target.value : target.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    reportCopyStatus(button, true);
  } catch {
    if (legacyCopyText(text)) {
      reportCopyStatus(button, true);
    } else {
      reportCopyStatus(button, false);
    }
  }
}

document.addEventListener(
  "command",
  (event) => {
    if (event.command === "--copy") {
      copyElementText(event.source, event.target);
    }
  },
  true
);

if (!("CommandEvent" in window)) {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    const button = event.target.closest('button[command="--copy"]');
    if (!button) return;
    const target = document.getElementById(button.getAttribute("commandfor"));
    if (target) copyElementText(button, target);
  });
}

const CODE_SNIPPET_DEMOS = {
  mongoose: {
    lines: 11,
    html: `<span class="text-green-700">// Mongoose schema</span>
<span class="text-pink-700">import</span> <span class="text-blue-700">mongoose</span>, { <span class="text-blue-700">Schema</span> } <span class="text-pink-700">from</span> 'untitled'

<span class="text-pink-700">export const</span> <span class="text-blue-700">collection</span> = 'Design'

<span class="text-pink-700">const</span> <span class="text-blue-700">schema</span> = <span class="text-pink-700">new</span> Schema({
  <span class="text-blue-700">name</span>: { <span class="text-blue-700">type</span>: String, <span class="text-blue-700">required</span>: true },
  <span class="text-blue-700">description</span>: { <span class="text-blue-700">type</span>: String }
}, { <span class="text-blue-700">timestamps</span>: true })

<span class="text-pink-700">export default</span> untitled.model(<span class="text-blue-700">collection</span>, <span class="text-blue-700">schema</span>, <span class="text-blue-700">collection</span>)`,
  },
  tailwind: {
    lines: 8,
    html: `<span class="text-green-700">/* Tailwind v4 theme tokens */</span>
<span class="text-pink-700">@import</span> "tailwindcss";

<span class="text-pink-700">@theme</span> {
  <span class="text-blue-700">--font-mono</span>: "Roboto Mono", ui-monospace, monospace;
  <span class="text-blue-700">--color-brand-600</span>: #7f56d9;
  <span class="text-blue-700">--radius-xl</span>: 0.75rem;
}`,
  },
  html: {
    lines: 7,
    html: `<span class="text-green-700">&lt;!-- Invoker Commands copy button --&gt;</span>
<span class="text-pink-700">&lt;button</span> <span class="text-blue-700">type</span>="button" <span class="text-blue-700">command</span>="--copy" <span class="text-blue-700">commandfor</span>="snippet"<span class="text-pink-700">&gt;</span>
  Copy code
<span class="text-pink-700">&lt;/button&gt;</span>
<span class="text-pink-700">&lt;span</span> <span class="text-blue-700">role</span>="status"<span class="text-pink-700">&gt;&lt;/span&gt;</span>
<span class="text-pink-700">&lt;pre&gt;&lt;code</span> <span class="text-blue-700">id</span>="snippet"<span class="text-pink-700">&gt;</span>...<span class="text-pink-700">&lt;/code&gt;&lt;/pre&gt;</span>`,
  },
};

previewRootEl.addEventListener("click", (e) => {
  const expandBtn = e.target.closest("[data-demo-code-expand]");
  if (expandBtn) {
    const card = expandBtn.closest("[data-demo-code-card]");
    if (!card) return;
    const isExpanded = expandBtn.getAttribute("aria-expanded") === "true";
    const nextExpanded = !isExpanded;
    expandBtn.setAttribute("aria-expanded", String(nextExpanded));
    expandBtn.setAttribute("aria-label", nextExpanded ? "Collapse code snippet" : "Expand code snippet");
    card.classList.toggle("max-w-[720px]", !nextExpanded);
    card.classList.toggle("max-w-full", nextExpanded);
    expandBtn.querySelector('[data-expand-icon="expand"]')?.classList.toggle("hidden", nextExpanded);
    expandBtn.querySelector('[data-expand-icon="collapse"]')?.classList.toggle("hidden", !nextExpanded);
    requestAnimationFrame(applyFitScale);
    return;
  }

  const tabBtn = e.target.closest("[data-demo-code-tab]");
  if (tabBtn) {
    const scope = tabBtn.closest("[data-demo-code-scope]");
    const snippet = CODE_SNIPPET_DEMOS[tabBtn.dataset.demoCodeTab];
    if (!scope || !snippet) return;
    scope.querySelectorAll("[data-demo-code-tab]").forEach((btn) => {
      const active = btn === tabBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const codeEl = scope.querySelector("[data-demo-code-body]");
    const gutterEl = scope.querySelector("[data-demo-code-gutter]");
    if (codeEl) codeEl.innerHTML = snippet.html;
    if (gutterEl) {
      gutterEl.innerHTML = Array.from({ length: snippet.lines }, (_, i) => i + 1).join("<br />");
    }
    requestAnimationFrame(applyFitScale);
    return;
  }

  const linesBtn = e.target.closest("[data-demo-code-lines]");
  if (linesBtn) {
    const scope = linesBtn.closest("[data-demo-code-scope]");
    const gutter = scope?.querySelector("[data-demo-code-gutter]");
    if (!gutter) return;
    const isPressed = linesBtn.getAttribute("aria-pressed") === "true";
    const nextPressed = !isPressed;
    linesBtn.setAttribute("aria-pressed", String(nextPressed));
    linesBtn.textContent = nextPressed ? "Hide line numbers" : "Show line numbers";
    gutter.classList.toggle("hidden", !nextPressed);
  }
});

// Command menus interactive demo & dialog fallbacks
function getVisibleCommandItems(widget) {
  return [...widget.querySelectorAll("[data-demo-cmd-item]")].filter((el) => !el.hidden);
}

function setActiveCommandItem(widget, targetItem) {
  const items = widget.querySelectorAll("[data-demo-cmd-item]");
  items.forEach((item) => {
    const active = item === targetItem;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-selected", String(active));
  });

  if (!targetItem) return;
  const root = widget.closest("[data-demo-cmd-root]");
  const title = targetItem.dataset.cmdTitle || "";
  const sub = targetItem.dataset.cmdSub || "";
  const desc = targetItem.dataset.cmdDesc || "";
  const img = targetItem.dataset.cmdImg || "";
  const cta = targetItem.dataset.cmdCta || "Run command";

  const previewTitle = widget.querySelector("[data-demo-cmd-preview-title]");
  const previewSub = widget.querySelector("[data-demo-cmd-preview-sub]");
  const previewDesc = widget.querySelector("[data-demo-cmd-preview-desc]");
  const previewImg = widget.querySelector("[data-demo-cmd-preview-img]");
  const previewCta = widget.querySelector("[data-demo-cmd-execute]");

  if (previewTitle) previewTitle.textContent = title;
  if (previewSub) previewSub.textContent = sub;
  if (previewDesc) previewDesc.textContent = desc;
  if (previewCta) previewCta.textContent = cta;
  if (previewImg) {
    if (img) {
      previewImg.src = img;
      previewImg.classList.remove("hidden");
    } else {
      previewImg.classList.add("hidden");
    }
  }

  const statusEl = root?.querySelector("[data-demo-cmd-status]");
  if (statusEl && title) {
    statusEl.innerHTML = `Selected: <span class="font-medium text-neutral-900">${title}</span>`;
  }
}

function filterCommandWidget(widget) {
  const input = widget.querySelector("[data-demo-cmd-input]");
  const query = (input?.value || "").trim().toLowerCase();
  const root = widget.closest("[data-demo-cmd-root]");
  const activeCat = root?.querySelector("[data-demo-cmd-filter].is-active")?.dataset.demoCmdFilter || "all";

  let visibleCount = 0;
  let firstVisible = null;
  widget.querySelectorAll("[data-demo-cmd-item]").forEach((item) => {
    const matchesCat = activeCat === "all" || !item.dataset.cmdCat || item.dataset.cmdCat === activeCat;
    const text = `${item.dataset.cmdTitle || ""} ${item.dataset.cmdSub || ""} ${item.textContent || ""}`.toLowerCase();
    const matchesQuery = !query || text.includes(query);
    const show = matchesCat && matchesQuery;
    item.hidden = !show;
    if (show) {
      visibleCount += 1;
      if (!firstVisible) firstVisible = item;
    }
  });

  const emptyEl = widget.querySelector("[data-demo-cmd-empty]");
  if (emptyEl) {
    emptyEl.classList.toggle("hidden", visibleCount > 0);
    emptyEl.classList.toggle("flex", visibleCount === 0);
  }
  setActiveCommandItem(widget, firstVisible);
}

previewRootEl.addEventListener("input", (e) => {
  const input = e.target.closest("[data-demo-cmd-input]");
  const widget = input?.closest("[data-demo-cmd-widget]");
  if (widget) filterCommandWidget(widget);
});

previewRootEl.addEventListener("keydown", (e) => {
  const widget = e.target.closest("[data-demo-cmd-widget]");
  if (!widget) return;

  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    const items = getVisibleCommandItems(widget);
    if (!items.length) return;
    e.preventDefault();
    const activeIndex = items.findIndex((item) => item.classList.contains("is-active"));
    const delta = e.key === "ArrowDown" ? 1 : -1;
    const nextIndex = activeIndex < 0 ? 0 : (activeIndex + delta + items.length) % items.length;
    setActiveCommandItem(widget, items[nextIndex]);
    items[nextIndex].scrollIntoView({ block: "nearest" });
  } else if (e.key === "Enter" && e.target.matches("[data-demo-cmd-input]")) {
    const activeItem = widget.querySelector("[data-demo-cmd-item].is-active:not([hidden])");
    if (activeItem) {
      e.preventDefault();
      activeItem.click();
    }
  }
});

previewRootEl.addEventListener("click", (e) => {
  const filterBtn = e.target.closest("[data-demo-cmd-filter]");
  if (filterBtn) {
    const root = filterBtn.closest("[data-demo-cmd-root]");
    root?.querySelectorAll("[data-demo-cmd-filter]").forEach((btn) => {
      const active = btn === filterBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const widget = root?.querySelector("[data-demo-cmd-widget]");
    if (widget) filterCommandWidget(widget);
    return;
  }

  const clearBtn = e.target.closest("[data-demo-cmd-clear]");
  if (clearBtn) {
    const widget = clearBtn.closest("[data-demo-cmd-widget]");
    const input = widget?.querySelector("[data-demo-cmd-input]");
    if (input) {
      input.value = "";
      input.focus();
    }
    const allFilter = widget?.closest("[data-demo-cmd-root]")?.querySelector('[data-demo-cmd-filter="all"]');
    if (allFilter) {
      allFilter.click();
    } else if (widget) {
      filterCommandWidget(widget);
    }
    return;
  }

  const itemBtn = e.target.closest("[data-demo-cmd-item]");
  if (itemBtn) {
    const widget = itemBtn.closest("[data-demo-cmd-widget]");
    if (!widget) return;
    setActiveCommandItem(widget, itemBtn);
    const dialog = widget.closest("dialog");
    if (dialog?.open) {
      const statusEl = previewRootEl.querySelector("[data-demo-cmd-status]");
      if (statusEl) {
        statusEl.innerHTML = `Executed: <span class="font-medium text-neutral-900">${itemBtn.dataset.cmdTitle || "Command"}</span>`;
      }
      dialog.close();
    }
    return;
  }

  const executeBtn = e.target.closest("[data-demo-cmd-execute]");
  if (executeBtn) {
    const widget = executeBtn.closest("[data-demo-cmd-widget]");
    const activeItem = widget?.querySelector("[data-demo-cmd-item].is-active");
    const statusEl = widget?.closest("[data-demo-cmd-root]")?.querySelector("[data-demo-cmd-status]");
    if (statusEl && activeItem) {
      statusEl.innerHTML = `Action triggered: <span class="font-medium text-neutral-900">${executeBtn.textContent.trim()} — ${activeItem.dataset.cmdTitle || ""}</span>`;
    }
    return;
  }

  const dpAction = e.target.closest(
    "[data-demo-dp-prev], [data-demo-dp-next], [data-demo-dp-day], [data-demo-dp-preset], [data-demo-dp-today], [data-demo-dp-apply], [data-demo-dp-cancel], [data-demo-dp-reset]"
  );
  if (dpAction) {
    handleDemoDatePickerAction(dpAction);
    return;
  }

  const dividerBtn = e.target.closest(
    "[data-demo-divider-filter], [data-demo-divider-prev], [data-demo-divider-next], [data-demo-divider-add], [data-demo-divider-reset]"
  );
  if (dividerBtn) {
    const app = dividerBtn.closest("[data-demo-divider-app]");
    if (app) {
      const list = app.querySelector("[data-demo-divider-list]");
      const periodEl = app.querySelector("[data-demo-divider-period]");
      const statusEl = app.querySelector("[data-demo-divider-status]");
      const filterBtns = Array.from(app.querySelectorAll("[data-demo-divider-filter]"));
      let currentPage = app.dataset.dividerPage === "2" ? 2 : 1;
      let currentFilter =
        filterBtns.find((b) => b.getAttribute("aria-pressed") === "true")?.dataset.demoDividerFilter || "all";

      if (dividerBtn.hasAttribute("data-demo-divider-filter")) {
        currentFilter = dividerBtn.dataset.demoDividerFilter || "all";
      } else if (dividerBtn.hasAttribute("data-demo-divider-prev")) {
        currentPage = 1;
      } else if (dividerBtn.hasAttribute("data-demo-divider-next")) {
        currentPage = 2;
      } else if (dividerBtn.hasAttribute("data-demo-divider-add") && list) {
        const addedCount = list.querySelectorAll('[data-demo-divider-added="true"]').length + 1;
        const li = document.createElement("li");
        li.className = "flex items-center justify-between gap-4 px-4 py-3 rounded-lg border border-neutral-200 bg-white";
        li.dataset.status = "active";
        li.dataset.page = String(currentPage);
        li.dataset.demoDividerAdded = "true";
        li.innerHTML =
          `<div class="flex flex-col gap-0.5">` +
          `<span class="text-sm font-semibold text-neutral-900">New notification #${addedCount}</span>` +
          `<span class="text-xs text-neutral-500">Added via divider action · Just now</span>` +
          `</div>` +
          `<span class="badge badge-pill badge-sm badge-success">Active</span>`;
        list.appendChild(li);
        if (currentFilter === "inactive") currentFilter = "all";
      } else if (dividerBtn.hasAttribute("data-demo-divider-reset") && list) {
        list.querySelectorAll('[data-demo-divider-added="true"]').forEach((el) => el.remove());
        currentFilter = "all";
        currentPage = 1;
      }

      app.dataset.dividerPage = String(currentPage);
      filterBtns.forEach((b) => {
        b.setAttribute("aria-pressed", b.dataset.demoDividerFilter === currentFilter ? "true" : "false");
      });

      let visibleCount = 0;
      list?.querySelectorAll("li").forEach((item) => {
        const matchesPage = Number(item.dataset.page || "1") === currentPage;
        const matchesFilter = currentFilter === "all" || item.dataset.status === currentFilter;
        const show = matchesPage && matchesFilter;
        item.classList.toggle("hidden", !show);
        if (show) visibleCount += 1;
      });

      const periodLabel = currentPage === 1 ? "Today" : "Yesterday";
      if (periodEl) periodEl.textContent = periodLabel;
      const filterLabel =
        currentFilter === "all" ? "View all" : currentFilter === "active" ? "Active" : "Inactive";
      if (statusEl) {
        statusEl.textContent = `Showing ${visibleCount} item${visibleCount === 1 ? "" : "s"} (${periodLabel} · Page ${currentPage} of 2 · Filter: ${filterLabel})`;
      }
      requestAnimationFrame(applyFitScale);
    }
    return;
  }

  // Fallback for Invoker Commands (show-modal / close) where native commandForElement is unavailable
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    const invoker = e.target.closest("button[commandfor][command]");
    if (invoker) {
      const target = document.getElementById(invoker.getAttribute("commandfor"));
      const cmd = invoker.getAttribute("command");
      if (target instanceof HTMLDialogElement) {
        if (cmd === "show-modal" && !target.open) target.showModal();
        else if (cmd === "close" && target.open) target.close();
      }
    }
  }
});

// Fallback for <dialog closedby="any"> light-dismiss where unsupported
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const isOutsideDialog = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutsideDialog = null;
  document.addEventListener("pointerdown", (e) => {
    const dialog = e.target.closest('dialog[closedby="any"]');
    pressedOutsideDialog = dialog && dialog.open && isOutsideDialog(e, dialog) ? dialog : null;
  });
  document.addEventListener("pointerup", (e) => {
    if (pressedOutsideDialog && pressedOutsideDialog.open && isOutsideDialog(e, pressedOutsideDialog)) {
      pressedOutsideDialog.close();
    }
    pressedOutsideDialog = null;
  });
}

// Global ⌘K / Ctrl+K shortcut when Command menus demo dialog is loaded
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    const dialog = document.getElementById("demo-command-dialog");
    if (dialog instanceof HTMLDialogElement) {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else dialog.showModal();
    }
  }
});

const DP_MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DP_SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DP_DAY_NAMES = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const DP_PRESET_LABELS = {
  today: "Today",
  yesterday: "Yesterday",
  "this-week": "This week",
  "last-week": "Last week",
  "this-month": "This month",
  "last-month": "Last month",
  "this-year": "This year",
  "last-year": "Last year",
  "all-time": "All time",
};

function formatIsoDate(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return `${DP_SHORT_MONTHS[m - 1]} ${d}, ${y}`;
}

function toIsoDate(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function renderDemoDatePicker(scope) {
  const mode = scope.dataset.mode || "range";
  const baseYear = Number(scope.dataset.year || "2027");
  const baseMonth = Number(scope.dataset.month || "0");
  const start = scope.dataset.start || "";
  const end = mode === "range" ? (scope.dataset.end || start) : "";
  const activePreset = scope.dataset.preset || "";

  scope.querySelectorAll("[data-demo-dp-preset]").forEach((btn) => {
    const isSel = btn.dataset.demoDpPreset === activePreset;
    btn.classList.toggle("bg-neutral-50", isSel);
    btn.classList.toggle("font-semibold", isSel);
    btn.classList.toggle("text-neutral-900", isSel);
    btn.classList.toggle("font-medium", !isSel);
    btn.classList.toggle("text-neutral-700", !isSel);
  });

  const startInput = scope.querySelector('[data-demo-dp-input="start"]');
  const endInput = scope.querySelector('[data-demo-dp-input="end"]');
  if (startInput) startInput.value = formatIsoDate(start);
  if (endInput) endInput.value = formatIsoDate(end);

  const grids = scope.querySelectorAll("[data-demo-dp-grid]");
  grids.forEach((grid) => {
    const offset = Number(grid.dataset.demoDpGrid || "0");
    const viewDate = new Date(baseYear, baseMonth + offset, 1);
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    const labelEl = scope.querySelector(`[data-demo-dp-month-label="${offset}"]`);
    if (labelEl) labelEl.textContent = `${DP_MONTH_NAMES[month]} ${year}`;

    const firstWeekday = (viewDate.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();
    const totalCells = 42;

    let html = DP_DAY_NAMES.map(
      (d) => `<span class="size-10 inline-flex items-center justify-center text-sm font-medium text-neutral-700">${d}</span>`
    ).join("");

    for (let i = 0; i < totalCells; i++) {
      const cellCol = i % 7;
      if (i < firstWeekday) {
        const dayNum = prevMonthDays - firstWeekday + i + 1;
        html += `<span class="size-10 inline-flex items-center justify-center text-sm text-neutral-400">${dayNum}</span>`;
      } else if (i >= firstWeekday + daysInMonth) {
        const dayNum = i - (firstWeekday + daysInMonth) + 1;
        html += `<span class="size-10 inline-flex items-center justify-center text-sm text-neutral-400">${dayNum}</span>`;
      } else {
        const dayNum = i - firstWeekday + 1;
        const iso = toIsoDate(year, month, dayNum);
        const isStart = start && iso === start;
        const isEnd = mode === "range" && end && iso === end;
        const inRange = mode === "range" && start && end && iso > start && iso < end;
        const isToday = iso === "2027-01-30";

        let btnClass = "size-10 inline-flex items-center justify-center rounded-full text-sm transition focus-visible:outline-none focus-visible:focus-ring";
        if (isStart || isEnd) {
          btnClass += " bg-brand-600 font-medium text-white";
        } else if (inRange) {
          btnClass += " font-medium text-neutral-900 hover:bg-neutral-200";
        } else if (isToday) {
          btnClass += " relative bg-neutral-100 font-medium text-neutral-900 hover:bg-neutral-200";
        } else {
          btnClass += " text-neutral-700 hover:bg-neutral-100";
        }

        const dot = isToday && !isStart && !isEnd
          ? `<span class="absolute bottom-1 size-1.5 rounded-full bg-brand-600" aria-hidden="true"></span>`
          : "";
        const btnHtml = `<button type="button" data-demo-dp-day="${iso}" aria-pressed="${isStart || isEnd ? "true" : "false"}" class="${btnClass}">${dayNum}${dot}</button>`;
        html += `<div data-demo-dp-cell="${cellCol}">${btnHtml}</div>`;
      }
    }

    grid.innerHTML = html;
  });

  syncDemoDatePickerRangeHighlight(scope, "");
}

function syncDemoDatePickerRangeHighlight(scope, hoverIso = "") {
  const mode = scope.dataset.mode || "range";
  const start = scope.dataset.start || "";
  const end = mode === "range" ? (scope.dataset.end || start) : "";
  const isPicking = mode === "range" && scope.dataset.pickingEnd === "true" && Boolean(start);
  const isPreview = isPicking && Boolean(hoverIso);

  const effectiveStart = isPreview && hoverIso < start ? hoverIso : start;
  const effectiveEnd = isPreview ? (hoverIso < start ? start : hoverIso) : end;

  const startInput = scope.querySelector('[data-demo-dp-input="start"]');
  const endInput = scope.querySelector('[data-demo-dp-input="end"]');
  if (startInput) startInput.value = formatIsoDate(effectiveStart);
  if (endInput) endInput.value = formatIsoDate(effectiveEnd);

  scope.querySelectorAll("[data-demo-dp-day]").forEach((btn) => {
    const iso = btn.dataset.demoDpDay || "";
    const wrap = btn.parentElement;
    const cellCol = Number(wrap?.dataset.demoDpCell || "0");
    const isStart = Boolean(effectiveStart && iso === effectiveStart);
    const isEnd = Boolean(mode === "range" && effectiveEnd && iso === effectiveEnd);
    const inRange = Boolean(mode === "range" && effectiveStart && effectiveEnd && iso > effectiveStart && iso < effectiveEnd);
    const isToday = iso === "2027-01-30";
    const isHoverEndpoint = isPreview && iso === hoverIso && hoverIso !== start;

    let btnClass = "size-10 inline-flex items-center justify-center rounded-full text-sm transition focus-visible:outline-none focus-visible:focus-ring";
    if (isHoverEndpoint) {
      btnClass += " bg-brand-500 font-medium text-white ring-2 ring-brand-200";
    } else if (isStart || isEnd) {
      btnClass += " bg-brand-600 font-medium text-white";
    } else if (inRange) {
      btnClass += isPreview
        ? " font-medium text-brand-900 hover:bg-brand-100"
        : " font-medium text-neutral-900 hover:bg-neutral-200";
    } else if (isToday) {
      btnClass += " relative bg-neutral-100 font-medium text-neutral-900 hover:bg-neutral-200";
    } else {
      btnClass += " text-neutral-700 hover:bg-neutral-100";
    }
    btn.className = btnClass;
    btn.setAttribute("aria-pressed", isStart || isEnd ? "true" : "false");

    const dotEl = btn.querySelector("span");
    if (dotEl) {
      dotEl.classList.toggle("hidden", isStart || isEnd || isHoverEndpoint);
    }

    if (wrap) {
      if (mode === "range" && effectiveStart && effectiveEnd && effectiveStart !== effectiveEnd && (isStart || isEnd || inRange)) {
        let wrapClass = isPreview ? "bg-brand-50" : "bg-neutral-100";
        if (isStart || cellCol === 0) wrapClass += " rounded-l-full";
        if (isEnd || cellCol === 6) wrapClass += " rounded-r-full";
        wrap.className = wrapClass;
      } else {
        wrap.className = "";
      }
    }
  });
}

function handleDemoDatePickerAction(btn) {
  const scope = btn.closest("[data-demo-dp-scope]");
  if (!scope) return;

  const mode = scope.dataset.mode || "range";
  let year = Number(scope.dataset.year || "2027");
  let month = Number(scope.dataset.month || "0");

  if (btn.hasAttribute("data-demo-dp-prev")) {
    const d = new Date(year, month - 1, 1);
    scope.dataset.year = String(d.getFullYear());
    scope.dataset.month = String(d.getMonth());
    renderDemoDatePicker(scope);
    return;
  }

  if (btn.hasAttribute("data-demo-dp-next")) {
    const d = new Date(year, month + 1, 1);
    scope.dataset.year = String(d.getFullYear());
    scope.dataset.month = String(d.getMonth());
    renderDemoDatePicker(scope);
    return;
  }

  if (btn.hasAttribute("data-demo-dp-day")) {
    const iso = btn.dataset.demoDpDay;
    if (mode === "single") {
      scope.dataset.start = iso;
    } else {
      const curStart = scope.dataset.start || "";
      const curEnd = scope.dataset.end || "";
      scope.dataset.preset = "";
      if (!curStart || (curStart && curEnd && curStart !== curEnd) || scope.dataset.pickingEnd !== "true") {
        scope.dataset.start = iso;
        scope.dataset.end = iso;
        scope.dataset.pickingEnd = "true";
      } else {
        if (iso < curStart) {
          scope.dataset.end = curStart;
          scope.dataset.start = iso;
        } else {
          scope.dataset.end = iso;
        }
        scope.dataset.pickingEnd = "false";
      }
    }
    renderDemoDatePicker(scope);
    return;
  }

  if (btn.hasAttribute("data-demo-dp-preset")) {
    const preset = btn.dataset.demoDpPreset;
    const presets = {
      today: ["2027-01-30", "2027-01-30", 2027, 0],
      yesterday: ["2027-01-29", "2027-01-29", 2027, 0],
      "this-week": ["2027-01-25", "2027-01-31", 2027, 0],
      "last-week": ["2027-01-08", "2027-01-14", 2027, 0],
      "this-month": ["2027-01-01", "2027-01-31", 2027, 0],
      "last-month": ["2026-12-01", "2026-12-31", 2026, 11],
      "this-year": ["2027-01-01", "2027-12-31", 2027, 0],
      "last-year": ["2026-01-01", "2026-12-31", 2026, 0],
      "all-time": ["2025-01-01", "2027-01-30", 2027, 0],
    };
    const [s, e, y, m] = presets[preset] || presets["last-week"];
    scope.dataset.start = s;
    scope.dataset.end = e;
    scope.dataset.year = String(y);
    scope.dataset.month = String(m);
    scope.dataset.preset = preset;
    scope.dataset.pickingEnd = "false";
    renderDemoDatePicker(scope);
    return;
  }

  if (btn.hasAttribute("data-demo-dp-today")) {
    scope.dataset.start = "2027-01-30";
    scope.dataset.year = "2027";
    scope.dataset.month = "0";
    renderDemoDatePicker(scope);
    return;
  }

  const triggerLabel = scope.querySelector("[data-demo-dp-trigger-label]");
  const statusEl = scope.querySelector("[data-demo-dp-status]");

  if (btn.hasAttribute("data-demo-dp-apply")) {
    const s = scope.dataset.start || "";
    const e = scope.dataset.end || s;
    scope.dataset.appliedStart = s;
    scope.dataset.appliedEnd = e;
    const labelText = mode === "single"
      ? formatIsoDate(s)
      : s === e ? formatIsoDate(s) : `${formatIsoDate(s)} – ${formatIsoDate(e)}`;
    if (triggerLabel) triggerLabel.textContent = labelText;
    if (statusEl) {
      const presetNote = scope.dataset.preset && DP_PRESET_LABELS[scope.dataset.preset]
        ? ` (${DP_PRESET_LABELS[scope.dataset.preset]})`
        : "";
      statusEl.innerHTML = `${mode === "single" ? "Applied date" : "Applied range"}: <span class="font-semibold text-neutral-900">${labelText}</span>${presetNote}`;
    }
    return;
  }

  if (btn.hasAttribute("data-demo-dp-cancel")) {
    scope.dataset.start = scope.dataset.appliedStart || "2027-01-08";
    scope.dataset.end = scope.dataset.appliedEnd || "2027-01-14";
    scope.dataset.pickingEnd = "false";
    renderDemoDatePicker(scope);
    if (statusEl) {
      statusEl.textContent = "Selection reverted to last applied value.";
    }
    return;
  }

  if (btn.hasAttribute("data-demo-dp-reset")) {
    const defStart = "2027-01-08";
    const defEnd = mode === "range" ? "2027-01-14" : "";
    scope.dataset.start = defStart;
    scope.dataset.end = defEnd;
    scope.dataset.appliedStart = defStart;
    scope.dataset.appliedEnd = defEnd;
    scope.dataset.year = "2027";
    scope.dataset.month = "0";
    scope.dataset.preset = mode === "range" ? "last-week" : "";
    scope.dataset.pickingEnd = "false";
    renderDemoDatePicker(scope);
    const labelText = mode === "range" ? "Jan 8, 2027 – Jan 14, 2027" : "Jan 8, 2027";
    if (triggerLabel) triggerLabel.textContent = labelText;
    if (statusEl) {
      statusEl.innerHTML = mode === "range"
        ? `Applied range: <span class="font-semibold text-neutral-900">${labelText}</span> (Last week)`
        : `Applied date: <span class="font-semibold text-neutral-900">${labelText}</span>`;
    }
  }
}

function handleDemoDatePickerPreview(target) {
  const dayBtn = target.closest?.("[data-demo-dp-day]");
  if (!dayBtn) return;
  const scope = dayBtn.closest('[data-demo-dp-scope][data-mode="range"]');
  if (!scope || scope.dataset.pickingEnd !== "true") return;
  syncDemoDatePickerRangeHighlight(scope, dayBtn.dataset.demoDpDay || "");
}

previewRootEl.addEventListener("mouseover", (e) => {
  handleDemoDatePickerPreview(e.target);
});

previewRootEl.addEventListener("focusin", (e) => {
  handleDemoDatePickerPreview(e.target);
});

previewRootEl.addEventListener("mouseout", (e) => {
  const grid = e.target.closest?.("[data-demo-dp-grid]");
  if (!grid) return;
  const related = e.relatedTarget;
  if (related instanceof Node && grid.contains(related)) return;
  const scope = grid.closest('[data-demo-dp-scope][data-mode="range"]');
  if (scope?.dataset.pickingEnd === "true") {
    syncDemoDatePickerRangeHighlight(scope, "");
  }
});

// ==========================================================================
// Empty States Demo (data-demo-empty-*)
// ==========================================================================
const EMPTY_DEMO_DEFAULT_PROJECTS = [
  { name: "Design system v4", updated: "Updated 2 hours ago", status: "Active" },
  { name: "Mobile app redesign", updated: "Updated yesterday", status: "In review" },
  { name: "Marketing dashboard", updated: "Updated 3 days ago", status: "Active" },
  { name: "Customer portal UI", updated: "Updated last week", status: "Archived" },
];

function getDemoEmptyProjects(scope) {
  if (!scope._emptyProjects) {
    scope._emptyProjects = EMPTY_DEMO_DEFAULT_PROJECTS.map((p) => ({ ...p }));
  }
  return scope._emptyProjects;
}

function renderDemoEmptyState(scope) {
  const projects = getDemoEmptyProjects(scope);
  const searchInput = scope.querySelector("[data-demo-empty-search]");
  const query = (searchInput?.value || "").trim();
  const qLower = query.toLowerCase();
  const matches = qLower
    ? projects.filter((p) => p.name.toLowerCase().includes(qLower))
    : projects;

  const style = scope.dataset.style || "modern";
  const size = scope.dataset.size || "md";

  scope.querySelectorAll("[data-demo-empty-style]").forEach((btn) => {
    const active = btn.dataset.demoEmptyStyle === style;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  scope.querySelectorAll("[data-demo-empty-size]").forEach((btn) => {
    const active = btn.dataset.demoEmptySize === size;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const listEl = scope.querySelector("[data-demo-empty-list]");
  const panelEl = scope.querySelector("[data-demo-empty-panel]");
  const statusEl = scope.querySelector("[data-demo-empty-status]");

  if (matches.length > 0) {
    if (listEl) {
      listEl.classList.remove("hidden");
      listEl.innerHTML = matches
        .map(
          (p) => `
          <li class="py-3 flex items-center justify-between gap-4">
            <div class="flex flex-col">
              <span class="text-sm font-semibold text-neutral-900">${p.name}</span>
              <span class="text-xs text-neutral-500">${p.updated}</span>
            </div>
            <span class="badge badge-pill badge-sm ${p.status === "Active" ? "badge-success" : p.status === "In review" ? "badge-brand" : "badge-gray"}">${p.status}</span>
          </li>`
        )
        .join("");
    }
    panelEl?.classList.add("hidden");
    if (statusEl) {
      statusEl.textContent = query
        ? `Showing ${matches.length} of ${projects.length} projects for query “${query}”.`
        : `Showing all ${projects.length} projects.`;
    }
    return;
  }

  listEl?.classList.add("hidden");
  panelEl?.classList.remove("hidden");

  // Update visual style
  const ringsBg = scope.querySelector("[data-demo-empty-rings-bg]");
  ringsBg?.classList.toggle("hidden", style !== "rings");
  scope.querySelectorAll("[data-demo-empty-visual]").forEach((el) => {
    el.classList.toggle("hidden", el.dataset.demoEmptyVisual !== style);
  });

  // Update size classes
  const titleEl = scope.querySelector("[data-demo-empty-title]");
  const descEl = scope.querySelector("[data-demo-empty-desc]");
  const clearBtn = scope.querySelector("[data-demo-empty-clear]");
  const createBtn = scope.querySelector("[data-demo-empty-create]");
  const modernIcon = scope.querySelector('[data-demo-empty-visual="modern"]');
  const modernSvg = modernIcon?.querySelector("[data-icon]");
  const folderSvg = scope.querySelector('[data-demo-empty-visual="folder"]');

  if (panelEl) {
    panelEl.classList.remove("gap-6", "gap-8");
    panelEl.classList.add(size === "sm" ? "gap-6" : "gap-8");
  }
  if (titleEl) {
    titleEl.className = `font-semibold text-neutral-900 ${
      size === "sm" ? "text-base leading-6" : size === "lg" ? "text-xl leading-8" : "text-lg leading-7"
    }`;
  }
  if (descEl) {
    descEl.className = `font-normal text-neutral-600 ${
      size === "lg" ? "text-base leading-6" : "text-sm leading-5"
    }`;
    descEl.textContent = query
      ? `Your search “${query}” did not match any projects. Please try again.`
      : "Get started by creating your first project.";
  }
  if (clearBtn) {
    clearBtn.className = `btn btn-${size} btn-secondary`;
    clearBtn.classList.toggle("hidden", !query);
  }
  if (createBtn) {
    createBtn.className = `btn btn-${size} btn-primary`;
  }
  if (modernIcon) {
    modernIcon.classList.remove("size-12", "size-14", "rounded-[10px]", "rounded-xl");
    modernIcon.classList.add(size === "lg" ? "size-14" : "size-12", size === "lg" ? "rounded-xl" : "rounded-[10px]");
  }
  if (modernSvg) {
    modernSvg.classList.remove("size-6", "size-7");
    modernSvg.classList.add(size === "lg" ? "size-7" : "size-6");
  }
  if (folderSvg) {
    folderSvg.classList.remove("size-20", "size-24", "size-28");
    folderSvg.classList.add(size === "sm" ? "size-20" : size === "lg" ? "size-28" : "size-24");
  }
  if (statusEl) {
    statusEl.textContent = query
      ? `Showing 0 of ${projects.length} projects for query “${query}”.`
      : "No projects yet. Create a new project to get started.";
  }
}

previewRootEl.addEventListener("input", (e) => {
  const searchInput = e.target.closest?.("[data-demo-empty-search]");
  if (!searchInput) return;
  const scope = searchInput.closest("[data-demo-empty-scope]");
  if (scope) renderDemoEmptyState(scope);
});

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-empty-scope]");
  if (!scope) return;

  const styleBtn = e.target.closest?.("[data-demo-empty-style]");
  if (styleBtn) {
    scope.dataset.style = styleBtn.dataset.demoEmptyStyle || "modern";
    renderDemoEmptyState(scope);
    return;
  }

  const sizeBtn = e.target.closest?.("[data-demo-empty-size]");
  if (sizeBtn) {
    scope.dataset.size = sizeBtn.dataset.demoEmptySize || "md";
    renderDemoEmptyState(scope);
    return;
  }

  if (e.target.closest?.("[data-demo-empty-clear]")) {
    const searchInput = scope.querySelector("[data-demo-empty-search]");
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    renderDemoEmptyState(scope);
    return;
  }

  if (e.target.closest?.("[data-demo-empty-create]")) {
    const projects = getDemoEmptyProjects(scope);
    const searchInput = scope.querySelector("[data-demo-empty-search]");
    const query = (searchInput?.value || "").trim();
    const newName = query || `New project ${projects.length + 1}`;
    projects.unshift({ name: newName, updated: "Created just now", status: "Active" });
    renderDemoEmptyState(scope);
    return;
  }

  if (e.target.closest?.("[data-demo-empty-reset]")) {
    scope._emptyProjects = EMPTY_DEMO_DEFAULT_PROJECTS.map((p) => ({ ...p }));
    scope.dataset.style = "modern";
    scope.dataset.size = "md";
    const searchInput = scope.querySelector("[data-demo-empty-search]");
    if (searchInput) searchInput.value = "Landing page design";
    renderDemoEmptyState(scope);
  }
});

// Interactive File Upload demo
const FILE_UPLOAD_DEFAULT_ITEMS = [
  { id: "fu-1", name: "Tech design requirements.pdf", sizeBytes: 204800, progress: 100, status: "complete" },
  { id: "fu-2", name: "Dashboard prototype FINAL.fig", sizeBytes: 4404019, progress: 80, status: "uploading" },
];

const FILE_UPLOAD_SAMPLE_FILES = [
  { name: "Brand guidelines v2.pdf", sizeBytes: 1572864 },
  { name: "Product walkthrough.mp4", sizeBytes: 12582912 },
  { name: "Hero illustration.svg", sizeBytes: 147456 },
  { name: "Design tokens.fig", sizeBytes: 3145728 },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileTypeMeta(filename) {
  const ext = (filename.split(".").pop() || "FILE").toUpperCase().slice(0, 4);
  const colorMap = {
    PDF: "#dc2626",
    MP4: "#2563eb",
    MOV: "#2563eb",
    FIG: "#7f56d9",
    SVG: "#059669",
    PNG: "#059669",
    JPG: "#059669",
    JPEG: "#059669",
    GIF: "#059669",
  };
  return { label: ext || "FILE", color: colorMap[ext] || "#475469" };
}

function getDemoUploadItems(scope) {
  if (!scope._uploadItems) {
    scope._uploadItems = FILE_UPLOAD_DEFAULT_ITEMS.map((item) => ({ ...item }));
    scope._uploadCounter = 10;
    scope._sampleIndex = 0;
  }
  return scope._uploadItems;
}

function startSimulatedUpload(scope, itemId) {
  const timer = setInterval(() => {
    if (!scope.isConnected) {
      clearInterval(timer);
      return;
    }
    const items = getDemoUploadItems(scope);
    const target = items.find((i) => i.id === itemId);
    if (!target || target.status === "complete") {
      clearInterval(timer);
      return;
    }
    target.progress = Math.min(100, target.progress + 15);
    if (target.progress >= 100) {
      target.status = "complete";
      clearInterval(timer);
      const statusEl = scope.querySelector("[data-demo-upload-status]");
      if (statusEl) statusEl.textContent = `Upload complete: ${target.name}`;
    }
    renderDemoFileUpload(scope);
  }, 220);
}

function enqueueDemoFiles(scope, fileList) {
  const items = getDemoUploadItems(scope);
  const addedNames = [];
  for (const file of fileList) {
    scope._uploadCounter += 1;
    const id = `fu-${scope._uploadCounter}`;
    items.unshift({
      id,
      name: file.name,
      sizeBytes: Math.max(1024, file.sizeBytes || file.size || 262144),
      progress: 10,
      status: "uploading",
    });
    addedNames.push(file.name);
    startSimulatedUpload(scope, id);
  }
  renderDemoFileUpload(scope);
  const statusEl = scope.querySelector("[data-demo-upload-status]");
  if (statusEl && addedNames.length) {
    statusEl.textContent = `Uploading ${addedNames.join(", ")}...`;
  }
}

async function renderDemoFileUpload(scope) {
  const items = getDemoUploadItems(scope);
  const width = scope.dataset.width || "wide";
  const container = scope.querySelector("[data-demo-upload-container]");
  const listEl = scope.querySelector("[data-demo-upload-list]");
  const statusEl = scope.querySelector("[data-demo-upload-status]");

  scope.querySelectorAll("[data-demo-upload-width]").forEach((btn) => {
    const active = btn.dataset.demoUploadWidth === width;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  if (container) {
    container.classList.toggle("max-w-[512px]", width === "wide");
    container.classList.toggle("max-w-80", width === "compact");
  }

  if (listEl) {
    listEl.classList.toggle("hidden", items.length === 0);
    listEl.innerHTML = items
      .map((item) => {
        const meta = getFileTypeMeta(item.name);
        const totalLabel = formatFileSize(item.sizeBytes);
        const uploadedLabel = formatFileSize(Math.round((item.sizeBytes * item.progress) / 100));
        const isComplete = item.status === "complete";
        const safeName = escapeHtml(item.name);
        return `
        <li class="file-upload-card ${isComplete ? "is-complete" : ""}">
          <svg viewBox="0 0 40 40" class="size-10 shrink-0" aria-hidden="true">
            <path d="M9 3.5h15.5L33 12v24.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-31a2 2 0 0 1 2-2Z" fill="#ffffff" stroke="#d5d7da" stroke-width="1.5"/>
            <path d="M24.5 3.5V10a2 2 0 0 0 2 2H33" fill="none" stroke="#d5d7da" stroke-width="1.5"/>
            <rect x="1" y="18" width="28" height="14" rx="2" fill="${meta.color}"/>
            <text x="15" y="28" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="700" font-family="Inter, sans-serif">${escapeHtml(meta.label)}</text>
          </svg>
          <div class="min-w-0 flex-1 flex flex-col gap-1.5">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0 flex flex-col gap-0.5">
                <p class="text-sm font-medium text-neutral-700 leading-5 truncate">${safeName}</p>
                <div class="flex flex-wrap items-center gap-2 text-xs leading-5">
                  <span class="text-neutral-600">${uploadedLabel} of ${totalLabel}</span>
                  <span class="h-3 w-px bg-neutral-300" aria-hidden="true"></span>
                  ${
                    isComplete
                      ? `<span class="inline-flex items-center gap-1 font-medium text-success-600">
                          <span data-icon="general/check-circle" class="size-3.5 inline-flex items-center justify-center" aria-hidden="true"></span>
                          <span>Complete</span>
                        </span>`
                      : `<span class="inline-flex items-center gap-1 font-medium text-neutral-500">
                          <span data-icon="general/upload-cloud-02" class="size-3.5 inline-flex items-center justify-center text-neutral-400" aria-hidden="true"></span>
                          <span>Uploading...</span>
                        </span>`
                  }
                </div>
              </div>
              <button type="button" class="btn-close-x btn-close-x-sm text-neutral-400 hover:text-neutral-600 shrink-0" data-demo-upload-remove="${escapeHtml(item.id)}" aria-label="Remove ${safeName}">
                <span data-icon="general/trash-01" class="size-4 inline-flex items-center justify-center" aria-hidden="true"></span>
              </button>
            </div>
            <div class="flex items-center gap-3">
              <progress class="file-upload-progress flex-1" value="${item.progress}" max="100" aria-label="${safeName} upload progress"></progress>
              <span class="text-sm font-medium text-neutral-700 leading-5 tabular-nums">${item.progress}%</span>
            </div>
          </div>
        </li>`;
      })
      .join("");
    await hydrateIcons(listEl);
  }

  if (statusEl && !statusEl.textContent) {
    statusEl.textContent = `${items.length} ${items.length === 1 ? "file" : "files"} in queue.`;
  }
}

previewRootEl.addEventListener("change", (e) => {
  const input = e.target.closest?.("[data-demo-upload-input]");
  if (!input || !input.files?.length) return;
  const scope = input.closest("[data-demo-upload-scope]");
  if (scope) {
    enqueueDemoFiles(scope, Array.from(input.files));
    input.value = "";
  }
});

previewRootEl.addEventListener("dragenter", (e) => {
  const dropzone = e.target.closest?.("[data-demo-upload-dropzone]");
  if (!dropzone) return;
  e.preventDefault();
  dropzone.classList.add("is-dragover");
});

previewRootEl.addEventListener("dragover", (e) => {
  const dropzone = e.target.closest?.("[data-demo-upload-dropzone]");
  if (!dropzone) return;
  e.preventDefault();
  dropzone.classList.add("is-dragover");
});

previewRootEl.addEventListener("dragleave", (e) => {
  const dropzone = e.target.closest?.("[data-demo-upload-dropzone]");
  if (!dropzone) return;
  if (!dropzone.contains(e.relatedTarget)) {
    dropzone.classList.remove("is-dragover");
  }
});

previewRootEl.addEventListener("drop", (e) => {
  const dropzone = e.target.closest?.("[data-demo-upload-dropzone]");
  if (!dropzone) return;
  e.preventDefault();
  dropzone.classList.remove("is-dragover");
  const scope = dropzone.closest("[data-demo-upload-scope]");
  const files = Array.from(e.dataTransfer?.files || []);
  if (scope && files.length) {
    enqueueDemoFiles(scope, files);
  }
});

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-upload-scope]");
  if (!scope) return;

  const widthBtn = e.target.closest?.("[data-demo-upload-width]");
  if (widthBtn) {
    scope.dataset.width = widthBtn.dataset.demoUploadWidth || "wide";
    renderDemoFileUpload(scope);
    return;
  }

  if (e.target.closest?.("[data-demo-upload-simulate]")) {
    getDemoUploadItems(scope);
    const sample = FILE_UPLOAD_SAMPLE_FILES[scope._sampleIndex % FILE_UPLOAD_SAMPLE_FILES.length];
    scope._sampleIndex += 1;
    enqueueDemoFiles(scope, [sample]);
    return;
  }

  const removeBtn = e.target.closest?.("[data-demo-upload-remove]");
  if (removeBtn) {
    const id = removeBtn.dataset.demoUploadRemove;
    const items = getDemoUploadItems(scope);
    const removed = items.find((i) => i.id === id);
    scope._uploadItems = items.filter((i) => i.id !== id);
    const statusEl = scope.querySelector("[data-demo-upload-status]");
    if (statusEl && removed) statusEl.textContent = `Removed ${removed.name}.`;
    renderDemoFileUpload(scope);
    return;
  }

  if (e.target.closest?.("[data-demo-upload-clear]")) {
    scope._uploadItems = [];
    const statusEl = scope.querySelector("[data-demo-upload-status]");
    if (statusEl) statusEl.textContent = "Upload queue cleared.";
    renderDemoFileUpload(scope);
    return;
  }

  if (e.target.closest?.("[data-demo-upload-reset]")) {
    scope._uploadItems = FILE_UPLOAD_DEFAULT_ITEMS.map((item) => ({ ...item }));
    scope.dataset.width = "wide";
    const statusEl = scope.querySelector("[data-demo-upload-status]");
    if (statusEl) statusEl.textContent = "Reset to default queue.";
    renderDemoFileUpload(scope);
  }
});

const DEMO_CTA_CARDS = {
  visa: {
    logo: "/assets/misc-icons/payment-method-icons/visa.svg",
    alt: "Visa",
    title: "Visa ending in 1234",
    expiry: "Expiry 06/2028",
    email: "billing@untitledui.com",
  },
  mastercard: {
    logo: "/assets/misc-icons/payment-method-icons/mastercard.svg",
    alt: "Mastercard",
    title: "Mastercard ending in 5678",
    expiry: "Expiry 09/2029",
    email: "finance@untitledui.com",
  },
};

previewRootEl.addEventListener("click", (e) => {
  const root = e.target.closest?.("[data-demo-cta-root]");
  if (!root) return;

  if (e.target.closest?.("[data-demo-cta-dismiss]")) {
    root.querySelector("[data-demo-cta-banner]")?.classList.add("hidden");
    root.querySelector("[data-demo-cta-restore]")?.classList.remove("hidden");
    return;
  }

  if (e.target.closest?.("[data-demo-cta-restore]")) {
    root.querySelector("[data-demo-cta-banner]")?.classList.remove("hidden");
    root.querySelector("[data-demo-cta-restore]")?.classList.add("hidden");
    return;
  }

  const changelogBtn = e.target.closest?.("[data-demo-cta-toggle-changelog]");
  if (changelogBtn) {
    const panel = root.querySelector("[data-demo-cta-changelog]");
    if (!panel) return;
    const isHidden = panel.classList.toggle("hidden");
    changelogBtn.setAttribute("aria-expanded", String(!isHidden));
    return;
  }

  if (e.target.closest?.("[data-demo-cta-reset-sub]")) {
    const emailInput = root.querySelector("[data-demo-cta-email]");
    const inputWrap = root.querySelector("[data-demo-cta-input-wrap]");
    const errorEl = root.querySelector("[data-demo-cta-error]");
    const successEl = root.querySelector("[data-demo-cta-success]");
    if (emailInput) emailInput.value = "";
    inputWrap?.classList.remove("is-error");
    errorEl?.classList.add("hidden");
    successEl?.classList.add("hidden");
    return;
  }

  if (e.target.closest?.("[data-demo-cta-edit-btn]") || e.target.closest?.("[data-demo-cta-edit-done]")) {
    root.querySelector("[data-demo-cta-edit-panel]")?.classList.toggle("hidden");
    return;
  }

  const cardBtn = e.target.closest?.("[data-demo-cta-card-option]");
  if (cardBtn) {
    const key = cardBtn.dataset.demoCtaCardOption;
    const card = DEMO_CTA_CARDS[key];
    if (!card) return;
    root.querySelectorAll("[data-demo-cta-card-option]").forEach((btn) => {
      btn.classList.toggle("is-active", btn === cardBtn);
    });
    const logo = root.querySelector("[data-demo-cta-card-logo]");
    if (logo) {
      logo.src = card.logo;
      logo.alt = card.alt;
    }
    const titleEl = root.querySelector("[data-demo-cta-card-title]");
    if (titleEl) titleEl.textContent = card.title;
    const expiryEl = root.querySelector("[data-demo-cta-card-expiry]");
    if (expiryEl) expiryEl.textContent = card.expiry;
    const emailEl = root.querySelector("[data-demo-cta-billing-email]");
    if (emailEl) emailEl.textContent = card.email;
  }
});

previewRootEl.addEventListener("submit", (e) => {
  const form = e.target.closest?.("[data-demo-cta-form]");
  if (!form) return;
  e.preventDefault();
  const emailInput = form.querySelector("[data-demo-cta-email]");
  const inputWrap = form.querySelector("[data-demo-cta-input-wrap]");
  const errorEl = form.querySelector("[data-demo-cta-error]");
  const successEl = form.querySelector("[data-demo-cta-success]");
  const outEl = form.querySelector("[data-demo-cta-subscribed-email]");
  const val = (emailInput?.value || "").trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  if (!valid) {
    inputWrap?.classList.add("is-error");
    errorEl?.classList.remove("hidden");
    successEl?.classList.add("hidden");
    emailInput?.focus();
    return;
  }
  inputWrap?.classList.remove("is-error");
  errorEl?.classList.add("hidden");
  if (outEl) outEl.textContent = val;
  successEl?.classList.remove("hidden");
});

const LOADER_SIZES = {
  sm: { cls: "size-8", box: 32, r: 14, stroke: 4, textCls: "text-sm font-medium text-neutral-700 leading-5", gap: "gap-4" },
  md: { cls: "size-12", box: 48, r: 21, stroke: 6, textCls: "text-sm font-medium text-neutral-700 leading-5", gap: "gap-4" },
  lg: { cls: "size-14", box: 56, r: 25, stroke: 6, textCls: "text-lg font-medium text-neutral-700 leading-7", gap: "gap-4" },
  xl: { cls: "size-16", box: 64, r: 28, stroke: 8, textCls: "text-lg font-medium text-neutral-700 leading-7", gap: "gap-5" },
};

const LOADER_DOTS_MARKUP = [
  [32, 6],
  [45, 9.48],
  [54.52, 19],
  [58, 32],
  [54.52, 45],
  [45, 54.52],
  [32, 58],
  [19, 54.52],
  [9.48, 45],
  [6, 32],
  [9.48, 19],
  [19, 9.48],
]
  .map(([cx, cy], idx) => `<circle cx="${cx}" cy="${cy}" r="4" style="--i:${11 - idx}" />`)
  .join("");

function renderLoaderDemo(scope) {
  const stage = scope.querySelector("[data-demo-loader-stage]");
  if (!stage) return;

  const variant = scope.dataset.loaderVariant || "line";
  const sizeKey = scope.dataset.loaderSize || "md";
  const showLabel = scope.dataset.loaderLabel !== "false";
  const paused = scope.dataset.loaderPaused === "true";
  const done = scope.dataset.loaderDone === "true";
  const spec = LOADER_SIZES[sizeKey] || LOADER_SIZES.md;

  stage.className = `flex flex-col items-center ${spec.gap}`;

  if (done) {
    stage.innerHTML = `
      <div class="${spec.cls} rounded-full bg-success-50 border border-success-200 inline-flex items-center justify-center text-success-600" aria-hidden="true">
        <svg class="size-1/2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
      </div>
      ${showLabel ? `<span class="${spec.textCls} text-success-700" data-demo-loader-text>Submitted</span>` : ""}
    `;
    return;
  }

  const pauseCls = paused ? " is-paused" : "";
  const c = spec.box / 2;
  let svgMarkup = "";

  if (variant === "dots") {
    svgMarkup = `<svg class="${spec.cls} loading-dots-pulse${pauseCls} text-brand-600" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" data-demo-loader-svg>${LOADER_DOTS_MARKUP}</svg>`;
  } else if (variant === "circle") {
    svgMarkup = `<svg class="${spec.cls} loading-spinner${pauseCls}" viewBox="0 0 ${spec.box} ${spec.box}" fill="none" aria-hidden="true" data-demo-loader-svg><circle cx="${c}" cy="${c}" r="${spec.r}" stroke-width="${spec.stroke}" pathLength="100" stroke-dasharray="72 28" stroke-linecap="round" class="stroke-brand-600 origin-center -rotate-90" /></svg>`;
  } else {
    svgMarkup = `<svg class="${spec.cls} loading-spinner${pauseCls}" viewBox="0 0 ${spec.box} ${spec.box}" fill="none" aria-hidden="true" data-demo-loader-svg><circle cx="${c}" cy="${c}" r="${spec.r}" stroke-width="${spec.stroke}" class="stroke-neutral-100" /><circle cx="${c}" cy="${c}" r="${spec.r}" stroke-width="${spec.stroke}" pathLength="100" stroke-dasharray="26 74" stroke-linecap="round" class="stroke-brand-600 origin-center -rotate-90" /></svg>`;
  }

  stage.innerHTML = `${svgMarkup}${showLabel ? `<span class="${spec.textCls}" data-demo-loader-text>${paused ? "Paused" : "Submitting..."}</span>` : ""}`;
}

let loaderDemoTimer = null;

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-loader-scope]");
  if (!scope) return;

  const variantBtn = e.target.closest("[data-demo-loader-variant]");
  if (variantBtn) {
    scope.dataset.loaderVariant = variantBtn.dataset.demoLoaderVariant;
    delete scope.dataset.loaderDone;
    scope.querySelectorAll("[data-demo-loader-variant]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn === variantBtn ? "true" : "false");
    });
    renderLoaderDemo(scope);
    return;
  }

  const sizeBtn = e.target.closest("[data-demo-loader-size]");
  if (sizeBtn) {
    scope.dataset.loaderSize = sizeBtn.dataset.demoLoaderSize;
    delete scope.dataset.loaderDone;
    scope.querySelectorAll("[data-demo-loader-size]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn === sizeBtn ? "true" : "false");
    });
    renderLoaderDemo(scope);
    return;
  }

  const toggleLabelBtn = e.target.closest("[data-demo-loader-toggle-label]");
  if (toggleLabelBtn) {
    const nextShow = scope.dataset.loaderLabel === "false";
    scope.dataset.loaderLabel = nextShow ? "true" : "false";
    toggleLabelBtn.setAttribute("aria-pressed", nextShow ? "true" : "false");
    toggleLabelBtn.textContent = nextShow ? "Hide label" : "Show label";
    renderLoaderDemo(scope);
    return;
  }

  const pauseBtn = e.target.closest("[data-demo-loader-pause]");
  if (pauseBtn) {
    const nextPaused = scope.dataset.loaderPaused !== "true";
    scope.dataset.loaderPaused = nextPaused ? "true" : "false";
    delete scope.dataset.loaderDone;
    pauseBtn.setAttribute("aria-pressed", nextPaused ? "true" : "false");
    pauseBtn.textContent = nextPaused ? "Resume" : "Pause";
    renderLoaderDemo(scope);
    return;
  }

  const simBtn = e.target.closest("[data-demo-loader-simulate]");
  if (simBtn && !simBtn.disabled) {
    if (loaderDemoTimer) clearTimeout(loaderDemoTimer);
    delete scope.dataset.loaderDone;
    scope.dataset.loaderPaused = "false";
    const pauseCtrl = scope.querySelector("[data-demo-loader-pause]");
    if (pauseCtrl) {
      pauseCtrl.setAttribute("aria-pressed", "false");
      pauseCtrl.textContent = "Pause";
    }
    simBtn.disabled = true;
    simBtn.textContent = "Loading...";
    renderLoaderDemo(scope);

    loaderDemoTimer = setTimeout(() => {
      scope.dataset.loaderDone = "true";
      renderLoaderDemo(scope);
      simBtn.disabled = false;
      simBtn.textContent = "Simulate 2s load";
    }, 2000);
  }
});

/* ==========================================================================
 * Messaging Demo (data-demo-chat-*)
 * ========================================================================== */
const CHAT_INITIAL_CACHE = new WeakMap();

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-chat-scope]");
  if (!scope) return;

  const list = scope.querySelector("[data-demo-chat-list]");
  if (list && !CHAT_INITIAL_CACHE.has(scope)) {
    CHAT_INITIAL_CACHE.set(scope, list.innerHTML);
  }

  const reactBtn = e.target.closest("[data-demo-chat-react]");
  if (reactBtn) {
    const pressed = reactBtn.getAttribute("aria-pressed") === "true";
    const countEl = reactBtn.querySelector("[data-demo-react-count]");
    const cur = Number.parseInt(countEl?.textContent || "0", 10);
    const next = pressed ? Math.max(0, cur - 1) : cur + 1;
    if (countEl) countEl.textContent = String(next);
    reactBtn.setAttribute("aria-pressed", pressed ? "false" : "true");
    reactBtn.classList.toggle("bg-brand-50", !pressed);
    reactBtn.classList.toggle("border-brand-200", !pressed);
    reactBtn.classList.toggle("bg-white", pressed);
    reactBtn.classList.toggle("border-neutral-200", pressed);
    if (countEl) {
      countEl.classList.toggle("text-brand-700", !pressed);
      countEl.classList.toggle("text-neutral-700", pressed);
    }
    return;
  }

  const typingBtn = e.target.closest("[data-demo-chat-typing]");
  if (typingBtn) {
    const row = scope.querySelector("[data-demo-chat-typing-row]");
    const next = typingBtn.getAttribute("aria-pressed") !== "true";
    typingBtn.setAttribute("aria-pressed", next ? "true" : "false");
    typingBtn.textContent = next ? "Hide typing indicator" : "Show typing indicator";
    row?.classList.toggle("hidden", !next);
    return;
  }

  const resetBtn = e.target.closest("[data-demo-chat-reset]");
  if (resetBtn && list && CHAT_INITIAL_CACHE.has(scope)) {
    list.innerHTML = CHAT_INITIAL_CACHE.get(scope);
    const row = scope.querySelector("[data-demo-chat-typing-row]");
    const tBtn = scope.querySelector("[data-demo-chat-typing]");
    row?.classList.add("hidden");
    if (tBtn) {
      tBtn.setAttribute("aria-pressed", "false");
      tBtn.textContent = "Show typing indicator";
    }
  }
});

previewRootEl.addEventListener("submit", (e) => {
  const form = e.target.closest?.("[data-demo-chat-form]");
  if (!form) return;
  e.preventDefault();
  const scope = form.closest("[data-demo-chat-scope]");
  const list = scope?.querySelector("[data-demo-chat-list]");
  const input = form.querySelector("[data-demo-chat-input]");
  const text = (input?.value || "").trim();
  if (!text || !list) return;

  if (!CHAT_INITIAL_CACHE.has(scope)) {
    CHAT_INITIAL_CACHE.set(scope, list.innerHTML);
  }

  const msg = document.createElement("div");
  msg.className = "w-96 self-end flex items-start justify-end gap-3";
  msg.innerHTML = `
    <div class="flex-1 min-w-0 flex flex-col gap-1.5">
      <div class="flex items-center gap-2">
        <span class="flex-1 text-sm font-medium text-neutral-700 leading-5 truncate">You</span>
        <time class="text-xs font-normal text-neutral-600 leading-4 shrink-0">Just now</time>
      </div>
      <div class="px-3 py-2 bg-white rounded-tl-lg rounded-bl-lg rounded-br-lg border border-neutral-200">
        <p class="text-base font-normal text-neutral-900 leading-6"></p>
      </div>
    </div>
  `;
  msg.querySelector("p").textContent = text;
  list.appendChild(msg);
  input.value = "";
});

/* ==========================================================================
 * Metrics Demo (data-demo-metrics-*)
 * ========================================================================== */
const METRICS_DATA = {
  "24h": { label: "24 hours", views: "2,000", users: "1,420", conv: "4.8%", pctPos: "100%", pctNeg: "12%", deltaPos: "↑ 24%", deltaNeg: "↓ 8%", convPos: "↑ 12%", convNeg: "↓ 4%" },
  "7d": { label: "7 days", views: "14,820", users: "8,940", conv: "5.2%", pctPos: "42%", pctNeg: "9%", deltaPos: "↑ 18%", deltaNeg: "↓ 6%", convPos: "↑ 9%", convNeg: "↓ 3%" },
  "30d": { label: "30 days", views: "64,300", users: "31,200", conv: "5.6%", pctPos: "68%", pctNeg: "15%", deltaPos: "↑ 31%", deltaNeg: "↓ 11%", convPos: "↑ 14%", convNeg: "↓ 5%" },
  "12m": { label: "12 months", views: "782,400", users: "218,500", conv: "6.1%", pctPos: "124%", pctNeg: "7%", deltaPos: "↑ 54%", deltaNeg: "↓ 5%", convPos: "↑ 22%", convNeg: "↓ 2%" },
};

function renderMetricsDemo(scope) {
  const range = scope.dataset.metricsRange || "24h";
  const neg = scope.dataset.metricsTrend === "negative";
  const spec = METRICS_DATA[range] || METRICS_DATA["24h"];
  const stroke = neg ? "#F04438" : "#17B26A";

  const lbl = scope.querySelector('[data-demo-metric-label="views"]');
  if (lbl) lbl.textContent = `Views · ${spec.label}`;
  const vEl = scope.querySelector('[data-demo-metric-val="views"]');
  if (vEl) vEl.textContent = spec.views;
  const uEl = scope.querySelector('[data-demo-metric-val="users"]');
  if (uEl) uEl.textContent = spec.users;
  const cEl = scope.querySelector('[data-demo-metric-val="conv"]');
  if (cEl) cEl.textContent = spec.conv;

  const pctEl = scope.querySelector('[data-demo-metric-pct="views"]');
  if (pctEl) pctEl.textContent = neg ? spec.pctNeg : spec.pctPos;
  const arrEl = scope.querySelector("[data-demo-metric-arrow]");
  if (arrEl) {
    arrEl.textContent = neg ? "↘" : "↗";
    arrEl.classList.toggle("text-error-500", neg);
    arrEl.classList.toggle("text-success-500", !neg);
  }

  const uDelta = scope.querySelector('[data-demo-metric-delta="users"]');
  if (uDelta) {
    uDelta.textContent = neg ? spec.deltaNeg : spec.deltaPos;
    uDelta.classList.toggle("text-error-700", neg);
    uDelta.classList.toggle("text-success-700", !neg);
  }

  const cDelta = scope.querySelector('[data-demo-metric-delta="conv"]');
  if (cDelta) {
    cDelta.textContent = neg ? spec.convNeg : spec.convPos;
    cDelta.classList.toggle("text-error-700", neg);
    cDelta.classList.toggle("text-success-700", !neg);
  }

  scope.querySelectorAll("[data-demo-metric-svg]").forEach((svg, idx) => {
    const area = svg.querySelector("[data-demo-metric-area]");
    const line = svg.querySelector("[data-demo-metric-line]");
    if (area) area.setAttribute("fill", stroke);
    if (line) line.setAttribute("stroke", stroke);
    if (idx === 0) {
      if (area) area.setAttribute("d", neg ? "M2 12 L24 18 L46 22 L68 34 L90 40 L110 48 L110 56 L2 56 Z" : "M2 46 L24 38 L46 40 L68 24 L90 18 L110 8 L110 56 L2 56 Z");
      if (line) line.setAttribute("d", neg ? "M2 12 L24 18 L46 22 L68 34 L90 40 L110 48" : "M2 46 L24 38 L46 40 L68 24 L90 18 L110 8");
    } else {
      if (area) area.setAttribute("d", neg ? "M2 10 C52 10 88 22 140 26 C192 30 232 38 278 42 L278 48 L2 48 Z" : "M2 40 C52 40 88 22 140 26 C192 30 232 14 278 6 L278 48 L2 48 Z");
      if (line) line.setAttribute("d", neg ? "M2 10 C52 10 88 22 140 26 C192 30 232 38 278 42" : "M2 40 C52 40 88 22 140 26 C192 30 232 14 278 6");
    }
  });
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-metrics-scope]");
  if (!scope) return;

  const rangeBtn = e.target.closest("[data-demo-metrics-range]");
  if (rangeBtn) {
    scope.dataset.metricsRange = rangeBtn.dataset.demoMetricsRange;
    scope.querySelectorAll("[data-demo-metrics-range]").forEach((b) => {
      const active = b === rangeBtn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderMetricsDemo(scope);
    return;
  }

  const trendBtn = e.target.closest("[data-demo-metrics-trend]");
  if (trendBtn) {
    const neg = scope.dataset.metricsTrend !== "negative";
    scope.dataset.metricsTrend = neg ? "negative" : "positive";
    trendBtn.setAttribute("aria-pressed", neg ? "true" : "false");
    trendBtn.textContent = neg ? "Simulate positive trend" : "Simulate negative trend";
    renderMetricsDemo(scope);
  }
});

/* ==========================================================================
 * Modals Demo (data-demo-modal-*)
 * ========================================================================== */
previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-modal-scope]");
  if (!scope) return;

  const openBtn = e.target.closest("[data-demo-modal-open]");
  if (openBtn) {
    const dlg = scope.querySelector(`#${openBtn.dataset.demoModalOpen}`);
    if (dlg && typeof dlg.showModal === "function") {
      dlg.showModal();
    }
    return;
  }

  const closeBtn = e.target.closest("[data-demo-modal-close]");
  if (closeBtn) {
    const dlg = closeBtn.closest("dialog");
    const statusEl = scope.querySelector("[data-demo-modal-status]");
    const result = closeBtn.dataset.demoModalResult || "Modal closed";
    const checkbox = dlg?.querySelector("[data-demo-modal-checkbox]");
    const suffix = checkbox?.checked ? " (Don’t show again checked)" : "";
    if (statusEl) statusEl.textContent = `${result}${suffix}`;
    dlg?.close();
    return;
  }

  const dlgBackdrop = e.target.closest("dialog");
  if (dlgBackdrop && e.target === dlgBackdrop) {
    dlgBackdrop.close();
  }
});

previewRootEl.addEventListener("submit", (e) => {
  const form = e.target.closest?.("[data-demo-modal-login-form]");
  if (!form) return;
  e.preventDefault();
  const dlg = form.closest("dialog");
  const scope = form.closest("[data-demo-modal-scope]");
  const statusEl = scope?.querySelector("[data-demo-modal-status]");
  const email = form.querySelector('input[type="email"]')?.value || "user";
  if (statusEl) statusEl.textContent = `Signed in as ${email}`;
  dlg?.close();
});

/* ==========================================================================
 * Page Headers Demo (data-demo-page-header-scope)
 * ========================================================================== */
previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-page-header-scope]");
  if (!scope) return;

  const variantBtn = e.target.closest("[data-demo-ph-variant]");
  if (variantBtn) {
    const variant = variantBtn.dataset.demoPhVariant;
    scope.dataset.variant = variant;
    scope.querySelectorAll("[data-demo-ph-variant]").forEach((b) => {
      const active = b.dataset.demoPhVariant === variant;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-secondary", !active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });

    const banner = scope.querySelector("[data-demo-ph-banner]");
    const avatar = scope.querySelector("[data-demo-ph-avatar]");
    const title = scope.querySelector("[data-demo-ph-title]");
    const subtitle = scope.querySelector("[data-demo-ph-subtitle]");
    const body = scope.querySelector("[data-demo-ph-body]");
    const row = scope.querySelector("[data-demo-ph-row]");
    const identity = scope.querySelector("[data-demo-ph-identity]");
    const status = scope.querySelector("[data-demo-ph-status]");

    banner?.classList.toggle("hidden", variant !== "banner" && variant !== "centered");
    avatar?.classList.toggle("hidden", variant !== "avatar" && variant !== "centered");

    const isProfile = variant === "avatar" || variant === "centered";
    if (title) title.textContent = isProfile ? "Olivia Rhye" : "Team members";
    if (subtitle) {
      subtitle.textContent = isProfile
        ? "olivia@untitledui.com"
        : "Manage your team members and their account permissions here.";
    }

    const centered = variant === "centered";
    body?.classList.toggle("items-center", centered);
    body?.classList.toggle("text-center", centered);
    row?.classList.toggle("flex-col", centered);
    row?.classList.toggle("items-center", centered);
    row?.classList.toggle("justify-between", !centered);
    identity?.classList.toggle("flex-col", centered);
    identity?.classList.toggle("text-center", centered);

    if (status) status.textContent = `Ready · Variant: ${variantBtn.textContent.trim()}`;
    requestAnimationFrame(applyFitScale);
    return;
  }

  const actionBtn = e.target.closest("[data-demo-ph-action]");
  if (actionBtn) {
    const status = scope.querySelector("[data-demo-ph-status]");
    if (status) status.textContent = `Action triggered: ${actionBtn.dataset.demoPhAction}`;
  }
});

previewRootEl.addEventListener("change", (e) => {
  const scope = e.target.closest?.("[data-demo-page-header-scope]");
  if (!scope) return;
  const toggle = e.target.closest("[data-demo-ph-toggle]");
  if (!toggle) return;
  const kind = toggle.dataset.demoPhToggle;
  if (kind === "breadcrumbs") {
    scope.querySelector("[data-demo-ph-breadcrumbs]")?.classList.toggle("hidden", !toggle.checked);
  } else if (kind === "search") {
    scope.querySelector("[data-demo-ph-search-wrap]")?.classList.toggle("hidden", !toggle.checked);
  }
  requestAnimationFrame(applyFitScale);
});

previewRootEl.addEventListener("input", (e) => {
  const scope = e.target.closest?.("[data-demo-page-header-scope]");
  if (!scope) return;
  const search = e.target.closest("[data-demo-ph-search]");
  if (!search) return;
  const status = scope.querySelector("[data-demo-ph-status]");
  const q = search.value.trim();
  if (status) status.textContent = q ? `Filtering by "${q}"` : "Ready · Filter cleared";
});

/* ==========================================================================
 * Pagination Demo (data-demo-pagination-scope)
 * ========================================================================== */
function renderDemoPagination(scope) {
  const page = Math.max(1, Number(scope.dataset.page || 1));
  const perPage = Math.max(5, Number(scope.dataset.perPage || 10));
  const totalItems = 100;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const clampedPage = Math.min(page, totalPages);
  scope.dataset.page = String(clampedPage);
  scope.dataset.totalPages = String(totalPages);

  const shapeClass = scope.dataset.shape === "circle" ? "rounded-full" : "rounded-lg";
  const pagesEl = scope.querySelector("[data-demo-pg-pages]");
  if (pagesEl) {
    const items = [];
    for (let i = 1; i <= totalPages; i += 1) {
      const show = i === 1 || i === totalPages || Math.abs(i - clampedPage) <= 1;
      if (show) {
        const active = i === clampedPage;
        items.push(
          `<button type="button" data-demo-pg-page="${i}" ${active ? 'aria-current="page"' : ""} class="size-9 ${shapeClass} text-sm font-medium inline-flex items-center justify-center transition focus-visible:outline-none focus-visible:focus-ring ${
            active ? "bg-brand-50 text-brand-700 font-semibold" : "text-neutral-600 hover:bg-neutral-50"
          }">${i}</button>`
        );
      } else if (items[items.length - 1] !== "ellipsis") {
        items.push("ellipsis");
      }
    }
    pagesEl.innerHTML = items
      .map((entry) =>
        entry === "ellipsis"
          ? '<span class="size-9 text-sm font-medium text-neutral-400 inline-flex items-center justify-center">...</span>'
          : entry
      )
      .join("");
  }

  const prevBtn = scope.querySelector("[data-demo-pg-prev]");
  const nextBtn = scope.querySelector("[data-demo-pg-next]");
  if (prevBtn) prevBtn.disabled = clampedPage <= 1;
  if (nextBtn) nextBtn.disabled = clampedPage >= totalPages;

  const start = (clampedPage - 1) * perPage + 1;
  const end = Math.min(totalItems, clampedPage * perPage);
  const statusEl = scope.querySelector("[data-demo-pg-status]");
  if (statusEl) {
    statusEl.textContent = `Showing ${start}–${end} of ${totalItems} items · Page ${clampedPage} of ${totalPages}`;
  }
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-pagination-scope]");
  if (!scope) return;

  const shapeBtn = e.target.closest("[data-demo-pg-shape]");
  if (shapeBtn) {
    const shape = shapeBtn.dataset.demoPgShape;
    scope.dataset.shape = shape;
    scope.querySelectorAll("[data-demo-pg-shape]").forEach((b) => {
      const active = b.dataset.demoPgShape === shape;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-secondary", !active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderDemoPagination(scope);
    return;
  }

  const pageBtn = e.target.closest("[data-demo-pg-page]");
  if (pageBtn) {
    scope.dataset.page = pageBtn.dataset.demoPgPage;
    renderDemoPagination(scope);
    return;
  }

  if (e.target.closest("[data-demo-pg-prev]")) {
    scope.dataset.page = String(Math.max(1, Number(scope.dataset.page || 1) - 1));
    renderDemoPagination(scope);
    return;
  }

  if (e.target.closest("[data-demo-pg-next]")) {
    const total = Number(scope.dataset.totalPages || 10);
    scope.dataset.page = String(Math.min(total, Number(scope.dataset.page || 1) + 1));
    renderDemoPagination(scope);
    return;
  }

  const perPageBtn = e.target.closest("[data-demo-pg-per-page]");
  if (perPageBtn) {
    scope.dataset.perPage = perPageBtn.dataset.demoPgPerPage;
    scope.dataset.page = "1";
    renderDemoPagination(scope);
  }
});

/* ==========================================================================
 * Carousel Demo (data-demo-carousel-scope)
 * ========================================================================== */
const CAROUSEL_SLIDES = [
  { src: "/assets/blog-sections/cover-1.svg", title: "Design Systems" },
  { src: "/assets/blog-sections/cover-2.svg", title: "Component Architecture" },
  { src: "/assets/blog-sections/cover-3.svg", title: "Accessibility Tokens" },
];

function renderDemoCarousel(scope) {
  const idx = ((Number(scope.dataset.slide || 0) % CAROUSEL_SLIDES.length) + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length;
  scope.dataset.slide = String(idx);
  const style = scope.dataset.indicator === "line" ? "line" : "dot";
  const slide = CAROUSEL_SLIDES[idx];

  const img = scope.querySelector("[data-demo-carousel-img]");
  if (img) {
    img.src = slide.src;
    img.alt = `${slide.title} slide`;
  }

  const status = scope.querySelector("[data-demo-carousel-status]");
  if (status) {
    status.textContent = `Slide ${idx + 1} of ${CAROUSEL_SLIDES.length} · ${slide.title}`;
  }

  const dotsEl = scope.querySelector("[data-demo-carousel-dots]");
  if (dotsEl) {
    dotsEl.innerHTML = CAROUSEL_SLIDES.map((s, i) => {
      const active = i === idx;
      if (style === "line") {
        return `<button type="button" data-demo-carousel-goto="${i}" aria-label="Go to slide ${i + 1}: ${s.title}" aria-current="${active ? "true" : "false"}" class="h-1.5 w-10 rounded-full transition ${
          active ? "bg-brand-700" : "bg-neutral-300 hover:bg-neutral-400"
        }"></button>`;
      }
      return `<button type="button" data-demo-carousel-goto="${i}" aria-label="Go to slide ${i + 1}: ${s.title}" aria-current="${active ? "true" : "false"}" class="size-2.5 rounded-full transition ${
        active ? "bg-brand-700" : "bg-neutral-300 hover:bg-neutral-400"
      }"></button>`;
    }).join("");
  }
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-carousel-scope]");
  if (!scope) return;

  const styleBtn = e.target.closest("[data-demo-carousel-style]");
  if (styleBtn) {
    const style = styleBtn.dataset.demoCarouselStyle;
    scope.dataset.indicator = style;
    scope.querySelectorAll("[data-demo-carousel-style]").forEach((b) => {
      const active = b.dataset.demoCarouselStyle === style;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-secondary", !active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderDemoCarousel(scope);
    return;
  }

  if (e.target.closest("[data-demo-carousel-prev]")) {
    scope.dataset.slide = String(Number(scope.dataset.slide || 0) - 1);
    renderDemoCarousel(scope);
    return;
  }

  if (e.target.closest("[data-demo-carousel-next]")) {
    scope.dataset.slide = String(Number(scope.dataset.slide || 0) + 1);
    renderDemoCarousel(scope);
    return;
  }

  const gotoBtn = e.target.closest("[data-demo-carousel-goto]");
  if (gotoBtn) {
    scope.dataset.slide = gotoBtn.dataset.demoCarouselGoto;
    renderDemoCarousel(scope);
  }
});

previewRootEl.addEventListener("keydown", (e) => {
  const scope = e.target.closest?.("[data-demo-carousel-scope]");
  if (!scope) return;
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    scope.dataset.slide = String(Number(scope.dataset.slide || 0) - 1);
    renderDemoCarousel(scope);
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    scope.dataset.slide = String(Number(scope.dataset.slide || 0) + 1);
    renderDemoCarousel(scope);
  }
});

/* ==========================================================================
 * Progress Steps Demo (data-demo-progress-steps-scope)
 * ========================================================================== */
const PROGRESS_STEPS = [
  { title: "Your details", desc: "Name and email" },
  { title: "Company details", desc: "Website and location" },
  { title: "Invite your team", desc: "Start collaborating" },
  { title: "Add your socials", desc: "Automatic sharing" },
];

function renderDemoProgress(scope) {
  const current = Math.max(0, Math.min(PROGRESS_STEPS.length - 1, Number(scope.dataset.step || 0)));
  scope.dataset.step = String(current);
  const style = scope.dataset.style === "lines" ? "lines" : "dot";

  const track = scope.querySelector("[data-demo-prog-track]");
  if (track) {
    if (style === "lines") {
      track.innerHTML = `<ol class="grid grid-cols-4 gap-4">${PROGRESS_STEPS.map((st, i) => {
        const done = i < current;
        const active = i === current;
        const border = done || active ? "border-brand-600" : "border-neutral-200";
        const titleCls = active ? "text-brand-700" : "text-neutral-700";
        const descCls = active ? "text-brand-600" : "text-neutral-600";
        return `<li><button type="button" data-demo-prog-goto="${i}" ${active ? 'aria-current="step"' : ""} class="w-full text-left pt-3 border-t-4 ${border} flex flex-col gap-0.5 hover:opacity-80 focus-visible:outline-none focus-visible:focus-ring"><span class="text-sm font-semibold ${titleCls}">${st.title}</span><span class="text-sm ${descCls}">${st.desc}</span></button></li>`;
      }).join("")}</ol>`;
    } else {
      track.innerHTML = `<ol class="grid grid-cols-4 items-start">${PROGRESS_STEPS.map((st, i) => {
        const done = i < current;
        const active = i === current;
        const leftLine = i === 0 ? '<div class="flex-1"></div>' : `<div class="flex-1 h-0.5 ${i <= current ? "bg-brand-600" : "bg-neutral-200"}"></div>`;
        const rightLine = i === PROGRESS_STEPS.length - 1 ? '<div class="flex-1"></div>' : `<div class="flex-1 h-0.5 ${i < current ? "bg-brand-600" : "bg-neutral-200"}"></div>`;
        let badge = "";
        if (done) {
          badge = `<span class="size-8 rounded-full bg-brand-600 text-white inline-flex items-center justify-center shrink-0"><svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg></span>`;
        } else if (active) {
          badge = `<span class="size-8 rounded-full bg-brand-600 ring-4 ring-brand-100 inline-flex items-center justify-center shrink-0"><span class="size-2.5 rounded-full bg-white"></span></span>`;
        } else {
          badge = `<span class="size-8 rounded-full bg-white border-2 border-neutral-200 inline-flex items-center justify-center shrink-0"><span class="size-2.5 rounded-full bg-neutral-300"></span></span>`;
        }
        return `<li><button type="button" data-demo-prog-goto="${i}" ${active ? 'aria-current="step"' : ""} class="w-full flex flex-col items-center text-center gap-3 group focus-visible:outline-none focus-visible:focus-ring"><div class="w-full flex items-center">${leftLine}${badge}${rightLine}</div><div class="px-2 flex flex-col gap-0.5"><span class="text-sm font-semibold ${active ? "text-brand-700" : "text-neutral-700"} group-hover:text-brand-700">${st.title}</span><span class="text-sm ${active ? "text-brand-600" : "text-neutral-600"}">${st.desc}</span></div></button></li>`;
      }).join("")}</ol>`;
    }
  }

  const prevBtn = scope.querySelector("[data-demo-prog-prev]");
  const nextBtn = scope.querySelector("[data-demo-prog-next]");
  if (prevBtn) prevBtn.disabled = current <= 0;
  if (nextBtn) nextBtn.disabled = current >= PROGRESS_STEPS.length - 1;

  const status = scope.querySelector("[data-demo-prog-status]");
  if (status) {
    status.textContent = `Step ${current + 1} of ${PROGRESS_STEPS.length} · ${PROGRESS_STEPS[current].title}`;
  }
  requestAnimationFrame(applyFitScale);
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-progress-steps-scope]");
  if (!scope) return;

  const styleBtn = e.target.closest("[data-demo-prog-style]");
  if (styleBtn) {
    const style = styleBtn.dataset.demoProgStyle;
    scope.dataset.style = style;
    scope.querySelectorAll("[data-demo-prog-style]").forEach((b) => {
      const active = b.dataset.demoProgStyle === style;
      b.classList.toggle("btn-primary", active);
      b.classList.toggle("btn-secondary", !active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderDemoProgress(scope);
    return;
  }

  if (e.target.closest("[data-demo-prog-prev]")) {
    scope.dataset.step = String(Math.max(0, Number(scope.dataset.step || 0) - 1));
    renderDemoProgress(scope);
    return;
  }

  if (e.target.closest("[data-demo-prog-next]")) {
    scope.dataset.step = String(Math.min(PROGRESS_STEPS.length - 1, Number(scope.dataset.step || 0) + 1));
    renderDemoProgress(scope);
    return;
  }

  if (e.target.closest("[data-demo-prog-reset]")) {
    scope.dataset.step = "0";
    renderDemoProgress(scope);
    return;
  }

  const gotoBtn = e.target.closest("[data-demo-prog-goto]");
  if (gotoBtn) {
    scope.dataset.step = gotoBtn.dataset.demoProgGoto;
    renderDemoProgress(scope);
  }
});

/* --------------------------------------------------------------------------
 * Section Headers Demo (data-demo-section-header-scope)
 * -------------------------------------------------------------------------- */
function updateSectionHeaderStatus(scope, extra) {
  const statusEl = scope.querySelector("[data-demo-sh-status]");
  if (!statusEl) return;
  const activeTab = scope.dataset.shTab || "My details";
  const mode = scope.dataset.shMode || "actions";
  const modeLabel = mode === "actions" ? "Actions" : mode === "search" ? "Search" : "Button group";
  statusEl.textContent = `Active tab: ${activeTab} · Mode: ${modeLabel}${extra ? ` · ${extra}` : ""}`;
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-section-header-scope]");
  if (!scope) return;

  const modeBtn = e.target.closest("[data-demo-sh-mode]");
  if (modeBtn) {
    const mode = modeBtn.dataset.demoShMode;
    scope.dataset.shMode = mode;
    scope.querySelectorAll("[data-demo-sh-mode]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.demoShMode === mode ? "true" : "false");
    });
    scope.querySelectorAll("[data-demo-sh-slot]").forEach((slot) => {
      slot.classList.toggle("hidden", slot.dataset.demoShSlot !== mode);
    });
    updateSectionHeaderStatus(scope);
    requestAnimationFrame(applyFitScale);
    return;
  }

  const tabBtn = e.target.closest("[data-demo-sh-tab]");
  if (tabBtn) {
    const tab = tabBtn.dataset.demoShTab;
    scope.dataset.shTab = tab;
    scope.querySelectorAll("[data-demo-sh-tab]").forEach((btn) => {
      const active = btn.dataset.demoShTab === tab;
      btn.classList.toggle("bg-white", active);
      btn.classList.toggle("shadow-xs", active);
      btn.classList.toggle("text-neutral-700", active);
      btn.classList.toggle("text-neutral-500", !active);
      if (active) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    updateSectionHeaderStatus(scope);
    return;
  }

  const actionBtn = e.target.closest("[data-demo-sh-action]");
  if (actionBtn) {
    updateSectionHeaderStatus(scope, `Action: ${actionBtn.dataset.demoShAction}`);
    return;
  }

  const periodBtn = e.target.closest("[data-demo-sh-period]");
  if (periodBtn) {
    updateSectionHeaderStatus(scope, `Period: ${periodBtn.dataset.demoShPeriod}`);
  }
});

previewRootEl.addEventListener("change", (e) => {
  const scope = e.target.closest?.("[data-demo-section-header-scope]");
  if (!scope) return;
  const toggle = e.target.closest("[data-demo-sh-tabs-toggle]");
  if (toggle) {
    scope.querySelector("[data-demo-sh-tabs]")?.classList.toggle("hidden", !toggle.checked);
    requestAnimationFrame(applyFitScale);
  }
});

previewRootEl.addEventListener("input", (e) => {
  const scope = e.target.closest?.("[data-demo-section-header-scope]");
  if (!scope) return;
  const search = e.target.closest("[data-demo-sh-search]");
  if (search) {
    const q = search.value.trim();
    updateSectionHeaderStatus(scope, q ? `Filter: "${q}"` : "");
  }
});

/* --------------------------------------------------------------------------
 * Section Footers Demo (data-demo-section-footer-scope)
 * -------------------------------------------------------------------------- */
previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-section-footer-scope]");
  if (!scope) return;
  const statusEl = scope.querySelector("[data-demo-sf-status]");

  const periodBtn = e.target.closest("[data-demo-sf-period]");
  if (periodBtn && statusEl) {
    statusEl.textContent = `Showing metrics for: ${periodBtn.dataset.demoSfPeriod}`;
    return;
  }

  const actionBtn = e.target.closest("[data-demo-sf-action]");
  if (actionBtn && statusEl) {
    statusEl.textContent = `${actionBtn.dataset.demoSfAction} at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
  }
});

previewRootEl.addEventListener("change", (e) => {
  const scope = e.target.closest?.("[data-demo-section-footer-scope]");
  if (!scope) return;

  const groupToggle = e.target.closest("[data-demo-sf-group-toggle]");
  if (groupToggle) {
    scope.querySelector("[data-demo-sf-group]")?.classList.toggle("hidden", !groupToggle.checked);
    return;
  }

  const cardToggle = e.target.closest("[data-demo-sf-card-toggle]");
  if (cardToggle) {
    const padded = cardToggle.checked;
    const container = scope.querySelector("[data-demo-sf-container]");
    const row = scope.querySelector("[data-demo-sf-row]");
    const footer = scope.querySelector("[data-demo-sf-footer]");
    container?.classList.toggle("border", padded);
    container?.classList.toggle("border-neutral-200", padded);
    container?.classList.toggle("rounded-xl", padded);
    container?.classList.toggle("shadow-xs", padded);
    row?.classList.toggle("px-6", padded);
    footer?.classList.toggle("pb-4", padded);
    requestAnimationFrame(applyFitScale);
  }
});

/* --------------------------------------------------------------------------
 * Slideout Menus Demo (data-demo-slideout-*)
 * -------------------------------------------------------------------------- */
function updateSlideoutOrderSummary(scope) {
  const dlg = scope.querySelector("#slideout-dlg-order");
  if (!dlg) return;
  const base = 49.0;
  const shipVal = parseFloat(dlg.querySelector("[data-demo-slideout-shipping]")?.value || "0");
  const code = (dlg.querySelector("[data-demo-slideout-promo-input]")?.value || "").trim().toUpperCase();
  const rate = code === "FRIENDS" ? 0.1 : code === "WELCOME20" ? 0.2 : 0;
  const discount = base * rate;
  const subtotal = base - discount + shipVal;

  const discEl = dlg.querySelector("[data-demo-slideout-discount]");
  const shipEl = dlg.querySelector("[data-demo-slideout-ship-cost]");
  const subEl = dlg.querySelector("[data-demo-slideout-subtotal]");
  if (discEl) discEl.textContent = rate > 0 ? `${Math.round(rate * 100)}% (-$${discount.toFixed(2)})` : "$0.00";
  if (shipEl) shipEl.textContent = shipVal === 0 ? "Free" : `$${shipVal.toFixed(2)}`;
  if (subEl) subEl.textContent = `$${subtotal.toFixed(2)}`;
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-slideout-scope]");
  if (!scope) return;
  const statusEl = scope.querySelector("[data-demo-slideout-status]");

  const openBtn = e.target.closest("[data-demo-slideout-open]");
  if (openBtn) {
    const dlg = scope.querySelector(`#${openBtn.dataset.demoSlideoutOpen}`);
    if (dlg && typeof dlg.showModal === "function") {
      dlg.showModal();
    }
    return;
  }

  const closeBtn = e.target.closest("[data-demo-slideout-close]");
  if (closeBtn) {
    const dlg = closeBtn.closest("dialog");
    if (statusEl) statusEl.textContent = closeBtn.dataset.demoSlideoutResult || "Drawer closed";
    dlg?.close();
    return;
  }

  const applyFiltersBtn = e.target.closest("[data-demo-slideout-apply-filters]");
  if (applyFiltersBtn) {
    const dlg = applyFiltersBtn.closest("dialog");
    const teams = [...(dlg?.querySelectorAll("[data-demo-slideout-filter-team]:checked") || [])].map((el) => el.value);
    const roles = [...(dlg?.querySelectorAll("[data-demo-slideout-filter-role]:checked") || [])].map((el) => el.value);
    if (statusEl) {
      statusEl.textContent = `Applied filters: ${teams.length} team(s) (${teams.join(", ") || "none"}), ${roles.length} role(s).`;
    }
    dlg?.close();
    return;
  }

  const toggleBtn = e.target.closest("[data-demo-slideout-toggle]");
  if (toggleBtn) {
    const group = toggleBtn.closest(".btn-group");
    group?.querySelectorAll("[data-demo-slideout-toggle]").forEach((btn) => {
      const active = btn === toggleBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    return;
  }

  const saveNotifBtn = e.target.closest("[data-demo-slideout-save-notif]");
  if (saveNotifBtn) {
    const dlg = saveNotifBtn.closest("dialog");
    const prefs = [...(dlg?.querySelectorAll("[data-demo-slideout-pref]") || [])].map((row) => {
      const label = row.dataset.demoSlideoutPref;
      const active = row.querySelector("[data-demo-slideout-toggle][aria-pressed='true']")?.textContent?.trim() || "None";
      return `${label}: ${active}`;
    });
    if (statusEl) statusEl.textContent = `Saved preferences (${prefs.join(" · ")})`;
    dlg?.close();
    return;
  }

  const applyPromoBtn = e.target.closest("[data-demo-slideout-apply-promo]");
  if (applyPromoBtn) {
    updateSlideoutOrderSummary(scope);
    return;
  }

  const checkoutBtn = e.target.closest("[data-demo-slideout-checkout]");
  if (checkoutBtn) {
    const dlg = checkoutBtn.closest("dialog");
    const total = dlg?.querySelector("[data-demo-slideout-subtotal]")?.textContent || "$48.09";
    if (statusEl) statusEl.textContent = `Proceeding to checkout (${total})`;
    dlg?.close();
    return;
  }

  const dlgBackdrop = e.target.closest("dialog");
  if (dlgBackdrop && e.target === dlgBackdrop) {
    dlgBackdrop.close();
  }
});

previewRootEl.addEventListener("input", (e) => {
  const scope = e.target.closest?.("[data-demo-slideout-scope]");
  if (!scope) return;

  const teamSearch = e.target.closest("[data-demo-slideout-team-search]");
  if (teamSearch) {
    const q = teamSearch.value.trim().toLowerCase();
    scope.querySelectorAll("[data-demo-slideout-team-list] > li").forEach((li) => {
      const text = li.dataset.memberText || "";
      li.classList.toggle("hidden", Boolean(q && !text.includes(q)));
    });
  }
});

previewRootEl.addEventListener("change", (e) => {
  const scope = e.target.closest?.("[data-demo-slideout-scope]");
  if (!scope) return;
  if (e.target.closest("[data-demo-slideout-shipping]")) {
    updateSlideoutOrderSummary(scope);
  }
});

/* --------------------------------------------------------------------------
 * Tables Demo (data-demo-table-*)
 * -------------------------------------------------------------------------- */
function updateTableDemo(scope) {
  const tbody = scope.querySelector("[data-demo-table-body]");
  if (!tbody) return;
  const query = (scope.querySelector("[data-demo-table-search]")?.value || "").trim().toLowerCase();
  const activeFilter = scope.querySelector("[data-demo-table-filter][aria-pressed='true']")?.dataset.demoTableFilter || "all";

  let visibleCount = 0;
  let checkedVisible = 0;
  tbody.querySelectorAll("tr").forEach((tr) => {
    if (tr.dataset.deleted === "true") {
      tr.classList.add("hidden");
      return;
    }
    const name = (tr.dataset.name || "").toLowerCase();
    const role = (tr.dataset.role || "").toLowerCase();
    const status = tr.dataset.status || "";
    const matchesSearch = !query || name.includes(query) || role.includes(query);
    const matchesFilter = activeFilter === "all" || status === activeFilter;
    const show = matchesSearch && matchesFilter;
    tr.classList.toggle("hidden", !show);
    if (show) {
      visibleCount++;
      const cb = tr.querySelector("[data-demo-table-row-check]");
      if (cb?.checked) checkedVisible++;
    }
  });

  const countEl = scope.querySelector("[data-demo-table-count]");
  const statusEl = scope.querySelector("[data-demo-table-status]");
  const delBtn = scope.querySelector("[data-demo-table-delete-selected]");
  const selectAll = scope.querySelector("[data-demo-table-select-all]");

  if (countEl) countEl.textContent = `${visibleCount} users`;
  if (statusEl) statusEl.textContent = `${checkedVisible} selected`;
  if (delBtn) delBtn.disabled = checkedVisible === 0;
  if (selectAll) {
    selectAll.checked = visibleCount > 0 && checkedVisible === visibleCount;
    selectAll.indeterminate = checkedVisible > 0 && checkedVisible < visibleCount;
  }
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-table-scope]");
  if (!scope) return;

  const filterBtn = e.target.closest("[data-demo-table-filter]");
  if (filterBtn) {
    scope.querySelectorAll("[data-demo-table-filter]").forEach((btn) => {
      const active = btn === filterBtn;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    updateTableDemo(scope);
    return;
  }

  const sortBtn = e.target.closest("[data-demo-table-sort]");
  if (sortBtn) {
    const key = sortBtn.dataset.demoTableSort;
    const asc = sortBtn.dataset.sortDir !== "asc";
    sortBtn.dataset.sortDir = asc ? "asc" : "desc";
    const tbody = scope.querySelector("[data-demo-table-body]");
    if (tbody) {
      const rows = [...tbody.querySelectorAll("tr")];
      rows.sort((a, b) => {
        const av = (a.dataset[key] || "").toLowerCase();
        const bv = (b.dataset[key] || "").toLowerCase();
        return asc ? av.localeCompare(bv) : bv.localeCompare(av);
      });
      rows.forEach((r) => tbody.appendChild(r));
    }
    return;
  }

  if (e.target.closest("[data-demo-table-delete-selected]")) {
    scope.querySelectorAll("[data-demo-table-body] tr:not(.hidden)").forEach((tr) => {
      const cb = tr.querySelector("[data-demo-table-row-check]");
      if (cb?.checked) {
        cb.checked = false;
        tr.dataset.deleted = "true";
      }
    });
    updateTableDemo(scope);
    return;
  }

  if (e.target.closest("[data-demo-table-reset]")) {
    const search = scope.querySelector("[data-demo-table-search]");
    if (search) search.value = "";
    scope.querySelectorAll("[data-demo-table-filter]").forEach((btn, idx) => {
      const active = idx === 0;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    scope.querySelectorAll("[data-demo-table-body] tr").forEach((tr) => {
      delete tr.dataset.deleted;
      const cb = tr.querySelector("[data-demo-table-row-check]");
      if (cb) cb.checked = false;
    });
    updateTableDemo(scope);
  }
});

previewRootEl.addEventListener("input", (e) => {
  const scope = e.target.closest?.("[data-demo-table-scope]");
  if (!scope) return;
  if (e.target.closest("[data-demo-table-search]")) {
    updateTableDemo(scope);
  }
});

previewRootEl.addEventListener("change", (e) => {
  const scope = e.target.closest?.("[data-demo-table-scope]");
  if (!scope) return;

  const selectAll = e.target.closest("[data-demo-table-select-all]");
  if (selectAll) {
    scope.querySelectorAll("[data-demo-table-body] tr:not(.hidden) [data-demo-table-row-check]").forEach((cb) => {
      cb.checked = selectAll.checked;
    });
    updateTableDemo(scope);
    return;
  }

  if (e.target.closest("[data-demo-table-row-check]")) {
    updateTableDemo(scope);
  }
});

/* --------------------------------------------------------------------------
 * Tabs Demo (data-demo-tabs-scope)
 * -------------------------------------------------------------------------- */
const TABS_VARIANT_CLASSES = {
  horizontal: {
    underline: {
      list: "border-b border-neutral-200 flex items-center gap-3 overflow-x-auto",
      tab: "cursor-pointer relative h-9 px-1 pb-3 text-sm font-semibold text-neutral-500 hover:text-brand-700 aria-selected:text-brand-700 leading-5 whitespace-nowrap inline-flex items-center gap-1.5 after:content-[''] after:absolute after:inset-x-0 after:bottom-0 hover:after:border-b-2 hover:after:border-brand-300 aria-selected:after:border-b-2 aria-selected:after:border-brand-600 focus-visible:outline-none focus-visible:focus-ring transition",
    },
    "button-gray": {
      list: "flex items-center gap-1 overflow-x-auto",
      tab: "cursor-pointer h-9 px-3 py-2 rounded-sm border border-transparent aria-selected:bg-neutral-100 aria-selected:text-neutral-900 text-sm font-semibold text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-900 leading-5 whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:focus-ring transition",
    },
    "button-white": {
      list: "p-1 bg-neutral-100 rounded-lg border border-neutral-200 flex items-center gap-1 overflow-x-auto",
      tab: "cursor-pointer h-9 px-3 py-2 rounded-sm border border-transparent aria-selected:bg-white aria-selected:text-neutral-900 aria-selected:shadow-sm text-sm font-semibold text-neutral-500 hover:bg-white/70 hover:text-neutral-900 hover:shadow-xs leading-5 whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:focus-ring transition",
    },
    "button-minimal": {
      list: "bg-neutral-100 rounded-md border border-neutral-200 flex items-center gap-0.5 overflow-x-auto",
      tab: "cursor-pointer h-9 px-3 py-2 rounded-md border border-transparent aria-selected:bg-white aria-selected:border-neutral-300 aria-selected:shadow-xs aria-selected:text-neutral-900 text-sm font-semibold text-neutral-500 hover:bg-white/70 hover:border-neutral-200 hover:text-neutral-900 leading-5 whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:focus-ring transition",
    },
  },
  vertical: {
    line: {
      list: "w-52 shrink-0 flex flex-col gap-2",
      tab: "cursor-pointer relative w-full h-8 px-3 py-1 text-sm font-semibold text-neutral-500 hover:text-brand-700 aria-selected:text-brand-700 leading-5 whitespace-nowrap inline-flex items-center gap-1.5 after:content-[''] after:absolute after:inset-y-0 after:left-0 hover:after:border-l-2 hover:after:border-brand-300 aria-selected:after:border-l-2 aria-selected:after:border-brand-600 focus-visible:outline-none focus-visible:focus-ring transition",
    },
    "button-gray": {
      list: "w-52 shrink-0 flex flex-col gap-1",
      tab: "cursor-pointer w-full h-9 px-3 py-2 rounded-sm border border-transparent aria-selected:bg-neutral-100 aria-selected:text-neutral-900 text-sm font-semibold text-neutral-500 hover:bg-neutral-100/70 hover:text-neutral-900 leading-5 whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:focus-ring transition",
    },
    "button-white": {
      list: "w-52 shrink-0 p-1 bg-neutral-100 rounded-lg border border-neutral-200 flex flex-col gap-1",
      tab: "cursor-pointer w-full h-9 px-3 py-2 rounded-sm border border-transparent aria-selected:bg-white aria-selected:text-neutral-900 aria-selected:shadow-sm text-sm font-semibold text-neutral-500 hover:bg-white/70 hover:text-neutral-900 hover:shadow-xs leading-5 whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:focus-ring transition",
    },
    "button-minimal": {
      list: "w-52 shrink-0 bg-neutral-100 rounded-md border border-neutral-200 flex flex-col gap-0.5",
      tab: "cursor-pointer w-full h-9 px-3 py-2 rounded-md border border-transparent aria-selected:bg-white aria-selected:border-neutral-300 aria-selected:shadow-xs aria-selected:text-neutral-900 text-sm font-semibold text-neutral-500 hover:bg-white/70 hover:border-neutral-200 hover:text-neutral-900 leading-5 whitespace-nowrap inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:focus-ring transition",
    },
  },
};

function updateDemoTabsStatus(scope, activeName) {
  const statusEl = scope.querySelector("[data-demo-tabs-status]");
  if (!statusEl) return;
  const list = scope.querySelector("[data-demo-tabs-list]");
  statusEl.textContent = list
    ? `Active: ${activeName} · Style: ${list.dataset.tabsVariant || "underline"}`
    : `Active: ${activeName}`;
}

function activateDemoTab(scope, targetName, { focus = false } = {}) {
  const tabs = [...scope.querySelectorAll('[role="tab"][data-demo-tab]')];
  let matched = null;
  tabs.forEach((tab) => {
    const isActive = tab.dataset.demoTab === targetName;
    if (isActive) matched = tab;
    tab.setAttribute("aria-selected", String(isActive));
    tab.setAttribute("tabindex", isActive ? "0" : "-1");
  });
  if (focus && matched) matched.focus();

  scope.querySelectorAll('[role="tabpanel"][data-demo-tabpanel]').forEach((panel) => {
    const isActive = panel.dataset.demoTabpanel === targetName;
    if (isActive) {
      panel.removeAttribute("hidden");
      panel.setAttribute("tabindex", "0");
    } else {
      panel.setAttribute("hidden", "until-found");
      panel.removeAttribute("tabindex");
    }
  });

  const select = scope.querySelector("[data-demo-tabs-select]");
  if (select && select.value !== targetName) select.value = targetName;

  updateDemoTabsStatus(scope, targetName);
  requestAnimationFrame(applyFitScale);
}

function applyTabsDemoVariant(scope, variant) {
  const list = scope.querySelector("[data-demo-tabs-list]");
  if (!list) return;
  const isVertical = list.getAttribute("aria-orientation") === "vertical";
  const cfg = (isVertical ? TABS_VARIANT_CLASSES.vertical : TABS_VARIANT_CLASSES.horizontal)[variant];
  if (!cfg) return;

  scope.querySelectorAll("[data-demo-tabs-variant]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.demoTabsVariant === variant);
  });

  list.className = cfg.list;
  list.dataset.tabsVariant = variant;

  const isFullWidth = Boolean(scope.querySelector("[data-demo-tabs-fullwidth]")?.checked);
  list.querySelectorAll('[role="tab"][data-demo-tab]').forEach((tab) => {
    tab.className = isFullWidth ? `${cfg.tab} flex-1 justify-center` : cfg.tab;
  });

  const active = list.querySelector('[role="tab"][aria-selected="true"]');
  if (active) updateDemoTabsStatus(scope, active.dataset.demoTab);
  requestAnimationFrame(applyFitScale);
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-tabs-scope]");
  if (!scope) return;

  const tab = e.target.closest('[role="tab"][data-demo-tab]');
  if (tab) {
    activateDemoTab(scope, tab.dataset.demoTab);
    return;
  }

  const variantBtn = e.target.closest("[data-demo-tabs-variant]");
  if (variantBtn) {
    applyTabsDemoVariant(scope, variantBtn.dataset.demoTabsVariant);
  }
});

previewRootEl.addEventListener("keydown", (e) => {
  const tab = e.target.closest?.('[role="tab"][data-demo-tab]');
  if (!tab) return;
  const scope = tab.closest("[data-demo-tabs-scope]");
  const tablist = tab.closest('[role="tablist"]');
  if (!scope || !tablist) return;

  const tabs = [...tablist.querySelectorAll('[role="tab"][data-demo-tab]')];
  const idx = tabs.indexOf(tab);
  if (idx < 0) return;

  const isVertical = tablist.getAttribute("aria-orientation") === "vertical";
  const nextKey = isVertical ? "ArrowDown" : "ArrowRight";
  const prevKey = isVertical ? "ArrowUp" : "ArrowLeft";

  let nextIdx = -1;
  if (e.key === nextKey) nextIdx = (idx + 1) % tabs.length;
  else if (e.key === prevKey) nextIdx = (idx - 1 + tabs.length) % tabs.length;
  else if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = tabs.length - 1;

  if (nextIdx >= 0) {
    e.preventDefault();
    activateDemoTab(scope, tabs[nextIdx].dataset.demoTab, { focus: true });
  }
});

previewRootEl.addEventListener("change", (e) => {
  const scope = e.target.closest?.("[data-demo-tabs-scope]");
  if (!scope) return;

  const select = e.target.closest("[data-demo-tabs-select]");
  if (select) {
    activateDemoTab(scope, select.value);
    return;
  }

  const fullWidth = e.target.closest("[data-demo-tabs-fullwidth]");
  if (fullWidth) {
    const list = scope.querySelector("[data-demo-tabs-list]");
    if (list) applyTabsDemoVariant(scope, list.dataset.tabsVariant || "underline");
  }
});

previewRootEl.addEventListener("beforematch", (e) => {
  const panel = e.target.closest?.('[role="tabpanel"][data-demo-tabpanel]');
  if (!panel) return;
  const scope = panel.closest("[data-demo-tabs-scope]");
  if (scope) activateDemoTab(scope, panel.dataset.demoTabpanel);
});

// ============================================================================
// Tree Views Working Example
// ============================================================================
function ensureTreeSnapshot(scope) {
  if (!scope._initialTreeHtml) {
    const root = scope.querySelector("[data-demo-tree-root]");
    if (root) scope._initialTreeHtml = root.innerHTML;
  }
}

function setTreeStatus(scope, message) {
  const el = scope.querySelector("[data-demo-tree-status]");
  if (el) el.textContent = message;
}

function updateTreeCheckedCount(scope) {
  const countEl = scope.querySelector("[data-demo-tree-count]");
  if (!countEl) return;
  const checked = scope.querySelectorAll('[data-demo-tree-root] [data-tree-checkbox][aria-checked="true"]').length;
  countEl.textContent = `${checked} ${checked === 1 ? "item" : "items"} checked`;
}

function setTreeCheckboxVisual(btn, state) {
  const aria = state === "checked" ? "true" : state === "indeterminate" ? "mixed" : "false";
  btn.setAttribute("aria-checked", aria);
  btn.classList.remove("bg-brand-600", "border-brand-600", "text-white", "bg-white", "border-neutral-300", "text-transparent");
  if (state === "checked" || state === "indeterminate") {
    btn.classList.add("bg-brand-600", "border-brand-600", "text-white");
  } else {
    btn.classList.add("bg-white", "border-neutral-300", "text-transparent");
  }
  const iconName = state === "indeterminate" ? "general/minus" : "general/check";
  const opacityCls = state === "unchecked" ? " opacity-0" : "";
  btn.innerHTML = `<span data-icon="${iconName}" class="size-3 inline-flex items-center justify-center${opacityCls}" aria-hidden="true"></span>`;
  hydrateIcons(btn);
}

function syncTreeAncestors(item) {
  let parentGroup = item.parentElement?.closest("[data-tree-children]");
  while (parentGroup) {
    const parentItem = parentGroup.closest("[data-tree-item]");
    if (!parentItem) break;
    const parentCb = parentItem.querySelector(":scope > [data-tree-row] [data-tree-checkbox]");
    if (parentCb) {
      const childCbs = [...parentGroup.querySelectorAll(":scope > [data-tree-item] > [data-tree-row] [data-tree-checkbox]")];
      const states = childCbs.map((cb) => cb.getAttribute("aria-checked"));
      if (states.length && states.every((s) => s === "true")) {
        setTreeCheckboxVisual(parentCb, "checked");
      } else if (states.some((s) => s === "true" || s === "mixed")) {
        setTreeCheckboxVisual(parentCb, "indeterminate");
      } else {
        setTreeCheckboxVisual(parentCb, "unchecked");
      }
    }
    parentGroup = parentItem.parentElement?.closest("[data-tree-children]");
  }
}

function setTreeItemExpanded(item, expanded) {
  if (!item.hasAttribute("aria-expanded")) return;
  item.setAttribute("aria-expanded", String(expanded));
  const group = item.querySelector(":scope > [data-tree-children]");
  if (group) group.classList.toggle("hidden", !expanded);
  const icon = item.querySelector(":scope > [data-tree-row] [data-tree-toggle] [data-icon]");
  if (icon) icon.classList.toggle("rotate-90", expanded);
  requestAnimationFrame(applyFitScale);
}

function selectTreeItem(scope, item) {
  const row = item.querySelector(":scope > [data-tree-row]");
  if (!row) return;
  const isSel = item.getAttribute("aria-selected") === "true";
  const next = !isSel;
  item.setAttribute("aria-selected", String(next));
  row.classList.toggle("bg-neutral-50", next);
  row.classList.toggle("hover:bg-neutral-50", !next);
  const drag = row.querySelector("[data-tree-drag]");
  if (drag) {
    drag.classList.toggle("opacity-100", next);
    drag.classList.toggle("opacity-0", !next);
  }
  const label = row.querySelector("span.truncate")?.textContent?.trim() || "Item";
  setTreeStatus(scope, `${next ? "Selected" : "Deselected"} "${label}".`);
}

function applyTreeDemoOptions(scope) {
  const root = scope.querySelector("[data-demo-tree-root]");
  if (!root) return;
  const size = root.dataset.treeSize || "sm";
  const showCb = scope.querySelector('[data-demo-tree-opt="checkboxes"]')?.checked ?? true;
  const showIcons = scope.querySelector('[data-demo-tree-opt="icons"]')?.checked ?? true;
  const showLines = scope.querySelector('[data-demo-tree-opt="lines"]')?.checked ?? true;
  const showDrag = scope.querySelector('[data-demo-tree-opt="drag"]')?.checked ?? true;

  root.dataset.treeLines = showLines ? "true" : "false";

  root.querySelectorAll("[data-tree-row]").forEach((row) => {
    row.classList.toggle("px-2", size === "sm");
    row.classList.toggle("py-1.5", size === "sm");
    row.classList.toggle("p-2", size === "md");
    row.draggable = showDrag;

    const inner = row.querySelector(":scope > div.flex-1");
    if (inner) {
      inner.classList.toggle("gap-1.5", size === "sm");
      inner.classList.toggle("gap-2", size === "md");
      const media = inner.querySelector("img, [data-icon]:not([data-tree-drag] *)");
      if (media && !media.closest("[data-tree-drag]")) {
        media.classList.toggle("size-4", size === "sm");
        media.classList.toggle("size-5", size === "md");
        media.classList.toggle("hidden", !showIcons);
      }
    }

    const cb = row.querySelector("[data-tree-checkbox]");
    if (cb) cb.classList.toggle("hidden", !showCb);

    const drag = row.querySelector("[data-tree-drag]");
    if (drag) drag.classList.toggle("hidden", !showDrag);
  });

  requestAnimationFrame(applyFitScale);
}

function getVisibleTreeRows(root) {
  return [...root.querySelectorAll("[data-tree-row]")].filter((row) => !row.closest("[data-tree-children].hidden"));
}

previewRootEl.addEventListener("click", (e) => {
  const scope = e.target.closest?.("[data-demo-tree-scope]");
  if (!scope) return;
  ensureTreeSnapshot(scope);

  const sizeBtn = e.target.closest("[data-demo-tree-size]");
  if (sizeBtn) {
    const size = sizeBtn.dataset.demoTreeSize;
    const root = scope.querySelector("[data-demo-tree-root]");
    if (root) root.dataset.treeSize = size;
    scope.querySelectorAll("[data-demo-tree-size]").forEach((b) => {
      const active = b === sizeBtn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    applyTreeDemoOptions(scope);
    setTreeStatus(scope, `Switched density to ${size}.`);
    return;
  }

  const actionBtn = e.target.closest("[data-demo-tree-action]");
  if (actionBtn) {
    const action = actionBtn.dataset.demoTreeAction;
    const root = scope.querySelector("[data-demo-tree-root]");
    if (!root) return;
    if (action === "expand-all") {
      root.querySelectorAll("[data-tree-item][aria-expanded]").forEach((item) => setTreeItemExpanded(item, true));
      setTreeStatus(scope, "Expanded all folders.");
    } else if (action === "collapse-all") {
      root.querySelectorAll("[data-tree-item][aria-expanded]").forEach((item) => setTreeItemExpanded(item, false));
      setTreeStatus(scope, "Collapsed all folders.");
    } else if (action === "reset" && scope._initialTreeHtml) {
      root.innerHTML = scope._initialTreeHtml;
      root.dataset.treeSize = "sm";
      scope.querySelectorAll("[data-demo-tree-size]").forEach((b) => {
        const active = b.dataset.demoTreeSize === "sm";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      scope.querySelectorAll("[data-demo-tree-opt]").forEach((cb) => {
        cb.checked = true;
      });
      hydrateIcons(root);
      applyTreeDemoOptions(scope);
      updateTreeCheckedCount(scope);
      setTreeStatus(scope, "Reset tree to initial state.");
    }
    return;
  }

  const toggleBtn = e.target.closest("[data-tree-toggle]");
  if (toggleBtn) {
    const item = toggleBtn.closest("[data-tree-item]");
    if (item) {
      const next = item.getAttribute("aria-expanded") !== "true";
      setTreeItemExpanded(item, next);
      const label = item.querySelector(":scope > [data-tree-row] span.truncate")?.textContent?.trim() || "Folder";
      setTreeStatus(scope, `${next ? "Expanded" : "Collapsed"} "${label}".`);
    }
    return;
  }

  const cbBtn = e.target.closest("[data-tree-checkbox]");
  if (cbBtn) {
    const item = cbBtn.closest("[data-tree-item]");
    if (item) {
      const nextState = cbBtn.getAttribute("aria-checked") === "true" ? "unchecked" : "checked";
      setTreeCheckboxVisual(cbBtn, nextState);
      item.querySelectorAll("[data-tree-children] [data-tree-checkbox]").forEach((childCb) => {
        setTreeCheckboxVisual(childCb, nextState);
      });
      syncTreeAncestors(item);
      updateTreeCheckedCount(scope);
      const label = item.querySelector(":scope > [data-tree-row] span.truncate")?.textContent?.trim() || "Item";
      setTreeStatus(scope, `${nextState === "checked" ? "Checked" : "Unchecked"} "${label}".`);
    }
    return;
  }

  const row = e.target.closest("[data-tree-row]");
  if (row) {
    const item = row.closest("[data-tree-item]");
    if (item) selectTreeItem(scope, item);
  }
});

previewRootEl.addEventListener("change", (e) => {
  const scope = e.target.closest?.("[data-demo-tree-scope]");
  if (!scope) return;
  if (e.target.closest("[data-demo-tree-opt]")) {
    ensureTreeSnapshot(scope);
    applyTreeDemoOptions(scope);
  }
});

previewRootEl.addEventListener("keydown", (e) => {
  const row = e.target.closest?.("[data-tree-row]");
  if (!row) return;
  const scope = row.closest("[data-demo-tree-scope]");
  const root = scope?.querySelector("[data-demo-tree-root]");
  const item = row.closest("[data-tree-item]");
  if (!scope || !root || !item) return;

  const rows = getVisibleTreeRows(root);
  const idx = rows.indexOf(row);

  if (e.key === "ArrowDown") {
    e.preventDefault();
    rows[Math.min(idx + 1, rows.length - 1)]?.focus();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    rows[Math.max(idx - 1, 0)]?.focus();
  } else if (e.key === "Home") {
    e.preventDefault();
    rows[0]?.focus();
  } else if (e.key === "End") {
    e.preventDefault();
    rows[rows.length - 1]?.focus();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    if (item.hasAttribute("aria-expanded") && item.getAttribute("aria-expanded") !== "true") {
      setTreeItemExpanded(item, true);
    } else {
      const firstChild = item.querySelector(":scope > [data-tree-children] > [data-tree-item] > [data-tree-row]");
      firstChild?.focus();
    }
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    if (item.hasAttribute("aria-expanded") && item.getAttribute("aria-expanded") === "true") {
      setTreeItemExpanded(item, false);
    } else {
      const parentRow = item.parentElement?.closest("[data-tree-item]")?.querySelector(":scope > [data-tree-row]");
      parentRow?.focus();
    }
  } else if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    selectTreeItem(scope, item);
  }
});

let draggedTreeItem = null;

previewRootEl.addEventListener("dragstart", (e) => {
  const row = e.target.closest?.("[data-tree-row][draggable='true']");
  if (!row) return;
  const scope = row.closest("[data-demo-tree-scope]");
  if (scope) ensureTreeSnapshot(scope);
  draggedTreeItem = row.closest("[data-tree-item]");
  if (draggedTreeItem) {
    row.classList.add("opacity-50");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", row.querySelector("span.truncate")?.textContent?.trim() || "item");
  }
});

previewRootEl.addEventListener("dragover", (e) => {
  if (!draggedTreeItem) return;
  const targetRow = e.target.closest?.("[data-tree-row]");
  const targetItem = targetRow?.closest("[data-tree-item]");
  if (targetItem && targetItem !== draggedTreeItem && targetItem.parentElement === draggedTreeItem.parentElement) {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    targetRow.classList.add("ring-2", "ring-brand-500");
  }
});

previewRootEl.addEventListener("dragleave", (e) => {
  const targetRow = e.target.closest?.("[data-tree-row]");
  if (targetRow) targetRow.classList.remove("ring-2", "ring-brand-500");
});

previewRootEl.addEventListener("drop", (e) => {
  if (!draggedTreeItem) return;
  const targetRow = e.target.closest?.("[data-tree-row]");
  const targetItem = targetRow?.closest("[data-tree-item]");
  if (targetRow) targetRow.classList.remove("ring-2", "ring-brand-500");
  if (targetItem && targetItem !== draggedTreeItem && targetItem.parentElement === draggedTreeItem.parentElement) {
    e.preventDefault();
    const parent = targetItem.parentElement;
    const rect = targetRow.getBoundingClientRect();
    const insertAfter = e.clientY > rect.top + rect.height / 2;
    parent.insertBefore(draggedTreeItem, insertAfter ? targetItem.nextSibling : targetItem);
    const scope = targetItem.closest("[data-demo-tree-scope]");
    const label = draggedTreeItem.querySelector(":scope > [data-tree-row] span.truncate")?.textContent?.trim() || "Item";
    if (scope) setTreeStatus(scope, `Moved "${label}" within sibling group.`);
  }
});

previewRootEl.addEventListener("dragend", () => {
  if (draggedTreeItem) {
    const row = draggedTreeItem.querySelector(":scope > [data-tree-row]");
    if (row) row.classList.remove("opacity-50");
  }
  previewRootEl.querySelectorAll("[data-tree-row].ring-2").forEach((r) => r.classList.remove("ring-2", "ring-brand-500"));
  draggedTreeItem = null;
});
