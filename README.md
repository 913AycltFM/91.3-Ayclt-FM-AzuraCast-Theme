# 91.3 Ayclt FM AzuraCast Theme

A broadcast-inspired theme for the **AzuraCast** public listener pages and internal administration interface.

- **Station:** 91.3 Ayclt FM
- **Community:** La Marque, Texas
- **Tagline:** La Marque TX #1 Hit Music Station
- **Palette:** broadcast red, charcoal, white, and muted gray

## Repository files

| File | Purpose |
| --- | --- |
| [main.css](main.css) | Shared colors, components, forms, tables, and responsive base styling |
| [public.css](public.css) | Public listener pages; imports the shared stylesheet |
| [admin.css](admin.css) | Internal/admin pages; imports the shared stylesheet |
| [public.js](public.js) | Optional browser-tab title branding for public pages |\n| [admin.js](admin.js) | Optional browser-tab title branding for internal/admin pages |

## Install in AzuraCast

Open **Administration → Custom Branding** (commonly available at `/admin/branding`). AzuraCast provides separate custom CSS fields for public and internal pages.

### 1. Public Pages CSS

Paste this into **Custom CSS for Public Pages**:

```css
@import url("https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/public.css");
```

### 2. Internal Pages CSS

Paste this into **Custom CSS for Internal Pages**:

```css
@import url("https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/admin.css");
```

### 3. Optional Public Pages JavaScript

The script sets the browser tab title to **91.3 Ayclt FM | La Marque TX #1 Hit Music Station**. It does not change the visible page content or player behavior.

Paste this into **Custom JS for Public Pages**:

```javascript
const script = document.createElement("script");
script.src = "https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/public.js";
script.defer = true;
document.head.appendChild(script);
```

Skip this step if you do not want custom browser-tab branding.

### 4. Optional Internal Pages JavaScript

The admin script brands the browser tab as **91.3 Ayclt FM Admin** while retaining the current AzuraCast page title. It does not change navigation, station settings, scheduling, playback, or API requests.

Paste this into **Custom JS for Internal Pages**:

```javascript
const script = document.createElement("script");
script.src = "https://cdn.jsdelivr.net/gh/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme@main/admin.js";
script.defer = true;
document.head.appendChild(script);
```

### 5. Save and verify

1. Save the Custom Branding settings.
2. Open the Main, HD2, HD3, and HD4 public pages.
3. Check the internal administration interface separately.
4. Hard-refresh with **Ctrl + F5** (or clear the page cache) after saving.

## Direct stylesheet URLs

- [Shared stylesheet](https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/main.css)
- [Public stylesheet](https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/public.css)
- [Internal/admin stylesheet](https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/admin.css)
- [Public JavaScript](https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/public.js)\n- [Internal/admin JavaScript](https://raw.githubusercontent.com/913AycltFM/91.3-Ayclt-FM-AzuraCast-Theme/main/admin.js)

## Compatibility and safety notes

- This is a CSS/JavaScript customization layer; it does not replace AzuraCast components or alter station, streaming, scheduling, or playlist settings.
- The theme uses common Bootstrap and page-level selectors, but AzuraCast markup can change between releases. A selector may need adjustment for the exact installed version.
- Public listener pages and internal pages use separate AzuraCast branding fields. Apply each stylesheet only in its matching field.
- The admin stylesheet is a visual customization, not a guarantee that every admin screen or component has been covered.
- Verify the result in your own AzuraCast installation after applying it. This repository update alone does not deploy the theme to the server.
- Browser caching may delay changes; hard-refresh after saving.

## Design goals

- Consistent 91.3 Ayclt FM identity across public listener pages and internal pages.
- Red accents with dark charcoal surfaces and readable white text.
- Responsive spacing and accessible keyboard focus indicators.
- Preserve AzuraCast's existing player and administrative functionality.

## Official AzuraCast documentation

- [Using Custom CSS](https://www.azuracast.com/docs/administration/css/)
- [Using Custom JavaScript](https://www.azuracast.com/docs/administration/customization/)
