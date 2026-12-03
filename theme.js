// Coquette — theme.js
// - In-app menu (avatar menu > Coquette): color schemes, decorations, heart cursor
// - Tags elements Spotify gives no stable hook for (lyrics preview card,
//   verified badge, sticky filter bar) so user.css can paint them.
(function coquette() {
  "use strict";

  const SCHEMES = {
  "base": {
    "label": "Blush Pink",
    "colors": {
      "text": "4A2331",
      "subtext": "8F566D",
      "main": "FFF6F8",
      "main-elevated": "FFEEF2",
      "highlight": "FFE3EA",
      "highlight-elevated": "FFD6E1",
      "sidebar": "FFEEF3",
      "player": "FFE6EC",
      "card": "FFFBFC",
      "shadow": "F2C6D2",
      "selected-row": "7A3A50",
      "button": "DE5F86",
      "button-active": "F27A9E",
      "button-disabled": "F5CCD8",
      "tab-active": "FFD6E1",
      "notification": "DE5F86",
      "notification-error": "B3263E",
      "equalizer": "DE5F86",
      "misc": "F6C6D3"
    }
  },
  "cherry": {
    "label": "Cherry Cream",
    "colors": {
      "text": "3B1A20",
      "subtext": "8E5E52",
      "main": "FFF8EF",
      "main-elevated": "FFF0E0",
      "highlight": "FBE6DA",
      "highlight-elevated": "F6D9CA",
      "sidebar": "FFF1E4",
      "player": "FFE9D8",
      "card": "FFFCF7",
      "shadow": "EBCFC0",
      "selected-row": "8A2A3A",
      "button": "B5233D",
      "button-active": "D13A55",
      "button-disabled": "EBCBBE",
      "tab-active": "FBE0D2",
      "notification": "B5233D",
      "notification-error": "8E1A2E",
      "equalizer": "B5233D",
      "misc": "EEC9BC"
    }
  },
  "ribbon": {
    "label": "Baby Blue Ribbon",
    "colors": {
      "text": "25394F",
      "subtext": "58728F",
      "main": "F4F9FF",
      "main-elevated": "EAF3FD",
      "highlight": "DEEBFA",
      "highlight-elevated": "D0E3F7",
      "sidebar": "EBF4FE",
      "player": "E3EFFC",
      "card": "FBFDFF",
      "shadow": "C7DAEE",
      "selected-row": "3F6591",
      "button": "4F8FCB",
      "button-active": "7DB3E3",
      "button-disabled": "C9DCEF",
      "tab-active": "D0E3F7",
      "notification": "4F8FCB",
      "notification-error": "B3263E",
      "equalizer": "4F8FCB",
      "misc": "C5D9EE"
    }
  },
  "lilac": {
    "label": "Lilac Lace",
    "colors": {
      "text": "3A2552",
      "subtext": "785C98",
      "main": "FAF5FF",
      "main-elevated": "F2E9FC",
      "highlight": "EBDDF8",
      "highlight-elevated": "E1CFF3",
      "sidebar": "F3EAFC",
      "player": "ECDFF8",
      "card": "FEFBFF",
      "shadow": "D9C6EC",
      "selected-row": "5E3C8F",
      "button": "9B72CF",
      "button-active": "B58EE3",
      "button-disabled": "D8C8EC",
      "tab-active": "E1CFF3",
      "notification": "9B72CF",
      "notification-error": "B3263E",
      "equalizer": "9B72CF",
      "misc": "DCC9EE"
    }
  },
  "midnight": {
    "label": "Midnight Rose",
    "colors": {
      "text": "FFE9EF",
      "subtext": "C99AAB",
      "main": "140A0F",
      "main-elevated": "1D0F15",
      "highlight": "2A141D",
      "highlight-elevated": "361A25",
      "sidebar": "0E0508",
      "player": "0E0508",
      "card": "1B0D13",
      "shadow": "000000",
      "selected-row": "FFC9D8",
      "button": "F28AAB",
      "button-active": "FFA8C2",
      "button-disabled": "4A2A36",
      "tab-active": "361A25",
      "notification": "F28AAB",
      "notification-error": "FF5A6E",
      "equalizer": "F28AAB",
      "misc": "3A1E29"
    }
  }
};

  const KEYS = {
    scheme: "coquette:scheme",
    plain: "coquette:plain",
    cursor: "coquette:cursor",
  };
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  const root = document.documentElement;

  const hexToRgb = (hex) => {
    const h = hex.replace("#", "");
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  };
  function setColor(name, hex) {
    const h = hex.replace("#", "");
    root.style.setProperty("--spice-" + name, "#" + h);
    root.style.setProperty("--spice-rgb-" + name, hexToRgb(h).join(","));
  }

  /* ---------- state ---------- */
  // `current` stays null until the user picks a scheme in the menu, so the
  // scheme chosen via color.ini / Marketplace is respected on first run.
  let current = store.get(KEYS.scheme);
  if (!SCHEMES[current]) current = null;
  let decorOn = store.get(KEYS.plain) !== "1";
  let cursorOn = store.get(KEYS.cursor) === "1";

  function applyScheme(key) {
    if (!SCHEMES[key]) return;
    current = key;
    store.set(KEYS.scheme, key);
    const colors = SCHEMES[key].colors;
    for (const name in colors) setColor(name, colors[name]);
  }
  function applyDecor(on) {
    decorOn = on;
    store.set(KEYS.plain, on ? "0" : "1");
    root.toggleAttribute("data-cq-plain", !on);
  }
  function applyCursor(on) {
    cursorOn = on;
    store.set(KEYS.cursor, on ? "1" : "0");
    root.toggleAttribute("data-cq-cursor", on);
  }

  // apply immediately to avoid a flash of the default colors
  if (current) applyScheme(current);
  applyDecor(decorOn);
  applyCursor(cursorOn);

  /* ---------- avatar menu ---------- */
  async function buildMenu() {
    while (!(window.Spicetify && Spicetify.Menu && Spicetify.Player)) {
      await new Promise((r) => setTimeout(r, 200));
    }
    const keys = Object.keys(SCHEMES);
    const schemeItems = keys.map((key) =>
      new Spicetify.Menu.Item(SCHEMES[key].label, key === current, () => {
        applyScheme(key);
        schemeItems.forEach((it, i) => it.setState(keys[i] === key));
      })
    );
    const decorItem = new Spicetify.Menu.Item("Decorations (bows & hearts)", decorOn, (self) => {
      const on = !self.isEnabled;
      self.setState(on);
      applyDecor(on);
    });
    const cursorItem = new Spicetify.Menu.Item("Heart cursor", cursorOn, (self) => {
      const on = !self.isEnabled;
      self.setState(on);
      applyCursor(on);
    });
    new Spicetify.Menu.SubMenu("Coquette", [...schemeItems, decorItem, cursorItem]).register();
  }
  buildMenu();

  /* ---------- element tagging (lyrics preview card, verified badge) ---------- */
  // Titles are matched in a few languages so the theme works on non-English clients.
  const LYRICS_TITLE = /^(lyrics preview|prévia da letra|pré-visualização da letra|vista previa de la letra)$/i;
  const VERIFIED = /verified|verificad/i;
  let lyricsCard = null;

  function paintLyricsCard() {
    if (!document.body) return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) =>
        LYRICS_TITLE.test((n.nodeValue || "").trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT,
    });
    let node;
    while ((node = walker.nextNode())) {
      const title = node.parentElement;
      if (!title) continue;
      let el = title, card = null;
      for (let i = 0; i < 6 && el && el !== document.body; i++) {
        const w = el.getBoundingClientRect().width;
        if (w > 0 && w < 700 && parseFloat(getComputedStyle(el).borderTopLeftRadius) > 0) { card = el; break; }
        el = el.parentElement;
      }
      title.setAttribute("data-cq-title", "");
      if (card) { card.setAttribute("data-cq-lyrics", ""); lyricsCard = card; }
    }
  }

  function tagVerified() {
    document
      .querySelectorAll(
        '[aria-label*="erified" i],[aria-label*="erificad" i],[data-testid*="erified" i],[title*="erified" i],[class*="erifiedBadge"]'
      )
      .forEach((el) => {
        const svg = el.matches("svg") ? el : el.querySelector("svg");
        if (svg && !svg.hasAttribute("data-cq-verified")) svg.setAttribute("data-cq-verified", "");
      });
    document.querySelectorAll("svg > title").forEach((t) => {
      if (VERIFIED.test(t.textContent || "")) t.parentElement.setAttribute("data-cq-verified", "");
    });
  }

  /* Sticky filter bar (chips) inside the main view: tag the first ancestor that has a fill. */
  const hasFill = (bg) => {
    if (!bg || bg === "transparent") return false;
    const m = bg.match(/\/\s*([\d.]+)\s*\)/) || bg.match(/rgba\([^)]*,\s*([\d.]+)\)/);
    return m ? parseFloat(m[1]) > 0.05 : true;
  };
  function tagStickyBars() {
    document.querySelectorAll('[data-encore-id="chip"]').forEach((chip) => {
      if (!chip.closest('main, [role="main"], #main-view, .Root__main-view, .main-view-container')) return;
      let el = chip.parentElement;
      for (let i = 0; i < 6 && el && el !== document.body; i++) {
        if (el.hasAttribute("data-cq-sticky")) return;
        if (el.getBoundingClientRect().height < 160 && hasFill(getComputedStyle(el).backgroundColor)) {
          el.setAttribute("data-cq-sticky", "");
          return;
        }
        el = el.parentElement;
      }
    });
  }

  // throttled + idle: at most ~1 scan/second, skipped while the window is hidden
  let pending = false;
  let lastRun = 0;
  function scan() {
    pending = false;
    lastRun = Date.now();
    if (document.hidden) return;
    tagVerified();
    tagStickyBars();
    if (!(lyricsCard && lyricsCard.isConnected)) paintLyricsCard();
  }
  function schedule() {
    if (pending) return;
    pending = true;
    const wait = Math.max(400, 1000 - (Date.now() - lastRun));
    setTimeout(() => {
      if ("requestIdleCallback" in window) requestIdleCallback(scan, { timeout: 1500 });
      else scan();
    }, wait);
  }
  function start() {
    new MutationObserver((muts) => {
      for (const m of muts) if (m.addedNodes.length) { schedule(); return; }
    }).observe(document.body, { childList: true, subtree: true });
    schedule();
  }
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
