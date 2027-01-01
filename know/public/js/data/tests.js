// The personality tests.
//
// Scored questions are word-for-word items (with "I" in front) from the International Personality
// Item Pool, a free public-domain set used in psychology research (https://ipip.ori.org):
//   people  = Gregariousness (Big Five, Extraversion)   ease  = Friendliness (Big Five, Extraversion)
//   outlook = Hope/Optimism (character strengths)       worry = Anxiety (Big Five, Neuroticism)
// `rev: true` items count backwards. We use shortened scales, so results are a good hint, not a verdict.
//
// "moments" are everyday situations we wrote. They're NOT scored: the bear uses them to teach,
// and the result says whether those choices lean the same way as the answers.

export const ANSWERS = ["Not me at all", "Not really me", "In between", "Mostly me", "Totally me"];

const q = (scale, text, rev = false) => ({ scale, text, rev });
const moment = (text, a, b) => ({ moment: true, text, options: [a, b] });

export const TESTS = [
  {
    id: "loner", emoji: "🏕️", title: "Loner or people person?",
    sub: "Where you get your energy, and how easy people feel",
    intro: "Liking time alone and feeling nervous around people are two different things, and folks mix them up all the time. So I measure them separately.",
    main: "people",
    scales: {
      people: { name: "Company", low: "Time alone", high: "Lots of people" },
      ease: { name: "Ease with people", low: "Guarded", high: "Relaxed" },
    },
    items: [
      q("people", "I enjoy being part of a group."),
      q("ease", "I make friends easily."),
      q("people", "I prefer to be alone.", true),
      q("ease", "I am hard to get to know.", true),
      moment("It’s Friday night. Your friends cancel at the last minute. First feeling?",
        { t: "😌 Relieved. Night in!", lean: "low", say: "That relief is a clue. Your battery was asking for quiet, and being around people would have used up more of it." },
        { t: "😞 Bummed. I was ready!", lean: "high", say: "That’s a clue too. For you, seeing people is how you recharge after a long week." }),
      q("people", "I talk to a lot of different people at parties."),
      q("ease", "I feel comfortable around people."),
      q("people", "I avoid crowds.", true),
      q("ease", "I keep others at a distance.", true),
      moment("You have big news. What do you do first?",
        { t: "🧘 Sit with it a while", lean: "low", say: "You process on the inside first. People like that often share something well thought out." },
        { t: "📱 Call someone right away", lean: "high", say: "You process out loud. Talking is part of how you figure out what you feel." }),
      q("people", "I love large parties."),
      q("ease", "I warm up quickly to others."),
      q("people", "I seek quiet.", true),
      q("ease", "I often feel uncomfortable around others.", true),
      moment("A free Saturday, and nobody needs you. Best version?",
        { t: "🎧 My own thing, my own pace", lean: "low", say: "Enjoying your own company is a skill. Plenty of people never learn it." },
        { t: "🍖 A cookout full of people", lean: "high", say: "You bring people together, and that keeps friendships alive." }),
    ],
    // headline[people band][ease band]
    headlines: {
      low: {
        low: ["🏔️", "The Private One", "You like your space, and it takes a while before people get to know you."],
        mid: ["🏕️", "The Happy Loner", "You recharge on your own. People are fine, in small doses."],
        high: ["🔥", "The Campfire Type", "You’re easy with people, and you still need time alone. Likes solitude, isn’t shy."],
      },
      mid: {
        low: ["🌗", "The Careful One", "You enjoy both company and quiet, but you let people in slowly."],
        mid: ["⚖️", "The In-Betweener", "Some days people, some days peace. You can go either way."],
        high: ["🌉", "The Bridge", "You’re comfortable with people and comfortable without them."],
      },
      high: {
        low: ["🎭", "The Guarded Mixer", "You want to be around people, but it doesn’t always feel easy."],
        mid: ["🎉", "The People Person", "Company gives you energy. You’d rather be in the mix."],
        high: ["☀️", "The Life of the Cookout", "You love company, and people feel easy to you."],
      },
    },
    advice: {
      people: {
        low: { means: "Your answers lean toward time alone. That’s where you think best and refill.", good: "Focus, independence, and noticing what louder people miss.", watch: "“I like being alone” can slowly turn into not calling anyone. Liking solitude is healthy. Feeling lonely is a sign you need someone.", tries: ["Text one person you like, and plan something small with just the two of you.", "Put your quiet time on the calendar, so you can say yes to people without running on empty."] },
        mid: { means: "You sit near the middle: company and quiet both work for you. Most people are somewhere around here.", good: "You fit into most rooms, and you’re fine when the room empties.", watch: "Others may not guess which mood you’re in, so you have to tell them.", tries: ["Before each plan this week, ask yourself: do I need people or peace? Then see if you were right.", "Tell one friend, “I’m in a quiet mood today,” instead of just going silent."] },
        high: { means: "Your answers lean toward company. Being with people gives you energy.", good: "You start things, include people, and keep groups together.", watch: "A full calendar can hide how you’re really doing. Quiet can feel uncomfortable, and it’s worth practicing.", tries: ["Spend 20 minutes alone with no phone, and see what comes up.", "Ask a quieter friend what kind of hangout they’d enjoy most, and do that one."] },
      },
      ease: {
        low: { means: "People don’t always feel easy to you, and you keep some distance at first.", good: "You choose people carefully, and those who get in usually matter a lot.", watch: "Others can read careful as cold. They may be waiting for a sign from you.", tries: ["Ask someone one question about themselves, then one follow-up. That’s a whole conversation.", "Share one small true thing with someone you trust. Small is enough."] },
        mid: { means: "You’re fairly comfortable with people once you’ve had a little time.", good: "You’re friendly without giving everything away on day one.", watch: "New groups may take you longer. Give it two or three visits before you decide.", tries: ["Say hi first to one person you usually just nod at.", "Go back to a place where you know a face, and learn one name."] },
        high: { means: "People feel easy to you, and you warm up fast.", good: "Others relax around you. That helps at work, in love and in a room of strangers.", watch: "It’s easy to have many friendly chats and few deep ones.", tries: ["Pick one friend and ask, “How are you really doing?” Then just listen.", "Notice who’s standing at the edge of the group, and bring them in."] },
      },
    },
  },
  {
    id: "optimist", emoji: "🌤️", title: "Optimist or worrier?",
    sub: "What you expect, and how loud your worry is",
    intro: "You can be hopeful and still worry a lot. Plenty of people are both. So I look at your hope and your worry separately.",
    main: "outlook",
    scales: {
      outlook: { name: "Outlook", low: "Expects trouble", high: "Expects good" },
      worry: { name: "Worry", low: "Calm", high: "Worries a lot" },
    },
    items: [
      q("outlook", "I look on the bright side."),
      q("worry", "I worry about things."),
      q("outlook", "I expect the worst.", true),
      q("worry", "I am relaxed most of the time.", true),
      moment("Your boss texts: “Can we talk tomorrow?” Your first thought?",
        { t: "😬 What did I do?", lean: "low", say: "Your mind filled the blank with bad news. Minds do that to protect you, but it’s a guess and not a fact." },
        { t: "🙂 Probably nothing big", lean: "high", say: "You left the blank blank. That saves you a whole night of worry over something you don’t know yet." }),
      q("outlook", "I remain hopeful despite challenges."),
      q("worry", "I get stressed out easily."),
      q("outlook", "I have no plan for my life five years from now.", true),
      q("worry", "I am not easily bothered by things.", true),
      q("outlook", "I can find the positive in what seems negative to others."),
      moment("You try something new and it flops. What do you tell yourself?",
        { t: "🙄 I’m just not good at this", lean: "low", say: "Listen for the word “just”. It turns one bad try into who you are. “That try didn’t work” is closer to the truth." },
        { t: "🔁 Okay, what do I change?", lean: "high", say: "You treated it as one try, not a verdict on you. Psychologists find that habit helps people bounce back." }),
      q("worry", "I fear for the worst."),
      q("outlook", "I will succeed with the goals I set for myself."),
      q("worry", "I adapt easily to new situations.", true),
      q("outlook", "I am not confident that my way of doing things will work out for the best.", true),
      moment("There’s a 40% chance of rain on your cookout. What do you do?",
        { t: "⛺ Get a tent, just in case", lean: "low", say: "Planning for trouble can be a real strength. The trick is to make the plan, and then stop worrying." },
        { t: "😎 60% chance it’s perfect", lean: "high", say: "You saw the same number from the sunny side. Just keep a tarp in the trunk." }),
      q("outlook", "I think about what is good in my life when I feel down."),
      q("worry", "I get caught up in my problems."),
    ],
    headlines: {
      low: {
        low: ["🧊", "The Cool Realist", "You don’t expect much, and it doesn’t shake you either."],
        mid: ["🔍", "The Skeptic", "You look for what could go wrong before you buy in."],
        high: ["⛈️", "The Storm Watcher", "You often see trouble coming, and it weighs on you."],
      },
      mid: {
        low: ["⚓", "The Steady One", "You wait and see, and you stay calm while you do."],
        mid: ["🌦️", "The Realist", "You see some sun and some clouds. You weigh both."],
        high: ["🧭", "The Careful Planner", "You can see it going either way, and your mind works through both."],
      },
      high: {
        low: ["🌞", "The Sunny One", "You expect good things, and not much rattles you."],
        mid: ["🌤️", "The Optimist", "You expect things to work out, with a normal amount of worry."],
        high: ["🌈", "The Hopeful Worrier", "You worry, and you still believe it’ll work out. Both are true."],
      },
    },
    advice: {
      outlook: {
        low: { means: "You tend to expect problems before good news.", good: "You spot risks early and you’re rarely caught off guard.", watch: "If you always expect the worst, you can skip chances that would have worked.", tries: ["Write down one thing you expect to go badly. Later, check what really happened.", "Each night, name one thing that went right and why. Small ones count."] },
        mid: { means: "You don’t lean hard toward hope or doubt. You wait for the facts.", good: "People can trust your read on a situation.", watch: "Waiting for proof can keep you on the sidelines.", tries: ["Pick one thing you’re unsure about, and take the smallest first step.", "When you plan something, write the best case next to the worst case, then the most likely."] },
        high: { means: "You tend to expect things to turn out well, even after a setback.", good: "You keep going and lift other people up.", watch: "Hope can skip the boring parts, like backup plans, deadlines and the fine print.", tries: ["Take one plan you’re excited about and ask, “What’s the one thing that could trip this up?”", "When a friend is upset, listen first. Save the bright side for later."] },
      },
      worry: {
        low: { means: "Worry doesn’t grab you easily. You stay pretty level.", good: "You’re the calm one when things go sideways.", watch: "Calm can look like you don’t care, and now and then a problem really does need you to worry.", tries: ["Ask someone close, “Is there anything you wish I took more seriously?”", "When someone’s stressed, say “That sounds hard” before you say “It’ll be fine.”"] },
        mid: { means: "You worry about some things and let others go. That’s very common.", good: "You care enough to prepare, without it running your day.", watch: "Notice what sets it off: money, people, health, work? It’s often the same one or two.", tries: ["Next time you worry, ask: can I do something about it today? If yes, do it. If no, park it until tomorrow.", "Notice your top worry trigger this week, and tell someone about it."] },
        high: { means: "Your mind works hard looking for what could go wrong, and it can wear you out.", good: "You care, you prepare, and you catch things other people miss.", watch: "Worry feels like solving the problem, but going around in circles isn’t a plan.", tries: ["Pick a 10-minute “worry time” each day. When a worry shows up early, write it down and save it for then.", "Breathe in for 4 and out for 6, ten times. The long breath out helps your body settle."] },
      },
    },
  },
];

export const testById = (id) => TESTS.find((t) => t.id === id);
export const COMING = ["🗂️ Planner or go with the flow?", "🌊 How do you handle stress?", "🤝 How do you treat people?"];
