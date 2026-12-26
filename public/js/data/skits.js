import { ES } from "./skits/es.js";
import { CO } from "./skits/co.js";
import { AR } from "./skits/ar.js";
import { PE } from "./skits/pe.js";
import { CL } from "./skits/cl.js";
import { PR } from "./skits/pr.js";
import { MX1 } from "./skits/mx1.js";
import { MX2 } from "./skits/mx2.js";
import { MX3 } from "./skits/mx3.js";
import { MX4 } from "./skits/mx4.js";
import { MXV1 } from "./skits/mx-vida1.js";
import { MXV2 } from "./skits/mx-vida2.js";
import { MXV3 } from "./skits/mx-vida3.js";
import { MXV4 } from "./skits/mx-vida4.js";

// The skits. Plain data: add a skit by adding an object here (test/data.test.js checks it).
//
// skit = {
//   id, level (1–4), country (key of COUNTRIES), title (Spanish), en (English title),
//   scene: what's happening, in English (read before you start),
//   cast: { key: { name, voice (Aura-2 Spanish voice), gender: "f"|"m" } },
//   phrases: [{ es, en, note?, find?: [spellings to highlight], spicy?: true }],
//   lines: [
//     { who: <cast key>, es, en },                       // the AI says it
//     { who: "me", es, en, alts?: [other ways to say it] }, // you say it
//     { who: "me", choices: [{ es, en }, …] },            // say any one of these
//   ],
// }
//
// Every skit has a type (see TYPES). New skits live in skits/<country><level>.js, written with the
// compact builder in skits/build.js; the original 16 are below in the long form.
//
// The lines are written so that "me" never has to pick a gendered word (nervioso/nerviosa),
// so anyone can say them as-is.

export const COUNTRIES = {
  mx: { flag: "🇲🇽", name: "México" },
  es: { flag: "🇪🇸", name: "España" },
  co: { flag: "🇨🇴", name: "Colombia" },
  ar: { flag: "🇦🇷", name: "Argentina" },
  pe: { flag: "🇵🇪", name: "Perú" },
  cl: { flag: "🇨🇱", name: "Chile" },
  pr: { flag: "🇵🇷", name: "Puerto Rico y el Caribe" },
};

// Six areas of everyday life. In Mexico every level has at least three of each, elsewhere at least one.
export const TYPES = {
  casa: { icon: "🏠", name: "Casa", en: "Home & chores" },
  trabajo: { icon: "💼", name: "Trabajo", en: "Work" },
  escuela: { icon: "🎒", name: "Escuela", en: "School" },
  calle: { icon: "🚦", name: "Calle", en: "Street, transport & police" },
  gente: { icon: "🤝", name: "Gente", en: "Meeting people, friends & family" },
  mandados: { icon: "🛒", name: "Mandados", en: "Errands: food, shopping, doctor" },
};

// Levels get harder through the skits themselves (longer lines, more slang, faster voices,
// more countries). Inside every skit, three rounds take the written help away step by step
// (see ROUNDS in progress.js). echo: in round 1 the AI says your line first (Settings can change it).
export const LEVELS = [
  { n: 1, name: "Calentando", en: "Warming up", echo: true, rate: 0.9, unlockAfter: 0,
    blurb: "Short everyday chats. In round 1 you hear each of your lines first, then say it back." },
  { n: 2, name: "Agarrando la onda", en: "Getting the hang of it", echo: false, rate: 0.95, unlockAfter: 5,
    blurb: "Longer scenes, two voices. Read your line and say it — tap 👂 if you want to hear it first." },
  { n: 3, name: "Sin miedo", en: "No fear", echo: false, rate: 1, unlockAfter: 5,
    blurb: "More slang, more idioms, normal speed." },
  { n: 4, name: "Como local", en: "Like a local", echo: false, rate: 1.05, unlockAfter: 5,
    blurb: "Full speed and packed with slang. Talk like you live there." },
];

