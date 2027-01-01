// What the bear calls about: one small everyday situation per call, with a thought about each answer.
// Nothing here is scored or saved. `test` is the test it belongs with.

const c = (id, emoji, test, title, q, options, bye) => ({ id, emoji, test, title, q, options, bye });

export const CHECKINS = [
  c("battery", "🔋", "loner", "How’s your people battery?", "Think about your people battery. Is it full, low, or are you actually missing people?",
    [["🔋 Full", "Nice. That’s a good time to reach out to someone you’ve been meaning to call."], ["🪫 Low", "Then quiet is what you need, and it isn’t rude to take it. Even fifteen minutes alone helps."], ["👋 Missing people", "That’s good to notice. Lonely is a signal, like hungry. One short text is a good first bite."]],
    "Check your battery before you say yes to plans. That’s all for today."),
  c("invite", "🎟️", "loner", "The maybe invite", "Someone invites you to something, and you’re not sure. What do you usually do?",
    [["🙈 Say maybe, then hide", "Lots of people do. But a kind no is easier on everyone than a long maybe."], ["✅ Say yes, then dread it", "Try a smaller yes: “I’ll come for an hour.” You can always stay longer."], ["🙂 Just answer honestly", "That’s a skill. It lets people trust your yes."]],
    "A clear answer is a kind answer. Talk soon."),
  c("friend", "📇", "loner", "Who do you miss?", "Is there someone you like but haven’t talked to in a while?",
    [["💭 Yes, I thought of someone", "Send them one line: “You crossed my mind.” People enjoy hearing that more than we expect."], ["🤷 Not really", "Then you may be well caught up. Or maybe it’s time to meet someone new. Both are fine."]],
    "Friendships live on small messages, more than on big plans. Bye for now."),
  c("whatif", "🌀", "optimist", "The what-if game", "Is there a “what if” going around in your head today?",
    [["🌀 Yes, a loud one", "Finish the sentence. What if it happens, and then what would you do? A what-if with a plan gets a lot quieter."], ["🌤️ Not today", "Enjoy it. Notice what a quiet head feels like, so you can find your way back."]],
    "Worry asks the question. You get to answer it. Talk later."),
  c("good", "✨", "optimist", "One good thing", "What kind of good thing happened in the last day, even a tiny one?",
    [["🍽️ Something nice to eat", "Good food counts. Did you really taste it, or was it gone before you noticed?"], ["🗣️ Somebody was nice", "Tell them, if you can. It makes the good thing happen twice."], ["🔎 I can’t think of one", "Some days are like that. Look for one before bed: a song, a warm shower, a green light. Small ones count."]],
    "Looking for good things is a habit, and it gets easier. Bye!"),
  c("replay", "⏪", "optimist", "The replay", "Do you ever replay something you said, over and over?",
    [["⏪ All the time", "You’re watching a movie nobody else bought a ticket for. Most people were busy thinking about what they said."], ["🎬 Only the big ones", "Ask what you’d do differently, keep that part, and let the rest go."], ["🙅 Hardly ever", "That’s a gift. Be gentle with friends who do."]],
    "You did the best you could with what you knew. Talk soon."),
  c("twomin", "⏱️", "planner", "Two minutes", "What’s one thing you’ve been putting off?",
    [["🧺 A chore", "Do two minutes of it after we hang up. Starting is most of the work."], ["📞 A call or a message", "Write the first sentence now, even if you don’t send it. The hard part is the blank screen."], ["🐘 Something big", "Then it’s too big for one step. What’s the piece you could finish in two minutes?"]],
    "Two minutes. That’s the whole deal. Go get it!"),
  c("tomorrow", "🌅", "planner", "A gift for tomorrow", "What could you do tonight that tomorrow-you would thank you for?",
    [["👕 Set out my clothes", "One less choice in the morning. Your brain will like that."], ["😴 Go to bed earlier", "That may be the best one on any list. Sleep helps almost everything."], ["🧽 Clean up a little", "Waking up to a clear table feels better than it should."]],
    "Be nice to tomorrow-you. They’re a good person. Bye!"),
  c("no", "🧱", "planner", "Too many yeses", "Have you said yes to too much lately?",
    [["😮‍💨 Yes, way too much", "Pick one to hand back this week. Try: “I said yes too fast. I can’t do this one.”"], ["👌 It’s about right", "Good balance. Keep a little empty space for surprises."], ["🥱 I could use more", "Then say yes to one new thing this week, something small with people in it."]],
    "Every yes uses some of your time. Spend it on purpose. Talk soon."),
  c("body", "🫁", "stress", "Body check", "Where is your body tight right now?",
    [["😬 Jaw or face", "Let your teeth come apart and your tongue drop. Breathe out slowly. There you go."], ["🤷 Shoulders or neck", "Pull them up to your ears, hold for three, and let them fall. Do it twice."], ["🧘 Nowhere, I feel loose", "Lovely. Remember what you did today. Something’s working."]],
    "Your body often knows you’re stressed before you do. Check in with it. Bye."),
  c("fuse", "🧨", "stress", "Short fuse", "Did anything make you snap, or almost snap, lately?",
    [["💥 I snapped", "It happens. A short “Sorry, I was stressed, and that wasn’t about you” fixes more than you’d think."], ["😤 Almost", "You caught it. That pause is a muscle, and you just used it."], ["😌 No, pretty calm", "Nice. What’s helping? Keep doing that."]],
    "Hungry, tired or late? Fix that first. Talk later."),
  c("breath", "🍃", "stress", "One slow breath", "Let’s do one together. Breathe in for four… and out for six. How was that?",
    [["😌 Nice", "The long breath out is what tells your body it’s safe. You can do that anywhere, and nobody will notice."], ["🤨 Didn’t feel much", "One is just a taste. Try five in a row tonight. If it’s not for you, a walk works too."]],
    "You carry that one with you, for free. Bye for now."),
  c("control", "🎛️", "stress", "Can you do anything about it?", "Think of what’s bugging you most. Can you do something about it today?",
    [["🔧 Yes, something", "Then do the smallest piece of it today. Doing beats stewing."], ["⏳ No, not today", "Then it gets a parking spot. Tell yourself, “I’ll pick this up tomorrow,” and give it a time."], ["🌈 Nothing’s bugging me", "I like that answer. Have a good one!"]],
    "Work on what you can. Park what you can’t. Talk soon."),
  c("thanks", "💌", "kind", "Say thank you", "Who made your life a little easier this week?",
    [["👪 Someone at home", "We often forget to thank the people closest to us. Tell them exactly what they did."], ["🧑‍💼 Someone at work", "Say it in front of someone else. It counts double."], ["🧍 I did it all myself", "Then thank yourself, and let someone help you with the next one."]],
    "A thank-you takes ten seconds, and people keep it for years. Bye!"),
  c("hard", "🗣️", "kind", "The hard thing", "Is there something you need to tell someone, but haven’t?",
    [["😶 Yes, and I’m avoiding it", "Start with why it matters: “I care about us, so I want to say this.” Then say it in one sentence."], ["🫡 I already said it", "That took courage. However it went, you were honest."], ["🙂 Nope, all clear", "A clear slate feels good, doesn’t it?"]],
    "Kind and honest can go in the same sentence. Talk soon."),
  c("listen", "👂", "kind", "Fix it or hear it?", "When a friend tells you a problem, what do you do first?",
    [["🔧 Try to fix it", "You want to help. Try asking first: “Do you want ideas, or do you just need to vent?”"], ["👂 Just listen", "That’s often the most helpful thing there is."], ["🙋 Share my own story", "It shows you get it. Just hand the talk back to them after."]],
    "Most people want to be heard before they’re helped. Bye!"),
  c("proud", "🏅", "", "Something you’re proud of", "What are you a little proud of lately?",
    [["💪 I kept going", "On a hard week, that’s the whole medal."], ["🌱 I learned something", "You’re not the same person as last month. That’s growth."], ["🫥 Nothing, really", "I’ll start: you picked up the phone to think about who you are. That counts."]],
    "Tell one person about it. Showing a little pride is fine. Talk soon!"),
  c("change", "🦋", "", "Who you’re becoming", "If you could turn up one thing about yourself, what would it be?",
    [["🦁 Braver", "Brave is feeling scared and doing it anyway. Do one small scary thing this week."], ["🧘 Calmer", "Calm grows from boring things: sleep, walks, less hurry. Pick one."], ["❤️ Kinder", "Start with how you talk to yourself. The rest gets easier."]],
    "People do change, a little at a time. I’ll check on you later. Bye!"),
];

export const checkinById = (id) => CHECKINS.find((x) => x.id === id);

/** First thing on every call. The last one gets a caring note on the screen. */
export const FEELINGS = [
  ["😊 Pretty good", "I’m glad! Let’s use that."],
  ["😐 So-so", "So-so is honest. Thanks for picking up anyway."],
  ["😣 Stressed", "Okay. Drop your shoulders and breathe out slowly. We’ll keep this short."],
  ["😔 Low", "I’m sorry it’s heavy right now. Thank you for telling me. Is there someone you trust that you could tell today, too?"],
];
export const FOLLOW_UP = [
  ["✅ I tried it", "Look at you! Did it feel different than you expected? That’s worth noticing."],
  ["⏳ Not yet", "No problem. It’ll still be there. Maybe today."],
  ["🙅 Not for me", "Fair enough. You know yourself. Take the test again sometime, and I’ll give you another idea."],
];
