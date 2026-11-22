// A compact way to write skits (same objects as the long form in ../skits.js).
//
//   skit({ id, level, country, type, title, en, scene },
//     { key: ["Name", "voice", "f" | "m"] },          // cast
//     [["phrase", "meaning", { find, spicy, note }]],  // phrases (options optional)
//     [["key", "AI line", "English"],                  // the other person
//      ["me", "your line", "English", { alts }],       // you
//      ["me", [["option 1", "English"], ["option 2", "English"]]]]); // say either one
export function skit(meta, cast, phrases, lines) {
  return {
    ...meta,
    cast: Object.fromEntries(Object.entries(cast).map(([k, [name, voice, gender]]) => [k, { name, voice, gender }])),
    phrases: phrases.map(([es, en, opt]) => ({ es, en, ...(opt ?? {}) })),
    lines: lines.map(([who, es, en, opt]) => (Array.isArray(es)
      ? { who, choices: es.map(([e, n]) => ({ es: e, en: n })) }
      : { who, es, en, ...(opt ?? {}) })),
  };
}
