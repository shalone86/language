// Know You icon: the Polar World bear-hug bear hugging a round mirror, with its own face looking back.
//   node icon.cjs   → writes icon.svg, icon-maskable.svg here and ../public/icon.svg
const fs = require("fs");
const src = fs.readFileSync(`${__dirname}/../../design/polar-world/3-bear-hug.svg`, "utf8").split("\n");
const NAVY = "#1b2a4a", PURPLE = "#7b2cbf";
const face = src.slice(2, 9).join("\n"); // ears and head, centred near 256,190
const mirror = `
  <circle cx="256" cy="372" r="134" fill="${PURPLE}" stroke="${NAVY}" stroke-width="10"/>
  <clipPath id="glass"><circle cx="256" cy="372" r="106"/></clipPath>
  <circle cx="256" cy="372" r="108" fill="#cfe9fb" stroke="${NAVY}" stroke-width="8"/>
  <g clip-path="url(#glass)">
    <g transform="translate(256 400) scale(0.66) translate(-256 -190)">${face}</g>
    <path d="M166 420 L236 276 M188 446 L210 400" stroke="#ffffff" stroke-opacity="0.75" stroke-width="12" stroke-linecap="round"/>
  </g>`;
const globe = src.findIndex((l) => l.includes('cy="372" r="134"')), end = src.findIndex((l, i) => i > globe && l.trim() === "</g>");
const art = [...src.slice(2, globe), mirror, ...src.slice(end + 1)].join("\n").replace(/<\/svg>\s*$/, "");
const out = (scale, rx) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><rect width="512" height="512"${rx ? ` rx="${rx}"` : ""} fill="#e8f6fd"/><g transform="translate(256 256) scale(${scale}) translate(-256 -297)">${art}</g></svg>\n`;
fs.writeFileSync(`${__dirname}/icon.svg`, out(0.86, 112));
fs.writeFileSync(`${__dirname}/icon-maskable.svg`, out(0.74));
fs.writeFileSync(`${__dirname}/../public/icon.svg`, out(0.86, 112));
