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
      { t: 'n8n workflow', d: 'receives the request and runs the agents; if n8n is off, the app runs the same workflow itself', tools: 'webhook · shared-secret header' },
      { agent: true, t: 'Store finder agent', d: 'Kroger-family stores within 50 miles', tools: 'Kroger Locations API' },
      { agent: true, parallel: true, t: 'Search agent · every store × every item at once', cells: ['Store A · rice', 'Store A · milk', 'Store B · rice', 'Store B · milk'], d: 'up to 12 real products per item per store', tools: 'Kroger Products API' },
      { agent: true, t: 'Matcher agent', d: 'keeps products that really are the item: milk, not chocolate milk', tools: 'Claude · keyword rules as backup' },
      { agent: true, t: 'Budget optimizer agent', d: 'builds the carts that fit, in exact cents', tools: 'none · pure math' },
      { t: 'You choose a cart', d: 'compare options, swap any item, see the total against your budget' }
    ],
    stepsTitle: 'Not a pipeline of filters.',
    steps: [
      { n: 'Reading your list', kind: 'Plain code', what: 'Turns your picks into search terms', body: 'Each essential carries its own search term and a list of words to avoid, so “milk” never pulls in chocolate milk or milk chocolate.' },
      { n: 'Finding stores', kind: 'Store API', what: 'Real stores, real locations', body: 'Looks up Kroger-family stores within 50 miles of the demo area and keeps the closest three. If none are found, it switches to built-in sample prices and says so on screen.' },
      { n: 'Matching real products', kind: 'Matcher', what: 'The right product, not a lookalike', body: 'Reviews each store’s search results and keeps only the genuine staple: not a snack, sauce, mix or different product. Built for Claude, with keyword rules as a backup, and the screen shows which one decided.' },
      { n: 'Fitting your budget', kind: 'Optimizer', what: 'Best value and best quality', body: 'Best value is the cheapest complete cart at one store. Best quality then spends the money left over on upgrades, picking the biggest quality gain per dollar first, until the budget runs out.' },
      { n: 'Single store or split', kind: 'Optimizer', what: 'Only splits when it pays', body: 'Prices the cheapest way to buy everything from exactly two stores, including both delivery fees. The split is offered only if it saves at least $3; otherwise it says plainly why one store is better.' }
    ],
    execTitle: 'Three patterns, on purpose.',
    exec: {
      parallel: { label: 'PARALLEL — Search agent', cells: ['store A · rice', 'store A · milk', 'store B · rice', 'store B · milk'], note: 'no search depends on another — straightforward latency win' },
      sequential: { label: 'SEQUENTIAL — everything else', chain: ['find stores', 'search', 'match', 'fit budget', 'pick cart'], note: 'each step needs the previous step’s actual output — can’t match before searching' },
      fallback: { label: 'FALLBACK — always answers', from: 'request arrives', main: 'runs through n8n', alt: 'n8n down → app runs it itself · Kroger down → sample prices' }
    },
    builtTitle: 'Real APIs, not a demo.',
    builtOn: [
      ['Frontend', 'Next.js 16 and React 19, deployed on Vercel'],
      ['Orchestration', 'n8n Cloud workflow that receives every search and runs the agents'],
      ['Product data', 'Kroger Public API: real nearby stores and real shelf prices'],
      ['Matcher', 'Built for Claude via Anthropic’s API, with keyword rules as a backup'],
      ['Optimizer', 'Exact-cents budget math in plain JavaScript, covered by tests'],
      ['Fallback', 'Runs the workflow in-app if n8n is down, and uses sample prices if Kroger is unreachable'],
      ['Memory', 'Supabase, to save each shopper’s searches, usual list and preferred brands']
    ],
    liveTitle: 'The whole pipeline is live',
    liveBody: 'Every search goes through the published n8n workflow and pulls live Kroger prices. Not a staged demo: anyone with the link can try it.'
  }
};
