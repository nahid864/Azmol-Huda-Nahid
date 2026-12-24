// How each project is presented: its colours, a plain-language description,
// the front-page poster, the scroll film, and what the project taught me.
// Facts here must match src/data/caseStudies.js.

const P = import.meta.env.BASE_URL + 'assets/images/projects/'
const s = (x, y, w, src, cap) => ({ x, y, w, src: `${P}${src}.thumb.webp`, cap })

export const SHOWCASE = {
  'nui-studio': {
    field: '#3a120b',
    ink: '#ffc94d',
    big: true,
    fan: true,
    kind: 'A harness that makes short videos',
    blurb: 'Give it a topic. It researches, writes and fact checks the script, draws every scene in code, adds the voice, renders the video and scores its own work, in English and Bangla.',
    plain: 'Nui Studio is a small production house run by software. I choose the channels and the rules; it does the research, writing, drawing, narration and editing, and stops to ask when something looks wrong. A normal AI video tool gives you a clip. This gives you a finished, checked video, and a record of how each decision was made.',
    facts: [['550', 'videos made'], ['8', 'channels'], ['11', 'phases']],
    film: {
      length: 7,
      heading: 'Your scroll plays a video it made',
      steps: [
        ['It starts with a topic', 'How does a penguin father keep one egg alive at 40 below?'],
        ['Facts before pictures', 'Each claim in the script is matched to a researched fact, or the video is held.'],
        ['Every scene is drawn in code', 'No stock footage. A weak scene can be redrawn on its own.'],
        ['Voice, captions, sound', 'Captions follow the narration word by word, in English or Bangla.'],
        ['Then it reviews itself', '550 finished videos by 17 December 2026, across eight channels.'],
      ],
    },
    learn: [
      ['Draw in code and you can check it', 'Scenes are drawing functions, so they stay sharp, can be tested before rendering, and one weak scene can be redone without touching the rest.'],
      ['Check facts before making pictures', 'Fixing a wrong claim in a script is cheap. Fixing it after the voice, drawing and render means starting again.'],
      ['A translation is a new render', 'Swapping only the audio leaves English words on screen. Re-timing the same storyboard to the new voice keeps both versions correct.'],
      ['Keep making and publishing apart', 'The studio holds no platform login. It hands finished videos to Nuigent, and a retried upload cannot post twice.'],
    ],
  },

  nuigent: {
    field: '#1d1657',
    ink: '#b3acff',
    big: true,
    kind: 'An AI front desk for shops',
    blurb: 'Answers Facebook and Instagram messages in Bangla or English from real prices, takes the order, reduces the stock on the website, and prepares posts. Any action can wait for a person to approve it.',
    plain: 'Nuigent does the work a shop\'s front desk does on social media. A customer asks a question on Messenger or Instagram; it looks up the real price and stock, answers in the shop\'s own tone, and takes the order. It also writes posts, makes posters and runs campaigns. The owner decides which of these may go out alone and which must wait for approval.',
    facts: [['1', 'shop uses it daily'], ['6', 'models per reply'], ['2,811', 'tests']],
    art: [s(4, 8, 68, 'nuigent/landing', 'Public site'), s(42, 40, 54, 'nuigent/landing-3', 'What it takes on')],
    film: {
      length: 7,
      heading: 'One message, from question to order',
      steps: [
        ['A customer asks', '"What does this light cost?" In Bangla, late at night. This is the sample chat from Nuigent\'s public page.'],
        ['It looks up the facts first', 'Price and delivery charge come from the shop\'s own records, not from a model\'s memory.'],
        ['Six models answer, one judge decides', 'Five on Groq and one Gemini reply in parallel. A judge merges them or picks the best.'],
        ['A person can stand in the way', 'Any outgoing action can wait in a review queue to be approved, edited or rejected.'],
        ['The order reaches the shop', 'Stock comes down on the website itself. If the site is down, the sale is queued and replayed.'],
      ],
    },
    learn: [
      ['Give the model facts, not freedom', 'Prices, stock and delivery charges are looked up and handed over. The model chooses the words, never the numbers.'],
      ['Assume every provider will fail', 'Rate limits and bad answers are normal. Asking several models at once turned them from an outage into something customers do not notice.'],
      ['A small permission is a safety feature', 'The agent holds a token for the catalogue and nothing else, so even a wrong decision has a small effect.'],
      ['Test the rule, not only the code', 'One missing filter could show a shop another shop\'s data. A test now reads the source and fails the build if that filter is ever left out.'],
    ],
  },

  'nui-dev': {
    field: '#2f2a6b',
    ink: '#b3acff',
    big: true,
    kind: 'A harness that builds software',
    blurb: 'Nine agents scope, plan, write, review and test a change, inside limits the harness enforces. It has already built an online grocery twice, in Laravel and in FastAPI.',
    plain: 'You describe a change. Nine agents scope it, plan it, write it, review it and test it. The harness around them decides what they may touch, and refuses to call a job finished until the tests have run on the final code. I use it to find out how far agents can be trusted with real engineering work, and where a person still has to decide.',
    facts: [['9', 'agents'], ['5', 'pipelines'], ['421', 'tests']],
    art: [s(4, 8, 58, 'nui-dev/team', 'The crew'), s(38, 30, 58, 'nui-dev/bazar-laravel', 'A shop it built'), s(8, 58, 40, 'nui-dev/bug-fix', 'Bug-fix run')],
    film: {
      length: 7,
      heading: 'One bug, fixed with proof',
      steps: [
        ['A total is wrong', 'Run 522 on a demo shop: 10% off 200 taka gives 190. It should be 180.'],
        ['Prove the bug first', 'The agent writes a test that fails because of the bug. No failing test, no fix.'],
        ['Then change one line', 'The discount was subtracted as taka instead of as a percentage.'],
        ['Run the tests on the final code', 'All six pass. Until they do, the harness refuses to call the job finished.'],
        ['Hand it back once', 'The work happened in a private copy. The diff is applied at the end, and nothing is committed for me.'],
      ],
    },
    learn: [
      ['Put rules in code, not in prompts', 'An agent can ignore an instruction. It cannot ignore a check that refuses the edit. Anything that must always hold is enforced by the harness.'],
      ['Reproduce a bug before fixing it', 'The bug pipeline has to write a test that fails because of the bug. Without that, nobody knows whether the fix did anything.'],
      ['A finding is not a fact', 'One security report held a real problem and a false alarm side by side. I still read every finding before acting on it.'],
      ['Isolation makes failure cheap', 'Some runs still fail and need me. Because each one works in its own copy, a bad run costs time and nothing else.'],
    ],
  },

  'everyday-crackers': {
    field: '#16391f',
    ink: '#9fdcaf',
    kind: 'Online shop and back office',
    blurb: 'A complete store rebuilt from scratch: catalogue, checkout, stock that two buyers cannot oversell, courier tracking and staff permissions.',
    plain: 'Everyday Crackers is my own online shop for everyday-carry gear. The website is the visible half. Behind it is the system that runs the business: what is in stock and what it cost, which orders need a decision, where each parcel is, and which member of staff may open which page.',
    facts: [['20', 'admin modules'], ['11', 'staff permissions']],
    art: [s(5, 8, 64, 'edc/admin-dashboard', 'Admin dashboard'), s(40, 42, 55, 'edc/shopper-product', 'Product page')],
    film: {
      length: 7,
      heading: 'One order, taken apart',
      steps: [
        ['What the customer sees', 'A single product page. Behind it are four more steps.'],
        ['The cart', 'Opens over the page, so the customer never loses their place.'],
        ['Checkout', 'Address, delivery area and total on one screen, with cash on delivery.'],
        ['The invoice', 'Made for the same order: two items, delivery, Tk 1,224.'],
        ['The owner\'s side', 'Orders, sales and low stock on one dashboard.'],
      ],
    },
    learn: [
      ['Stock is a race, not a number', 'Reading the stock and then writing it leaves a gap where two buyers both win. Taking it in one conditional step closes the gap.'],
      ['A silent failure costs more than a crash', 'The old courier webhook was refused on every call and nobody knew. Now an hourly check runs beside it, so one broken path is not the only path.'],
      ['Running the shop changes the software', 'I am the person who has to pack the order. That is why the first screen shows what needs a decision, not a wall of charts.'],
      ['Say what a switch will do', 'Turning on phone verification without SMS credit would block every order, so the settings page says so next to the switch.'],
    ],
  },

  medicore: {
    field: '#0b4a43',
    ink: '#8fe3d3',
    kind: 'Hospital management system',
    blurb: 'Pharmacy, doctor visits and wards share one stock ledger and one bill per patient, so every desk sees the same balance.',
    plain: 'MediCore is for hospitals and clinics where the pharmacy, the doctors and the wards usually keep separate records. Here a patient is registered once. The doctor\'s prescription reaches the pharmacy, the ward\'s charges reach the bill, and the cash desk sees one balance. A single pharmacy can run the same software with the hospital parts switched off.',
    facts: [['11', 'staff roles'], ['47', 'permissions']],
    art: [s(4, 7, 56, 'medicore/wards-board', 'Bed board'), s(46, 19, 50, 'medicore/dashboard', 'Dashboard'), s(9, 55, 42, 'medicore/stock-expiry', 'Expiry board'), s(53, 61, 43, 'medicore/stock-batches', 'Medicine batches')],
    film: {
      length: 7,
      heading: 'One patient, five desks, one balance',
      steps: [
        ['Registered once', 'Jahangir Alam, a demo patient, gets one record. His allergy is flagged here, and every other desk sees it.'],
        ['Admitted to a ward', 'Bed M1, five days. The bill grows while he stays, and shows Tk 1,012 still due.'],
        ['Prescribed', 'The doctor\'s prescription goes straight to the pharmacy, which has given out part of it.'],
        ['In the doctor\'s queue', 'Token 1 for a check-up. The allergy warning came with him.'],
        ['One balance', 'The same Tk 1,012, read from the ledger. No desk keeps its own version.'],
      ],
    },
    learn: [
      ['Medicine is dates as much as quantity', 'A shelf total hides the box that expires next week. Keeping each batch with its own date lets the system pick the right box first.'],
      ['Work the balance out, do not save it', 'A saved total can disagree with the entries behind it. A total calculated from the entries cannot.'],
      ['Let the database refuse', 'Two people can book the same slot in the same second. A check in the code misses that; a database constraint does not.'],
    ],
  },

  savoria: {
    field: '#2b1507',
    ink: '#ffb57a',
    kind: 'Software for many restaurants at once',
    blurb: 'Table orders, a live floor plan, recipe costing and a public menu for every restaurant, with each role seeing only its own pages.',
    plain: 'Savoria is one installation that serves many restaurants. Each restaurant gets its own public menu, tables, kitchen screen, stock and reports, and never sees another\'s data. Inside a restaurant, the owner, manager, waiter and cook each get the screens their job needs and nothing more.',
    facts: [['5', 'roles'], ['66', 'pages checked per role']],
    art: [s(4, 7, 56, 'savoria/roles/owner/manage-reports-profit', 'Owner'), s(46, 20, 50, 'savoria/roles/waiter/floor-tables', 'Waiter'), s(18, 57, 56, 'savoria/storefront-menu', 'Guest')],
    film: {
      length: 6,
      heading: 'One restaurant, seen by five people',
      steps: [
        ['The guest', 'Reads the menu and orders. Never sees anything behind the counter.'],
        ['The waiter', 'Works from the floor plan. 6 of the 66 pages open for this role.'],
        ['The manager', 'Runs the till and closes the shift by counting the drawer. 13 pages.'],
        ['The owner', 'Sees sales, costs and profit. 53 pages.'],
        ['The platform', 'Signs up restaurants and sets the plan each one is on. Many restaurants, one install.'],
      ],
    },
    learn: [
      ['Make the safe way the default', 'If every query must remember which restaurant it belongs to, one will forget. The filter is added to the model once and applies everywhere.'],
      ['Permission is a business question', 'A manager who can see the day\'s takings can also see what is missing from them. Deciding who sees what came from the restaurant, not from the code.'],
      ['Test what each person can open', 'A test signs in as every role and opens every page. A page added next month is covered the day it is added.'],
    ],
  },

  azlin: {
    field: '#5c3a00',
    ink: '#ffd36b',
    kind: 'Website for a solar company',
    blurb: 'Visitors count their appliances, see which solar package fits, compare full prices and send an order request, in Bangla or English.',
    plain: 'Azlin sells complete solar systems to homes and businesses. Most customers know which appliances they want during load-shedding, not which kilowatt rating they need. The site starts from the appliances, suggests a package with its full price, and sends the request to the team, who confirm it by phone.',
    facts: [['6', 'solar packages'], ['2', 'languages']],
    art: [s(4, 7, 60, 'azlin/calculator', 'Load calculator'), s(42, 33, 54, 'azlin/packages', 'Packages'), s(9, 60, 42, 'azlin/calculator-bn', 'In Bangla')],
    film: {
      length: 6.5,
      heading: 'One home, sized for load-shedding',
      steps: [
        ['Count what must stay on', 'Three fans, six lights and a TV. No electrical terms, just the things in the house.'],
        ['The load adds up', 'With a fridge and the router it comes to 585 watts if everything runs together.'],
        ['A package that fits', 'The calculator suggests Glow and shows the full price at once.'],
        ['When the street goes dark', 'At this load the estimate is about 5.6 hours of backup.'],
        ['Then a person calls', 'The visitor sends an order request. An engineer confirms the final size by phone.'],
      ],
    },
    learn: [
      ['Ask in the customer\'s words', 'People can count fans and lights. Asking for watts first would lose most of them on the first screen.'],
      ['Not every sale is a checkout', 'A solar system needs a site survey. Taking an order request is closer to how the business works than taking a card payment.'],
      ['Two languages are two sets of pages', 'Bangla and English each have their own addresses, so a shared link opens in the language it was shared in.'],
    ],
  },

  bloomsberry: {
    field: '#123c36',
    ink: '#8ed6c6',
    kind: 'Café counter, kitchen and accounts',
    blurb: 'One system from the order at the counter to the kitchen screen, recipe cost and the monthly profit report.',
    plain: 'Bloomsberry POS runs a single café. The counter takes the order and the payment, the kitchen sees the ticket, the stock goes down by recipe, and the owner reads what the month really earned after food cost and delivery commission.',
    facts: [['3', 'roles'], ['4', 'ways to pay, split in one bill']],
    art: [s(4, 8, 58, 'pos/pos', 'Counter'), s(44, 26, 52, 'pos/dashboard', 'Owner dashboard'), s(12, 56, 48, 'pos/foodpanda', 'Foodpanda')],
    film: {
      length: 6.5,
      heading: 'One receipt that keeps printing',
      steps: [
        ['A sale at the counter', 'Order BLM-000413 in the demo data: two items, 660 taka.'],
        ['The stock moves', 'The chicken in the order leaves the shelf as grams, in a ledger that is never edited.'],
        ['The dish has a real cost', 'Recipes turn those grams into a food cost, so the order shows what it earned.'],
        ['Delivery sales join in', 'Foodpanda\'s export is imported and its commission taken off.'],
        ['The month, honestly', 'Revenue, less food, less running costs. What is left is the profit.'],
      ],
    },
    learn: [
      ['Profit is several subtractions away', 'Sales alone looked healthy. Food cost, commission and running costs had to come off first, and each needed its own reliable source.'],
      ['Imports need an undo', 'Files from another company will sometimes be wrong. Keeping each import as one batch means a bad one can be taken back out.'],
      ['Build one well before building many', 'Running a single café end to end showed me which parts to generalise. Savoria grew out of this.'],
    ],
  },

  beanova: {
    field: '#2b1a10',
    ink: '#e0a878',
    kind: 'A coffee story told by scrolling',
    blurb: 'A one-page site where the film moves forward and back as you scroll. It still works with no video and no JavaScript.',
    plain: 'Beanova is a concept site for a small coffee shop. Scrolling pours the coffee: the film runs forward as you go down and rewinds as you go up. It is written by hand in plain HTML, CSS and JavaScript, with the footage and stills generated by AI.',
    facts: [['1', 'page, no framework'], ['0', 'build steps']],
    art: [s(4, 8, 62, 'beanova/hero', 'Opening'), s(40, 36, 56, 'beanova/story-3', 'What they do')],
    film: {
      length: 5,
      heading: 'One cup, poured by your scroll',
      steps: [
        ['It opens on the kettle', 'One AI-generated film, held still until you move.'],
        ['Scrolling pours', 'Go down and the coffee pours. Go back up and it rewinds.'],
        ['The cup is full', 'The story ends where a visitor needs it to: the way to the shop.'],
        ['It works without the film', 'On phones and with reduced motion, designed still images take its place.'],
      ],
    },
    learn: [
      ['Motion needs a plan for its absence', 'Some visitors have a slow phone, or motion turned off. Designing the still version first meant they lose the film and nothing else.'],
      ['Text over film is hard to read', 'The picture under the words keeps changing. It took four layers of treatment before every caption stayed readable.'],
      ['Small can be finished', 'One folder, no framework and no build step. That left the time for checking details such as rewinding and caption timing.'],
    ],
  },
}
