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
      { t: 'Find stores', d: 'Kroger-family stores within 50 miles', tools: 'Kroger Locations API' },
      { parallel: true, t: 'Search every store × every item at once', cells: ['Store A · rice', 'Store A · milk', 'Store B · rice', 'Store B · milk'], d: 'up to 12 real products per item per store', tools: 'Kroger Products API' },
      { t: 'Matcher agent', d: 'keeps products that really are the item: milk, not chocolate milk', tools: 'Claude when enabled · keyword rules otherwise' },
      { t: 'Budget optimizer', d: 'builds the carts that fit, in exact cents', tools: 'none · pure math' },
      { t: 'You choose a cart', d: 'compare options, swap any item, see the total against your budget' }
    ],
    stepsTitle: 'Not a pipeline of filters.',
    steps: [
      { n: 'Reading your list', kind: 'Plain code', what: 'Turns your picks into search terms', body: 'Each essential carries its own search term and a list of words to avoid, so “milk” never pulls in chocolate milk or milk chocolate.' },
      { n: 'Finding stores', kind: 'Store API', what: 'Real stores, real locations', body: 'Looks up Kroger-family stores within 50 miles of the demo area and keeps the closest three. If none are found, it switches to built-in sample prices and says so on screen.' },
      { n: 'Matching real products', kind: 'AI agent', what: 'Reads product names, not keywords', body: 'Claude reviews each store’s search results and keeps only the genuine staple: not a snack, sauce, mix or different product. Without an AI key, keyword rules do the same job, and the screen shows which one decided.' },
      { n: 'Fitting your budget', kind: 'Optimizer', what: 'Best value and best quality', body: 'Best value is the cheapest complete cart at one store. Best quality then spends the money left over on upgrades, picking the biggest quality gain per dollar first, until the budget runs out.' },
      { n: 'Single store or split', kind: 'Optimizer', what: 'Only splits when it pays', body: 'Prices the cheapest way to buy everything from exactly two stores, including both delivery fees. The split is offered only if it saves at least $3; otherwise it says plainly why one store is better.' }
    ],
    execTitle: 'Three patterns, on purpose.',
    exec: [
      { k: 'Parallel', t: 'Store × item searches', d: 'No search depends on another, so every store and item is looked up at the same time.' },
      { k: 'Sequential', t: 'Read → stores → match → fit → decide', d: 'Each step needs the previous step’s real output: you can’t match products before you have them.' },
      { k: 'Fallback', t: 'The site never breaks', d: 'If n8n is unreachable, the app runs the same workflow directly. If Kroger is unavailable, sample prices step in and the screen says so.' }
    ],
    decisionsTitle: 'Honest by design.',
    decisions: [
      { t: 'Money in exact cents', d: 'All totals are calculated in whole cents, so carts never drift over budget from rounding.' },
      { t: 'No split for the sake of it', d: 'Two deliveries cost more. A split appears only when it saves at least $3 after both fees.' },
      { t: 'Shows its working', d: 'Every run lists its five steps: stores found, products checked, what was skipped, and why.' },
      { t: 'Fair use for everyone', d: 'Each visitor gets 30 searches an hour, so the free Kroger quota lasts.' }
    ],
    builtOn: [
      ['Frontend', 'Next.js 16 and React 19, deployed on Vercel'],
      ['Orchestration', 'n8n workflow with an automatic in-app fallback'],
      ['Product data', 'Kroger Public API: real stores and real shelf prices'],
      ['AI agent', 'Claude for product matching, with keyword rules as backup'],
      ['Optimizer', 'Plain JavaScript, tested with Node’s built-in test runner']
    ],
    limits: ['Prices come from one fixed area (Cincinnati), not the visitor’s location.', 'The cheapest package wins, so a smaller size can be picked.', 'Delivery fees are estimates, and no real order is placed.'],
    next: ['Price per unit (per lb, per egg) instead of per package', 'More chains once API access is approved', 'Send the chosen cart to the store as a shopping list']
  }
};
