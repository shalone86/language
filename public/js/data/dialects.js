// How people really talk in each country: the dialect, not only the slang.
//
// dialect = {
//   talk:   one line that sums it up,
//   hint:   words the speech checker should expect to hear (spelling only, see worker/index.js),
//   locale: the device voices that have this accent; native: which AI voices do ("full" | "part" | "none"),
//   hosts:  who calls when a skit's character only has a role ("Taxista" can't say "soy Taxista"),
//   phone:  { answer, hi, bye } — how a phone call starts and ends there ({name} = who's calling),
//   points: [{ kind: "sound" | "grammar" | "habit", t, d, es, en }],   // es/en: an example you can hear
//   words:  [[local word, English, what others say]],
// }
//
// Every country has several accents. These describe the best-known one and say where it's from.

export const KINDS = {
  sound: { icon: "👂", name: "How it sounds" },
  grammar: { icon: "🧩", name: "How sentences change" },
  habit: { icon: "💬", name: "Local habits" },
};

export const DIALECTS = {
  mx: {
    talk: "Clear consonants, lots of -ito, and “usted” for respect.",
    hint: "güey, neta, chido, órale, quiubo, ahorita, mande, híjole",
    locale: "es-MX", native: "full",
    hosts: { f: "Lupita", m: "Memo" },
    phone: { answer: "¿Bueno?", hi: "¡Hola! Habla {name}. ¿Tienes un ratito para practicar?", bye: "¡Muy bien! Luego te marco. ¡Bye!" },
    points: [
      { kind: "sound", t: "Every s, soft vowels", d: "In central Mexico the s and other consonants stay crisp, and it’s the unstressed vowels that shrink: pues can sound like “ps”.", es: "Pues sí, nos vemos entonces.", en: "Well yes, see you then." },
      { kind: "sound", t: "The many sounds of x", d: "México has an h-like j sound, Xochimilco an s sound, and Xola a “sh” sound. Many come from Nahuatl place names.", es: "Vivo en México, cerca de Xochimilco.", en: "I live in Mexico, near Xochimilco." },
      { kind: "grammar", t: "Add -le to push it along", d: "Ándale, córrele, pásale, échale: the le isn’t “to him”. It just makes the invitation warmer or more urgent.", es: "Pásale, pásale, siéntate.", en: "Come in, come in, sit down." },
      { kind: "grammar", t: "Tú, usted, ustedes", d: "Tú with friends, usted with elders, strangers and in shops. For a group it’s always ustedes, never vosotros.", es: "¿Y ustedes qué van a pedir?", en: "And what are you all going to order?" },
      { kind: "habit", t: "¿Mande?", d: "The polite way to say “pardon?” or to answer when someone calls your name. ¿Qué? can sound blunt to older people.", es: "¿Mande? No le escuché.", en: "Pardon? I didn’t hear you." },
      { kind: "habit", t: "Ahorita is elastic", d: "Ahorita can mean right now, in a while, or never. The tone tells you which.", es: "Ahorita voy, dame un minutito.", en: "I’ll be right there, give me a minute." },
      { kind: "habit", t: "The accent moves with the map", d: "The north is direct and sing-song in its own way, the Yucatán has short stops and Maya words, and the coasts of Veracruz and Guerrero soften the s like the Caribbean.", es: "Mis primos del norte hablan bien distinto.", en: "My cousins from the north talk really differently." },
    ],
    words: [["popote", "drinking straw", "pajita in Spain, sorbete in Peru"], ["alberca", "swimming pool", "piscina"], ["camión", "city bus (also truck)", "autobús"], ["chamarra", "jacket", "chaqueta, campera"], ["elote", "corn on the cob", "choclo, mazorca"], ["aguacate", "avocado", "palta in the south"], ["computadora", "computer", "ordenador in Spain"], ["cuate", "buddy", "amigo"]],
  },

  es: {
    talk: "“Vosotros”, the th sound in gracias, and “vale” for everything.",
    hint: "vale, vosotros, tenéis, tío, tía, guay, mola, qué tal, venga, currar",
    locale: "es-ES", native: "full",
    hosts: { f: "Lucía", m: "Sergio" },
    phone: { answer: "¿Diga?", hi: "¡Hola! Soy {name}. ¿Te pillo bien para practicar un poco?", bye: "¡Genial! Luego te llamo. ¡Venga, hasta luego!" },
    points: [
      { kind: "sound", t: "z and soft c are “th”", d: "In most of Spain, gracias, cinco and zapato have the th of “think”. The s stays an s, so casa and caza sound different. In the Canary Islands and much of Andalusia it’s an s, as in Latin America.", es: "Gracias, son cinco cervezas.", en: "Thanks, that’s five beers." },
      { kind: "sound", t: "A strong, throaty j", d: "The j and the g in gente scrape at the back of the throat, much harder than the soft h of the Caribbean.", es: "La gente joven trabaja mejor.", en: "Young people work better." },
      { kind: "grammar", t: "Vosotros for “you all”", d: "Talking to friends or family as a group: vosotros tenéis, queréis, vais. Ustedes is only for formal groups (in the Canaries and western Andalusia ustedes is used for everyone).", es: "¿Vosotros queréis venir o no?", en: "Do you all want to come or not?" },
      { kind: "grammar", t: "Os, vuestro, and -ad", d: "Vosotros brings its own little words: os (you all), vuestro (your), and commands like venid and mirad.", es: "Os espero en vuestra casa.", en: "I’ll wait for you at your house." },
      { kind: "grammar", t: "“He comido” for today", d: "For something that happened today or this week, most of Spain says he comido, has visto. Latin America mostly uses comí, viste.", es: "Hoy he desayunado muy tarde.", en: "I had breakfast very late today." },
      { kind: "habit", t: "Vale, venga, hombre", d: "Vale is OK, venga is come on or bye, and hombre is surprise, said to anybody.", es: "Vale, venga, nos vemos luego.", en: "OK, right, see you later." },
      { kind: "habit", t: "Tú almost everywhere", d: "Waiters, shop staff and coworkers will usually say tú. Usted is for elderly strangers and very formal moments.", es: "¿Qué te pongo?", en: "What can I get you?" },
      { kind: "habit", t: "Coger is innocent here", d: "In Spain you cogéis the bus and the phone all day. In Mexico, Argentina and other countries it’s vulgar, so say tomar or agarrar there.", es: "Cojo el metro en la próxima.", en: "I’ll catch the metro at the next one." },
    ],
    words: [["móvil", "cell phone", "celular"], ["ordenador", "computer", "computadora"], ["coche", "car", "carro, auto"], ["zumo", "juice", "jugo"], ["patata", "potato", "papa"], ["piso", "apartment", "departamento"], ["gafas", "glasses", "lentes"], ["conducir", "to drive", "manejar"]],
  },

  co: {
    talk: "Careful and courteous: “usted” even with friends, and -ico on small things.",
    hint: "parce, parcero, chévere, bacano, qué más, listo, pues, vos, sumercé, tinto",
    locale: "es-CO", native: "part",
    hosts: { f: "Valentina", m: "Andrés" },
    phone: { answer: "¿Aló?", hi: "¡Hola! Habla con {name}. ¿Qué más? ¿Tiene un ratico para practicar?", bye: "¡Qué chévere! Después le marco. ¡Que esté muy bien!" },
    points: [
      { kind: "sound", t: "Bogotá: every letter", d: "In Bogotá the s is kept and words are finished, so it’s one of the easier accents to follow.", es: "Con mucho gusto, los espero mañana.", en: "With pleasure, I’ll expect you tomorrow." },
      { kind: "sound", t: "Medellín: a singing accent", d: "Paisas stretch the melody, end sentences in pues, and pronounce the s with a slight whistle.", es: "Hágale pues, vamos.", en: "Go for it, let’s go." },
      { kind: "sound", t: "The coast: s that fades", d: "In Cartagena and Barranquilla the final s turns into a breath and speech is faster, close to the Caribbean islands.", es: "Vamos a las playas más bonitas.", en: "Let’s go to the prettiest beaches." },
      { kind: "grammar", t: "Usted with people you love", d: "Around Bogotá and the interior, usted isn’t only formal: couples, brothers and close friends use it too.", es: "¿Usted qué hizo hoy, mi amor?", en: "What did you do today, my love?" },
      { kind: "grammar", t: "Vos in Medellín and Cali", d: "Vos tenés, vos querés, vení. The verbs match Argentina’s, but the melody is completely different.", es: "¿Vos querés venir con nosotros?", en: "Do you want to come with us?" },
      { kind: "grammar", t: "-ico after a t", d: "Un momento becomes un momentico, un rato becomes un ratico, gato becomes gatico.", es: "Espéreme un momentico, por favor.", en: "Wait for me just a moment, please." },
      { kind: "habit", t: "¿Me regala…?", d: "“Would you gift me…?” is how you politely ask for things you’re going to pay for.", es: "¿Me regala un tinto, por favor?", en: "Could I have a black coffee, please?" },
      { kind: "habit", t: "Qué pena is “sorry”", d: "Not “what a shame”: qué pena con usted means I’m sorry to bother you or keep you waiting.", es: "Qué pena con usted, llegué tarde.", en: "I’m so sorry, I’m late." },
    ],
    words: [["tinto", "small black coffee (not wine)", "café negro"], ["buseta", "small city bus", "camión, micro"], ["gaseosa", "soda", "refresco"], ["plata", "money", "dinero, lana"], ["esfero", "pen", "pluma, bolígrafo"], ["pitillo", "drinking straw", "popote"], ["trancón", "traffic jam", "tráfico, atasco"], ["nevera", "fridge", "refri, heladera"]],
  },

  ar: {
    talk: "“Vos”, a “sh” in yo and calle, and an Italian-sounding melody.",
    hint: "che, vos, sos, tenés, querés, dale, boludo, re, quilombo, bárbaro",
    locale: "es-AR", native: "none",
    hosts: { f: "Flor", m: "Nico" },
    phone: { answer: "¿Hola?", hi: "¡Hola, che! Soy {name}. ¿Tenés un ratito para practicar?", bye: "¡Bárbaro! Después te llamo. ¡Chau, chau!" },
    points: [
      { kind: "sound", t: "ll and y are “sh”", d: "In Buenos Aires, yo sounds like “sho”, calle like “cashe” and lluvia like “shuvia”. In the north and other provinces it can be different.", es: "Yo me llamo Sol y vivo en esta calle.", en: "My name is Sol and I live on this street." },
      { kind: "sound", t: "An Italian melody", d: "Millions of Italians came to the Río de la Plata, and the voice rises and falls the way it does in Naples. Exaggerate it and you’ll be close.", es: "¿Pero qué me estás diciendo?", en: "But what are you telling me?" },
      { kind: "grammar", t: "Vos instead of tú", d: "Everyone is vos: vos sos, tenés, querés, podés. The stress moves to the end. Usted is still used for respect.", es: "Vos sos de acá, ¿no?", en: "You’re from here, right?" },
      { kind: "grammar", t: "Commands with vos", d: "Drop the final r of the verb and stress the end: vení, mirá, decime, sentate.", es: "Vení, sentate y contame todo.", en: "Come here, sit down and tell me everything." },
      { kind: "grammar", t: "Comí, not he comido", d: "The simple past covers nearly everything, even five minutes ago.", es: "Ya comí, gracias.", en: "I’ve already eaten, thanks." },
      { kind: "habit", t: "Che", d: "Hey, listen, or simply a comma between friends. It’s how the rest of the continent spots an Argentine.", es: "Che, ¿me pasás el mate?", en: "Hey, can you pass me the mate?" },
      { kind: "habit", t: "Re- and -ísimo", d: "Put re in front of anything to turn it up: re lindo, re caro, re bien.", es: "La película estuvo re buena.", en: "The movie was really good." },
      { kind: "habit", t: "Acá and allá", d: "You’ll hear acá and allá far more than aquí and allí.", es: "Estoy acá a la vuelta.", en: "I’m right around the corner." },
    ],
    words: [["colectivo", "city bus (also bondi)", "camión, autobús"], ["remera", "T-shirt", "playera, camiseta"], ["frutilla", "strawberry", "fresa"], ["palta", "avocado", "aguacate"], ["heladera", "fridge", "refrigerador"], ["pileta", "swimming pool", "alberca, piscina"], ["birome", "pen", "pluma"], ["campera", "jacket", "chamarra"]],
  },

  pe: {
    talk: "Clear and gentle, with “pe”, “nomás” and Quechua words.",
    hint: "pe, pues, causa, pata, chévere, bacán, jato, chamba, nomás, al toque",
    locale: "es-PE", native: "none",
    hosts: { f: "Fabiola", m: "Renzo" },
    phone: { answer: "¿Aló?", hi: "¡Hola! Habla {name}. ¿Tienes un ratito para practicar?", bye: "¡Chévere! Te llamo al toque. ¡Chau, cuídate!" },
    points: [
      { kind: "sound", t: "Lima: slow and clear", d: "Vowels are full and most words are finished, which makes coastal Peruvian Spanish friendly for learners.", es: "Buenas tardes, ¿en qué le ayudo?", en: "Good afternoon, how can I help you?" },
      { kind: "sound", t: "The Andes keep ll and s", d: "In the highlands the s is very clear, and many speakers still separate ll from y, something most of the Spanish-speaking world has lost.", es: "Llevo la llama por la calle.", en: "I’m taking the llama along the street." },
      { kind: "grammar", t: "Pues becomes pe", d: "In relaxed Lima speech, pues at the end of a sentence shrinks to pe: ya pe, sí pe, vamos pe.", es: "Ya pe, vamos de una vez.", en: "Come on, let’s go already." },
      { kind: "grammar", t: "Tú, usted, ustedes", d: "Tú for friends, usted for respect, ustedes for any group. Vos is only heard in a few areas.", es: "¿Ustedes también van a la playa?", en: "Are you all going to the beach too?" },
      { kind: "grammar", t: "Nomás makes it gentle", d: "Pase nomás, siéntate nomás: “just”, “go right ahead”. It softens an order into an invitation.", es: "Pase nomás, está en su casa.", en: "Go right in, make yourself at home." },
      { kind: "habit", t: "Everything gets -ito", d: "Un cafecito, un ratito, ahorita: diminutives are politeness, not size.", es: "¿Me das un juguito, por favorcito?", en: "Could you give me a juice, please?" },
      { kind: "habit", t: "Ya means OK", d: "Besides “already”, ya on its own is the everyday yes, OK, got it.", es: "Ya, te espero en la esquina.", en: "OK, I’ll wait for you on the corner." },
      { kind: "habit", t: "Words from Quechua", d: "Choclo, palta, cancha, papa and carpa… the food and the fields still speak Quechua.", es: "Quiero choclo con queso.", en: "I want corn with cheese." },
    ],
    words: [["palta", "avocado", "aguacate"], ["choclo", "corn", "elote"], ["polo", "T-shirt", "playera, camiseta"], ["combi", "shared minibus", "pesero, micro"], ["chela", "beer", "cerveza"], ["cancha", "toasted corn (also sports field)", "—"], ["lapicero", "pen", "pluma"], ["sencillo", "small change", "cambio, feria"]],
  },

  cl: {
    talk: "Fast, with a vanishing s, “po” on the end and verbs in -ai.",
    hint: "po, cachai, estai, querís, tenís, weón, al tiro, fome, pega, bacán",
    locale: "es-CL", native: "none",
    hosts: { f: "Javi", m: "Seba" },
    phone: { answer: "¿Aló?", hi: "¡Hola! Habla {name}. ¿Cómo estai? ¿Tenís un ratito pa’ practicar?", bye: "¡Bacán! Después te llamo. ¡Chao, que estís bien!" },
    points: [
      { kind: "sound", t: "The s turns into breath", d: "At the end of a syllable the s is a light h or disappears: los niños sounds like “loh niñoh”. Listen for the rest of the word.", es: "Los amigos están en las casas.", en: "The friends are in the houses." },
      { kind: "sound", t: "-ado loses its d", d: "Cansado sounds like “cansao” and pescado like “pescao”. You can say the d. Just know it when you hear it.", es: "Compré pescado en el mercado.", en: "I bought fish at the market." },
      { kind: "grammar", t: "Verbs in -ai and -ís", d: "With friends: ¿cómo estai?, ¿cachai?, ¿qué querís?, tú tenís. It’s an old vos form, usually said with tú or no pronoun. Use the normal tú forms at work.", es: "¿Qué querís hacer? ¿Cachai o no?", en: "What do you want to do? Get it or not?" },
      { kind: "grammar", t: "Po on the end", d: "Pues shrank to po: sí po, no po, ya po. It adds “of course” or “come on”.", es: "Sí po, obvio que voy.", en: "Yeah, of course I’m going." },
      { kind: "habit", t: "Al tiro means now", d: "Unlike Mexico’s ahorita, al tiro really does mean right away.", es: "Voy al tiro, espérame.", en: "I’m coming right now, wait for me." },
      { kind: "habit", t: "Speed is normal", d: "Chileans joke that they speak badly. They don’t; they speak fast. Asking más lento, por favor is completely fine.", es: "¿Me lo repite más lento, por favor?", en: "Could you repeat that more slowly, please?" },
      { kind: "habit", t: "Tomar once", d: "Once isn’t “eleven” here: it’s the early evening tea with bread and avocado that often replaces dinner.", es: "¿Vienes a tomar once a mi casa?", en: "Are you coming to my place for tea?" },
    ],
    words: [["micro", "city bus (la micro)", "camión, colectivo"], ["guagua", "baby (a bus in Puerto Rico!)", "bebé"], ["polera", "T-shirt", "playera, remera"], ["palta", "avocado", "aguacate"], ["pega", "job, work", "chamba, laburo"], ["pololo / polola", "boyfriend / girlfriend", "novio, novia"], ["bencina", "gasoline", "gasolina, nafta"], ["completo", "loaded hot dog", "—"]],
  },

  pr: {
    talk: "Quick and musical: soft s, r that leans to l, and “¿qué tú quieres?”",
    hint: "wepa, nene, ay bendito, janguear, guagua, chinchorro, brutal, dímelo, mano, corillo",
    locale: "es-PR", native: "none",
    hosts: { f: "Yari", m: "Gabo" },
    phone: { answer: "¿Aló?", hi: "¡Dímelo! Es {name}. ¿Tú tienes un ratito para practicar?", bye: "¡Wepa, brutal! Te llamo más tarde. ¡Cuídate!" },
    points: [
      { kind: "sound", t: "The s becomes a breath", d: "Estás sounds like “ehtáh” and los amigos like “loh amigoh”. It’s the same across Cuba and the Dominican Republic.", es: "¿Cómo estás? ¿Todos están bien?", en: "How are you? Is everyone well?" },
      { kind: "sound", t: "r leans to l", d: "Before a consonant or at the end, r can sound like l: Puerto Rico as “Puelto Rico”. Cubans and Dominicans have their own versions.", es: "Voy por la puerta de atrás.", en: "I’m going through the back door." },
      { kind: "sound", t: "A soft j and a dropped d", d: "The j is a light English h, and cansado loses its d: “cansao”.", es: "Trabajé todo el día, estoy sin fuerzas.", en: "I worked all day, I have no strength left." },
      { kind: "grammar", t: "¿Qué tú quieres?", d: "In questions the tú often comes before the verb: ¿qué tú haces?, ¿dónde tú estás?", es: "¿Qué tú quieres comer hoy?", en: "What do you want to eat today?" },
      { kind: "grammar", t: "Pronouns stay in", d: "Since the final s fades, tú, él and yo are said more often to keep things clear.", es: "Yo creo que tú sabes eso.", en: "I think you know that." },
      { kind: "habit", t: "¡Ay, bendito!", d: "Pity, tenderness, frustration: the most Puerto Rican thing you can say.", es: "¡Ay, bendito, qué pena!", en: "Oh dear, what a pity!" },
      { kind: "habit", t: "English moves in", d: "Janguear (hang out), parquear (park), chequear (check): English verbs with Spanish endings.", es: "Vamos a janguear esta noche.", en: "Let’s hang out tonight." },
      { kind: "habit", t: "One sea, many islands", d: "Dominicans greet with ¿qué lo que?, Cubans with ¿qué bolá, asere? The rhythm is shared, the words change.", es: "¿Qué lo que, mi hermano?", en: "What’s up, my brother?" },
    ],
    words: [["guagua", "bus (also van or SUV)", "camión, autobús"], ["china", "orange (the fruit)", "naranja"], ["zafacón", "trash can", "bote de basura"], ["mahones", "jeans", "pantalones de mezclilla, vaqueros"], ["espejuelos", "glasses", "lentes, gafas"], ["habichuelas", "beans", "frijoles, porotos"], ["sorbeto", "drinking straw", "popote"], ["chavos", "money", "dinero, plata"]],
  },
};

export const dialect = (c) => DIALECTS[c] ?? DIALECTS.mx;

const ROLE = /^(el|la|un|una|tu)\s|^(señor|señora|señorita|profesora?|doctora?)(\s+(de|del|en)\b|$)|^(agente|asesora?|estudiante|bibliotecaria|verdulero|encargado|chica|farmacéutica|empleado|taxista|panader[ao]|cobrador|caser[ao]|gasfitero|gásfiter|motocarrista|policía|vendedora?|jefa|compañera|boletera|carabinero|recepcionista|arrendadora|funcionari[ao]|vecina|colmadero|chofer|oficial|camarera|frutera|mamá)(\s|$)/i;

/** A name someone can use on the phone: "Carmen, la casera" → "Carmen", "Taxista" → a friend from there. */
export function callerName({ name, gender }, country) {
  const n = name.split(",")[0].trim();
  return ROLE.test(n) ? dialect(country).hosts[gender] : n;
}
