/* 91.3 Ayclt FM — LibreTime-style public page structural hooks.
 * Adds styling hooks only; does not replace or control AzuraCast's player.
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
    const parts = location.pathname.split("/").filter(Boolean);
    const index = parts.indexOf("public");
    return stations[index >= 0 ? parts[index + 1] : ""] || "91.3 Ayclt FM";
  };
  const applyPublicHooks = () => {
    document.documentElement.classList.add("ayclt-libre-public");
    if (document.body) document.body.classList.add("ayclt-libre-public");
    document.querySelectorAll(".public-page").forEach((node) => node.classList.add("ayclt-libre-listener-page"));
    document.querySelectorAll(".radio-player-widget").forEach((node) => node.classList.add("ayclt-libre-master-panel"));
  };
  const applyBranding = () => {
    const stationName = getStationName();
    const slogan = stationName.startsWith("91.3 Ayclt FM") ? " | La Marque TX #1 Hit Music Station" : "";
    document.documentElement.dataset.aycltPublicTheme = "true";
    document.documentElement.dataset.aycltStation = stationName;
    const title = stationName + slogan;
    if (document.title !== title) document.title = title;
    applyPublicHooks();
  };
  const start = () => {
    applyBranding();
    new MutationObserver(applyBranding).observe(document.documentElement, { childList: true, subtree: true });
    window.addEventListener("popstate", applyBranding);
    window.addEventListener("hashchange", applyBranding);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
