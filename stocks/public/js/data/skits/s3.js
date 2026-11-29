// Level 3
// (defined locally: skits.js imports this file, so importing COACH/MAYA back would hit a circular-import error)
const COACH = { name: "Coach Dre", voice: "orion", gender: "m" };
const MAYA = { name: "Maya", voice: "thalia", gender: "f" };

const me = (ask, term, say, choices, explain) => ({
  who: "me", ask, term,
  choices: choices.map(([t, ok, why]) => ({ t, ok, why })),
  ...(explain ? { explain } : {}),
  say,
});

export const S3 = [
  {
    id: "s3-exit-plan", level: 3, type: "mindset", module: "O’Neil", title: "Know your exit", sub: "Stop and target before you enter",
    scene: "Maya is about to buy Acme Robotics at $50. Coach Dre asks one question first: “Where do you get out?”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Exit plan", def: "Deciding before you buy where you’ll sell if you’re wrong and where you’ll sell if you’re right." },
      { t: "Stop-loss level", def: "The price where you cut a loss. O’Neil’s rule: 7–8% below your buy price, no exceptions." },
      { t: "Profit target", def: "The price where you plan to take most of your gains, often 20–25% above your buy price." },
      { t: "Risk vs. reward", def: "What you could lose compared with what you could gain. Good trades risk a little to gain a lot." },
    ],
    lines: [
      { who: "maya", text: "Acme Robotics is at $50. I’m buying!" },
      { who: "coach", text: "Nice. Before you click, tell me where you’re getting out." },
      me("When do you plan your exit?", "Exit plan", "Before I buy. I decide my exit first.", [
        ["Before you buy, while you’re calm", true, "O’Neil’s followers set the exit first. Once your money is on the line, emotions make bad decisions."],
        ["After it drops, when you see how it feels", false, "By then fear and hope are driving. A plan made in advance beats a decision made in panic."],
        ["Never; just hold and see", false, "No plan means no limit on how much you can lose."],
      ]),
      { who: "maya", text: "Okay, okay. So if it falls, where do I sell?" },
      me("Where’s the stop on a $50 buy?", "Stop-loss level", "Around $46, about 7 to 8% below my buy price.", [
        ["Around $46, about 7–8% below", true, "O’Neil says cut every loss at 7–8% below your buy price. At $50 that’s roughly $46."],
        ["$30, so I’m not shaken out", false, "That’s a 40% loss. A big loss takes a huge gain to recover."],
        ["No stop, I’ll wait until it comes back", false, "Hoping is not a plan. Small losses keep you in the game."],
      ]),
      { who: "coach", text: "And if you’re right? When do you start taking money off the table?" },
      me("Where’s the profit target?", "Profit target", "Take most profits around 20 to 25% up, near $60.", [
        ["Around $60–62, about 20–25% up", true, "O’Neil’s general rule is to take most profits at 20–25%. Greed is how winners turn into losers."],
        ["$51, as soon as it’s green", false, "Selling at tiny gains while holding big losses is a losing math."],
        ["Never sell, ever", false, "A gain isn’t real until you sell it. Have a plan to bank it."],
      ]),
      { who: "maya", text: "So I risk about $4 to make about $10 or more." },
      me("Why plan both numbers?", "Risk vs. reward", "I risk a little to gain a lot. That math works.", [
        ["So I risk a little to gain a lot", true, "Risking $4 to make $10 means you can be wrong often and still come out ahead."],
        ["So I never lose", false, "Everyone loses sometimes. The plan keeps the losses small."],
        ["Because the broker requires it", false, "No one requires it. It’s a discipline you choose."],
      ]),
    ],
  },
  {
    id: "s3-ego", level: 3, type: "mindset", module: "O’Neil", title: "Leave your ego at the door", sub: "Being wrong fast",
    scene: "Maya’s stock is down 12% and she refuses to sell. “I’ll wait until I’m even.”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Ego", def: "The urge to prove you were right instead of protecting your money." },
      { t: "Sunk cost", def: "Money already spent. The market doesn’t care what you paid, so it shouldn’t decide what you do next." },
      { t: "Cut your losses", def: "Sell a losing stock quickly, at 7–8% below your buy price, before a small loss becomes a big one." },
    ],
    lines: [
      { who: "maya", text: "I bought at $40, it’s at $35. I’ll sell when it gets back to $40." },
      me("What’s Maya’s problem?", "Ego", "Ego. I don’t want to admit I was wrong.", [
        ["Her ego wants to be right, so she won’t admit a mistake", true, "Being wrong is normal. Staying wrong to avoid saying so is what costs real money."],
        ["She’s being patient like Buffett", false, "Buffett holds great businesses, not losers because he hates losing."],
        ["Nothing, it will surely come back", false, "Nothing guarantees it. Stocks don’t know your buy price."],
      ]),
      { who: "coach", text: "Does the stock know she paid $40?" },
      me("Does the market care what you paid?", "Sunk cost", "No. The market doesn’t care what I paid.", [
        ["No. The market doesn’t know or care", true, "Your buy price is a sunk cost. The only question is: would you buy it today?"],
        ["Yes, it remembers support at her price", false, "A price level doesn’t owe you anything."],
      ], { prompt: "Why shouldn’t your buy price decide when you sell?", keys: [["market", "stock"], ["care", "know", "doesn’t"], ["paid", "price", "buy"]], model: "The market doesn’t know or care what I paid, so my buy price shouldn’t decide what I do." }),
      { who: "coach", text: "Here’s the math. A 50% loss needs a 100% gain just to get even." },
      me("Why cut a small loss fast?", "Cut your losses", "A small loss is easy to recover. A big one isn’t.", [
        ["Small losses are easy to recover; big ones take huge gains", true, "Lose 8% and you need about 9% to recover. Lose 50% and you need 100%."],
        ["Because selling always feels good", false, "It usually feels bad. That’s why you need a rule."],
        ["To avoid paying attention to the stock", false, "Cutting losses is active discipline, not avoidance."],
      ]),
      { who: "maya", text: "Fine. Next time I sell at 7 or 8% down and move on." },
      me("What’s the rule going forward?", "Cut your losses", "Cut every loss at 7 to 8% below my buy price.", [
        ["Cut every loss at 7–8% below the buy price", true, "That’s O’Neil’s rule. No exceptions, no arguing with yourself."],
        ["Wait until it’s even, then decide", false, "Waiting to break even is the ego talking."],
        ["Buy more to lower my average price", false, "Averaging down adds money to a loser. O’Neil says never do it."],
      ]),
    ],
  },
  {
    id: "s3-consistency", level: 3, type: "mindset", module: "Trapper", title: "Every payday, no excuses", sub: "Consistency beats intensity",
    scene: "Maya wants to invest $2,000 in one big move “when the time is right.” Coach Dre has a different plan.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Consistency", def: "Doing the same smart thing again and again, even when it feels boring." },
      { t: "Automatic investing", def: "A transfer into your investments set up to run itself on every payday." },
      { t: "Dollar-cost averaging", def: "Investing a fixed amount on a schedule, so you buy more shares when prices are low and fewer when high." },
      { t: "Compounding", def: "Earning returns on your returns. It needs time, and consistent deposits feed it." },
    ],
    lines: [
      { who: "maya", text: "I’m waiting for the perfect moment to put in $2,000." },
      { who: "coach", text: "In Trapper University they teach: build the habit first. Invest every payday." },
      me("What beats waiting for the perfect moment?", "Consistency", "Consistency. Showing up every payday beats guessing the moment.", [
        ["Consistency: investing steadily on a schedule", true, "Nobody times the market perfectly. A steady habit works in any market."],
        ["Waiting until the news feels safe", false, "The news never feels safe. You’d wait forever."],
        ["Investing only when you feel lucky", false, "Luck isn’t a strategy."],
      ]),
      { who: "maya", text: "But I’ll forget, or I’ll get nervous." },
      me("How do you take emotion out?", "Automatic investing", "I automate it so it happens every payday without me.", [
        ["Automate it on payday", true, "When the transfer runs itself, you can’t skip it or talk yourself out of it."],
        ["Check prices daily and decide", false, "Daily checking invites daily second-guessing."],
        ["Invest only after good headlines", false, "Headlines follow prices; they don’t predict them."],
      ]),
      { who: "coach", text: "Say the price drops after your payday. What happens to your fixed amount?" },
      me("What happens when prices drop?", "Dollar-cost averaging", "The same dollars buy more shares when prices are low.", [
        ["The same dollars buy more shares", true, "That’s dollar-cost averaging. Fixed amount, changing price, smoother average cost."],
        ["You lose all your savings", false, "A lower price doesn’t erase what you own, and you keep buying cheaper."],
        ["Nothing changes", false, "Your share count does change: lower price, more shares."],
      ]),
      { who: "maya", text: "So small amounts add up over years?" },
      me("Why does steady investing win?", "Compounding", "Steady deposits plus time let compounding do the heavy lifting.", [
        ["Steady deposits plus time let compounding grow", true, "Consistency feeds compounding. Intensity for a month doesn’t."],
        ["Big one-time bets always win", false, "Big bets can win once, but they also wipe people out."],
        ["Compounding only works for millionaires", false, "It works at any size. It just needs time."],
      ]),
    ],
  },
  {
    id: "s3-earnings-season", level: 3, type: "basics", module: "Basics", title: "Earnings day", sub: "EPS, estimates and guidance",
    scene: "Polar Snacks reports earnings tonight. Maya says, “Profits are up. The stock will jump, right?”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Earnings per share (EPS)", def: "Profit divided by shares. The headline number in an earnings report." },
      { t: "Analyst estimate", def: "What Wall Street expects the company to earn. Beating or missing it moves the stock." },
      { t: "Guidance", def: "The company’s own forecast for coming quarters. It often matters more than the past quarter." },
      { t: "Earnings reaction", def: "How the stock moves after the report. It depends on expectations, not just results." },
    ],
    lines: [
      { who: "coach", text: "Polar Snacks reports tonight. EPS comes in at $1.10." },
      me("What’s EPS?", "Earnings per share (EPS)", "EPS is profit per share. It’s the headline number.", [
        ["Profit divided by the number of shares", true, "EPS tells you how much profit each share earned in the period."],
        ["The stock’s price per share", false, "That’s the share price, not the earnings."],
        ["How much the CEO earned", false, "EPS is about company profit per share."],
      ]),
      { who: "maya", text: "Analysts expected $1.20. So it’s still up from last year, but..." },
      me("What happens if EPS misses the estimate?", "Analyst estimate", "A miss versus the estimate can hurt the stock, even with growth.", [
        ["The stock can fall, even if profits grew", true, "The price already included what analysts expected. Missing that bar is a disappointment."],
        ["The stock always rises if profit grew", false, "It’s the comparison with expectations that matters."],
        ["Nothing happens", false, "Earnings are one of the biggest price movers."],
      ]),
      { who: "coach", text: "Now imagine EPS beats, but the company says next quarter will be weaker." },
      me("What’s the company’s forecast called?", "Guidance", "Guidance. It’s the company’s own outlook for coming quarters.", [
        ["Guidance, the company’s own forecast", true, "Stocks are priced on the future, so weak guidance can sink a stock after a beat."],
        ["A dividend", false, "A dividend is a cash payment to shareholders."],
        ["A stock split", false, "A split divides shares; it isn’t a forecast."],
      ]),
      { who: "maya", text: "So good news can drop a stock?" },
      me("Why can a stock fall on good news?", "Earnings reaction", "Good news can already be priced in, or guidance can disappoint.", [
        ["Expectations were higher than the results or guidance", true, "Markets trade on expectations. Good but not good enough can mean down."],
        ["The market is broken", false, "It’s working as designed: pricing the future."],
        ["Traders enjoy random drops", false, "Moves come from expectations and guidance, not mood alone."],
      ], { prompt: "Why can a stock fall after a good report?", keys: [["expect", "expectation", "estimate"], ["guidance", "forecast", "outlook"], ["priced", "higher", "miss", "disappoint"]], model: "Because expectations were higher, or guidance disappointed, so even good results weren’t good enough." }),
    ],
  },
  {
    id: "s3-splits", level: 3, type: "basics", module: "Basics", title: "Slicing the pizza", sub: "Stock splits",
    scene: "Acme Robotics announces a 2-for-1 stock split. Maya is thrilled: “Free shares!”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Stock split", def: "A company divides each share into more shares. A 2-for-1 split doubles your shares and halves the price." },
      { t: "Market cap", def: "Share price × shares outstanding. A split doesn’t change it." },
      { t: "Stock split isn’t a bonus", def: "More shares at a lower price, same total value. The pizza is cut into more slices, not made bigger." },
    ],
    lines: [
      { who: "maya", text: "Acme is doing a 2-for-1 split! I own 10 shares at $100. Free shares!" },
      me("What happens in a 2-for-1 split?", "Stock split", "I get 20 shares and each costs about $50.", [
        ["You own 20 shares at about $50 each", true, "More shares, lower price per share. Nothing else changes."],
        ["You own 10 shares at $200", false, "That’s the reverse: a reverse split cuts the share count."],
        ["You get 10 free shares for nothing", false, "Your total value stays the same."],
      ]),
      { who: "coach", text: "Do the math. 10 times $100, versus 20 times $50." },
      me("What happened to your total value?", "Stock split isn’t a bonus", "The same $1,000. More slices, same pizza.", [
        ["It stayed the same: $1,000", true, "A split cuts the pizza into more slices. It doesn’t make it bigger."],
        ["It doubled to $2,000", false, "Doubling shares at half the price leaves the total unchanged."],
        ["It dropped by half", false, "The price halves but the share count doubles."],
      ]),
      { who: "maya", text: "Then why do companies bother?" },
      me("Why would a company split?", "Stock split", "A lower price makes shares feel easier to buy.", [
        ["A lower share price is easier for small investors to buy", true, "It’s mostly cosmetic. Many brokers also allow fractional shares today."],
        ["It makes the company worth twice as much", false, "The company’s worth doesn’t change."],
        ["It’s required by law every year", false, "Splits are the company’s choice."],
      ]),
      { who: "coach", text: "What about the whole company’s value?" },
      me("What does a split do to market cap?", "Market cap", "Nothing. Market cap stays the same after a split.", [
        ["Nothing: price falls, share count rises, market cap is the same", true, "Market cap = price × shares. Halve one, double the other."],
        ["It doubles", false, "Value isn’t created by cutting shares."],
        ["It disappears", false, "It just redistributes across more shares."],
      ]),
    ],
  },
  {
    id: "s3-buybacks", level: 3, type: "basics", module: "Basics", title: "The company buys itself", sub: "Buybacks",
    scene: "Polar Snacks announces a $1 billion buyback. Maya asks, “They’re buying their own stock?”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Buyback", def: "A company uses its cash to buy its own shares from the market and retire them." },
      { t: "Shares outstanding", def: "The total number of shares investors own. A buyback shrinks it." },
      { t: "EPS boost", def: "With fewer shares, the same profit is divided by fewer shares, so earnings per share goes up." },
      { t: "Price matters", def: "A buyback only helps long-term owners if the company buys at a sensible price." },
    ],
    lines: [
      { who: "maya", text: "Polar Snacks says it’s buying back $1 billion of its own stock!" },
      me("What’s a buyback?", "Buyback", "The company uses its cash to buy back its own shares.", [
        ["A company buying its own shares from the market", true, "It returns cash to shareholders by shrinking the pool of shares."],
        ["A customer returning snacks", false, "That’s a refund, not a buyback."],
        ["The company issuing new shares", false, "That’s the opposite: issuing adds shares."],
      ]),
      { who: "coach", text: "Think of a pie. If the number of slices shrinks, what happens to each slice?" },
      me("What happens to shares outstanding?", "Shares outstanding", "There are fewer shares outstanding, so each is a bigger piece.", [
        ["They shrink, so each remaining share owns a bigger piece", true, "Fewer shares means each share is a larger slice of the company."],
        ["They grow", false, "Buybacks retire shares; they don’t add them."],
        ["Nothing changes", false, "The share count is the whole point."],
      ]),
      { who: "maya", text: "And earnings per share?" },
      me("What happens to EPS after a buyback?", "EPS boost", "The same profit over fewer shares makes EPS rise.", [
        ["It rises: same profit, fewer shares", true, "EPS = profit ÷ shares. Shrink the bottom number and EPS goes up."],
        ["It falls", false, "Fewer shares means a higher EPS, all else equal."],
        ["It stays at zero", false, "EPS depends on profit and share count."],
      ]),
      { who: "coach", text: "Buybacks aren’t magic. Paying too much still hurts." },
      me("When is a buyback smart?", "Price matters", "When the company buys at a sensible price, not an inflated one.", [
        ["When shares are bought at a sensible price", true, "Buffett wants buybacks only when a stock trades below its value. Overpaying wastes shareholder cash."],
        ["Whenever the CEO feels confident", false, "Confidence isn’t a price. Value is."],
        ["At any price, buybacks always help", false, "Paying too much destroys value."],
      ]),
    ],
  },
  {
    id: "s3-roe-debt", level: 3, type: "buffett", module: "Buffett", title: "What Buffett looks for", sub: "ROE, low debt and good management",
    scene: "Coach Dre compares two companies on a whiteboard. “Which one would Buffett call wonderful?”",
    cast: { coach: COACH },
    terms: [
      { t: "Return on equity (ROE)", def: "Net income ÷ shareholders’ equity. How well a company turns owners’ money into profit. O’Neil likes 17%+." },
      { t: "Low debt", def: "A company that doesn’t lean on borrowed money. It survives bad years more easily." },
      { t: "Consistent earnings", def: "Profits that grow steadily year after year, not wild swings." },
      { t: "Management", def: "Honest, capable leaders who treat shareholders’ money like their own." },
    ],
    lines: [
      { who: "coach", text: "Company A earns $20 for every $100 of shareholder equity. Company B earns $4." },
      me("Which company has the better ROE?", "Return on equity (ROE)", "Company A. It earns 20% on owners’ money.", [
        ["Company A: 20% return on equity", true, "ROE is net income ÷ equity. High ROE means the business uses money well. O’Neil likes 17%+."],
        ["Company B: 4%", false, "That’s a weak return."],
        ["Neither; ROE doesn’t matter", false, "ROE is one of Buffett’s favorite quick checks."],
      ]),
      { who: "coach", text: "But Company A earned that by borrowing heavily." },
      me("Why does debt matter?", "Low debt", "Heavy debt makes a company fragile when times get tough.", [
        ["Heavy debt makes a company fragile in bad times", true, "Buffett likes high ROE with little debt, so the returns come from the business, not borrowing."],
        ["Debt is always good", false, "A little can help, but heavy debt is dangerous."],
        ["Debt means the company is cheap", false, "It means more risk, not value."],
      ]),
      { who: "coach", text: "Company C’s profits: up, up, up, up, down a bit, up. Company D’s: up big, crash, up big, crash." },
      me("Which earnings pattern does Buffett prefer?", "Consistent earnings", "Steady, consistent earnings are easier to understand and trust.", [
        ["Company C’s steady, consistent earnings", true, "Predictable businesses are easier to value."],
        ["Company D’s wild swings", false, "Big swings make a business hard to value."],
        ["He ignores earnings", false, "Earnings are central for Buffett."],
      ]),
      { who: "coach", text: "One more ingredient: the people running it." },
      me("What should good management be?", "Management", "Honest and capable, treating shareholder money like their own.", [
        ["Honest and capable, treating your money like their own", true, "Buffett wants managers he trusts. Great numbers can hide a poor steward."],
        ["Famous and well paid", false, "Fame isn’t competence."],
        ["Always changing strategy", false, "Constant pivots are usually a warning sign."],
      ]),
    ],
  },
  {
    id: "s3-s-supply", level: 3, type: "oneil", module: "O’Neil", title: "S is for Supply and demand", sub: "Volume on up days",
    scene: "Maya spots two stocks rising. Coach Dre asks her to look at the volume bars underneath.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Supply and demand", def: "More buyers than sellers pushes price up. The S in CAN SLIM is about reading that balance." },
      { t: "Volume", def: "How many shares trade in a day. Big volume shows big players are acting." },
      { t: "Up-day volume", def: "Volume on days the price rises. O’Neil wants it heavy on up days, light on down days." },
      { t: "Shares outstanding", def: "How many shares exist. Fewer shares can let a stock move faster when demand is strong." },
    ],
    lines: [
      { who: "maya", text: "Both stocks rose 3% today. Same thing, right?" },
      me("What does the S in CAN SLIM stand for?", "Supply and demand", "Supply and demand. Are buyers outnumbering sellers?", [
        ["Supply and demand", true, "Price moves when buyers and sellers are out of balance."],
        ["Stock splits", false, "That’s not part of CAN SLIM."],
        ["Safe investing", false, "S is supply and demand."],
      ]),
      { who: "coach", text: "Stock A rose on huge volume. Stock B rose on tiny volume." },
      me("Which rise is more convincing?", "Volume", "The one on big volume. Real buying shows up in volume.", [
        ["Stock A: big volume shows real buying", true, "Heavy volume means big buyers are stepping in."],
        ["Stock B: quiet is better", false, "A rise on thin volume lacks conviction."],
        ["Volume never matters", false, "O’Neil calls it essential."],
      ]),
      { who: "coach", text: "Look closer. In the last month, the heaviest days were up days." },
      me("What pattern does O’Neil want?", "Up-day volume", "Heavy volume on up days and light volume on down days.", [
        ["Big volume on up days, light volume on down days", true, "That pattern says big money is accumulating, not selling."],
        ["Big volume on down days", false, "That suggests selling pressure."],
        ["Equal volume every day", false, "No pattern means no clear signal."],
      ]),
      { who: "maya", text: "What about companies with tiny share counts?" },
      me("Why do fewer shares matter?", "Shares outstanding", "Fewer shares outstanding can move faster when demand is strong.", [
        ["Fewer shares can move faster when demand is strong", true, "Less supply to absorb means the same demand moves price more. Fewer shares also means more volatility."],
        ["Fewer shares always means safer", false, "Smaller supply can also mean bigger swings down."],
        ["Share count never matters", false, "O’Neil includes it in the S."],
      ]),
    ],
  },
  {
    id: "s3-i-institutions", level: 3, type: "oneil", module: "O’Neil", title: "I is for Institutions", sub: "Institutional sponsorship",
    scene: "Maya asks why Coach Dre keeps checking who owns a stock. “Isn’t that private?”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Institutional investors", def: "Big professional buyers: mutual funds, pension funds, hedge funds. Their buying is large enough to move a stock." },
      { t: "Institutional sponsorship", def: "Quality funds owning a stock, ideally with more of them buying over time." },
      { t: "Quality funds", def: "Funds with a good track record. O’Neil wants a few of them in a stock, not just any fund." },
      { t: "Demand source", def: "Without big buyers, a stock rarely makes a big sustained move." },
    ],
    lines: [
      { who: "coach", text: "Big winning stocks almost always have big money behind them." },
      me("Who are institutional investors?", "Institutional investors", "Big professional buyers, like mutual funds and pension funds.", [
        ["Big professional buyers like mutual and pension funds", true, "They manage billions, so their buying can move a stock for weeks or months."],
        ["Only the company’s employees", false, "Employees are insiders, not institutions."],
        ["Anyone with a brokerage app", false, "That’s individual investors."],
      ]),
      { who: "maya", text: "Why can’t I just buy what I like?" },
      me("Why does O’Neil want institutional sponsorship?", "Demand source", "Big buyers create the demand that drives a stock higher.", [
        ["Big buyers supply the demand that lifts a stock", true, "A small investor can’t push a price. Funds buying for weeks can."],
        ["It guarantees the stock can’t fall", false, "Nothing is guaranteed. Funds can sell too."],
        ["Funds are always right", false, "They’re not. They’re just powerful."],
      ]),
      { who: "coach", text: "What kind of sponsorship are we looking for?" },
      me("What does O’Neil want to see?", "Institutional sponsorship", "A few quality funds owning it, and more buying over time.", [
        ["Quality funds owning it, with ownership rising", true, "The I in CAN SLIM is about growing sponsorship from quality funds."],
        ["No funds at all, so it’s undiscovered", false, "Then no big demand is lined up."],
        ["Every fund in the world", false, "Too many can mean everyone already owns it."],
      ]),
      { who: "maya", text: "So which funds count?" },
      me("Which funds matter most?", "Quality funds", "Funds with a good track record, not just any fund.", [
        ["Funds with strong track records", true, "O’Neil favors proven, high-performing funds, not just big ones."],
        ["The biggest fund by size", false, "Size isn’t skill."],
        ["The newest fund", false, "No track record to judge."],
      ]),
    ],
  },
  {
    id: "s3-m-market", level: 3, type: "oneil", module: "O’Neil", title: "M is for Market direction", sub: "3 out of 4 stocks follow the market",
    scene: "Maya found a perfect-looking stock, but the whole market is sliding. “It’s a great company though!”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Market direction", def: "Whether the overall market is trending up, down or sideways. The M in CAN SLIM." },
      { t: "3 out of 4 follow the market", def: "O’Neil’s observation: about three out of four stocks move in the direction of the general market." },
      { t: "Confirmed uptrend", def: "A market that has proven it’s turning up, which O’Neil waits for before buying heavily." },
      { t: "Index", def: "A scoreboard of a group of stocks, like the S&P 500 or Nasdaq Composite, used to judge the market." },
    ],
    lines: [
      { who: "maya", text: "The stock is perfect, but the S&P 500 keeps falling. Should I care?" },
      me("What’s the M in CAN SLIM?", "Market direction", "Market direction. I check which way the market is moving.", [
        ["Market direction", true, "Even great stocks struggle against a falling market."],
        ["Money", false, "M is market direction."],
        ["Momentum only", false, "M is the overall market, not one stock’s momentum."],
      ]),
      { who: "coach", text: "O’Neil studied this. How many stocks follow the market?" },
      me("How many follow the market?", "3 out of 4 follow the market", "About 3 out of 4 stocks follow the market’s direction.", [
        ["About 3 out of 4", true, "So even a great stock is fighting a headwind when the market is falling."],
        ["About 1 out of 10", false, "Far fewer than O’Neil found."],
        ["None, stocks move alone", false, "Stocks usually move together more than people expect."],
      ]),
      { who: "maya", text: "How do I know if the market is healthy?" },
      me("What do you watch?", "Index", "I watch the major indexes, like the S&P 500 and Nasdaq.", [
        ["The major indexes, like the S&P 500 and Nasdaq", true, "They’re the scoreboard for the overall market."],
        ["Only my own stock’s price", false, "That misses the market backdrop."],
        ["A friend’s opinion", false, "Check the data, not the buzz."],
      ]),
      { who: "coach", text: "So when does O’Neil buy heavily?" },
      me("When is it time to buy?", "Confirmed uptrend", "When the market shows a confirmed uptrend.", [
        ["When the market is in a confirmed uptrend", true, "O’Neil waits for confirmation before buying heavily."],
        ["Anytime a stock looks cheap", false, "Cheap can keep falling in a down market."],
        ["Only in a crash", false, "He wants proof the market is turning up."],
      ]),
    ],
  },
  {
    id: "s3-cup-handle", level: 3, type: "charts", module: "O’Neil", title: "The cup with handle", sub: "A base and its pivot point",
    scene: "Coach Dre describes a famous pattern without showing a chart. “Picture a teacup, side view.”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Base", def: "A rest period after a run-up where a stock moves sideways or pulls back and builds strength for the next move." },
      { t: "Cup with handle", def: "A U-shaped base lasting about 7–65 weeks, usually 12–33% deep, followed by a small pullback called the handle." },
      { t: "Handle", def: "A short, shallow pullback on the right side of the cup, drifting down in the upper half of the cup." },
      { t: "Pivot point", def: "The buy point: usually just above the high of the handle." },
    ],
    lines: [
      { who: "coach", text: "A stock climbs, then rests for months. It dips and curves back up like the letter U." },
      me("What’s a base?", "Base", "A rest period where the stock builds strength for its next move.", [
        ["A rest period where a stock consolidates before its next move", true, "Bases let weak holders shake out and strong ones accumulate."],
        ["The lowest price a stock ever hit", false, "A base is a pattern, not an all-time low."],
        ["A company’s headquarters", false, "In charts, a base is a consolidation period."],
      ]),
      { who: "maya", text: "So the U-shape is the cup?" },
      me("What does the cup look like?", "Cup with handle", "A U shape, roughly 12 to 33% deep, lasting weeks to months.", [
        ["A U-shaped dip, about 12–33% deep, lasting 7 to 65 weeks", true, "Too deep and it’s damaged; too shallow and nothing was shaken out."],
        ["A sharp V that drops 70%", false, "Deep V shapes are usually too damaged."],
        ["A flat line forever", false, "That’s a different base."],
      ]),
      { who: "coach", text: "On the right side, the stock drifts down a little before the breakout." },
      me("What is the handle?", "Handle", "A small pullback on the cup’s right side, in the upper half.", [
        ["A short, shallow drift down in the cup’s upper half", true, "The handle shakes out the last nervous holders before the breakout."],
        ["A big crash below the cup", false, "That would break the pattern."],
        ["A rise above the old high", false, "That’s the breakout, after the handle."],
      ]),
      { who: "maya", text: "And where do I buy?" },
      me("Where is the pivot point?", "Pivot point", "Just above the high of the handle.", [
        ["Just above the handle’s high", true, "That’s the pivot: where the stock breaks out. O’Neil says to buy there, not chase far above."],
        ["At the bottom of the cup", false, "That’s too early, before the base is complete."],
        ["Anywhere, it all works", false, "Buying at the right point is the whole game."],
      ]),
    ],
  },
  {
    id: "s3-rs-line", level: 3, type: "charts", module: "O’Neil", title: "Leader or laggard?", sub: "The relative strength line",
    scene: "Maya has two stocks that both rose 10% this year. Coach Dre asks: “Compared to what?”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Relative strength line", def: "A line comparing a stock’s price to a benchmark like the S&P 500. Rising means the stock beats the market." },
      { t: "S&P 500", def: "An index of about 500 large U.S. companies, used as the market’s benchmark." },
      { t: "Leader vs. laggard", def: "Leaders outperform the market; laggards trail it. O’Neil buys leaders." },
      { t: "RS rating", def: "A score from 1 to 99 ranking a stock’s recent performance against all others. O’Neil wants 80+." },
    ],
    lines: [
      { who: "maya", text: "Both my stocks are up 10% this year. They’re both good, right?" },
      { who: "coach", text: "The S&P 500 is up 25% this year." },
      me("What did the stocks do versus the market?", "S&P 500", "They lagged. The S&P 500 beat them.", [
        ["They lagged the market, which rose more", true, "Up 10% when the S&P 500 is up 25% is underperforming."],
        ["They beat the market", false, "10% is less than 25%."],
        ["You can’t compare to the S&P", false, "It’s the standard benchmark."],
      ]),
      { who: "coach", text: "There’s a line on the chart that tracks this comparison all the time." },
      me("What is the relative strength line?", "Relative strength line", "A line that compares a stock to the S&P 500.", [
        ["A line comparing a stock’s price to the S&P 500", true, "When it rises, the stock is outperforming the market."],
        ["A line of the stock’s volume", false, "That’s the volume bars."],
        ["The company’s debt level", false, "RS compares price performance."],
      ]),
      { who: "maya", text: "What do I want it to do?" },
      me("What should the line be doing?", "Leader vs. laggard", "Rising, so the stock leads. I buy leaders, not laggards.", [
        ["Rising, showing a leader beating the market", true, "O’Neil buys leaders in leading industries, not cheap laggards."],
        ["Falling, because cheap is good", false, "A falling RS line means a laggard."],
        ["Flat is best", false, "Flat means no outperformance."],
      ]),
      { who: "coach", text: "There’s also a score for it." },
      me("What’s a good RS rating?", "RS rating", "80 or higher. Leaders have an RS rating of 80 plus.", [
        ["80 or higher", true, "The RS rating ranks a stock from 1 to 99. O’Neil wants the top performers."],
        ["Under 20", false, "That’s a laggard."],
        ["Exactly 50", false, "That’s average. O’Neil wants leaders."],
      ]),
    ],
  },
  {
    id: "s3-breakout-volume", level: 3, type: "charts", module: "O’Neil", title: "A breakout needs fuel", sub: "Volume 40–50% above average",
    scene: "A stock pushes past its pivot point. Maya is ready to buy. Coach Dre says, “Check the volume first.”",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Breakout", def: "A stock rising through its pivot point out of a base." },
      { t: "Average volume", def: "The typical number of shares traded per day, often over the last 50 days." },
      { t: "Volume surge", def: "O’Neil wants breakout-day volume at least 40–50% above average." },
      { t: "False breakout", def: "A breakout that fades and falls back into the base, often because volume was weak." },
    ],
    lines: [
      { who: "maya", text: "Polar Snacks just poked above its pivot point! Buy?" },
      me("What’s a breakout?", "Breakout", "A stock rising through its pivot point out of a base.", [
        ["A stock rising through its pivot point out of a base", true, "It’s the moment demand finally overcomes the supply."],
        ["A stock falling sharply", false, "That’s a breakdown."],
        ["A company’s earnings release", false, "That’s earnings, not a breakout."],
      ]),
      { who: "coach", text: "How many shares does it usually trade? About a million a day." },
      me("What’s average volume?", "Average volume", "The typical number of shares traded in a day.", [
        ["The typical daily number of shares traded", true, "It’s the baseline you compare breakout volume against."],
        ["The stock’s average price", false, "That’s price, not volume."],
        ["Total shares in the company", false, "That’s shares outstanding."],
      ]),
      { who: "maya", text: "Today it’s trading 1.5 million. Is that good?" },
      me("How much volume do you want?", "Volume surge", "At least 40 to 50% above average volume.", [
        ["At least 40–50% above average", true, "O’Neil wants a clear surge, a sign big buyers are involved. 1.5 million is 50% above a 1 million average."],
        ["Below average", false, "Low volume means weak conviction."],
        ["Exactly average", false, "No surge, no extra demand."],
      ]),
      { who: "coach", text: "And if it broke out on weak volume, then slipped back into the base?" },
      me("What’s that called?", "False breakout", "A false breakout. It lacked the volume to stick.", [
        ["A false breakout", true, "Weak volume often means a breakout won’t last. Cut the loss if it falls 7–8% below your buy."],
        ["A stock split", false, "That’s a different event."],
        ["A dividend", false, "That’s a cash payment."],
      ]),
    ],
  },
  {
    id: "s3-how-many", level: 3, type: "risk", module: "O’Neil", title: "How many stocks?", sub: "Concentrate or diversify",
    scene: "Maya owns 40 stocks and can’t remember most of them. Coach Dre asks how many she can really follow.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Concentration", def: "Holding a few of your best ideas that you watch closely. O’Neil and Buffett both lean this way when they know the businesses." },
      { t: "Over-diversification", def: "Owning so many stocks you can’t follow them. Your best ideas get diluted." },
      { t: "Index fund", def: "A low-cost fund that owns the whole market. For most people, Buffett recommends an S&P 500 index fund." },
      { t: "Best ideas", def: "The few stocks where you have the strongest research and conviction." },
    ],
    lines: [
      { who: "maya", text: "I own 40 stocks, so I’m super safe, right?" },
      me("What’s O’Neil’s view?", "Over-diversification", "Too many stocks means I can’t watch them. That’s over-diversification.", [
        ["Too many stocks to watch closely dilutes your best ideas", true, "O’Neil argues you can’t follow 40 stocks well, so you can’t manage risk."],
        ["More stocks is always safer", false, "Not if you can’t track what you own."],
        ["Own exactly one stock", false, "That’s dangerous the other way."],
      ]),
      { who: "coach", text: "He prefers a handful of stocks. Buffett concentrates too, when he knows the business." },
      me("What do the pros do instead?", "Concentration", "They concentrate on a few best ideas they watch closely.", [
        ["Concentrate on a few best ideas they follow closely", true, "Fewer positions you understand beat many you don’t. It requires real research."],
        ["Buy everything", false, "That’s an index approach, not a concentrated one."],
        ["Pick randomly", false, "Concentration needs conviction."],
      ]),
      { who: "maya", text: "But I don’t have time to research companies." },
      me("What’s Buffett’s advice for most people?", "Index fund", "A low-cost S&P 500 index fund for most people.", [
        ["A low-cost S&P 500 index fund", true, "If you can’t do the homework, owning the whole market cheaply is a great answer."],
        ["Chase hot tips", false, "That’s speculation."],
        ["Keep everything in cash", false, "Cash loses to inflation over decades."],
      ]),
      { who: "coach", text: "So who should concentrate?" },
      me("Who should hold only a few stocks?", "Best ideas", "Only people who truly research and follow their best ideas.", [
        ["People willing to research and watch their best ideas closely", true, "Concentration is for those who do the work. Everyone else has the index fund."],
        ["Anyone who feels lucky", false, "Luck isn’t research."],
        ["Anyone, no work needed", false, "Concentration without research is gambling."],
      ]),
    ],
  },
  {
    id: "s3-rebalance", level: 3, type: "risk", module: "Basics", title: "Back to balance", sub: "Rebalancing a portfolio",
    scene: "Maya planned 70% stocks and 30% bonds. After a big rally, her stocks are 85% of her portfolio.",
    cast: { coach: COACH, maya: MAYA },
    terms: [
      { t: "Asset allocation", def: "How your money is split between stocks, bonds, cash and other assets." },
      { t: "Drift", def: "When winners grow and your actual mix moves away from your target." },
      { t: "Rebalancing", def: "Selling some of what grew and buying what lagged to return to your target mix." },
      { t: "Tax cost", def: "In a taxable account, selling winners can trigger taxes. New deposits or retirement accounts can avoid that." },
    ],
    lines: [
      { who: "maya", text: "My plan was 70% stocks, 30% bonds." },
      me("What’s a target mix called?", "Asset allocation", "Asset allocation. It’s how I split my money.", [
        ["Asset allocation", true, "It’s your plan for how much goes in each type of investment."],
        ["A stock split", false, "A split divides shares."],
        ["A margin call", false, "That’s a demand from a broker."],
      ]),
      { who: "coach", text: "Stocks rallied. Now they’re 85% of your portfolio." },
      me("What happened to her mix?", "Drift", "Her mix drifted away from the target because stocks grew.", [
        ["It drifted: winners grew and shifted the mix", true, "Drift quietly increases your risk, because you now hold more stocks than planned."],
        ["It stayed the same", false, "85% isn’t 70%."],
        ["It rebalanced itself", false, "Portfolios don’t rebalance on their own."],
      ]),
      { who: "maya", text: "So how do I fix it?" },
      me("How do you return to 70/30?", "Rebalancing", "Rebalance: trim what grew and add to what lagged.", [
        ["Rebalance: sell some winners, buy what lagged", true, "It forces you to trim high and buy low, and keeps risk where you planned."],
        ["Buy even more stocks", false, "That drifts further from the plan."],
        ["Ignore it forever", false, "The risk keeps growing quietly."],
      ]),
      { who: "coach", text: "One catch in a regular taxable account." },
      me("What’s the catch?", "Tax cost", "Selling winners can trigger taxes, so I plan around them.", [
        ["Selling winners can trigger taxes", true, "You can rebalance with new deposits or inside a Roth IRA to avoid that."],
        ["Rebalancing is illegal", false, "It’s perfectly legal."],
        ["Brokers forbid it", false, "They allow it."],
      ]),
    ],
  },
];