const CLASSIC = [
  // ───────────────────────── Nivel 1 ─────────────────────────
  {
    id: "taqueria", level: 1, country: "mx", type: "mandados", title: "En la taquería", en: "At the taco stand",
    scene: "It’s late, you’re hungry, and Don Chuy’s taco stand is still open.",
    cast: { chuy: { name: "Don Chuy", voice: "sirio", gender: "m" } },
    phrases: [
      { es: "¿Qué le damos?", en: "What can we get you? (how vendors greet you)" },
      { es: "de pastor", en: "al pastor — spit-roasted pork, the classic late-night taco" },
      { es: "con todo", en: "with everything (cilantro and onion)" },
      { es: "para aquí / para llevar", en: "for here / to go", find: ["para aquí", "para llevar"] },
      { es: "aguas", en: "watch out! (literally “waters”)" },
      { es: "un buen", en: "a lot, really (pica un buen = it’s really spicy)" },
      { es: "¡Órale!", en: "whoa! / OK, let’s go! — surprise, agreement, encouragement" },
      { es: "¡Provecho!", en: "enjoy your meal (short for buen provecho)" },
    ],
    lines: [
      { who: "chuy", es: "¡Buenas noches! ¿Qué le damos?", en: "Good evening! What can we get you?" },
      { who: "me", es: "Me da tres de pastor, por favor.", en: "Give me three al pastor, please.", alts: ["Me da tres al pastor, por favor."] },
      { who: "chuy", es: "¿Con todo?", en: "With everything?" },
      { who: "me", es: "Sí, con todo.", en: "Yes, with everything." },
      { who: "chuy", es: "¿Para aquí o para llevar?", en: "For here or to go?" },
      { who: "me", choices: [{ es: "Para aquí.", en: "For here." }, { es: "Para llevar.", en: "To go." }] },
      { who: "chuy", es: "Ahí está la salsa. Aguas, la roja pica un buen.", en: "There’s the salsa. Careful, the red one is really spicy." },
      { who: "me", es: "¡Órale! Gracias. ¿Cuánto es?", en: "Whoa! Thanks. How much is it?" },
      { who: "chuy", es: "Son setenta y cinco pesos.", en: "That’s seventy-five pesos." },
      { who: "me", es: "Aquí tiene. ¡Están bien ricos!", en: "Here you go. They’re really good!" },
      { who: "chuy", es: "¡Provecho!", en: "Enjoy!" },
    ],
  },
  {
    id: "que-onda", level: 1, country: "mx", type: "gente", title: "¿Qué onda, güey?", en: "Running into a friend",
    scene: "You bump into your friend Memo on the street. He wants to hang out later.",
    cast: { memo: { name: "Memo", voice: "javier", gender: "m" } },
    phrases: [
      { es: "¿Qué onda?", en: "what’s up?" },
      { es: "güey", en: "dude (friendly between friends; rude with strangers)", find: ["güey", "wey"], spicy: true },
      { es: "aquí nomás", en: "just here, same old" },
      { es: "echarle ganas", en: "to give it your all", find: ["echándole ganas", "échale ganas"] },
      { es: "la chamba", en: "work, the job" },
      { es: "¿Neta?", en: "really? / for real?" },
      { es: "un chorro", en: "a ton, loads" },
      { es: "unas chelas", en: "some beers" },
      { es: "al rato", en: "later (today)" },
      { es: "¡Va!", en: "OK! deal!" },
      { es: "sale", en: "OK, sounds good", find: ["sale"] },
      { es: "¿Te late?", en: "does that sound good to you?", find: ["te late", "me late"] },
      { es: "carnal", en: "bro, close friend" },
    ],
    lines: [
      { who: "memo", es: "¡Qué onda, güey! ¿Cómo estás?", en: "What’s up, dude! How are you?" },
      { who: "me", es: "¡Qué onda! Todo bien, ¿y tú?", en: "What’s up! All good, and you?" },
      { who: "memo", es: "Aquí nomás, echándole ganas a la chamba.", en: "Same old, working hard at the job." },
      { who: "me", es: "¿Neta? ¿Mucha chamba?", en: "Really? Lots of work?" },
      { who: "memo", es: "Un chorro, güey. Oye, ¿vamos por unas chelas al rato?", en: "Tons, dude. Hey, want to go for some beers later?" },
      { who: "me", choices: [{ es: "¡Va! ¿A qué hora?", en: "Deal! What time?" }, { es: "Sale, pero ahorita no puedo.", en: "OK, but I can’t right now." }] },
      { who: "memo", es: "Como a las ocho, en el bar de siempre. ¿Te late?", en: "Around eight, at the usual bar. Sound good?" },
      { who: "me", es: "Me late. Ahí nos vemos.", en: "Sounds good. See you there." },
      { who: "memo", es: "¡Sale! Nos vemos, carnal.", en: "Cool! See you, bro." },
    ],
  },
  {
    id: "tiendita", level: 1, country: "mx", type: "mandados", title: "En la tiendita", en: "At the corner store",
    scene: "You pop into the little corner store run by Doña Lupe for a cold drink.",
    cast: { lupe: { name: "Doña Lupe", voice: "estrella", gender: "f" } },
    phrases: [
      { es: "¡Pásele!", en: "come on in! (vendors say it to everyone)" },
      { es: "¿Me da…?", en: "can I have…? (literally “do you give me…”)", find: ["me da"] },
      { es: "mi vida", en: "sweetie (shopkeepers say it warmly to anyone)" },
      { es: "unas papitas", en: "some chips" },
      { es: "la feria", en: "small change, cash", find: ["feria"] },
      { es: "ahorita", en: "right now… or in a bit (it’s flexible!)" },
      { es: "¡Ándale!", en: "great! / there you go!" },
      { es: "Que le vaya bien.", en: "Take care (literally “may it go well for you”)" },
    ],
    lines: [
      { who: "lupe", es: "¡Pásele, pásele! ¿Qué va a llevar?", en: "Come in, come in! What are you getting?" },
      { who: "me", es: "¿Me da un agua fría, por favor?", en: "Can I have a cold water, please?" },
      { who: "lupe", es: "Claro. ¿Algo más, mi vida?", en: "Sure. Anything else, sweetie?" },
      { who: "me", es: "Unas papitas. ¿Cuánto es todo?", en: "Some chips. How much is everything?" },
      { who: "lupe", es: "Son treinta y dos. ¿No traerá cambio? No tengo feria.", en: "Thirty-two. Do you have exact change? I’m out of small bills." },
      { who: "me", es: "Ahorita veo. Sí, aquí tiene.", en: "Let me check. Yes, here you go." },
      { who: "lupe", es: "¡Ándale, gracias! Que le vaya bien.", en: "Great, thanks! Take care." },
      { who: "me", es: "Igualmente. ¡Hasta luego!", en: "You too. See you!" },
    ],
  },
  {
    id: "taxi", level: 1, country: "mx", type: "calle", title: "En el taxi", en: "In the cab",
    scene: "Your ride-share driver, Toño, picks you up at rush hour in Mexico City.",
    cast: { tono: { name: "Toño", voice: "sirio", gender: "m" } },
    phrases: [
      { es: "¿Qué tal?", en: "how’s it going? / hi" },
      { es: "está cañón", en: "it’s rough / intense (literally “it’s a canyon”)", find: ["cañón"] },
      { es: "¡No manches!", en: "no way! (a clean version of a ruder one)" },
      { es: "¿Le subo al aire?", en: "should I turn up the A/C?" },
      { es: "porfa", en: "please (short for por favor)" },
      { es: "ya casi", en: "almost there" },
    ],
    lines: [
      { who: "tono", es: "¿Qué tal? ¿Usted pidió el viaje?", en: "Hi! Did you request the ride?" },
      { who: "me", es: "Sí, soy yo. Buenas tardes.", en: "Yes, that’s me. Good afternoon." },
      { who: "tono", es: "Uy, a esta hora el tráfico está cañón.", en: "Ugh, at this hour the traffic is brutal." },
      { who: "me", es: "¡No manches! ¿Vamos a tardar mucho?", en: "No way! Are we going to take long?" },
      { who: "tono", es: "Como media hora. ¿Le subo al aire?", en: "About half an hour. Should I turn up the A/C?" },
      { who: "me", choices: [{ es: "Sí, porfa.", en: "Yes, please." }, { es: "No, así está bien, gracias.", en: "No, it’s fine like this, thanks." }] },
      { who: "tono", es: "Listo. Ya casi llegamos.", en: "Done. We’re almost there." },
      { who: "me", es: "Aquí en la esquina está bien, gracias.", en: "Here on the corner is fine, thanks." },
    ],
  },

  // ───────────────────────── Nivel 2 ─────────────────────────
  {
    id: "fiesta", level: 2, country: "mx", type: "gente", title: "La fiesta de Dani", en: "Dani’s party",
    scene: "Your friend Dani invited you to a party. You arrive with drinks, and Dani introduces you to their cousin Sofi.",
    cast: { dani: { name: "Dani", voice: "estrella", gender: "f" }, sofi: { name: "Sofi", voice: "selena", gender: "f" } },
    phrases: [
      { es: "Estás en tu casa.", en: "make yourself at home", find: ["estás en tu casa"] },
      { es: "las chelas", en: "beers", find: ["chelas"] },
      { es: "las botanas", en: "snacks", find: ["botanas"] },
      { es: "¡Qué buena onda!", en: "how nice / how cool of you", find: ["buena onda"] },
      { es: "la hielera", en: "the cooler" },
      { es: "la chamarra", en: "the jacket" },
      { es: "me da pena", en: "I’m shy / embarrassed (in Mexico, not “sorrow”)" },
      { es: "chido", en: "cool", find: ["chida", "chido"] },
      { es: "la playera", en: "the T-shirt", find: ["playera"] },
      { es: "padrísimo", en: "awesome (padre = cool)", find: ["padrísima", "padrísimo"] },
      { es: "está de pelos", en: "it’s awesome (literally “it’s hairy”)" },
    ],
    lines: [
      { who: "dani", es: "¡Llegaste! Pásale, estás en tu casa.", en: "You made it! Come in, make yourself at home." },
      { who: "me", es: "¡Gracias! Traje unas chelas y unas botanas.", en: "Thanks! I brought some beers and snacks." },
      { who: "dani", es: "¡Qué buena onda! Ponlas en la hielera.", en: "That’s so nice! Put them in the cooler." },
      { who: "me", es: "Oye, ¿quién es la de la chamarra roja?", en: "Hey, who’s the one in the red jacket?" },
      { who: "dani", es: "Es mi prima Sofi. ¿Te la presento?", en: "That’s my cousin Sofi. Want me to introduce you?" },
      { who: "me", choices: [{ es: "¡Órale, sí!", en: "Sure, yes!" }, { es: "Ahorita no, me da pena.", en: "Not right now, I’m shy." }] },
      { who: "dani", es: "Ven, ¡no pasa nada! Es súper tranquila.", en: "Come on, it’s no big deal! She’s super chill." },
      { who: "me", es: "Mucho gusto, Sofi. ¿Qué onda?", en: "Nice to meet you, Sofi. What’s up?" },
      { who: "sofi", es: "¡Hola! Igualmente. Oye, qué chida tu playera.", en: "Hi! Nice to meet you too. Hey, cool T-shirt." },
      { who: "me", es: "¡Gracias! Está padrísima la fiesta, ¿no?", en: "Thanks! The party is awesome, right?" },
      { who: "dani", es: "¡Está de pelos! A ver, ¿quién quiere tequila?", en: "It’s amazing! OK, who wants tequila?" },
    ],
  },
  {
    id: "mercado", level: 2, country: "mx", type: "mandados", title: "En el mercado", en: "At the market",
    scene: "You’re buying avocados at a market stall, and you’re going to haggle a little.",
    cast: { marchante: { name: "El marchante", voice: "javier", gender: "m" } },
    phrases: [
      { es: "güero, güera", en: "blondie — vendors call almost anyone this to get your attention", find: ["güero", "güera"] },
      { es: "¿A cómo…?", en: "how much is/are…? (for prices per kilo, per piece)", find: ["a cómo"] },
      { es: "bien buenos", en: "really good (bien = very)" },
      { es: "¿No me lo deja más barato?", en: "can you give it to me cheaper?", find: ["más barato"] },
      { es: "¡Ándele!", en: "alright then! (polite form of ándale)" },
      { es: "Póngame…", en: "give me… (literally “put me…”)", find: ["póngame"] },
      { es: "para hoy", en: "ripe for today" },
      { es: "una bolsita", en: "a little bag" },
      { es: "¡Que le aproveche!", en: "enjoy it!" },
    ],
    lines: [
      { who: "marchante", es: "¡Pásele, güero, güera! ¿Qué le damos?", en: "Come on over! What can I get you?" },
      { who: "me", es: "¿A cómo el aguacate?", en: "How much are the avocados?" },
      { who: "marchante", es: "A sesenta el kilo. Están bien buenos, ¿eh?", en: "Sixty a kilo. They’re really good, you know." },
      { who: "me", es: "Está muy caro. ¿No me lo deja más barato?", en: "That’s really expensive. Could you do it cheaper?" },
      { who: "marchante", es: "Ándele, se lo dejo en cincuenta. ¿Cuántos le pongo?", en: "Alright, fifty for you. How many should I give you?" },
      { who: "me", es: "Póngame un kilo, que estén para hoy.", en: "Give me a kilo, ripe for today." },
      { who: "marchante", es: "Estos están para hoy. ¿Qué más le doy?", en: "These are ready today. What else can I give you?" },
      { who: "me", es: "Es todo. ¿Me da una bolsita?", en: "That’s all. Can I have a little bag?" },
      { who: "marchante", es: "Claro que sí. ¡Que le aproveche!", en: "Of course. Enjoy!" },
    ],
  },
  {
    id: "chamba", level: 2, country: "mx", type: "trabajo", title: "Primer día de chamba", en: "First day at work",
    scene: "It’s your first day at a new job. Lalo, a friendly coworker, shows you around.",
    cast: { lalo: { name: "Lalo", voice: "javier", gender: "m" } },
    phrases: [
      { es: "¡Quiubo!", en: "hey! what’s up? (from ¿qué hubo?)" },
      { es: "tranqui", en: "relax, chill (short for tranquilo)" },
      { es: "buena onda", en: "nice, cool (a person)" },
      { es: "tacos de canasta", en: "“basket tacos”, steamed and sold by the dozen in the morning" },
      { es: "a la vuelta", en: "around the corner" },
      { es: "¡Me late!", en: "I like it! / sounds good" },
      { es: "aguas", en: "watch out" },
      { es: "chafa", en: "cheap, crappy, badly made" },
      { es: "medio", en: "kind of (medio chafa = kind of crappy)" },
      { es: "Para eso estamos.", en: "that’s what we’re here for" },
      { es: "Échale ganas.", en: "give it your all, you’ve got this", find: ["échale ganas"] },
    ],
    lines: [
      { who: "lalo", es: "¡Quiubo! Tú acabas de entrar, ¿verdad?", en: "Hey! You just started, right?" },
      { who: "me", es: "Sí, hoy es mi primer día. Tengo un poco de nervios.", en: "Yes, today’s my first day. I’m a little nervous." },
      { who: "lalo", es: "Tranqui, aquí todos son buena onda. Bueno, menos el jefe antes del café.", en: "Relax, everyone here is nice. Well, except the boss before his coffee." },
      { who: "me", es: "¿Neta? ¿Y a qué hora comemos?", en: "Really? And what time do we eat?" },
      { who: "lalo", es: "Como a las dos. Hay unos tacos de canasta bien chidos aquí a la vuelta.", en: "Around two. There are some really good basket tacos around the corner." },
      { who: "me", es: "¡Me late! Oye, ¿y dónde está el baño?", en: "Sounds great! Hey, and where’s the bathroom?" },
      { who: "lalo", es: "Al fondo a la derecha. Aguas con la puerta, está medio chafa.", en: "At the back on the right. Careful with the door, it’s kind of busted." },
      { who: "me", es: "Va, gracias. Eres bien buena onda.", en: "OK, thanks. You’re really nice." },
      { who: "lalo", es: "¡Para eso estamos! Échale ganas.", en: "That’s what we’re here for! You’ve got this." },
    ],
  },
  {
    id: "tinto", level: 2, country: "co", type: "mandados", title: "Un tinto en Medellín", en: "A coffee in Medellín",
    scene: "You’re traveling in Medellín and stop at a little café. Valentina is at the counter.",
    cast: { vale: { name: "Valentina", voice: "celeste", gender: "f" } },
    phrases: [
      { es: "¿Qué más pues?", en: "how’s it going? (very Medellín; pues everywhere)" },
      { es: "¿Qué le provoca?", en: "what do you feel like having?" },
      { es: "¿Me regala…?", en: "can I have…? (you still pay! It’s just polite)", find: ["me regala", "regáleme"] },
      { es: "un tinto", en: "a small black coffee (not red wine!)" },
      { es: "pandebonos", en: "cheesy bread rolls" },
      { es: "¡Qué rico!", en: "yum! how nice!" },
      { es: "bacano", en: "cool, great" },
      { es: "chévere", en: "cool, great" },
      { es: "pesitos", en: "“little pesos” — prices sound friendlier" },
      { es: "¡A la orden!", en: "you’re welcome / at your service" },
    ],
    lines: [
      { who: "vale", es: "¡Buenas! ¿Qué más pues? ¿Qué le provoca?", en: "Hi! How’s it going? What would you like?" },
      { who: "me", es: "¿Me regala un tinto, por favor?", en: "Could I get a black coffee, please?" },
      { who: "vale", es: "Con mucho gusto. ¿Algo más? Hay pandebonos recién salidos.", en: "Gladly. Anything else? There are fresh cheese rolls." },
      { who: "me", es: "¡Uy, qué rico! Regáleme dos, pues.", en: "Ooh, yum! Give me two, then." },
      { who: "vale", es: "Listo. Usted no es de aquí, ¿cierto?", en: "Done. You’re not from here, right?" },
      { who: "me", es: "No, estoy de paseo. ¡Medellín es muy bacano!", en: "No, I’m visiting. Medellín is really cool!" },
      { who: "vale", es: "¡Qué chévere! ¿Y ya fue a la Comuna 13?", en: "How great! Have you been to Comuna 13 yet?" },
      { who: "me", choices: [{ es: "Todavía no. ¿Me la recomienda?", en: "Not yet. Do you recommend it?" }, { es: "Sí, ¡me encantó!", en: "Yes, I loved it!" }] },
      { who: "vale", es: "Es lo mejor de la ciudad. Bueno, son ocho mil pesitos.", en: "It’s the best part of the city. OK, that’s eight thousand pesos." },
      { who: "me", es: "Aquí tiene. ¡Muchas gracias!", en: "Here you go. Thank you so much!" },
      { who: "vale", es: "¡A la orden! Que le vaya bien.", en: "You’re welcome! Take care." },
    ],
  },

  // ───────────────────────── Nivel 3 ─────────────────────────
  {
    id: "cruda", level: 3, country: "mx", type: "casa", title: "La cruda del domingo", en: "Sunday hangover",
    scene: "The morning after a big night. Your roommate Beto knows exactly what you did.",
    cast: { beto: { name: "Beto", voice: "javier", gender: "m" } },
    phrases: [
      { es: "¿Cómo amaneciste?", en: "how did you wake up? / how are you this morning?" },
      { es: "la cruda", en: "the hangover (literally “the raw one”)", find: ["cruda"] },
      { es: "un oso", en: "an embarrassing moment (hacer un oso = embarrass yourself)", find: ["oso"] },
      { es: "¡Qué oso!", en: "how embarrassing!" },
      { es: "¡No manches!", en: "no way!" },
      { es: "Tú invitas.", en: "you’re paying / it’s on you", find: ["tú invitas"] },
      { es: "Ni modo.", en: "oh well, nothing to be done" },
      { es: "chilaquiles", en: "fried tortilla chips in salsa — the classic hangover breakfast" },
    ],
    lines: [
      { who: "beto", es: "¿Qué onda? ¿Cómo amaneciste?", en: "Hey. How are you feeling this morning?" },
      { who: "me", es: "Ay, güey, traigo una cruda horrible.", en: "Ugh, dude, I have a horrible hangover." },
      { who: "beto", es: "Te dije. ¿Te acuerdas de lo que pasó anoche?", en: "I told you. Do you remember what happened last night?" },
      { who: "me", es: "Ni me acuerdo. ¿Hice algún oso?", en: "I don’t even remember. Did I embarrass myself?" },
      { who: "beto", es: "Bailaste arriba de la mesa y le cantaste a la vecina.", en: "You danced on the table and sang to the neighbor." },
      { who: "me", es: "¡No manches, qué oso! ¿Neta?", en: "No way, how embarrassing! Seriously?" },
      { who: "beto", es: "Neta. Pero estuvo chistosísimo. ¿Vamos por unos chilaquiles?", en: "Seriously. But it was hilarious. Want to go get chilaquiles?" },
      { who: "me", es: "¡Va! Pero tú invitas, ¿eh?", en: "Deal! But it’s on you, OK?" },
      { who: "beto", es: "Ni modo. Ándale, vámonos.", en: "Oh well. Come on, let’s go." },
    ],
  },
  {
    id: "parche", level: 3, country: "co", type: "gente", title: "Un parche con los parceros", en: "Plans with friends",
    scene: "Your Colombian friend Caro calls you about a get-together tonight.",
    cast: { caro: { name: "Caro", voice: "celeste", gender: "f" } },
    phrases: [
      { es: "¡Quiubo!", en: "hey! what’s up?" },
      { es: "parce", en: "buddy, mate (from parcero)" },
      { es: "¿Bien o qué?", en: "all good? (answer with ¡bien o qué!)" },
      { es: "pa’", en: "short for para — “for, to”", find: ["pa’"] },
      { es: "un parche", en: "a get-together, a plan with friends; also your group of friends" },
      { es: "¿Se anima?", en: "are you in? up for it?" },
      { es: "¡De una!", en: "absolutely! let’s do it!" },
      { es: "hacer una vaca", en: "to pool money (literally “make a cow”)", find: ["una vaca"] },
      { es: "las polas", en: "beers", find: ["polas"] },
      { es: "enguayabarse", en: "to get a hangover (el guayabo = hangover)", find: ["enguayabar"] },
      { es: "¡Hágale!", en: "go for it! do it!" },
    ],
    lines: [
      { who: "caro", es: "¡Quiubo, parce! ¿Bien o qué?", en: "Hey buddy! All good?" },
      { who: "me", es: "¡Bien o qué, parce! ¿Qué hay pa’ hacer hoy?", en: "All good, buddy! What is there to do today?", alts: ["Bien o qué, parce. ¿Qué hay para hacer hoy?"] },
      { who: "caro", es: "Pues hay un parche en la casa de Andrés. ¿Se anima?", en: "Well, there’s a get-together at Andrés’s house. Are you in?" },
      { who: "me", es: "¡De una! ¿Hay que llevar algo?", en: "Absolutely! Should I bring something?" },
      { who: "caro", es: "Hagamos una vaca pa’ unas polas.", en: "Let’s pool money for some beers." },
      { who: "me", es: "Listo, yo pongo veinte mil.", en: "Done, I’ll put in twenty thousand." },
      { who: "caro", es: "¡Bacano! Pero no se vaya a enguayabar mañana, ¿oyó?", en: "Great! But don’t go getting a hangover tomorrow, you hear?" },
      { who: "me", es: "Tranquila, que yo no tomo tanto.", en: "Relax, I don’t drink that much." },
      { who: "caro", es: "Ajá, eso dicen todos. ¡Hágale pues!", en: "Uh-huh, that’s what they all say. Let’s do it then!" },
    ],
  },
  {
    id: "asado", level: 3, country: "ar", type: "gente", title: "Asado en Buenos Aires", en: "A barbecue in Buenos Aires",
    scene: "Fede invited you to a Sunday asado. In Argentina people use vos instead of tú: vos tenés, vos sos, mirá.",
    cast: { fede: { name: "Fede", voice: "aquila", gender: "m" } },
    phrases: [
      { es: "che", en: "hey (to get attention, all over Argentina)" },
      { es: "¿Cómo andás?", en: "how are you doing? (vos form of andar)", find: ["andás"] },
      { es: "re", en: "super, really (re bien = really good)" },
      { es: "Mirá", en: "look (vos form; stress at the end)" },
      { es: "un choripán", en: "a chorizo sandwich, the classic asado starter" },
      { es: "¡Dale!", en: "OK! sure! go ahead!" },
      { es: "el laburo", en: "work, the job" },
      { es: "un quilombo", en: "a total mess, chaos" },
      { es: "¡Qué copado!", en: "how cool!" },
      { es: "una birra", en: "a beer" },
      { es: "Joya.", en: "great, perfect (literally “jewel”)" },
      { es: "sos", en: "you are (vos sos = tú eres)" },
    ],
    lines: [
      { who: "fede", es: "¡Che, viniste! ¿Todo bien?", en: "Hey, you came! All good?" },
      { who: "me", es: "¡Todo bien! ¿Y vos cómo andás?", en: "All good! And how are you doing?" },
      { who: "fede", es: "Re bien. Mirá, el asado ya casi está. ¿Querés un choripán?", en: "Really good. Look, the barbecue is almost ready. Want a choripán?" },
      { who: "me", es: "¡Dale! Me muero de hambre.", en: "Sure! I’m starving." },
      { who: "fede", es: "¿Y qué tal el laburo nuevo?", en: "And how’s the new job?" },
      { who: "me", es: "Es un quilombo, pero me gusta.", en: "It’s total chaos, but I like it." },
      { who: "fede", es: "¡Qué copado! Tomá, ¿querés una birra?", en: "How cool! Here, want a beer?" },
      { who: "me", choices: [{ es: "Sí, dale, gracias.", en: "Yes, sure, thanks." }, { es: "No, gracias. Paso.", en: "No thanks. I’ll pass." }] },
      { who: "fede", es: "Joya. Che, probá la carne, está de diez.", en: "Perfect. Hey, try the meat, it’s a ten out of ten." },
      { who: "me", es: "¡Está buenísima! Sos un genio.", en: "It’s amazing! You’re a genius." },
    ],
  },
  {
    id: "ceviche", level: 3, country: "pe", type: "gente", title: "Ceviche en Lima", en: "Lunch in Lima",
    scene: "Your friend Rosa in Lima wants to grab ceviche at lunchtime, when it’s freshest.",
    cast: { rosa: { name: "Rosa", voice: "selena", gender: "f" } },
    phrases: [
      { es: "¡Habla!", en: "hey! what’s up? (literally “speak!”)" },
      { es: "causa", en: "buddy (also a Peruvian potato dish!)" },
      { es: "jamear", en: "to eat (la jama = food)" },
      { es: "al toque", en: "right away, super quick" },
      { es: "bacán", en: "cool, great" },
      { es: "chévere", en: "cool, great" },
      { es: "los patas", en: "friends, buddies", find: ["patas"] },
      { es: "caer", en: "to show up (nos caen = they’ll show up)", find: ["caen"] },
      { es: "¡Asu!", en: "wow! whoa!" },
    ],
    lines: [
      { who: "rosa", es: "¡Habla, causa! ¿Qué tal todo?", en: "Hey buddy! How’s everything?" },
      { who: "me", es: "Todo bien. Oye, tengo hambre. ¿Vamos a jamear?", en: "All good. Hey, I’m hungry. Shall we go eat?" },
      { who: "rosa", es: "¡Al toque! Conozco una cevichería bien bacán aquí cerca.", en: "Right away! I know a really great ceviche place nearby." },
      { who: "me", es: "¡Chévere! ¿Es muy cara?", en: "Cool! Is it very expensive?" },
      { who: "rosa", es: "No, es baratita. Pero hay que llegar temprano porque se llena.", en: "No, it’s cheap. But we have to get there early because it fills up." },
      { who: "me", es: "Vamos al toque, entonces. ¿Llamamos a los patas?", en: "Let’s go right now, then. Should we call the guys?" },
      { who: "rosa", es: "Ya les escribí. Dicen que nos caen en diez minutos.", en: "I already texted them. They say they’ll show up in ten minutes." },
      { who: "me", es: "¡Asu, qué rápido!", en: "Whoa, that’s fast!" },
      { who: "rosa", es: "Es que acá nadie se pierde un buen ceviche, pues.", en: "Well, nobody here misses a good ceviche." },
    ],
  },

  // ───────────────────────── Nivel 4 ─────────────────────────
  {
    id: "carrete", level: 4, country: "cl", type: "gente", title: "Carrete en Santiago", en: "A party in Santiago",
    scene: "Your Chilean friend Cami is texting you about Friday’s party. Chileans drop the s and change verbs: ¿cómo estái? = ¿cómo estás?",
    cast: { cami: { name: "Cami", voice: "selena", gender: "f" } },
    phrases: [
      { es: "¿Cómo estái?", en: "how are you? (Chilean for ¿cómo estás?)", find: ["estái"] },
      { es: "¿Vai a ir?", en: "are you going? (vai = vas)", find: ["vai"] },
      { es: "un carrete", en: "a party (carretear = to party)", find: ["carrete"] },
      { es: "po", en: "a little word added for emphasis (from pues): sí po, ya po", find: ["po"] },
      { es: "¿Cachai?", en: "you know? get it? (cachar = to get it)", find: ["cachai", "cacho"] },
      { es: "la micro", en: "the city bus", find: ["micro"] },
      { es: "al tiro", en: "right away" },
      { es: "el copete", en: "alcoholic drinks", find: ["copete"] },
      { es: "pa’ picar", en: "to snack on", find: ["picar"] },
      { es: "la raja", en: "awesome (very informal)", spicy: true },
      { es: "el pololo", en: "the boyfriend (la polola = girlfriend)", find: ["pololo"] },
      { es: "fome", en: "boring, lame" },
    ],
    lines: [
      { who: "cami", es: "¡Hola! ¿Cómo estái? ¿Vai a ir al carrete del viernes?", en: "Hi! How are you? Are you going to Friday’s party?" },
      { who: "me", es: "¡Sí po! ¿Dónde es?", en: "Yeah, of course! Where is it?" },
      { who: "cami", es: "En la casa de la Jose, en Ñuñoa. ¿Cachai dónde queda?", en: "At Jose’s house, in Ñuñoa. Do you know where that is?" },
      { who: "me", es: "No cacho, pero me voy en micro.", en: "No idea, but I’ll take the bus." },
      { who: "cami", es: "Ya, te mando la ubicación al tiro. Lleva algo pa’ tomar.", en: "OK, I’ll send you the location right away. Bring something to drink." },
      { who: "me", es: "Ya po, llevo copete y algo pa’ picar.", en: "OK then, I’ll bring drinks and something to snack on.", alts: ["Ya pues, llevo copete y algo para picar."] },
      { who: "cami", es: "¡Bacán! Va a estar la raja.", en: "Great! It’s going to be awesome." },
      { who: "me", es: "¡Qué bacán! ¿Y tu pololo va?", en: "So cool! And is your boyfriend going?" },
      { who: "cami", es: "No sé, anda medio fome últimamente.", en: "I don’t know, he’s been kind of boring lately." },
      { who: "me", es: "Ya, me cuentas en el carrete. ¡Nos vemos!", en: "OK, tell me at the party. See you!" },
    ],
  },
  {
    id: "janguear", level: 4, country: "pr", type: "gente", title: "A janguear en San Juan", en: "Hanging out in San Juan",
    scene: "Your friend Yari in Puerto Rico wants to go out tonight. You’re a little short on cash.",
    cast: { yari: { name: "Yari", voice: "selena", gender: "f" } },
    phrases: [
      { es: "¡Wepa!", en: "woo-hoo! yay!" },
      { es: "¿Qué es la que hay?", en: "what’s up? what’s going on?" },
      { es: "en la mía", en: "doing my own thing, chilling" },
      { es: "brutal", en: "awesome (not “brutal”!)" },
      { es: "janguear", en: "to hang out (from English “hang”)" },
      { es: "el corillo", en: "the group of friends, the crew" },
      { es: "¿Te apuntas?", en: "are you in?" },
      { es: "los chavos", en: "money (in Mexico chavos are kids!)", find: ["chavos"] },
      { es: "¡Ay, bendito!", en: "aww, poor thing / oh no" },
      { es: "Eres lo más.", en: "you’re the best", find: ["eres lo más"] },
      { es: "coger la guagua", en: "to take the bus. Careful: in Mexico and Argentina coger is a rude word!", find: ["cogemos la guagua", "la guagua"], spicy: true },
    ],
    lines: [
      { who: "yari", es: "¡Wepa! ¿Qué es la que hay?", en: "Woo! What’s up?" },
      { who: "me", es: "Nada, aquí en la mía. ¿Y tú?", en: "Nothing, just chilling. And you?" },
      { who: "yari", es: "Brutal. Esta noche vamos a janguear con el corillo en La Placita. ¿Te apuntas?", en: "Great. Tonight we’re hanging out with the crew at La Placita. You in?" },
      { who: "me", es: "¡Claro! Pero ando sin chavos.", en: "Sure! But I’m broke." },
      { who: "yari", es: "Ay, bendito. No te preocupes, la primera la pago yo.", en: "Aww. Don’t worry, the first round is on me." },
      { who: "me", es: "¡Eres lo más! ¿Cogemos la guagua?", en: "You’re the best! Should we take the bus?" },
      { who: "yari", es: "No, mejor pedimos un Uber. La guagua a esa hora se tarda una eternidad.", en: "No, let’s get an Uber. The bus takes forever at that hour." },
      { who: "me", es: "Dale, nos vemos a las nueve.", en: "OK, see you at nine." },
      { who: "yari", es: "¡Wepa! Nos vemos ahorita.", en: "Yay! See you soon." },
    ],
  },
  {
    id: "chisme", level: 4, country: "mx", type: "trabajo", title: "El chisme", en: "The gossip",
    scene: "Your coworker Fer has juicy office gossip and can’t keep it in.",
    cast: { fer: { name: "Fer", voice: "estrella", gender: "f" } },
    phrases: [
      { es: "un chismecito", en: "a little bit of gossip (el chisme = gossip)", find: ["chismecito"] },
      { es: "¡Suelta la sopa!", en: "spill it! (literally “drop the soup”)" },
      { es: "fresa", en: "posh, preppy (literally “strawberry”)" },
      { es: "lo cacharon", en: "they caught him", find: ["cacharon"] },
      { es: "¡No inventes!", en: "no way! you’re kidding!" },
      { es: "anda de malas", en: "is in a bad mood" },
      { es: "con razón", en: "no wonder" },
      { es: "¡Qué mala onda!", en: "that’s so uncool / mean", find: ["mala onda"] },
      { es: "entre nos", en: "between us" },
      { es: "Soy una tumba.", en: "my lips are sealed (literally “I’m a tomb”)", find: ["soy una tumba"] },
      { es: "Ay, sí, tú.", en: "oh yeah, sure (sarcastic)" },
    ],
    lines: [
      { who: "fer", es: "¡Ven, ven! Te tengo un chismecito.", en: "Come here, come here! I’ve got some gossip for you." },
      { who: "me", es: "¿Qué pasó? ¡Suelta la sopa!", en: "What happened? Spill it!" },
      { who: "fer", es: "¿Te acuerdas de Pato, el fresa de contabilidad? Lo cacharon dormido en la junta con el director.", en: "Remember Pato, the preppy guy from accounting? They caught him asleep in the meeting with the director." },
      { who: "me", es: "¡No inventes! ¿Neta?", en: "No way! Seriously?" },
      { who: "fer", es: "Neta. Y ahora el director anda de malas con todo mundo.", en: "Seriously. And now the director is in a bad mood with everyone." },
      { who: "me", es: "Con razón nos regañó hoy. ¡Qué mala onda!", en: "No wonder he scolded us today. That’s so uncool!" },
      { who: "fer", es: "Pero no le digas a nadie, ¿eh? Es entre nos.", en: "But don’t tell anyone, OK? It’s between us." },
      { who: "me", es: "Soy una tumba. ¡Te lo juro!", en: "My lips are sealed. I swear!" },
      { who: "fer", es: "Ay, sí, tú. Mañana ya lo sabe toda la oficina.", en: "Oh, sure. Tomorrow the whole office will know." },
    ],
  },
  {
    id: "taller", level: 4, country: "mx", type: "mandados", title: "En el taller", en: "At the mechanic’s",
    scene: "Your car is making a weird noise. Don Beto the mechanic takes a look and gives you a price.",
    cast: { beto: { name: "Don Beto", voice: "sirio", gender: "m" } },
    phrases: [
      { es: "la nave", en: "your car, your ride (literally “the ship”)" },
      { es: "bien raro", en: "really weird" },
      { es: "¡Híjole!", en: "oh man! yikes! (the h is silent)" },
      { es: "al rato", en: "later today" },
      { es: "¿Cuánto me va a salir?", en: "how much is it going to cost me?", find: ["me va a salir"] },
      { es: "varos", en: "pesos, bucks" },
      { es: "de volada", en: "super fast, in no time" },
      { es: "Palabra.", en: "I promise (literally “word”)" },
      { es: "sale", en: "OK, deal", find: ["sale"] },
    ],
    lines: [
      { who: "beto", es: "¿Qué pasó? ¿Qué tiene la nave?", en: "What happened? What’s wrong with your ride?" },
      { who: "me", es: "No sé. Hace un ruido bien raro y luego se apaga.", en: "I don’t know. It makes a really weird noise and then it dies." },
      { who: "beto", es: "Híjole, eso suena a la bomba de gasolina. Déjemelo y al rato le aviso.", en: "Oh man, that sounds like the fuel pump. Leave it with me and I’ll let you know later." },
      { who: "me", es: "¿Cuánto me va a salir, más o menos?", en: "How much is it going to cost me, more or less?" },
      { who: "beto", es: "Pues depende, pero como unos tres mil varos.", en: "Well, it depends, but around three thousand pesos." },
      { who: "me", es: "¡Uy, está carísimo! ¿No hay algo más barato?", en: "Ouch, that’s so expensive! Isn’t there something cheaper?" },
      { who: "beto", es: "Le consigo una pieza usada, pero no le aseguro que dure.", en: "I can get you a used part, but I can’t promise it’ll last." },
      { who: "me", es: "Mejor la nueva. ¿Para cuándo está listo?", en: "The new one, then. When will it be ready?" },
      { who: "beto", es: "Para mañana, de volada. Palabra.", en: "By tomorrow, in no time. I promise." },
      { who: "me", es: "Sale, confío en usted. ¡Gracias, don Beto!", en: "Deal, I trust you. Thanks, Don Beto!" },
    ],
  },
];

export const SKITS = [...CLASSIC, ...MX1, ...MX2, ...MX3, ...MX4, ...MXV1, ...MXV2, ...MXV3, ...MXV4, ...ES, ...CO, ...AR, ...PE, ...CL, ...PR];

export const skitById = (id) => SKITS.find((s) => s.id === id);
/** A country's skits in one level. */
export const skitsFor = (country, level) => SKITS.filter((s) => s.country === country && s.level === level);
/** How many finished skits in the level below open a level, for a country (never more than it has). */
export const unlockNeed = (country, level) => (level <= 1 ? 0 : Math.min(LEVELS[level - 1].unlockAfter, skitsFor(country, level - 1).length));
export const skitsInLevel = (n) => SKITS.filter((s) => s.level === n);

/** The Spanish texts that count as saying a "me" line correctly. */
export function lineOptions(line) {
  return line.choices ? line.choices.map((c) => c.es) : [line.es, ...(line.alts ?? [])];
}
