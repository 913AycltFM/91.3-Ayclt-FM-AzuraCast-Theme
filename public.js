/* 91.3 Ayclt FM — Public Pages browser-tab branding */
(() => {
  "use strict";

  const pageTitle = "91.3 Ayclt FM | La Marque TX #1 Hit Music Station";

  const setPageTitle = () => {
    if (document.title !== pageTitle) document.title = pageTitle;
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setPageTitle, { once: true });
  } else {
    setPageTitle();
  }

  // AzuraCast may update the document title during client-side navigation.
  const titleNode = document.querySelector("title");
  if (titleNode && "MutationObserver" in window) {
    new MutationObserver(setPageTitle).observe(titleNode, {
      childList: true,
      characterData: true,
      subtree: true
    });
  }
})();
