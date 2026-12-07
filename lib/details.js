// Long-form project pages. Every fact here comes from the project's own code and README.
export const details = {
  budgetiq: {
    kicker: 'Agentic grocery planner · Real Kroger prices',
    problem: 'Grocery apps show you products, not plans. Nobody tells you which cart actually fits your budget, or whether splitting the order across two stores is worth the extra delivery fee.',
    pitch: 'Tick your essentials, set a budget like $40, and BudgetIQ finds nearby Kroger-family stores, matches real products, and hands back the carts that fit: best value, best quality within budget, and a 2-store split only when it really saves money.',
    stack: ['Next.js', 'n8n', 'Kroger API', 'Claude', 'Vercel'],
    problemTitle: 'Search isn’t a plan.',
    problemBody: 'A product search answers “what does milk cost?”. A shopper on a budget needs a different answer: “what is the best complete cart I can buy for $40, and from where?”. That takes matching the right products, adding up real prices, and weighing delivery fees, which is work a filter can’t do.',
    flowTitle: 'Five steps, one cart.',
    flowIntro: 'Your list and budget go to an n8n workflow, which runs the BudgetIQ agents and sends the carts back. Store searches fan out in parallel; everything else runs in order, because each step needs the one before it.',
    flow: [
      { t: 'You pick essentials and a budget', d: 'tap items in 5 groups, add up to 5 of your own, set $25–$100' },
      { t: 'n8n workflow', d: 'receives the request and runs the agents', tools: 'webhook · shared-secret header' },
      { agent: true, t: 'Store finder agent', d: 'Kroger-family stores within 50 miles', tools: 'Kroger Locations API' },
      { agent: true, parallel: true, t: 'Search agent · every store × every item at once', cells: ['Store A · rice', 'Store A · milk', 'Store B · rice', 'Store B · milk'], d: 'up to 12 real products per item per store', tools: 'Kroger Products API' },
      { agent: true, t: 'Matcher agent', d: 'keeps products that really are the item: milk, not chocolate milk', tools: 'Claude · keyword rules as backup' },
      { agent: true, t: 'Budget optimizer agent', d: 'builds the carts that fit, in exact cents', tools: 'none · pure math' },
      { t: 'You choose a cart', d: 'compare options, swap any item, see the total against your budget' }
    ],
    stepsTitle: 'Not a pipeline of filters.',
    steps: [
      { n: 'Reading your list', kind: 'Plain code', what: 'Turns your picks into search terms', body: 'Each essential carries its own search term and a list of words to avoid, so “milk” never pulls in chocolate milk or milk chocolate.' },
      { n: 'Finding stores', kind: 'Store API', what: 'Real stores, real locations', body: 'Looks up Kroger-family stores within 50 miles of the demo area and keeps the closest three.' },
      { n: 'Matching real products', kind: 'Matcher', what: 'The right product, not a lookalike', body: 'Reviews each store’s search results and keeps only the genuine staple: not a snack, sauce, mix or different product. Built for Claude, with keyword rules as a backup, and the screen shows which one decided.' },
      { n: 'Fitting your budget', kind: 'Optimizer', what: 'Best value and best quality', body: 'Best value is the cheapest complete cart at one store. Best quality then spends the money left over on upgrades, picking the biggest quality gain per dollar first, until the budget runs out.' },
      { n: 'Single store or split', kind: 'Optimizer', what: 'Only splits when it pays', body: 'Prices the cheapest way to buy everything from exactly two stores, including both delivery fees. The split is offered only if it saves at least $3; otherwise it says plainly why one store is better.' }
    ],
    execTitle: 'Two patterns, on purpose.',
    exec: [
      { type: 'parallel', label: 'PARALLEL — Search agent', cells: ['store A · rice', 'store A · milk', 'store B · rice', 'store B · milk'], note: 'no search depends on another — straightforward latency win' },
      { type: 'sequential', label: 'SEQUENTIAL — everything else', chain: ['find stores', 'search', 'match', 'fit budget', 'pick cart'], note: 'each step needs the previous step’s actual output — can’t match before searching' }
    ],
    builtTitle: 'Real APIs, not a demo.',
    builtOn: [
      ['Frontend', 'Next.js 16 and React 19, deployed on Vercel'],
      ['Orchestration', 'n8n Cloud workflow that receives every search and runs the agents'],
      ['Product data', 'Kroger Public API: real nearby stores and real shelf prices'],
      ['Matcher', 'Built for Claude via Anthropic’s API, with keyword rules as a backup'],
      ['Optimizer', 'Exact-cents budget math in plain JavaScript, covered by tests']
    ],
    liveTitle: 'The whole pipeline is live',
    liveBody: 'Every search goes through the published n8n workflow and pulls live Kroger prices. Not a staged demo: anyone with the link can try it.'
  },
  tailorai: {
    agentColor: '#2DD4BF',
    kicker: 'Truthful resume tailoring · Job tracker',
    problem: 'AI resume tools happily invent experience to match a job. You end up with a resume that reads well and falls apart in the interview, because half of it isn’t yours.',
    pitch: 'Paste your resume and a job posting. TailorAI shows how well you match, rewrites your strongest lines in the employer’s language, cites the original line for every change, and never adds experience you don’t have. Then track every application from Saved to Offer.',
    stack: ['Next.js', 'Groq', 'GPT-OSS 120B', 'Vercel'],
    stats: [['2', 'AI calls per job'], ['3–5', 'lines rewritten'], ['3', 'interview questions'], ['$0', 'to run, on a free tier']],
    problemTitle: 'Tailoring shouldn’t mean inventing.',
    problemBody: 'Every job posting uses its own words for the same skills, so a strong resume can still look like a weak match. The fix people reach for, letting an AI rewrite everything, adds tools, numbers and results that were never there. TailorAI closes the gap the honest way: it only reuses the job’s language where your resume already proves the skill.',
    flowTitle: 'Two agents, one honest resume.',
    flowIntro: 'Your resume and the job posting go through two AI agents. Everything that has to be exact, the scores, the evidence links and the truth check, is plain code, so it can’t be talked into a different answer.',
    flow: [
      { you: true, t: 'You paste a resume and a job posting', d: 'or start from one of 3 example resumes and 3 example jobs' },
      { agent: true, t: 'Reader agent', d: 'lists the job’s requirements and finds the resume line that proves each one', tools: 'evidence map · proven / related / not claimed' },
      { t: 'Score before', d: 'how much of the job your resume visibly covers; must-haves count double', tools: 'none · plain code' },
      { agent: true, t: 'Writer agent', d: 'rewrites 3–5 lines and drafts 3 interview questions, using the job’s terms only where proven', tools: 'evidence map · your original lines' },
      { t: 'Truth check', d: 'blocks any line with a number, tool, name or result that isn’t in your resume', tools: 'none · plain code' },
      { t: 'Score after', d: 'the same scoring code, run on the tailored lines', tools: 'none · plain code' },
      { you: true, t: 'You review and decide', d: 'see before → after and what was withheld and why; keep what fits, then save the job to your tracker' },
      { you: true, t: 'You apply and send', d: 'every line that leaves has been read by you; ask for a truth-checked cover letter any time' }
    ],
    stepsTitle: 'Every claim traced to a line.',
    steps: [
      { n: 'Reading the job', kind: 'AI agent', what: 'Builds an evidence map', body: 'The Reader pulls out the job’s requirements and, for each one, cites the resume line that proves it: Proven, Related or Not claimed. A citation that points to a line that doesn’t exist is turned into Not claimed.' },
      { n: 'Scoring the match', kind: 'Code', what: 'Before and after, same rules', body: 'Counts how many requirements your resume visibly covers, with must-haves weighted double. The exact same code scores the tailored version, so the improvement is measured, not guessed.' },
      { n: 'Rewriting lines', kind: 'AI agent', what: 'The job’s words, your facts', body: 'The Writer rewrites your 3–5 strongest lines in the employer’s terms and prepares 3 interview questions tied to those lines. It may use a job term only where that same line proves the skill, and “Related” never counts as “Proven”.' },
      { n: 'Checking the truth', kind: 'Code', what: 'Nothing new gets through', body: 'Every rewritten line is compared with its original. New numbers, tools, names, unproven skills, added outcomes and rewritten skills lists are blocked, and the results show what was withheld and why.' },
      { n: 'Tracking applications', kind: 'Tracker', what: 'Saved → Applied → Interview → Offer', body: 'Each job can be saved with its status and follow-up date, searched and filtered. A cover letter can be written at any time, and it’s checked against your resume before you send it.' }
    ],
    execTitle: 'Exact where it matters.',
    exec: [
      { type: 'sequential', label: 'SEQUENTIAL — the tailoring run', chain: ['read job', 'score before', 'rewrite', 'truth check', 'score after'], note: 'two AI calls per job; the scoring and the truth check are plain code' },
      { type: 'fork', label: 'ON DEMAND — cover letter', from: 'job saved', main: 'results ready right away', alt: 'cover letter only when you ask: 1 more AI call, also truth-checked' }
    ],
    tradeoffs: [
      ['Two AI calls, the rest is code', 'Scores and the truth check can’t drift or be talked into a different answer.', 'Fewer rewrites than a free-form AI would produce.'],
      ['Strict truth check', 'Nothing appears on your resume that you can’t defend in an interview.', 'Some good-sounding lines are withheld; the reason is shown.'],
      ['Resume stays in your browser', 'No login, no database, nothing stored on a server.', 'Your tracker lives in one browser; clearing site data removes it.'],
      ['Plain-text resumes', 'Every line can be numbered and cited exactly.', 'No PDF upload yet.'],
      ['Groq free tier', 'Free for everyone to try, never a surprise bill.', 'Busy minutes return “try again in a minute”.']
    ],
    builtTitle: 'Free to run, honest by design.',
    builtOn: [
      ['Frontend', 'Next.js 16 and React 19, deployed on Vercel'],
      ['Model', 'GPT-OSS 120B on Groq’s free tier, powering the Reader and Writer agents'],
      ['Scoring', 'Plain JavaScript: the same match score before and after'],
      ['Truth check', 'Plain JavaScript that compares every rewritten line with its original'],
      ['Storage', 'Your resume and tracker stay in your own browser: no login, no database'],
      ['Tests', 'Scoring, truth check and pipeline covered by Node’s built-in test runner']
    ],
    liveTitle: 'Live and free to try',
    liveBody: 'No sign-up. Paste your own resume or start from an example, and see every change traced back to the line it came from.'
  },
  'homewatch-ai': {
    agentColor: '#9B8CFF',
    kicker: 'Conversational AI camera monitor',
    problem: 'Home cameras record all day and nobody watches it back. By the time you look, the moment has passed, and you’re left scrubbing through hours of footage.',
    pitch: 'Connect a camera or upload a video. HomeWatch AI writes down what it sees every few seconds, so you can ask by voice or by typing, “Did anyone take the package?”, and set alerts in plain English that fire only when something new happens.',
    stack: ['Next.js', 'Groq vision', 'GPT-OSS', 'Web Speech API', 'Vercel'],
    stats: [['3', 'AI agents'], ['5 s', 'between frames'], ['6', 'tools for the chat agent'], ['$0', 'to run, on a free tier']],
    problemTitle: 'Hours of footage. Nobody watching.',
    problemBody: 'Most home cameras can tell you that motion happened, but not what happened. You can’t ask one “how long was the package on the porch?” or “who came to the door?”, and you can’t set your own conditions beyond fixed categories. HomeWatch AI turns footage into a timeline you can talk to.',
    flowTitle: 'Three agents, one timeline.',
    flowIntro: 'Frames are sampled in your browser and described by a vision model. That description is one fixed step, not an agent. The three agents each run their own tool-calling loop and decide what to look at next.',
    flow: [
      { you: true, t: 'You connect a camera or upload a video', d: 'or watch the live demo camera on a front porch' },
      { t: 'Frame sampler', d: 'grabs a frame every 5 seconds in your browser and shrinks it to 384 px', tools: 'none · plain code' },
      { t: 'Vision call', d: 'one fixed step, not an agent: a summary plus people, objects, tags and doors', tools: 'Groq vision model' },
      { t: 'Timeline', d: 'every described moment, kept in your browser with a thumbnail' },
      { agent: true, t: 'Alert agent', d: 'checks each new moment against your plain-English rules', tools: 'get_recent_frames · get_recent_alert_events' },
      { you: true, t: 'You ask, by voice or typing', d: '“Did anyone take the package? Describe them.”' },
      { agent: true, t: 'Chat agent', d: 'decides what to search, up to 5 tool rounds, then answers with the frames it used', tools: 'get_timeline_overview · search_frames · get_time_spans · get_recent_frames · get_alert_history · add_alert_rule' },
      { agent: true, t: 'Validation agent', d: 'looks at the actual frames before any alert or answer is shown', tools: 'frame images · vision model' },
      { t: 'Alert or answer', d: 'shown with thumbnails, and spoken out loud in one consistent voice' }
    ],
    stepsTitle: 'Agents that decide, not filters.',
    steps: [
      { n: 'Alert agent', kind: 'AI agent', what: 'Fires on what matters', body: 'For each new moment, it looks at the frames just before it and at the alerts it already sent, so a person still standing in frame doesn’t trigger the same alert twice. It knows a delivery from a theft: a box carried to the porch and left there is a delivery, not someone taking it.' },
      { n: 'Chat agent', kind: 'AI agent', what: 'Answers your questions', body: 'Starts from an overview of the whole timeline, then searches by keyword and time, measures how long something lasted, or checks alert history. It can also create a new alert when you ask it to “tell me if…”. Answers come with the frames they’re based on.' },
      { n: 'Validation agent', kind: 'AI agent', what: 'An independent second opinion', body: 'Re-examines the actual frame images and checks whether an alert or answer is supported. If not, it stops the alert or sends its objection back for one corrected answer. It judges what happened, not on-screen clocks, and if it fails it never blocks the main result.' },
      { n: 'Vision call', kind: 'Fixed step', what: 'One description per frame', body: 'Each sampled frame becomes structured text: a one-line summary, the people and objects in view, tags and the state of any doors. The app tries a list of Groq vision models and remembers the one that works.' },
      { n: 'Voice', kind: 'Browser', what: 'Talk to it, hear it answer', body: 'Tap to talk, or type. Alerts and answers are read out in one consistent voice, using the speech features built into the browser, so voice costs nothing extra.' }
    ],
    execTitle: 'Built for a live feed.',
    exec: [
      { type: 'sequential', label: 'SEQUENTIAL — every frame', chain: ['grab frame', 'describe', 'add to timeline', 'check alerts', 'double-check'], note: 'an alert can only be checked once the moment is described' },
      { type: 'sequential', label: 'QUEUED — alert checks never skip a frame', chain: ['check frame 1', 'check frame 2', 'check frame 3', 'check frame 4'], note: 'if a check is still running, new frames wait their turn instead of being dropped' },
      { type: 'fork', label: 'ON DEMAND — questions', from: 'you ask', main: 'camera keeps watching', alt: 'chat agent searches the timeline, the validation agent checks the answer' }
    ],
    whoTitle: 'Any camera. Any question.',
    who: [
      ['Home', '“Did anyone take the package from the porch?”'],
      ['Family', '“When did the kids get home?”'],
      ['Small shop', '“Was anyone at the counter after closing?”'],
      ['Property', '“Was the front door left open overnight?”']
    ],
    tradeoffs: [
      ['Sampling in the browser', 'No video server to run; the video stays on your device and only small sampled frames go to the AI.', 'The tab has to stay open while it watches.'],
      ['One frame every 5 seconds', 'Fits the free vision tier and still catches a delivery or a theft.', 'Very quick moments between frames can be missed.'],
      ['Saved descriptions for the demo camera', 'Visitors see a live-feeling demo without using up the free vision limit.', 'The demo replays one recorded clip rather than a real live camera.'],
      ['Skip moments that didn’t change', 'No repeat alerts and far fewer AI calls.', 'A tiny change the description doesn’t mention won’t be rechecked.'],
      ['Validation fails open', 'A checker error never hides a real alert.', 'If the checker is down, an alert goes out unchecked.']
    ],
    builtTitle: 'Minimal stack. Free to run.',
    builtOn: [
      ['Frontend', 'Next.js 16 and React 19 on Vercel: camera view, timeline, alerts and assistant'],
      ['Vision', 'Groq vision models, one structured description per frame'],
      ['Agents', 'GPT-OSS 120B for chat and validation, GPT-OSS 20B for fast alert checks'],
      ['Voice', 'Web Speech API for listening and speaking, built into the browser'],
      ['Storage', 'The timeline stays in your browser: no database, and the video itself is never uploaded'],
      ['Tests', 'Agents, search and the validation rules covered by Node’s test runner']
    ],
    liveTitle: 'Try it on the demo camera',
    liveBody: 'No account and no setup. Press Start watching on the front-porch camera, wait for the delivery and the theft, then ask it what happened.'
  }
};
