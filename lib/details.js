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
    problemTitle: 'Hours of footage. Nobody watching.',
    problemBody: 'Most home cameras can tell you that motion happened, but not what happened. You can’t ask one “how long was the package on the porch?” or “who came to the door?”, and you can’t set your own conditions beyond fixed categories. HomeWatch AI turns footage into a timeline you can talk to.',
    flowTitle: 'Three agents. One system.',
    flowIntro: 'Frame sampling and the vision call are fixed single steps. The three agents each run their own multi-step tool-calling loop: they decide what to do next based on what they find.',
    arch: [
      [{ t: 'Camera source', d: 'demo camera or uploaded video' }, { you: true, t: 'Your question', d: 'spoken or typed' }],
      [{ t: 'Vision call', d: 'one fixed step, not an agent' }, null],
      [{ span: true, t: 'Timeline', d: 'every described moment, kept in your browser' }],
      [{ agent: true, t: 'Alert agent', d: 'decides for itself' }, { agent: true, t: 'Chat agent', d: 'decides what to search' }],
      [{ span: true, agent: true, t: 'Validation agent', d: 'double-checks independently' }],
      [{ t: 'Alert fired', d: 'shown and spoken' }, { t: 'Answer shown', d: 'with the frames it used, spoken' }]
    ],
    stepsTitle: 'What each agent does.',
    steps: [
      { n: 'Alert agent', kind: 'Agent', what: 'Fires on what matters', body: 'For each new moment it calls get_recent_frames to see what was happening just before, then get_recent_alert_events to check whether it already fired for the same situation. It only fires again when something actually changes, so a person still standing in frame doesn’t trigger the same alert twice.' },
      { n: 'Chat agent', kind: 'Agent', what: 'Answers your questions', body: 'Given a question in plain English, it decides which tools to call: get_timeline_overview, search_frames with keyword and time filters, get_time_spans for “how long” questions, get_alert_history, or add_alert_rule when you ask it to watch for something. It runs up to 5 tool rounds, then gives an answer grounded in the frames it found.' },
      { n: 'Validation agent', kind: 'Agent', what: 'Independent second opinion', body: 'Re-examines the actual frame images and checks whether an alert reason or a chat answer is supported by what they show. If it disagrees, it stops the alert or triggers one corrected answer with its specific objection. It fails open: an error never blocks the main result.' }
    ],
    execTitle: 'Built for a live feed.',
    exec: [
      { type: 'sequential', label: 'SEQUENTIAL — every frame', chain: ['grab frame', 'describe', 'add to timeline', 'check alerts', 'double-check'], note: 'an alert can only be checked once the moment is described' },
      { type: 'sequential', label: 'QUEUED — alert checks never skip a frame', chain: ['check frame 1', 'check frame 2', 'check frame 3', 'check frame 4'], note: 'if a check is still running, new frames wait their turn instead of being dropped' },
      { type: 'fork', label: 'ON DEMAND — questions', from: 'you ask', main: 'camera keeps watching', alt: 'chat agent searches the timeline, the validation agent checks the answer' }
    ],
    realTitle: 'How it runs on real cameras.',
    realIntro: 'The demo plays a recorded clip in the browser. In a home or a shop, the same agents sit behind a small bridge that talks to the cameras you already own.',
    real: [
      { t: 'Your cameras', d: 'any IP camera with an RTSP stream: front door, register, loading dock' },
      { t: 'HomeWatch Bridge', d: 'a small app on your network: pulls each stream, samples a frame every few seconds, sends only stills' },
      { agent: true, t: 'Same three agents', d: 'vision call, alert agent, chat agent and validation agent, unchanged' },
      { t: 'Saved timeline', d: 'moments stored per camera, so you can ask about yesterday, not just today' },
      { you: true, t: 'Alerts on your phone', d: 'a push notification in plain English, and ask follow-ups by voice' }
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
    liveBody: 'No account and no setup. Press Start watching on the demo camera, then ask it what happened.'
  },
  pribot: {
    agentColor: '#2DD4BF',
    kicker: 'AI voice assistant · in my own cloned voice',
    problem: 'A resume gets a few seconds of attention, and recruiters can’t ask it a follow-up question. Most portfolios are just as one-way.',
    pitch: 'PriBot lets anyone ask about my work and get an answer straight away: type a question, or tap Call and talk to an AI agent that speaks in my own cloned voice. It answers only from my resume and project facts, and says so when it doesn’t know.',
    stack: ['ElevenLabs Agents', 'Voice cloning', 'Groq', 'GPT-OSS 120B', 'Next.js', 'Vercel'],
    problemTitle: 'A resume can’t answer back.',
    problemBody: 'Recruiters have questions a page can’t answer on the spot: what did you actually build, how did it work, what was the impact? PriBot answers them in seconds, in a conversation, any time someone visits.',
    flowTitle: 'Two ways to ask, one source of truth.',
    flowIntro: 'Typed questions and voice calls take different paths, but both answer from the same knowledge base about my experience and projects.',
    flow: [
      { you: true, t: 'A visitor opens PriBot', d: 'the chat bubble on my portfolio, or the PriBot site' },
      { you: true, t: 'They type a question…', d: '“What did you build at SAP?”' },
      { agent: true, t: 'Chat agent', d: 'answers as me, in the first person, in 2 short sentences, streamed word by word', tools: 'Groq · GPT-OSS 120B · knowledge base' },
      { you: true, t: '…or tap Call', d: 'and talk out loud, like a phone call' },
      { t: 'Secure call token', d: 'my server asks ElevenLabs for a short-lived signed link, so no key ever reaches the browser', tools: 'ElevenLabs signed URL' },
      { agent: true, t: 'Voice agent', d: 'listens, answers and speaks back in my cloned voice, in real time', tools: 'ElevenLabs Agents · voice clone · knowledge base' }
    ],
    execTitle: 'Fast where it’s typed, live where it’s spoken.',
    exec: [
      { type: 'sequential', label: 'STREAMED — typed answers', chain: ['question', 'knowledge base', 'answer', 'streamed word by word'], note: 'words appear as they’re written, so there’s no waiting for the full reply' },
      { type: 'fork', label: 'LIVE — voice calls', from: 'visitor taps Call', main: 'chat stays open', alt: 'real-time voice conversation with the ElevenLabs agent, in my voice' }
    ],
    builtTitle: 'Real voice, real answers.',
    builtOn: [
      ['Voice agent', 'ElevenLabs Agents: real-time listening, thinking and speaking'],
      ['Voice', 'A clone of my own voice, made in ElevenLabs'],
      ['Chat model', 'GPT-OSS 120B on Groq, streamed for fast typed answers'],
      ['Knowledge', 'One knowledge base of my experience and projects, used by both chat and voice'],
      ['Security', 'Keys stay on the server; calls use short-lived signed links, with per-visitor limits'],
      ['Frontend', 'Next.js on Vercel: a chat bubble, full screen on phones']
    ],
    liveTitle: 'Talk to me now',
    liveBody: 'Open the chat bubble at the bottom of my portfolio. Ask anything about my work, or tap Call and hear the answer in my voice.'
  }
};
