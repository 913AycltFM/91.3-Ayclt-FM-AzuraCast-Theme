/* 91.3 Ayclt FM — LibreTime-style admin structural hooks.
 * Adds stable styling hooks only; AzuraCast Vue components and actions remain native.
 */
(() => {
  "use strict";
  const applyAdminHooks = () => {
    document.documentElement.classList.add("ayclt-libre-admin");
    if (document.body) document.body.classList.add("ayclt-libre-admin");
    const targets = [
      ["#dashboard", "ayclt-libre-dashboard"],
      ["#dashboard_stations", "ayclt-libre-station-overview"],
      ["#profile-nowplaying", "ayclt-libre-master-panel"],
      ["#sidebar", "ayclt-libre-navigation"]
    ];
    for (const [selector, className] of targets) {
      document.querySelectorAll(selector).forEach((node) => node.classList.add(className));
    }
  };
  const applyBranding = () => {
    const prefix = "91.3 Ayclt FM Admin";
    const current = (document.title || "AzuraCast").trim();
    const clean = current.replace(/^91\.3 Ayclt FM Admin\s*[|—-]\s*/i, "");
    const next = clean.toLowerCase().includes("91.3 ayclt fm") ? clean : prefix + " | " + clean;
    if (document.title !== next) document.title = next;
    applyAdminHooks();
  };
  const start = () => {
    applyBranding();
    new MutationObserver(applyBranding).observe(document.documentElement, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
