/**
 * Render the access-denied page based on `?tier=` and `?app=` query params.
 * Falls back to Tier 1 if `tier` is missing/invalid so the page never breaks.
 */
(function () {
  const params = new URLSearchParams(location.search);
  const rawTier = (params.get("tier") || "1").trim();
  const tierKey = ["1", "2", "3"].includes(rawTier) ? rawTier : "1";
  const tier = window.KLAR_TIERS[tierKey];

  const appName = (params.get("app") || "").trim();

  // ── Apply tier class ─────────────────────────────────────────────
  const card = document.getElementById("card");
  card.dataset.tier = tierKey;

  // ── Hero ─────────────────────────────────────────────────────────
  document.getElementById("badge").textContent = tier.icon;
  document.getElementById("title").textContent = tier.title;

  let subtitle = tier.subtitle;
  if (appName) {
    subtitle = `You were trying to access <strong>${escapeHTML(appName)}</strong>. ${subtitle}`;
  }
  document.getElementById("subtitle").innerHTML = subtitle;

  // ── Causes ───────────────────────────────────────────────────────
  document.getElementById("causes").innerHTML = tier.causes
    .map((c) => `<li>${c}</li>`).join("");

  // ── Steps (allow inline <code> from config) ──────────────────────
  document.getElementById("steps").innerHTML = tier.steps
    .map((s) => `<li>${s}</li>`).join("");

  // ── CTAs ─────────────────────────────────────────────────────────
  document.getElementById("cta-it").href =
    window.KLAR_DEFAULTS.slackUrl || "#";
  document.getElementById("cta-doc").href =
    tier.docUrl || window.KLAR_DEFAULTS.docUrl || "#";

  // ── Meta strip — context for IT to debug ─────────────────────────
  const meta = document.getElementById("meta");
  const items = [
    ["Tier", tierKey],
    ["App", appName || "—"],
    ["Time", new Date().toISOString().slice(0, 19) + "Z"],
    ["Page", location.search || "(no params)"],
  ];
  meta.innerHTML = items
    .map(([k, v]) => `<span><b>${k}:</b> ${escapeHTML(String(v))}</span>`)
    .join("");

  // ── Tab title ────────────────────────────────────────────────────
  document.title =
    `Tier ${tierKey} · ${appName ? appName + " · " : ""}Klar Security`;

  function escapeHTML(s) {
    return s.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;",
      '"': "&quot;", "'": "&#39;",
    }[c]));
  }
})();
