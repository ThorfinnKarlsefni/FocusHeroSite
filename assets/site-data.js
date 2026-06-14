const SITE_APPS = {
  "focus-hero": {
    name: "Focus Hero",
    tagline: "A pixel focus timer for calmer work sessions.",
    description:
      "Focus Hero turns every focus session into a small pixel journey with fullscreen timers, animated heroes, and daily progress.",
    icon: "assets/AppIcon-1024.png",
    supportUrl: "https://github.com/ThorfinnKarlsefni/FocusHero-website/issues",
    copyright: "2026 Focus Hero",
    features: [
      "Focus and break timers",
      "Fullscreen pixel journey scenes",
      "Daily focus progress",
      "Local settings and progress storage"
    ],
    privacy: {
      collected: "Focus Hero stores timer settings and focus progress locally on your device. The app does not collect personal data on our servers.",
      tracking: "Focus Hero does not track you across apps or websites and does not use third-party advertising SDKs.",
      focus: "Focus Hero can be used alongside iOS Focus mode, but it does not read or change your Focus settings."
    }
  }
};

function normalizeSlug(value) {
  return (value || "")
    .toLowerCase()
    .replace(/focushero/g, "focus-hero")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function currentAppSlug() {
  const params = new URLSearchParams(window.location.search);
  const queryApp = normalizeSlug(params.get("app"));
  if (SITE_APPS[queryApp]) return queryApp;

  const parts = window.location.pathname.split("/").map(normalizeSlug).filter(Boolean);
  for (const part of parts) {
    if (SITE_APPS[part]) return part;
  }
  return "focus-hero";
}

function currentApp() {
  const slug = currentAppSlug();
  return { slug, ...SITE_APPS[slug] };
}

function privacyHref(app) {
  return `privacy.html?app=${encodeURIComponent(app.slug)}`;
}

function homeHref(app) {
  return `index.html?app=${encodeURIComponent(app.slug)}`;
}
