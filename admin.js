/* 91.3 Ayclt FM — Internal Pages browser-tab branding
 * Safe enhancement only: does not alter AzuraCast controls, navigation,
 * station data, scheduling, playback, or API requests.
 */
(() => {
  "use strict";

  const prefix = "91.3 Ayclt FM Admin";
  const applyBranding = () => {
    const current = (document.title || "AzuraCast").trim();
    const clean = current.replace(/^91\.3 Ayclt FM Admin\s*[|—-]\s*/i, "");
    const next = clean.toLowerCase().includes("91.3 ayclt fm")
      ? clean
      : `${prefix} | ${clean}`;

    if (document.title !== next) document.title = next;
    document.documentElement.dataset.aycltAdminTheme = "true";
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyBranding, { once: true });
  } else {
    applyBranding();
  }

  const titleNode = document.querySelector("title");
  if (titleNode && "MutationObserver" in window) {
    new MutationObserver(applyBranding).observe(titleNode, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }
})();
