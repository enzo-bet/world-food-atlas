/* World Food Atlas: drawings for entries with no free photo, picked from what the food or drink is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const plate = `<ellipse cx="110" cy="104" rx="70" ry="18" fill="#f4f1ea" stroke="#c9c2b2" stroke-width="2"/><ellipse cx="110" cy="102" rx="48" ry="11" fill="#e9e4d8"/>`;
  const E = {
    dish: h => `${plate}<path d="M76 100q4-24 34-26q30 2 34 26z" fill="hsl(${h} 55% 50%)"/><circle cx="96" cy="88" r="5" fill="hsl(${(h + 100) % 360} 55% 45%)"/><circle cx="118" cy="84" r="4" fill="#f2d16b"/><circle cx="128" cy="92" r="5" fill="hsl(${(h + 200) % 360} 45% 40%)"/><path d="M100 56q6-10 0-18M116 58q6-10 0-18" stroke="#c9c2b2" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    soup: h => `<path d="M58 80h104q-4 40-52 44q-48-4-52-44z" fill="#f4f1ea" stroke="#c9c2b2" stroke-width="2"/><ellipse cx="110" cy="80" rx="52" ry="10" fill="hsl(${h} 60% 45%)"/><circle cx="96" cy="79" r="4" fill="#7fbf6e"/><circle cx="122" cy="81" r="3" fill="#f2d16b"/><path d="M96 58q6-10 0-18M116 60q6-10 0-18" stroke="#c9c2b2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M150 72l26-34" stroke="#a9a9a9" stroke-width="5" stroke-linecap="round"/>`,
    salad: h => `<path d="M58 84h104q-4 34-52 38q-48-4-52-38z" fill="#d9ece2" stroke="#9fbfae" stroke-width="2"/>${[[78, 76, "#6fbf5a"], [96, 70, "#8fd16f"], [118, 70, "#5aa84a"], [138, 76, "#7fc860"]].map(([x, y, c]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="9" fill="${c}"/>`).join("")}<circle cx="104" cy="74" r="7" fill="#e5483a"/><circle cx="126" cy="78" r="6" fill="#e5483a"/>`,
    sandwich: h => `<path d="M54 92l56-40 56 40z" fill="#e8c27a" stroke="#b08a43" stroke-width="2"/><path d="M58 92h104v8H58z" fill="#7fbf5a"/><path d="M58 100h104v8H58z" fill="#e5483a"/><path d="M58 108h104v6H58z" fill="#f2d16b"/><path d="M54 114h112l-6 10H60z" fill="#e8c27a" stroke="#b08a43" stroke-width="2"/>`,
    noodle: h => `<path d="M58 80h104q-4 40-52 44q-48-4-52-44z" fill="hsl(${h} 50% 45%)"/><ellipse cx="110" cy="80" rx="52" ry="10" fill="#f6e3a8"/><path d="M76 80q10-8 20 0t20 0t20 0" fill="none" stroke="#e8c25a" stroke-width="4"/><path d="M128 30l-12 60M142 30l-16 60" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>`,
    bread: h => `<path d="M48 104q0-46 62-48q62 2 62 48q0 12-12 12H60q-12 0-12-12z" fill="#d9a050" stroke="#9a6a2a" stroke-width="3"/><path d="M78 74l10 18M104 66l8 22M130 68l6 20" stroke="#f3d39a" stroke-width="5" stroke-linecap="round"/>`,
    cake: h => `<path d="M60 112V76l90-26v62z" fill="#f6e3c4"/><path d="M60 76l90-26v14L60 90z" fill="hsl(${h} 70% 70%)"/><path d="M60 98l90-22v8L60 106z" fill="hsl(${h} 70% 70%)"/><path d="M150 50v62" stroke="#d9c2a0" stroke-width="2"/><circle cx="108" cy="58" r="8" fill="#d6354a"/><path d="M108 50q4-8 10-8" stroke="#3a7a2a" stroke-width="3" fill="none"/>`,
    cheese: h => `<path d="M50 108V78l112-30v60z" fill="#f2c94c" stroke="#c49a20" stroke-width="3"/><path d="M50 78l112-30 6 6L56 84z" fill="#f7da78"/>${[[76, 94, 7], [104, 88, 5], [130, 96, 8], [148, 80, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#d9a52a"/>`).join("")}`,
    meat: h => `<path d="M46 86q0-14 14-14h100q14 0 14 14t-14 14H60q-14 0-14-14z" fill="#b5523e" stroke="#7a2e22" stroke-width="3"/>${[70, 96, 122, 148].map(x => `<ellipse cx="${x}" cy="84" rx="4" ry="2.5" fill="#f2d6c4"/>`).join("")}<path d="M46 86h-8M174 86h8" stroke="#7a2e22" stroke-width="4" stroke-linecap="round"/>`,
    sauce: h => `<path d="M94 30h32v14q14 8 14 28v44q0 8-8 8H88q-8 0-8-8V72q0-20 14-28z" fill="hsl(${h} 70% 42%)"/><rect x="92" y="22" width="36" height="12" rx="3" fill="#2c2c2c"/><rect x="86" y="70" width="48" height="30" rx="4" fill="#f4f1ea"/><path d="M96 85h28" stroke="hsl(${h} 70% 42%)" stroke-width="4"/>`,
    coffee: h => `<path d="M62 64h80v28q0 30-40 30t-40-30z" fill="#f4f1ea" stroke="#c9c2b2" stroke-width="2"/><ellipse cx="102" cy="64" rx="40" ry="8" fill="#6b3f22"/><path d="M142 72q22 0 18 18t-20 10" fill="none" stroke="#c9c2b2" stroke-width="6"/><path d="M90 46q6-10 0-18M110 46q6-10 0-18" stroke="#c9c2b2" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="102" cy="124" rx="56" ry="6" fill="#e9e4d8"/>`,
    wine: h => `<path d="M88 30h44q4 44-22 54q-26-10-22-54z" fill="#f4f8fb" fill-opacity=".5" stroke="#a9b8c6" stroke-width="2"/><path d="M90 50h40q-2 26-20 32q-18-6-20-32z" fill="hsl(${(h % 40) + 340} 70% 32%)"/><path d="M110 84v34M88 122h44" stroke="#a9b8c6" stroke-width="3" stroke-linecap="round"/>`,
    beer: h => `<rect x="76" y="44" width="56" height="78" rx="6" fill="#f2b53a" stroke="#c78b1a" stroke-width="2"/><path d="M76 52q4-20 28-16q22-8 28 16z" fill="#fffaf0"/><path d="M132 62h12q10 0 10 12v18q0 12-10 12h-12" fill="none" stroke="#c78b1a" stroke-width="6"/>${[[92, 80], [104, 96], [116, 74], [96, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".6"/>`).join("")}`,
    cocktail: h => `<path d="M66 40h88l-44 44z" fill="hsl(${h} 70% 60%)" fill-opacity=".85" stroke="#a9b8c6" stroke-width="2"/><path d="M110 84v34M88 122h44" stroke="#a9b8c6" stroke-width="3" stroke-linecap="round"/><circle cx="140" cy="40" r="10" fill="#f2d16b" stroke="#c9a520"/><path d="M84 30l22 24" stroke="#d6354a" stroke-width="3"/><circle cx="108" cy="56" r="5" fill="#3a7a2a"/>`,
    hat: h => `<path d="M70 92q-24-6-16-30q10-18 30-10q8-22 26-20q18-2 26 20q20-8 30 10q8 24-16 30z" fill="#fff" stroke="#c9c2b2" stroke-width="3"/><rect x="72" y="90" width="76" height="26" rx="4" fill="#fff" stroke="#c9c2b2" stroke-width="3"/><path d="M90 92v22M110 92v22M130 92v22" stroke="#e9e4d8" stroke-width="3"/>`,
    shop: h => `<rect x="52" y="60" width="116" height="64" fill="#f4f1ea" stroke="#9a8f7a" stroke-width="2"/><path d="M46 60l10-24h108l10 24z" fill="hsl(${h} 60% 45%)"/>${[56, 76, 96, 116, 136, 156].map((x, i) => `<path d="M${x} 60q10 12 20 0" fill="${i % 2 ? "#fff" : `hsl(${h} 60% 45%)`}" stroke="#9a8f7a"/>`).join("")}<rect x="66" y="78" width="40" height="30" fill="#bcd7ea"/><rect x="118" y="78" width="30" height="46" fill="#8a5a2b"/>`,
    world: h => `${plate}<circle cx="110" cy="80" r="30" fill="#2f5d8a"/><path d="M96 66q8 4 6 12t6 10q4 6-2 12M118 56q-4 8 4 10t10 10q2 6 8 4" fill="none" stroke="#7fbf6e" stroke-width="6" stroke-linecap="round"/><path d="M50 60l10 50M170 60l-10 50" stroke="#a9a9a9" stroke-width="5" stroke-linecap="round"/>`
  };
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "")).toLowerCase();
    if (k === "soup") return /salad/.test(t) ? "salad" : /sandwich|burger|hot dog|sub\b/.test(t) ? "sandwich" : "soup";
    if (k === "noodle") return /rice|risotto|paella|pilaf|biryani/.test(t) ? "dish" : "noodle";
    if (k === "bread") return /cake|pie|tart/.test(t) ? "cake" : "bread";
    if (k === "dessert") return "cake"; if (k === "cheese") return "cheese"; if (k === "meat") return "meat"; if (k === "sauce") return "sauce";
    if (k === "snack") return /sandwich|burger|hot dog|kebab|taco|wrap/.test(t) ? "sandwich" : /bread|pretzel|bun/.test(t) ? "bread" : "dish";
    if (k === "drink") return /tea|coffee|espresso|latte|cappuccino|cocoa|chocolate/.test(t) ? "coffee" : "beer";
    if (k === "alcohol") return /beer|ale|lager|stout|porter|pilsner|ipa|bock|weiss/.test(t) ? "beer" : /cocktail|martini|margarita|mojito|daiquiri|spritz/.test(t) ? "cocktail" : /wine|champagne|sherry|port|vermouth|cava|prosecco/.test(t) ? "wine" : "cocktail";
    if (k === "cuisine") return "world"; if (k === "restaurant") return "shop"; if (k === "chef") return "hat";
    return /soup|stew|broth|curry/.test(t) ? "soup" : /salad/.test(t) ? "salad" : "dish";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="76" r="62" fill="hsl(${h} 45% 35%)" opacity=".3"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#fff6ea" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.FoodArt = { draw, E };
})();
