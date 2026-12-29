/* 91.3 Ayclt FM — Public Pages branding and station awareness
 * Visual-only enhancement: does not change playback, metadata, schedules,
 * station settings, API requests, or AzuraCast controls.
 */
(() => {
  "use strict";

  const stations = {
    "91.3_ayclt_fm": "91.3 Ayclt FM",
    "91.3_ayclt_fm_hd2": "91.3 Ayclt FM HD2",
    "91.3_ayclt_fm_hd3": "91.3 Ayclt FM HD3",
    "91.3_ayclt_fm_hd4": "91.3 Ayclt FM HD4",
    "gaming_central_radio": "Gaming Central Radio"
  };

  const getStationName = () => {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const publicIndex = parts.indexOf("public");
    const slug = publicIndex >= 0 ? parts[publicIndex + 1] : "";
    return stations[slug] || "91.3 Ayclt FM";
  };

  const applyBranding = () => {
    const stationName = getStationName();
    const slogan = stationName.startsWith("91.3 Ayclt FM")
      ? " | La Marque TX #1 Hit Music Station"
      : "";
    const title = stationName + slogan;

    document.documentElement.dataset.aycltPublicTheme = "true";
    document.documentElement.dataset.aycltStation = stationName;

    if (document.title !== title) {
      document.title = title;
    }
  };

  const start = () => {
    applyBranding();

    const titleNode = document.querySelector("title");
    if (titleNode && "MutationObserver" in window) {
      new MutationObserver(applyBranding).observe(titleNode, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    window.addEventListener("popstate", applyBranding);
    window.addEventListener("hashchange", applyBranding);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
