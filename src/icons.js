const iconModules = import.meta.glob("/foundations/icons/*/*.svg", {
  query: "?raw",
  import: "default",
});

const svgCache = new Map();
let uniqueIdCounter = 0;

function loadSvgText(name) {
  if (svgCache.has(name)) {
    return svgCache.get(name);
  }

  let promise;
  if (name.startsWith("misc/")) {
    const url = `/assets/misc-icons/${name.slice(5)}.svg`;
    promise = fetch(url)
      .then((res) => (res.ok ? res.text() : null))
      .catch(() => null);
  } else {
    const key = `/foundations/icons/${name}.svg`;
    const loader = iconModules[key];
    promise = loader ? loader().catch(() => null) : Promise.resolve(null);
  }

  svgCache.set(name, promise);
  return promise;
}

function scopeSvgIds(svgText) {
  if (!svgText.includes('id="')) return svgText;
  const suffix = `_h${++uniqueIdCounter}`;
  const ids = new Set();
  const scoped = svgText.replace(/\bid="([^"]+)"/g, (_, id) => {
    ids.add(id);
    return `id="${id}${suffix}"`;
  });
  if (ids.size === 0) return svgText;

  return scoped
    .replace(/url\(#([^)]+)\)/g, (match, id) =>
      ids.has(id) ? `url(#${id}${suffix})` : match
    )
    .replace(/(xlink:href|href)="#([^"]+)"/g, (match, attr, id) =>
      ids.has(id) ? `${attr}="#${id}${suffix}"` : match
    );
}

async function hydrateElement(el) {
  if (!el || el.dataset.iconHydrated === "true") return;
  const name = el.getAttribute("data-icon");
  if (!name) return;

  el.dataset.iconHydrated = "loading";
  const rawSvg = await loadSvgText(name);
  if (!rawSvg || !el.isConnected) {
    delete el.dataset.iconHydrated;
    return;
  }

  const scoped = scopeSvgIds(rawSvg.trim());
  let svg = null;
  if (scoped.includes("<foreignObject") && typeof DOMParser !== "undefined") {
    const doc = new DOMParser().parseFromString(scoped, "image/svg+xml");
    if (!doc.querySelector("parsererror")) {
      svg = document.importNode(doc.documentElement, true);
    }
  }
  if (!svg) {
    const tpl = document.createElement("template");
    tpl.innerHTML = scoped;
    svg = tpl.content.firstElementChild;
  }
  if (!svg || svg.tagName.toLowerCase() !== "svg") {
    delete el.dataset.iconHydrated;
    return;
  }

  svg.setAttribute("class", "size-full");
  if (!el.hasAttribute("aria-label") && !el.hasAttribute("aria-hidden")) {
    svg.setAttribute("aria-hidden", "true");
  }
  el.replaceChildren(svg);
  el.dataset.iconHydrated = "true";
}

/**
 * Hydrate all `[data-icon]` placeholders inside `rootEl`:
 * - `<category>/<name>` -> `foundations/icons/<category>/<name>.svg`
 * - `misc/<category>/<name>` -> `public/assets/misc-icons/<category>/<name>.svg`
 */
export async function hydrateIcons(rootEl) {
  if (!rootEl) return;
  const targets = Array.from(rootEl.querySelectorAll("[data-icon]"));
  if (targets.length === 0) return;

  if (targets.length <= 40 || typeof IntersectionObserver === "undefined") {
    await Promise.all(targets.map(hydrateElement));
    return;
  }

  let remaining = targets.length;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        remaining -= 1;
        hydrateElement(entry.target);
      }
      if (remaining <= 0) {
        observer.disconnect();
      }
    },
    { rootMargin: "600px 0px" }
  );

  for (const el of targets) {
    observer.observe(el);
  }
}
