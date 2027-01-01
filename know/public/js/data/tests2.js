// Three more personality tests. Same rules as tests.js: scored items are word-for-word from the
// International Personality Item Pool (public domain, https://ipip.ori.org); "moments" are ours and not scored.
//   plan = Cautiousness   finish = Self-Discipline   pressure = Vulnerability   temper = Anger
//   warmth = Altruism     peace = Cooperation

const q = (scale, text, rev = false) => ({ scale, text, rev });
const moment = (text, a, b) => ({ moment: true, text, options: [a, b] });

export const MORE_TESTS = [
  {
    id: "planner", emoji: "🗂️", title: "Planner or go with the flow?",
    sub: "How you decide, and how you get things done",
    intro: "Making plans and finishing things are two different skills. Some people plan everything and never start. Others never plan and still get it done. Let’s see about you.",
    main: "plan",
    scales: {
      plan: { name: "Planning", low: "Goes with the flow", high: "Thinks it through" },
      finish: { name: "Follow-through", low: "Gets to it later", high: "Gets it done" },
    },
    items: [
      q("plan", "I like to act on a whim.", true),
      q("finish", "I get chores done right away."),
      q("plan", "I choose my words with care."),
      q("finish", "I need a push to get started.", true),
      moment("A friend says, “Road trip! We leave in an hour.” What’s your first thought?",
        { t: "🎒 I’m already packing", lean: "low", say: "You jump at the good stuff. People like you end up with the best stories, and now and then no toothbrush." },
        { t: "🤔 Wait. Where? For how long?", lean: "high", say: "You want to see the road before you’re on it. You’re often the reason the trip goes well." }),
      q("plan", "I jump into things without thinking.", true),
      q("finish", "I carry out my plans."),
      q("plan", "I stick to my chosen path."),
      q("finish", "I have difficulty starting tasks.", true),
      moment("You have a big job due in two weeks. What does day one look like?",
        { t: "🌊 I’ll feel it out as I go", lean: "low", say: "You trust yourself to figure it out. That works well when you leave room for surprises at the end." },
        { t: "📋 Break it into steps", lean: "high", say: "Small steps make a big job less scary. That’s one of the most useful habits there is." }),
      q("plan", "I often make last-minute plans.", true),
      q("finish", "I start tasks right away."),
      q("plan", "I avoid mistakes."),
      q("finish", "I waste my time.", true),
      moment("You’re at the store for milk, and there’s a huge sale. What do you do?",
        { t: "🛒 Ooh, let me look around", lean: "low", say: "Curiosity makes life fun. If money’s tight, try waiting one day before you buy. If you still want it tomorrow, it was a real want." },
        { t: "🥛 Milk. Out. Done.", lean: "high", say: "You came with a plan and kept it. Just let yourself wander sometimes too." }),
    ],
    headlines: {
      low: {
        low: ["🎈", "The Free Spirit", "You live in the moment, and the to-do list can wait."],
        mid: ["🏄", "The Surfer", "You ride whatever comes, and mostly land on your feet."],
        high: ["⚡", "The Doer", "You don’t plan much. You just start, and you finish."],
      },
      mid: {
        low: ["🌱", "The Slow Starter", "You know roughly what you want to do. Getting going is the hard part."],
        mid: ["🧺", "The Flexible One", "A bit of a plan, a bit of a wing-it. You adjust as you go."],
        high: ["✅", "The Closer", "Plan or no plan, things get done when you’re on them."],
      },
      high: {
        low: ["🗺️", "The Map Maker", "You think it through well. Taking the first step is harder."],
        mid: ["📐", "The Planner", "You like to know what’s coming, and you mostly stick to it."],
        high: ["🏗️", "The Builder", "You think first, then you do it. People count on you."],
      },
    },
    advice: {
      plan: {
        low: { means: "You lean toward acting in the moment instead of thinking it all through first.", good: "You say yes, adapt fast, and aren’t thrown when things change.", watch: "Quick yeses can cost you money, time or promises you can’t keep.", tries: ["Before one decision this week, count to ten and ask, “Will I still like this tomorrow?”", "Pick one thing you’d normally wing, and write just three steps for it."] },
        mid: { means: "You think things through when it matters, and wing it when it doesn’t.", good: "You can work with planners and with free spirits.", watch: "Under stress you may slide to one side. Notice which one.", tries: ["Choose one thing to plan and one thing to leave wide open this weekend.", "Ask yourself which decisions this month really needed a plan."] },
        high: { means: "You lean toward thinking before you act.", good: "You make few careless mistakes, and people trust your choices.", watch: "Thinking can turn into waiting. Not every choice deserves that much time.", tries: ["Make one small choice in under ten seconds, like what to eat, and don’t look back.", "Say yes to one thing this week without checking every detail."] },
      },
      finish: {
        low: { means: "Starting, or sticking with it, takes you some effort.", good: "You don’t rush into busywork, and you often do well with a real deadline.", watch: "Putting things off usually feels worse than doing them. And it isn’t laziness: often the first step is just too big.", tries: ["Pick one thing you’ve been putting off and do only two minutes of it. You’re allowed to stop after that.", "Tell someone what you’ll finish by Friday. Being expected helps."] },
        mid: { means: "You get most things done, and some things slide.", good: "You know how to work and how to rest.", watch: "Look at what slides. It’s often the same kind of thing.", tries: ["Do the one you least want to do first tomorrow, before anything else.", "Cross one old thing off your list on purpose, because you’ve decided not to do it."] },
        high: { means: "When you say you’ll do it, it usually gets done.", good: "You’re reliable, and that builds trust at work and at home.", watch: "You may take on other people’s share, or feel guilty when you rest.", tries: ["Put one hour of doing nothing on your calendar, and keep it like an appointment.", "Hand one job to someone else this week, and let them do it their way."] },
      },
    },
  },
  {
    id: "stress", emoji: "🌊", title: "How do you handle stress?",
    sub: "What pressure does to you, inside and out",
    intro: "Stress can go in or come out. Some people feel swamped inside, and some get snappy. I look at both, because they need different tools.",
    main: "pressure",
    care: (s) => s.pressure >= 75,
    scales: {
      pressure: { name: "Under pressure", low: "Stays steady", high: "Gets overwhelmed" },
      temper: { name: "Temper", low: "Slow to heat up", high: "Heats up fast" },
    },
    items: [
      q("pressure", "I remain calm under pressure.", true),
      q("temper", "I get irritated easily."),
      q("pressure", "I become overwhelmed by events."),
      q("temper", "I keep my cool.", true),
      moment("You’re running late and the bus just left. What happens in you?",
        { t: "🤷 Okay, next one", lean: "low", say: "You let go of what you can’t change. That saves your energy for what you can." },
        { t: "😖 My whole day is ruined", lean: "high", say: "One bad moment painted the whole day. Try naming just the moment: “I missed a bus.” It’s smaller when you say it that way." }),
      q("pressure", "I readily overcome setbacks.", true),
      q("temper", "I lose my temper."),
      q("pressure", "I panic easily."),
      q("temper", "I seldom get mad.", true),
      moment("Three people need something from you at once. What do you do?",
        { t: "1️⃣ One at a time, please", lean: "low", say: "You made a line out of a pile. That’s what staying steady looks like." },
        { t: "🫨 Freeze for a second", lean: "high", say: "Freezing is your body’s alarm, and it’s very human. One long breath out, then pick the easiest one first." }),
      q("pressure", "I know how to cope.", true),
      q("temper", "I get upset easily."),
      q("pressure", "I get overwhelmed by emotions."),
      q("temper", "I am not easily annoyed.", true),
      moment("It’s been a long, hard day, and you finally get home. What helps?",
        { t: "🚿 I’ve got my ways to unwind", lean: "low", say: "Knowing what resets you is worth a lot. Use it before you need it, too." },
        { t: "📱 I scroll and still feel tense", lean: "high", say: "Scrolling numbs stress more than it lets it out. Moving your body, music or a talk usually works better." }),
    ],
    headlines: {
      low: {
        low: ["🪨", "The Rock", "Pressure comes, and you stay pretty much the same."],
        mid: ["🧯", "The Steady Hand", "You keep your head in a crisis, and get annoyed like anyone else."],
        high: ["🌋", "The Quick Spark", "Big problems don’t shake you. Small annoyances light you up."],
      },
      mid: {
        low: ["🍃", "The Easy Breather", "Stress gets to you sometimes, but you rarely take it out on anyone."],
        mid: ["🎢", "The Up-and-Downer", "Some days you’ve got it, and some days it’s got you."],
        high: ["🫖", "The Kettle", "You hold it a while, then it whistles."],
      },
      high: {
        low: ["🦢", "The Swan", "You look calm on top, and you’re paddling hard underneath."],
        mid: ["🌧️", "The Deep Feeler", "Stress lands hard on you, because you feel things strongly."],
        high: ["🎆", "The Firework", "Stress fills you up fast, and it shows."],
      },
    },
    advice: {
      pressure: {
        low: { means: "You tend to stay steady when things get hard.", good: "People look to you in a crisis, and you recover quickly.", watch: "You may not notice your own stress until your body tells you, with bad sleep, headaches or a short fuse.", tries: ["Once a day, ask yourself, “Where am I tight?” Check your jaw, shoulders and stomach.", "Ask someone who’s struggling what would help, before you offer a fix."] },
        mid: { means: "You handle a normal load fine, and a pile-up gets to you.", good: "You know stress is real, and you also know it passes.", watch: "It’s usually the pile that does it, more than any one thing.", tries: ["When it piles up, write everything down and circle just one thing for today.", "Find your early warning sign, like snacking or going quiet, and take a break when you see it."] },
        high: { means: "Stress can feel bigger than you in the moment.", good: "You notice trouble early, and you understand others who are struggling.", watch: "When you’re swamped, everything feels urgent. Most of it isn’t.", tries: ["Try this when it hits: name five things you see, four you hear and three you can touch. It brings you back to right now.", "Pick one person you can text “rough day” to, and ask them now if that’s okay."] },
      },
      temper: {
        low: { means: "It takes a lot to make you mad.", good: "You keep arguments small, and people feel safe around you.", watch: "Some people who never get mad are swallowing it. Anger can also tell you that a line got crossed.", tries: ["Finish this sentence once this week: “It bothered me when…”", "Say no to one small thing you’d normally just put up with."] },
        mid: { means: "You get annoyed sometimes, and you usually handle it.", good: "You can stand up for yourself without blowing up.", watch: "Being hungry, tired or rushed makes everyone’s fuse shorter.", tries: ["Next time you’re annoyed, check first: am I hungry, tired or late?", "Wait ten minutes before you answer one message that bugs you."] },
        high: { means: "You heat up fast. Anger is often the first feeling to show.", good: "You have energy, you care about what’s fair, and nobody has to guess where you stand.", watch: "Under anger there’s often hurt, worry or being tired. If your anger ever scares you or someone close to you, a counselor can really help.", tries: ["When you feel the heat, leave the room for five minutes. Say “I’ll be back,” so it isn’t walking out.", "After you cool down, ask, “What was I really upset about?”"] },
      },
    },
  },
  {
    id: "kind", emoji: "🤝", title: "How do you treat people?",
    sub: "How you give, and how you handle conflict",
    intro: "Being kind and avoiding fights aren’t the same thing. You can be very caring and still say the hard thing. Answer honestly. Nobody sees this but you.",
    main: "warmth",
    scales: {
      warmth: { name: "Giving", low: "Keeps to own lane", high: "Looks after others" },
      peace: { name: "In a conflict", low: "Says it straight", high: "Keeps the peace" },
    },
    items: [
      q("warmth", "I make people feel welcome."),
      q("peace", "I have a sharp tongue.", true),
      q("warmth", "I take no time for others.", true),
      q("peace", "I can’t stand confrontations."),
      moment("A coworker looks upset, but says “I’m fine.” What do you do?",
        { t: "👍 Give them their space", lean: "low", say: "Taking people at their word is a kind of respect. A quick “I’m around if you need me” keeps the door open." },
        { t: "☕ Check on them later", lean: "high", say: "You heard what they didn’t say. Coming back later, in private, is often just right." }),
      q("warmth", "I anticipate the needs of others."),
      q("peace", "I contradict others.", true),
      q("warmth", "I am indifferent to the feelings of others.", true),
      q("peace", "I hate to seem pushy."),
      moment("A friend asks you to help them move, on your only day off. What do you say?",
        { t: "🛋️ Sorry, I need that day", lean: "low", say: "An honest no is better than a yes you’ll resent. Maybe offer an hour, or pizza money." },
        { t: "📦 What time?", lean: "high", say: "Showing up is love you can see. Just make sure you get a day off too." }),
      q("warmth", "I love to help others."),
      q("peace", "I get back at others.", true),
      q("warmth", "I turn my back on others.", true),
      q("peace", "I am easy to satisfy."),
      moment("Someone at the register in front of you is a few dollars short. What’s your first move?",
        { t: "👀 Wait. It’s not my business", lean: "low", say: "You don’t step in where you weren’t asked. Sometimes people are glad of that, and sometimes they’d love a hand." },
        { t: "💵 I’ve got it", lean: "high", say: "Small kindnesses stay with people, often longer than you’d think." }),
    ],
    headlines: {
      low: {
        low: ["🎯", "The Straight Shooter", "You mind your business, and you say what you think."],
        mid: ["🚪", "The Independent One", "You take care of yourself, and expect others to do the same."],
        high: ["🏘️", "The Quiet Neighbor", "You keep to yourself and keep things peaceful."],
      },
      mid: {
        low: ["🥊", "The Debater", "You care about people, and you don’t dodge an argument."],
        mid: ["⚖️", "The Fair One", "You give, you take, and you try to keep it even."],
        high: ["🕊️", "The Peacekeeper", "You’d rather find the calm way through."],
      },
      high: {
        low: ["🦁", "The Honest Friend", "You’d do anything for your people, and you tell them the truth."],
        mid: ["🏡", "The Caretaker", "You notice what people need, and you show up."],
        high: ["🍯", "The Big Heart", "You give a lot, and you hate a fight."],
      },
    },
    advice: {
      warmth: {
        low: { means: "You tend to stay in your own lane and let others handle theirs.", good: "You don’t meddle, and your help means something when you give it.", watch: "People may not know you care unless you show it. They can’t see it from the outside.", tries: ["Do one small thing for someone this week without being asked, and don’t mention it.", "Ask one person, “How did that thing go?” about something they told you before."] },
        mid: { means: "You help when it makes sense, and you look after yourself too.", good: "You can give without running dry.", watch: "When you’re busy, people can slip your mind without you meaning it.", tries: ["Thank someone for something specific they did, even if it was long ago.", "Pick one person and ask, “What would make your week easier?”"] },
        high: { means: "You notice what people need, and you like to help.", good: "People feel cared for around you. That’s rare, and they remember it.", watch: "You can end up last on your own list. Helping people who never ask about you gets heavy.", tries: ["Ask someone for help with one thing this week. Let them have the good feeling too.", "Before you say yes, ask yourself, “Do I have room for this?”"] },
      },
      peace: {
        low: { means: "You say what you think, even when it stings.", good: "People know where they stand with you, and problems don’t get buried.", watch: "Being right and being heard are different. A sharp tone can make a true thing hard to hear.", tries: ["Before one hard talk, start with what you agree on.", "Swap one “You always…” for “I felt…” and see what changes."] },
        mid: { means: "You pick your battles.", good: "You can speak up, and you can let things go.", watch: "Check that you’re choosing the battle, and not just your mood that day.", tries: ["Think of one thing you let go that still bothers you. Is it worth a calm talk?", "In your next disagreement, repeat what they said before you answer."] },
        high: { means: "You’d rather keep the peace than have a fight.", good: "You calm a room down, and you’re easy to be around.", watch: "Peace that costs you your voice isn’t really peace. People who love you want to know what you think.", tries: ["Say one small honest preference this week: “I’d rather have tacos.”", "Practice this: “Let me think about it.” It gives you time before you say yes."] },
      },
    },
  },
];
