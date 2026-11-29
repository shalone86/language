// Level 4
// (defined locally: skits.js imports this file, so importing COACH/MAYA back would hit a circular-import error)
const COACH = { name: "Coach Dre", voice: "orion", gender: "m" };
const MAYA = { name: "Maya", voice: "thalia", gender: "f" };

const me = (ask, term, say, choices, explain) => ({
  who: "me", ask, term,
  choices: choices.map(([t, ok, why]) => ({ t, ok, why })),
  ...(explain ? { explain } : {}),
  say,
});

export const S4 = [
  {
    id: "s4-crash", level: 4, type: "mindset", module: "Buffett", title: "When the market crashes", sub: "Don’t panic-sell good companies",
    scene: "The S&P 500 just dropped 8% in a week. Maya’s phone is full of red, and she wants out.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Market crash", def: "A fast, steep drop in the market, often driven by fear more than by changes in business value." },
      { t: "Panic selling", def: "Selling in fear at low prices, which locks in losses on companies that may be perfectly healthy." },
      { t: "Be fearful when others are greedy", def: "Buffett: “Be fearful when others are greedy and greedy when others are fearful.”" },
      { t: "Plan", def: "Rules you set in advance, like what you’ll buy, what you’ll sell and what cash you keep, so fear doesn’t decide." },
    ],
    lines: [
      { who: "maya", text: "Everything is red! I’m selling it all before it gets worse." },
      me("What is Maya doing?", "Panic selling", "That’s panic selling. It locks in losses at the worst time.", [
        ["Panic selling: locking in losses out of fear", true, "Selling great companies at low prices is how people turn a temporary drop into a permanent loss."],
        ["Smart diversification", false, "Diversifying is a plan, not a fear reaction."],
        ["Buying the dip", false, "She’s selling, not buying."],
      ]),
      { who: "coach", text: "Ask yourself one thing: did the businesses change, or did the mood change?" },
      me("What’s a market crash mostly?", "Market crash", "Often fear, not a change in the businesses themselves.", [
        ["Often fear, not a change in the business", true, "Prices can fall far faster than real company value does."],
        ["Proof every company is failing", false, "Crashes often hit healthy companies too."],
        ["A signal to quit investing", false, "Quitting at the bottom is the costly mistake."],
      ]),
      { who: "coach", text: "Buffett has a famous line for days like this." },
      me("What does Buffett say?", "Be fearful when others are greedy", "Be fearful when others are greedy, and greedy when others are fearful.", [
        ["Be fearful when others are greedy and greedy when others are fearful", true, "Fear makes good companies cheap. Buffett looks for that opportunity."],
        ["Always sell when others sell", false, "That’s the opposite."],
        ["Never buy during a drop", false, "He famously likes bargains."],
      ]),
      { who: "maya", text: "But what do I actually do?" },
      me("What beats panic?", "Plan", "A plan I made when I was calm, before the crash.", [
        ["A plan made in advance, when calm", true, "Decide your rules first: keep cash, know what you’d buy, and keep an emergency fund so you’re never forced to sell."],
        ["Checking prices every five minutes", false, "That feeds the fear."],
        ["Selling everything to be safe", false, "That locks in the loss."],
      ]),
    ],
  },
  {
    id: "s4-noise", level: 4, type: "mindset", module: "Trapper", title: "Turn down the noise", sub: "Social media hype and headlines",
    scene: "Maya’s feed is shouting about a stock called Moon Bolt. Coach Dre asks her to put the phone down.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Noise", def: "Headlines, hot takes and hype that grab attention but don’t change a business’s real value." },
      { t: "FOMO", def: "Fear of missing out: buying because everyone else seems to be getting rich." },
      { t: "Hype stock", def: "A stock pushed up by excitement and social media rather than by earnings and fundamentals." },
      { t: "Your own research", def: "Checking the business, the numbers and your plan yourself, instead of trusting a stranger’s post." },
    ],
    lines: [
      { who: "maya", text: "Everyone online says Moon Bolt is going to 10x! I’m scared of missing out." },
      me("What is Maya feeling?", "FOMO", "FOMO. Fear of missing out is a bad advisor.", [
        ["FOMO, the fear of missing out", true, "Buying because everyone else is excited is how people buy near the top."],
        ["Careful analysis", false, "Analysis looks at numbers, not hype."],
        ["Patience", false, "Patience is the opposite of rushing in."],
      ]),
      { who: "coach", text: "In Trapper University they teach: protect your attention like you protect your money." },
      me("What is all this online chatter?", "Noise", "Mostly noise that doesn’t change what the business is worth.", [
        ["Mostly noise that doesn’t change real value", true, "Posts and headlines move emotions fast, but a company’s worth moves slowly."],
        ["Reliable financial advice", false, "Anyone can post anything. Most posters have no accountability."],
        ["Official company data", false, "Official data comes from filings and reports."],
      ]),
      { who: "maya", text: "The stock tripled this month though." },
      me("What kind of stock is it?", "Hype stock", "It could be a hype stock, pushed up by excitement alone.", [
        ["Possibly a hype stock driven by excitement, not earnings", true, "If the price is rising on buzz instead of results, it can drop as fast as it rose."],
        ["A guaranteed winner", false, "Nothing is guaranteed."],
        ["A safe bond", false, "A stock that tripled is not safe."],
      ]),
      { who: "coach", text: "What do you do instead?" },
      me("What should Maya do?", "Your own research", "Do my own research on the business, numbers and plan.", [
        ["Do her own research on the business and numbers", true, "Check earnings, debt and whether it fits your plan. If you can’t explain it, skip it."],
        ["Copy what influencers buy", false, "They might be selling while you buy."],
        ["Buy a little of everything trending", false, "That’s chasing, not investing."],
      ]),
    ],
  },
  {
    id: "s4-overtrading", level: 4, type: "mindset", module: "Basics", title: "Less clicking, more winning", sub: "Overtrading, fees and taxes",
    scene: "Maya made 60 trades last month and her account is flat. Coach Dre pulls up her statements.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Overtrading", def: "Trading too often, usually out of boredom, excitement or fear. Costs add up and decisions get worse." },
      { t: "Trading costs", def: "Commissions, spreads and other fees that eat into every trade." },
      { t: "Short-term capital gains", def: "In the US, gains on investments held under a year are taxed like regular income, usually at a higher rate." },
      { t: "Fewer, better trades", def: "Waiting for strong setups that fit your rules, instead of acting on every wiggle." },
    ],
    lines: [
      { who: "maya", text: "I made 60 trades this month and I’m barely even. What happened?" },
      me("What’s Maya’s problem?", "Overtrading", "Overtrading. I trade too much out of excitement.", [
        ["Overtrading: trading too often", true, "More trades isn’t more profit. It’s more chances for costs and mistakes."],
        ["Under-trading", false, "Sixty trades is the opposite."],
        ["Bad luck only", false, "Frequent trading costs money even in good luck."],
      ]),
      { who: "coach", text: "Every trade has a little cost. Add them up." },
      me("What do all those trades cost?", "Trading costs", "Spreads and fees on every trade, eating into my profit.", [
        ["Spreads and fees that add up on every trade", true, "Even tiny costs repeated 60 times take a real bite."],
        ["Nothing, trades are free", false, "Even with no commission, there are spreads."],
        ["Only a one-time fee", false, "They hit every single trade."],
      ]),
      { who: "coach", text: "And if you sell a winner after only three months, what about taxes?" },
      me("How are short holds taxed?", "Short-term capital gains", "Held under a year, gains are taxed like regular income.", [
        ["Under a year: taxed like regular income, usually higher", true, "Hold over a year and long-term gains usually get lower rates."],
        ["They’re never taxed", false, "Gains are taxed in a regular account."],
        ["Taxed less than long-term gains", false, "It’s the reverse: short-term rates are usually higher."],
      ]),
      { who: "maya", text: "So what should I do?" },
      me("What’s the better approach?", "Fewer, better trades", "Fewer, better trades that fit my rules.", [
        ["Fewer, better trades that fit your rules", true, "Wait for real setups. Sitting in cash is a position too."],
        ["Trade even more to catch up", false, "That’s the trap."],
        ["Trade every headline", false, "Headlines create noise trades."],
      ]),
    ],
  },
  {
    id: "s4-shorting", level: 4, type: "basics", module: "Basics", title: "Betting on a drop", sub: "Short selling and unlimited losses",
    scene: "Maya heard of “shorting.” “You can make money when stocks fall?” Coach Dre warns her.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Short selling", def: "Borrowing shares, selling them now, and hoping to buy them back cheaper later to return them." },
      { t: "Buy to cover", def: "Buying back the borrowed shares to close the short position." },
      { t: "Unlimited loss", def: "A stock can only fall to zero but can rise without limit, so a short’s loss has no ceiling." },
      { t: "Short squeeze", def: "A rising price forces short sellers to buy back, which pushes the price up even faster." },
    ],
    lines: [
      { who: "maya", text: "How do you make money when a stock goes down?" },
      me("What is short selling?", "Short selling", "Borrow shares, sell them, and buy them back cheaper.", [
        ["Borrow shares, sell now, buy back cheaper later", true, "Profit is the difference if the price drops. You keep the gap."],
        ["Buy low and sell high", false, "That’s normal buying, a long position."],
        ["Selling shares you own", false, "A short involves borrowed shares."],
      ]),
      { who: "coach", text: "You short at $50. It drops to $40, and you close it. How?" },
      me("How do you close a short?", "Buy to cover", "I buy the shares back to cover the short.", [
        ["Buy the shares back to return them", true, "That’s buy to cover. At $40 you made $10 a share."],
        ["Sell the shares again", false, "You’ve already sold them."],
        ["Wait for a dividend", false, "Closing means buying back."],
      ]),
      { who: "maya", text: "What if it goes up instead? To $100?" },
      me("What’s the danger of shorting?", "Unlimited loss", "Losses can be unlimited because a stock can rise forever.", [
        ["Losses can be unlimited, since a price can keep rising", true, "A stock can only fall to $0, but it can rise without limit. That’s why shorting is risky."],
        ["Losses are capped at your first deposit", false, "No. A short can lose more than you started with."],
        ["There’s no risk", false, "It’s one of the riskiest strategies."],
      ]),
      { who: "coach", text: "And when many people short the same stock and it jumps?" },
      me("What’s that called?", "Short squeeze", "A short squeeze, forcing shorts to buy back at higher prices.", [
        ["A short squeeze: shorts rush to buy back, pushing price up", true, "Rising prices force more covering, which pushes prices up even more."],
        ["A stock split", false, "That’s unrelated."],
        ["A dividend cut", false, "That’s unrelated."],
      ]),
    ],
  },
  {
    id: "s4-after-hours", level: 4, type: "basics", module: "Basics", title: "Trading in the dark", sub: "Pre-market and after-hours",
    scene: "Earnings came out at 4:30 pm. Maya sees the stock jumping and wants to buy right now.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Regular hours", def: "The main US trading session: 9:30 am to 4:00 pm Eastern." },
      { t: "Pre-market and after-hours", def: "Trading before the open and after the close. Fewer participants and thinner volume." },
      { t: "Thin trading", def: "Few buyers and sellers means wide spreads and prices that can swing on small orders." },
      { t: "Limit order", def: "An order that fills only at your price or better. Essential in extended hours." },
    ],
    lines: [
      { who: "maya", text: "It’s 4:30. The stock is up 9% after earnings. Can I still buy?" },
      me("When is the regular session?", "Regular hours", "9:30 to 4:00 Eastern is regular trading hours.", [
        ["9:30 am to 4:00 pm Eastern", true, "Most trading and liquidity happen in this window."],
        ["24 hours a day", false, "The main session is limited."],
        ["8 am to noon", false, "That’s not the standard schedule."],
      ]),
      { who: "coach", text: "Brokers offer extended sessions, but they’re different." },
      me("What’s after-hours trading?", "Pre-market and after-hours", "Trading outside regular hours, with fewer people involved.", [
        ["Trading before the open or after the close, with fewer participants", true, "It exists, but conditions are different and riskier."],
        ["Trading with insider tips", false, "It’s legal trading, just in a quieter session."],
        ["Trading only for professionals", false, "Many brokers allow it for individuals."],
      ]),
      { who: "maya", text: "What’s the catch?" },
      me("What’s risky about it?", "Thin trading", "Thin trading means wide spreads and big price swings.", [
        ["Thin trading: wide spreads and sharp swings", true, "Few traders means prices can jump and you may get a poor fill. Moves can also reverse at the open."],
        ["Nothing, it’s identical", false, "Volume is far lower."],
        ["It’s free money", false, "No such thing."],
      ]),
      { who: "coach", text: "If you do trade then, how?" },
      me("What order type is best?", "Limit order", "Use a limit order to control the price I pay.", [
        ["A limit order, so you control your price", true, "A market order in thin trading can fill at a terrible price."],
        ["A market order, to get filled", false, "That risks a bad fill when spreads are wide."],
        ["No order at all", false, "You need an order to trade."],
      ]),
    ],
  },
  {
    id: "s4-indexes", level: 4, type: "basics", module: "Basics", title: "Three scoreboards", sub: "Dow vs. S&P 500 vs. Nasdaq",
    scene: "The news says “Stocks closed higher.” Maya asks which index they mean.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Dow Jones", def: "An index of 30 large US companies, price-weighted. Higher-priced shares have more influence." },
      { t: "S&P 500", def: "An index of about 500 large US companies, weighted by company size. The usual benchmark for the US market." },
      { t: "Nasdaq Composite", def: "An index of thousands of stocks listed on the Nasdaq, heavy in technology." },
      { t: "Price-weighted", def: "A way of building an index where the stock with the highest share price counts the most, regardless of company size." },
    ],
    lines: [
      { who: "maya", text: "The news says the market is up. Which index is that?" },
      me("Which has just 30 companies?", "Dow Jones", "The Dow Jones has only 30 large companies.", [
        ["The Dow Jones", true, "It’s the oldest and smallest of the big three."],
        ["The S&P 500", false, "That has about 500."],
        ["The Nasdaq Composite", false, "That has thousands."],
      ]),
      { who: "coach", text: "The Dow counts a $400 stock more than a $40 stock, even if the $40 company is bigger." },
      me("What’s that called?", "Price-weighted", "Price-weighted. The higher the share price, the bigger the influence.", [
        ["Price-weighted", true, "It’s an old method, which is why many pros prefer the S&P 500."],
        ["Size-weighted", false, "That’s how the S&P 500 works."],
        ["Randomly weighted", false, "There’s a rule behind it."],
      ]),
      { who: "maya", text: "Which one do people use as the benchmark?" },
      me("Which is the usual benchmark?", "S&P 500", "The S&P 500, about 500 big US companies.", [
        ["The S&P 500", true, "It covers about 500 large companies and is Buffett’s pick for index investing."],
        ["Just the Dow", false, "Only 30 stocks."],
        ["Whichever is higher", false, "The level doesn’t matter, performance does."],
      ]),
      { who: "coach", text: "And the one that’s heavy on tech?" },
      me("Which index leans technology?", "Nasdaq Composite", "The Nasdaq Composite leans heavily toward technology.", [
        ["The Nasdaq Composite", true, "It holds thousands of stocks, with technology a big share."],
        ["The Dow only", false, "It has just 30 stocks."],
        ["None of them", false, "The Nasdaq is tech-heavy."],
      ]),
    ],
  },
  {
    id: "s4-fearful-greedy", level: 4, type: "buffett", module: "Buffett", title: "Fearful and greedy", sub: "Using the crowd’s mood",
    scene: "Coach Dre quotes Buffett as the market swings from euphoria to fear. Maya wants to understand the mood.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Be fearful when others are greedy", def: "Buffett: “Be fearful when others are greedy and greedy when others are fearful.”" },
      { t: "Mr. Market", def: "Graham’s moody business partner who offers you a price every day. Use him, don’t obey him." },
      { t: "Contrarian", def: "Someone who goes against the crowd’s mood: careful in euphoria, interested when others are scared." },
      { t: "Price vs. value", def: "Buffett: “Price is what you pay; value is what you get.”" },
    ],
    lines: [
      { who: "coach", text: "Buffett says: be fearful when others are greedy, and greedy when others are fearful." },
      me("What does the quote mean?", "Be fearful when others are greedy", "Be careful when everyone is euphoric, and interested when everyone’s scared.", [
        ["Be careful when everyone is euphoric, and interested when they’re scared", true, "Crowd emotion pushes prices away from value, and that’s where the opportunity is."],
        ["Always do the opposite of the crowd", false, "It’s about price versus value, not blind contrarianism."],
        ["Never invest during fear", false, "That’s backwards."],
      ]),
      { who: "maya", text: "Who sets the price each day?" },
      me("Who is Mr. Market?", "Mr. Market", "Graham’s moody partner who offers prices. I use him, I don’t obey him.", [
        ["Graham’s moody partner who offers prices daily; use him, don’t obey him", true, "Some days he’s euphoric, some days gloomy. You can accept a good price or ignore him."],
        ["A famous CEO", false, "He’s a teaching character."],
        ["The stock exchange’s owner", false, "He’s a metaphor for the market."],
      ]),
      { who: "coach", text: "So when others are fearful, what do you do?" },
      me("What does a contrarian do?", "Contrarian", "Look for good companies the crowd is scared of.", [
        ["Looks for good companies the crowd is afraid of", true, "Fear can push great businesses below their worth. Do your homework first."],
        ["Sells everything", false, "That’s just following the crowd."],
        ["Buys anything that’s down", false, "Cheap isn’t always good."],
      ]),
      { who: "maya", text: "Price versus value, right?" },
      me("What’s the difference?", "Price vs. value", "Price is what I pay. Value is what I get.", [
        ["Price is what you pay; value is what you get", true, "That’s Buffett’s line. Fear and greed move price faster than value."],
        ["They’re always equal", false, "If so, there’d be no bargains."],
        ["Value is a stock’s daily price", false, "That’s price."],
      ]),
    ],
  },
  {
    id: "s4-margin-safety", level: 4, type: "buffett", module: "Buffett", title: "Buy with a cushion", sub: "Intrinsic value and margin of safety",
    scene: "Coach Dre hands Maya a bridge sign: “Capacity 10 tons.” “Would you drive a 10-ton truck over it?”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Intrinsic value", def: "What a business is really worth, based on the cash it can produce in the future." },
      { t: "Margin of safety", def: "Graham’s idea: buy well below your estimate of intrinsic value, so errors and bad luck don’t sink you." },
      { t: "Graham", def: "Benjamin Graham, Buffett’s teacher and author of The Intelligent Investor." },
      { t: "Margin-of-safety discount", def: "The gap between price and intrinsic value. A bigger gap means a bigger cushion." },
    ],
    lines: [
      { who: "maya", text: "I think Polar Snacks is worth $100 a share. It trades at $98. Buy?" },
      me("What’s Maya estimating?", "Intrinsic value", "Intrinsic value, what the business is really worth.", [
        ["Intrinsic value, what the business is truly worth", true, "It’s based on the cash the business can generate in the future."],
        ["The share price", false, "That’s what the market says today."],
        ["Last year’s profit", false, "That’s one input, not the whole value."],
      ]),
      { who: "coach", text: "Estimates are fuzzy. What if you’re off by 20%?" },
      me("What did Graham teach?", "Margin of safety", "Buy well below value to leave a margin of safety.", [
        ["Buy well below estimated value, leaving a margin of safety", true, "Like building a bridge for 30 tons but driving 10-ton trucks. It protects you when you’re wrong."],
        ["Buy exactly at your estimate", false, "No cushion for mistakes."],
        ["Buy above value if it’s popular", false, "That’s the opposite of safety."],
      ]),
      { who: "maya", text: "So $98 against $100 isn’t much of a cushion." },
      me("What’s the cushion called?", "Margin-of-safety discount", "The gap between price and value is my margin of safety.", [
        ["The gap between price and intrinsic value", true, "A $70 price against $100 value gives a big cushion."],
        ["The company’s dividend", false, "Unrelated."],
        ["A broker’s fee", false, "Unrelated."],
      ]),
      { who: "coach", text: "Who’s the teacher behind this idea?" },
      me("Who taught Buffett this?", "Graham", "Benjamin Graham taught Buffett the margin of safety.", [
        ["Benjamin Graham", true, "Buffett studied under him and called The Intelligent Investor the best book on investing."],
        ["Wallstreet Trapper", false, "Different teacher."],
        ["A random newsletter", false, "It’s Graham."],
      ]),
    ],
  },
  {
    id: "s4-forever", level: 4, type: "buffett", module: "Buffett", title: "Forever is a long time", sub: "Holding great companies",
    scene: "Maya asks how long Buffett holds a stock. Coach Dre grins: “His answer might surprise you.”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Favorite holding period", def: "Buffett: “Our favorite holding period is forever.”" },
      { t: "Ten-year test", def: "Buffett: “If you aren’t willing to own a stock for ten years, don’t even think about owning it for ten minutes.”" },
      { t: "Wonderful company", def: "A business with a strong moat, steady profits and honest management." },
      { t: "Fair price", def: "Not a bargain, but a sensible price. Buffett: “It’s far better to buy a wonderful company at a fair price than a fair company at a wonderful price.”" },
    ],
    lines: [
      { who: "maya", text: "How long does Buffett hold a stock?" },
      me("What’s his favorite holding period?", "Favorite holding period", "Forever. That’s his favorite holding period.", [
        ["Forever", true, "He buys companies to own for decades, letting compounding work."],
        ["One week", false, "He isn’t a short-term trader."],
        ["Until it rises 10%", false, "He doesn’t sell on small gains."],
      ]),
      { who: "coach", text: "He also says, if you wouldn’t hold it ten years, don’t hold it ten minutes." },
      me("What’s the ten-year test?", "Ten-year test", "Would I own it for ten years? If not, don’t own it at all.", [
        ["Would you own it ten years? If not, skip it", true, "It forces you to buy a business, not a ticker symbol."],
        ["Hold every stock exactly ten years", false, "It’s a test, not a rule to sell on day 3,650."],
        ["Only buy ten stocks", false, "It’s about mindset."],
      ]),
      { who: "maya", text: "What kind of company deserves forever?" },
      me("What makes a company worth holding?", "Wonderful company", "A wonderful company with a moat and steady profits.", [
        ["A wonderful company: strong moat, steady profits, honest managers", true, "Quality compounds for decades."],
        ["Any stock that went up this week", false, "Short-term moves aren’t quality."],
        ["The cheapest stock available", false, "Cheap can be a trap."],
      ]),
      { who: "coach", text: "And what price do you pay for it?" },
      me("What price does Buffett prefer?", "Fair price", "A wonderful company at a fair price beats a fair one cheaply.", [
        ["A wonderful company at a fair price", true, "Better than a fair company at a wonderful price. Quality does the heavy lifting over time."],
        ["A fair company at a wonderful price", false, "That’s the reverse of his rule."],
        ["Any company at any price", false, "Price still matters."],
      ]),
    ],
  },
  {
    id: "s4-pivot", level: 4, type: "oneil", module: "O’Neil", title: "Don’t chase the breakout", sub: "Buy at the pivot, not 5% above it",
    scene: "Maya missed the pivot by two days. The stock is already 9% above it. “I’ll just buy now!”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Pivot point", def: "The ideal buy point, usually just above the handle high of a base." },
      { t: "Buy zone", def: "From the pivot up to about 5% above it. O’Neil says don’t chase beyond that." },
      { t: "Chasing", def: "Buying after a stock has already run too far, which raises your risk and shrinks your reward." },
      { t: "Stop-loss", def: "Selling at 7–8% below your buy price. Buying higher means your stop is higher too." },
    ],
    lines: [
      { who: "maya", text: "The pivot was $50. It’s now $54.50. Buy now before it runs more!" },
      me("Where should you buy?", "Pivot point", "At the pivot point, not after the stock runs away.", [
        ["At the pivot point as it breaks out", true, "That’s the best risk-to-reward entry: close to the base, so your stop stays small."],
        ["Anywhere above it", false, "The further above, the weaker your risk-reward."],
        ["Only after a big pullback", false, "Waiting for a pullback can miss strong leaders."],
      ]),
      { who: "coach", text: "How far above the pivot can you still buy?" },
      me("What’s the buy zone?", "Buy zone", "Up to about 5% above the pivot, no more.", [
        ["Up to about 5% above the pivot", true, "$50 pivot means roughly $52.50 is the upper limit. $54.50 is already 9% above."],
        ["Up to 20% above", false, "Way too extended."],
        ["There’s no limit", false, "O’Neil sets a clear limit."],
      ]),
      { who: "maya", text: "But it keeps going up! What’s the harm?" },
      me("What’s wrong with chasing?", "Chasing", "Chasing means my entry is high and my risk is big.", [
        ["Your entry is high, so risk goes up and reward shrinks", true, "Extended stocks pull back more often, and you could get shaken out."],
        ["Nothing, it’s fine", false, "Chasing is a classic mistake."],
        ["It’s illegal", false, "Just unwise."],
      ]),
      { who: "coach", text: "Do the stop math. Buy at $54.50 and cut at 8% below." },
      me("How does a late buy hurt your stop?", "Stop-loss", "A late buy puts my stop further from the base.", [
        ["Your stop is far above the base, so a normal pullback hits it", true, "Buying at $54.50 puts the 8% stop near $50, right at the old pivot."],
        ["It doesn’t change anything", false, "The stop depends on your buy price."],
        ["You don’t need a stop", false, "O’Neil says always cut losses."],
      ]),
    ],
  },
  {
    id: "s4-follow-through", level: 4, type: "oneil", module: "O’Neil", title: "Is the rally for real?", sub: "The follow-through day",
    scene: "After a long market drop, the S&P 500 has a good day. Maya wants to go all-in. Coach Dre asks her to count days.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Rally attempt", def: "The first day an index closes up after a drop, followed by a few days of tries to hold the gain." },
      { t: "Follow-through day", def: "Day 4 or later of a rally attempt, when a major index jumps strongly on higher volume than the day before. It confirms a new uptrend." },
      { t: "Confirmed uptrend", def: "A market backed by a follow-through day. O’Neil starts buying again then." },
      { t: "Failed rally", def: "A rally attempt that rolls over. A follow-through day can fail, so keep your stops." },
    ],
    lines: [
      { who: "maya", text: "The S&P 500 jumped today! The bottom is in!" },
      me("What’s a rally attempt?", "Rally attempt", "The first up day after a drop, still unproven.", [
        ["The first up day after a decline, still unproven", true, "It could fail. O’Neil waits for confirmation."],
        ["A confirmed new bull market", false, "Not yet."],
        ["A sign to buy everything", false, "Wait for proof."],
      ]),
      { who: "coach", text: "O’Neil counts days. What happens on day 4 or later?" },
      me("What’s a follow-through day?", "Follow-through day", "Day 4 or later, a big gain on higher volume.", [
        ["Day 4 or later, an index rises strongly on higher volume than the day before", true, "That’s the signal big money is buying again."],
        ["Any up day", false, "It needs strong gains and volume."],
        ["A day with no change", false, "No movement, no signal."],
      ]),
      { who: "maya", text: "So now it’s safe to buy?" },
      me("What does it confirm?", "Confirmed uptrend", "It confirms a new uptrend, so I can start buying.", [
        ["A new uptrend, so you can begin buying leaders", true, "Start with small positions in leaders breaking out."],
        ["A guaranteed rally", false, "Nothing is guaranteed."],
        ["That stocks can’t fall", false, "They can still fall."],
      ]),
      { who: "coach", text: "Some follow-through days fail." },
      me("What if the rally fails?", "Failed rally", "A failed rally means I keep my stops and cut losses.", [
        ["Stick to your stops and cut losses fast", true, "That’s why O’Neil’s rules protect you even after a good signal."],
        ["Buy more", false, "That adds risk."],
        ["Ignore the stops", false, "That’s how losses grow."],
      ]),
    ],
  },
  {
    id: "s4-distribution", level: 4, type: "oneil", module: "O’Neil", title: "The market is leaking", sub: "Distribution days",
    scene: "The market is near a high, but Coach Dre keeps checking volume. “Big players could be quietly selling.”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Distribution day", def: "A day when a major index falls on higher volume than the day before. It signals big investors selling." },
      { t: "Distribution", def: "Institutions selling shares gradually to the public while the price still looks healthy." },
      { t: "Warning cluster", def: "About five distribution days within four to five weeks is a warning that the uptrend may be ending." },
      { t: "Late-stage base", def: "A base forming after a long run. These fail more often than early bases." },
    ],
    lines: [
      { who: "maya", text: "The S&P 500 is only down 0.4% today. No big deal?" },
      me("What’s a distribution day?", "Distribution day", "An index falls on higher volume than the day before.", [
        ["The index falls on higher volume than the day before", true, "It suggests big investors are selling."],
        ["Any day with a dividend", false, "That’s unrelated."],
        ["A day the index rises", false, "It’s a down day."],
      ]),
      { who: "coach", text: "Why does the volume matter?" },
      me("What is distribution?", "Distribution", "Big funds selling gradually while the price looks fine.", [
        ["Big investors gradually selling to the public", true, "Big funds can’t sell all at once, so they sell over days and weeks."],
        ["Companies handing out dividends", false, "Different meaning."],
        ["Investors buying more", false, "That’s accumulation."],
      ]),
      { who: "maya", text: "How many is too many?" },
      me("When is it a warning?", "Warning cluster", "About five distribution days within four to five weeks.", [
        ["About five within four or five weeks", true, "A cluster suggests the uptrend is under pressure. Time to be more careful."],
        ["Just one in a year", false, "That’s normal."],
        ["Never, it doesn’t matter", false, "O’Neil watches it."],
      ]),
      { who: "coach", text: "And a stock that’s already had a long run?" },
      me("Why be careful with late-stage bases?", "Late-stage base", "Late-stage bases fail more often than early ones.", [
        ["They fail more often than early-stage bases", true, "After a long run, many holders are sitting on big gains and ready to sell."],
        ["They’re the safest", false, "The opposite."],
        ["They never fail", false, "Nothing is perfect."],
      ]),
    ],
  },
  {
    id: "s4-take-profits", level: 4, type: "risk", module: "O’Neil", title: "Pay yourself on the way up", sub: "Taking profits at 20–25%",
    scene: "Maya’s stock is up 22% from her buy point. She’s dreaming of 100%. Coach Dre asks what her plan says.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Take profits", def: "Selling some or all of a winner to lock in gains. O’Neil’s general rule: take most profits at 20–25%." },
      { t: "Greed", def: "Holding for more and more until a winner becomes a loser." },
      { t: "Eight-week hold rule", def: "If a stock rises 20% or more within 3 weeks of breaking out, hold it at least 8 weeks, because it may be a big winner." },
      { t: "Climax top", def: "A huge run-up on huge volume. O’Neil treats it as a sell signal." },
    ],
    lines: [
      { who: "maya", text: "I’m up 22%. Should I sell or ride it to 100%?" },
      me("What’s the general rule?", "Take profits", "Take most profits at 20 to 25%.", [
        ["Take most profits at 20–25%", true, "Gains in the 20s are a good time to bank them. Small losses and solid gains build results."],
        ["Never sell a winner", false, "Gains vanish if you never sell."],
        ["Sell at 2%", false, "Too early, you’d cut winners short."],
      ]),
      { who: "coach", text: "What’s the danger of waiting for more?" },
      me("What’s the trap?", "Greed", "Greed. Winners can turn into losers.", [
        ["Greed: a big winner can fall back into a loss", true, "Having a plan to bank gains beats hoping."],
        ["Fear of success", false, "The problem is greed."],
        ["Taxes", false, "That’s not the main issue."],
      ]),
      { who: "maya", text: "What if it rises 20% in just two weeks?" },
      me("Is there an exception?", "Eight-week hold rule", "Rises 20% within 3 weeks, hold at least eight weeks.", [
        ["Yes: if it gains 20%+ within 3 weeks of breakout, hold at least 8 weeks", true, "Such explosive starts often belong to big winners. Let them run, keeping your stops."],
        ["No exceptions", false, "There is this one."],
        ["Sell immediately", false, "That could cut a huge winner short."],
      ]),
      { who: "coach", text: "And what if it spikes on giant volume after a long run?" },
      me("What’s that signal?", "Climax top", "A climax top, which O’Neil treats as a sell signal.", [
        ["A climax top: a huge run-up on huge volume, often a sell signal", true, "Excitement peaks right when buyers run out."],
        ["A buy signal", false, "It’s the opposite."],
        ["Nothing important", false, "O’Neil warns about it."],
      ]),
    ],
  },
  {
    id: "s4-pyramid", level: 4, type: "risk", module: "O’Neil", title: "Add to winners, never losers", sub: "Pyramiding and averaging down",
    scene: "Maya’s stock is down 6% and she wants to buy more to “lower her average price.” Coach Dre says stop.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Averaging down", def: "Buying more of a falling stock to lower your average cost. O’Neil says never do it." },
      { t: "Pyramiding", def: "Adding small amounts to a winner as it rises, with each purchase smaller than the last." },
      { t: "Average cost", def: "The average price you paid per share across your purchases." },
      { t: "Initial position", def: "The first buy at the pivot, often half or a smaller portion of your planned position." },
    ],
    lines: [
      { who: "maya", text: "It’s down 6%. If I buy more, my average price drops, right?" },
      me("What is Maya about to do?", "Averaging down", "Average down. O’Neil says never add to a loser.", [
        ["Averaging down, which O’Neil says never to do", true, "Adding to a loser puts more money behind a mistake."],
        ["Pyramiding", false, "That’s adding to winners."],
        ["Diversifying", false, "That’s spreading money, not doubling down."],
      ]),
      { who: "coach", text: "The better move is the opposite. Add to what’s working." },
      me("What’s pyramiding?", "Pyramiding", "Adding smaller amounts to a stock that’s rising.", [
        ["Adding smaller amounts to a winner as it rises", true, "Your risk stays controlled and your biggest money is in your best stock."],
        ["Adding to a loser", false, "That’s averaging down."],
        ["Selling at the top", false, "Different idea."],
      ]),
      { who: "maya", text: "So how do I start a position?" },
      me("How big is the first buy?", "Initial position", "A starting position at the pivot, with room to add.", [
        ["A starting position at the pivot, leaving room to add if it works", true, "If it rises, you add smaller amounts. If it falls, you’ve risked less."],
        ["All my money at once", false, "No room to adjust."],
        ["Whatever my friend buys", false, "Follow your plan."],
      ]),
      { who: "coach", text: "Buy 50 shares at $50, then 25 at $52. What’s your cost?" },
      me("What’s average cost?", "Average cost", "The average price per share across my buys.", [
        ["The average price per share across your purchases, about $50.67", true, "$2,500 plus $1,300 divided by 75 shares. Pyramiding raises it, but only because the stock is working."],
        ["The latest price", false, "It’s the average of all purchases."],
        ["Always $50", false, "It changes with each buy."],
      ]),
    ],
  },
  {
    id: "s4-earnings-risk", level: 4, type: "risk", module: "O’Neil", title: "Earnings gap risk", sub: "Holding through the report",
    scene: "Maya’s stock reports tomorrow night. She’s up 12% and wonders whether to hold through.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Gap", def: "When a stock opens far above or below yesterday’s close, skipping prices in between." },
      { t: "Gap risk", def: "Your stop-loss can’t protect you if the stock opens well below it. You get a worse price." },
      { t: "Position size", def: "How much money you put in one stock. Smaller means a bad gap hurts less." },
      { t: "Earnings report", def: "A scheduled report on profit and sales. It often causes big price moves." },
    ],
    lines: [
      { who: "maya", text: "They report after the close tomorrow. I’ll just hold and see!" },
      me("What’s special about earnings?", "Earnings report", "Earnings reports can cause huge price moves overnight.", [
        ["They often cause big overnight price moves", true, "Results and guidance can move a stock 10–20% in one session."],
        ["Nothing, prices are quiet", false, "Earnings are one of the most volatile moments."],
        ["The price always rises", false, "It can fall hard."],
      ]),
      { who: "coach", text: "Your stop is at $46. The stock closes at $50, then opens at $40." },
      me("What’s that jump called?", "Gap", "A gap. It skipped right past my stop.", [
        ["A gap: it opens far from the last close", true, "Nothing traded between $50 and $40, so your stop can’t fill in between."],
        ["A stock split", false, "That’s unrelated."],
        ["A dividend", false, "That’s unrelated."],
      ]),
      { who: "maya", text: "But I have a stop at $46!" },
      me("What does the stop do in a gap?", "Gap risk", "It can’t protect me. I’d sell around the lower open price.", [
        ["It can’t protect you; you’re sold at the lower open price", true, "That’s gap risk. Your loss may be far bigger than planned."],
        ["It guarantees $46", false, "Stops aren’t guarantees."],
        ["It cancels the earnings report", false, "No."],
      ]),
      { who: "coach", text: "So what can you control?" },
      me("How do you reduce earnings risk?", "Position size", "Sell some, or cut my position size before the report.", [
        ["Sell some or all before the report, shrinking your position", true, "Smaller size means a bad gap hurts less. Many pros do exactly this."],
        ["Buy more to get a bigger win", false, "That raises the damage if it gaps down."],
        ["Close my eyes", false, "Hope isn’t risk control."],
      ]),
    ],
  },
];
