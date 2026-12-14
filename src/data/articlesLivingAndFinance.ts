import type { ExploreArticle } from '../types';

export const LIVING_AND_FINANCE_ARTICLES: ExploreArticle[] = [
  {
    id: 'art-first-apartment-prep',
    slug: '10-things-to-prepare-before-moving-into-your-first-apartment',
    title: '10 Things to Prepare Before Moving Into Your First Apartment',
    shortDescription:
      'A practical move-in roadmap covering lease checks, meter photos, utility setup, emergency kits, and first-night essentials so your move goes smoothly.',
    category: 'Living Alone',
    coverImageUrl: '/images/articles/first-apartment-prep.jpg',
    coverImageAlt:
      'Young student unpacking moving boxes in a bright first studio apartment with plants and wooden desk',
    readTimeMinutes: 8,
    publishedAt: '2026-12-12',
    author: {
      name: 'Sophea Chan',
      role: 'Student Housing Mentor',
      avatarUrl: '/images/avatars/sophea-chan.jpg',
      bio: 'Year 3 Computer Science student in Phnom Penh sharing field-tested guides for navigating independent student rentals.',
    },
    popularityScore: 4850,
    isFeatured: true,
    isRecommended: true,
    recommendedFor: 'University Student',
    keyTakeaways: [
      'Photograph every wall, appliance, and meter reading before unpacking a single box.',
      'Pack one dedicated first-night bag with toiletries, bedsheets, charger, and drinking water.',
      'Confirm Wi-Fi installation timelines, trash pickup rules, and building gate hours in advance.',
      'Keep digital copies of your signed lease, ID, and deposit receipt in cloud storage.',
    ],
    sections: [
      {
        id: 'paperwork-and-inspection',
        heading: '1. Lock In Paperwork & Move-In Photos First',
        paragraphs: [
          'Before your furniture or suitcases cross the threshold, walk through the empty room with your landlord or building manager in bright daylight. Taking 15 timestamped photos of existing wall scuffs, curtain tracks, air-conditioning vents, and bathroom tiles protects your security deposit months later.',
          'Read the lease summary line by line and confirm how notice periods work, whether guests are allowed during daytime or overnight hours, and what happens if an appliance stops working due to normal wear.',
        ],
        bullets: [
          'Snap clear photos of the electricity (EDC) and water meter numbers on Day 1.',
          'Verify both sets of room keys, gate keycards, and mailbox locks actually turn smoothly.',
          'Save your landlord or caretaker’s phone number and Telegram contact in your favorites.',
        ],
        callout: {
          title: 'Pro Move-In Habit',
          text: 'Send your move-in condition photos in a single message to your landlord on moving day with a polite note like "Just saving these for our move-in record!" That creates an indisputable timestamp.',
          tone: 'tip',
        },
      },
      {
        id: 'first-night-box',
        heading: '2. Pack a Dedicated First-Night Survival Bag',
        paragraphs: [
          'Moving day is exhausting, and the last thing you want at 10:30 PM is digging through three taped boxes to find a toothbrush or pillowcase. Keep a backpack or small tote separate from the rest of your luggage.',
          'Include bedding, a bath towel, basic soap, phone charger, extension cord, toilet paper, and enough snacks and bottled water for your first evening and next morning.',
        ],
        bullets: [
          'Fitted sheet, pillowcase, and lightweight blanket ready to put on immediately',
          'Multi-outlet surge protector for charging your laptop and phone near the bed',
          'Small basic first-aid pouch with pain relievers, bandages, and stomach medicine',
          'Cleaning wipes, microfiber cloth, and a roll of trash bags for quick wipe-downs',
        ],
      },
      {
        id: 'utilities-and-connectivity',
        heading: '3. Verify Power, Water, and Internet Before Nightfall',
        paragraphs: [
          'Test every light switch, power socket, faucet, and hot-water heater during your first hour. In warm climates, run the air conditioner for 10 minutes to make sure it cools properly and does not drip water down the wall.',
          'If your apartment does not include shared fiber Wi-Fi, book an ISP appointment at least four days before moving in so you are not burning mobile data during your first week of classes or remote work.',
        ],
        image: {
          src: '/images/articles/room-inspection-checklist.jpg',
          alt: 'Tenant checking air conditioning and window latch with a checklist notepad',
          caption: 'Testing window latches, outlets, and AC cooling early avoids surprises on your first night.',
        },
      },
      {
        id: 'neighborhood-orientation',
        heading: '4. Map Your Immediate Neighborhood Essentials',
        paragraphs: [
          'Take a 20-minute walk around your block on your first afternoon. Knowing where the closest pharmacy, 24-hour convenience store, drinking-water refill station, and affordable laundry shop are located instantly makes an unfamiliar street feel manageable.',
          'Check moto parking entrances and evening street lighting along the route you will actually walk home after dark.',
        ],
        callout: {
          title: '10-Item Quick Checklist',
          text: '1) Lease & ID copy, 2) Meter photos, 3) Key test, 4) First-night bag, 5) Surge protector, 6) Drinking water, 7) Cleaning wipes, 8) Wi-Fi login/install, 9) Nearest pharmacy/store, 10) Backup emergency cash.',
          tone: 'checklist',
        },
      },
    ],
  },
  {
    id: 'art-living-away-family',
    slug: 'how-to-adjust-to-living-away-from-your-family',
    title: 'How to Adjust to Living Away From Your Family',
    shortDescription:
      'Gentle routines and emotional strategies to handle homesickness, build local independence, and stay close to family while thriving on your own.',
    category: 'Living Alone',
    coverImageUrl: '/images/articles/living-away-family.jpg',
    coverImageAlt:
      'University student smiling during a laptop video call with family by a sunlit apartment window',
    readTimeMinutes: 6,
    publishedAt: '2026-12-08',
    author: {
      name: 'Bopha Meas',
      role: 'Campus Well-Being Advisor',
      bio: 'Student affairs counselor helping first-year university movers transition smoothly into independent city life.',
    },
    popularityScore: 3420,
    recommendedFor: 'University Student',
    keyTakeaways: [
      'Homesickness usually peaks in weeks two and three—expecting it takes away half its sting.',
      'Anchor your day with simple morning and evening rituals so your new room feels predictable.',
      'Schedule regular, relaxed family check-ins rather than waiting until you feel overwhelmed.',
    ],
    sections: [
      {
        id: 'normalize-the-transition',
        heading: 'Why the Quiet Feels Strange at First',
        paragraphs: [
          'When you grow up in a lively family home, you rarely notice the background hum of relatives talking, meals being prepped, or familiar neighborhood sounds—until you step into an apartment where you control every light switch.',
          'Feeling lonely or unexpectedly tired during your first month does not mean you made the wrong decision. Your brain is simply recalibrating to dozens of tiny daily choices you never had to make before.',
        ],
        bullets: [
          'Give yourself a four-week grace period before judging whether you like your new setup.',
          'Play low-volume music, a podcast, or ambient café audio while cooking or studying.',
          'Bring two or three sensory reminders from home, such as your favorite blanket or spice jar.',
        ],
      },
      {
        id: 'build-anchoring-routines',
        heading: 'Create Simple Daily Anchors',
        paragraphs: [
          'Independence feels freeing when you have a few reliable habits that structure your mornings and evenings. Without family mealtimes, it is easy to skip breakfast or stay up scrolling until 2:00 AM.',
          'Start small: open your curtains as soon as you wake up, make a simple drink, and spend five minutes tidying your desk before leaving. Consistent cues tell your nervous system that this new place is safe and yours.',
        ],
        callout: {
          title: 'The 15-Minute Evening Reset',
          text: 'Every night at 9:30 PM, wash your cup, set out tomorrow’s clothes or bag, and put your phone to charge away from your pillow. Waking up to a calm room transforms how independent living feels.',
          tone: 'tip',
        },
      },
      {
        id: 'stay-connected-intentionally',
        heading: 'Stay Close Without Feeling Guilty',
        paragraphs: [
          'Set a predictable rhythm for calling parents or siblings—like Sunday evening video calls over tea or sharing quick photos of a meal you cooked. When family knows when they will hear from you, everyone feels more connected.',
          'At the same time, invest in local community: study in campus lounges, chat with neighbors on your floor, or join one club so your social life grows roots right where you live.',
        ],
      },
    ],
  },
  {
    id: 'art-student-room-essentials',
    slug: 'essential-items-every-student-needs-in-their-room',
    title: 'Essential Items Every Student Needs in Their Room',
    shortDescription:
      'Skip clutter and impulse buys—here is the smart, compact kit of sleep, study, hygiene, and utility essentials every student room actually needs.',
    category: 'Living Alone',
    coverImageUrl: '/images/articles/student-room-essentials.jpg',
    coverImageAlt:
      'Tidy student bedroom with wooden study desk, lamp, kettle tray, organized shelves, and laundry basket',
    readTimeMinutes: 7,
    publishedAt: '2026-11-28',
    author: {
      name: 'Sophea Chan',
      role: 'Student Housing Mentor',
      avatarUrl: '/images/avatars/sophea-chan.jpg',
      bio: 'Year 3 Computer Science student in Phnom Penh sharing field-tested guides for navigating independent student rentals.',
    },
    popularityScore: 3980,
    keyTakeaways: [
      'Prioritize sleep quality, safe power strips, and basic food prep before buying decor.',
      'Buy multi-purpose items (electric kettle, collapsible hamper, under-bed bins) to save floor space.',
      'Wait two weeks after move-in before purchasing specialty gadgets you might never use.',
    ],
    sections: [
      {
        id: 'sleep-and-study-foundation',
        heading: 'Sleep & Study Foundation',
        paragraphs: [
          'A rented room works double duty as both your bedroom and your workspace. Investing first in supportive bedding and comfortable task lighting pays off in better grades and better moods every single week.',
          'Most rental rooms have harsh overhead ceiling bulbs. Adding a warm LED desk lamp immediately reduces eye strain during late-night assignments and makes the room feel restful.',
        ],
        bullets: [
          'Two sets of breathable cotton bedsheets so one can be washed while one is on the bed',
          'Warm-white LED desk lamp plus a 3-meter surge-protected power strip',
          'Foldable laptop stand or supportive cushion if your rental chair is stiff',
          'Blackout curtain clip or sleep mask if streetlamps shine through thin curtains',
        ],
      },
      {
        id: 'compact-kitchen-and-hydration',
        heading: 'Compact Kitchen & Hydration Setup',
        paragraphs: [
          'Even if your room lacks a full kitchen, a small setup lets you prepare breakfast, tea, and quick snacks without ordering delivery three times a day.',
          'Stick to easy-to-wash essentials that fit on a single tray or small shelf.',
        ],
        bullets: [
          'Electric kettle for boiled water, tea, coffee, and instant oats',
          'One ceramic bowl, one plate, mug, spoon/fork, and a small paring knife',
          'Two airtight food containers for fruit, leftovers, or dry snacks',
          'Dish soap, sponge, and a small drying cloth',
        ],
      },
      {
        id: 'hygiene-and-emergency-kit',
        heading: 'Cleaning, Laundry & Mini Emergency Kit',
        paragraphs: [
          'Small problems feel huge when you do not have a household toolbox yet. Keep a compact shoebox of backup supplies tucked under your sink or inside a closet.',
        ],
        bullets: [
          'Breathable laundry hamper plus 12 sturdy hangers and clothespin rack',
          'Microfiber cloths, broom/dustpan, and multi-surface spray',
          'Compact sewing kit, scissors, tape, and a pocket flashlight for power outages',
          'Thermometer, bandages, antiseptic wipes, and oral rehydration packets',
        ],
        callout: {
          title: 'Wait Before Buying',
          text: 'Hold off on buying blenders, decorative mirrors, or extra storage furniture until week three. You will know your exact measurements and habits by then.',
          tone: 'warning',
        },
      },
    ],
  },
  {
    id: 'art-student-monthly-budget',
    slug: 'how-to-manage-your-monthly-budget-as-a-student',
    title: 'How to Manage Your Monthly Budget as a Student',
    shortDescription:
      'Turn unpredictable monthly spending into a calm 15-minute routine using realistic housing caps, utility buffers, and automated category limits.',
    category: 'Financial Management',
    coverImageUrl: '/images/articles/student-monthly-budget.jpg',
    coverImageAlt:
      'Student tracking monthly budget in a notebook beside a laptop spreadsheet and calculator',
    readTimeMinutes: 7,
    publishedAt: '2026-12-10',
    author: {
      name: 'Vannak Kim',
      role: 'Personal Finance Educator',
      bio: 'Financial literacy writer helping students and early-career renters master USD cash flow, rent ratios, and emergency savings.',
    },
    popularityScore: 4310,
    isRecommended: true,
    recommendedFor: 'University Student',
    keyTakeaways: [
      'Separate fixed living costs (rent, Wi-Fi, phone) from flexible weekly spending on day one.',
      'Give yourself a weekly cash or e-wallet allowance for food and coffee so mid-month surprises vanish.',
      'Build a $150–$300 mini emergency buffer before upgrading lifestyle extras.',
    ],
    sections: [
      {
        id: 'know-your-fixed-baseline',
        heading: 'Step 1: Lock In Your Fixed Monthly Baseline',
        paragraphs: [
          'Every strong student budget starts by subtracting non-negotiable fixed costs the moment your allowance, scholarship, or part-time paycheck arrives. That includes rent, internet, phone data, and any campus commute pass.',
          'Once fixed obligations are separated—ideally in a separate bank sub-account or savings pocket—whatever remains is your true disposable monthly pool for food, utilities, and personal life.',
        ],
        bullets: [
          'Rent & building fees (aim to keep housing + utilities under 35–40% of total monthly income)',
          'Mobile data & home Wi-Fi bills',
          'Recurring study subscriptions or transport passes',
          'Monthly utility reserve ($20–$40 buffer for electricity and water)',
        ],
      },
      {
        id: 'weekly-envelope-method',
        heading: 'Step 2: Use Weekly Allowances Instead of Monthly Guesses',
        paragraphs: [
          'Having $240 for food and daily expenses on the 1st of the month feels abundant—until day 20 arrives and only $25 is left. Dividing your flexible budget by four weeks prevents early-month overspending.',
          'Transfer only one week’s flexible spending into your main payment wallet every Monday morning. If you spend slightly less this week, roll the leftover $8 into your emergency buffer or weekend treat.',
        ],
        callout: {
          title: 'The 60 / 25 / 15 Student Split',
          text: 'When income is tight, try 60% Essentials (rent, utilities, groceries, transport), 25% Flex & Study (coffee, outings, textbooks, clothing), and 15% Buffer & Savings until you have one full month of rent saved.',
          tone: 'tip',
        },
      },
      {
        id: 'track-the-quiet-leaks',
        heading: 'Step 3: Audit Your Three Quiet Budget Leaks',
        paragraphs: [
          'Most student budgets do not break because of one big purchase—they leak slowly through daily delivery fees, impulse convenience snacks, and forgetting how much air-conditioning adds to electricity bills.',
          'Review just the last 14 days of transactions on Sunday evening. Pick one leak to trim next week rather than trying to cut everything at once.',
        ],
        bullets: [
          'Delivery fees & iced drinks: making coffee twice a week at home saves $15–$25/month.',
          'Overnight AC temperature: setting AC to 25°C with a timer cuts electricity bills noticeably.',
          'Shared textbook & software plans: split study tools or borrow library copies before buying.',
        ],
      },
    ],
  },
  {
    id: 'art-save-money-renting',
    slug: 'how-to-save-money-while-renting',
    title: 'How to Save Money While Renting',
    shortDescription:
      'Smart strategies for trimming rent, electricity bills, food waste, and commuter costs without feeling deprived in your apartment.',
    category: 'Financial Management',
    coverImageUrl: '/images/articles/save-money-renting.jpg',
    coverImageAlt:
      'Young professional packing homemade meal-prep containers and iced coffee in a bright apartment kitchen',
    readTimeMinutes: 6,
    publishedAt: '2026-12-03',
    author: {
      name: 'Dara Sok',
      role: 'Product Designer & Renter',
      avatarUrl: '/images/avatars/dara-sok.jpg',
      bio: 'Young professional living in Phnom Penh who writes practical playbooks on apartment living, shared leases, and smart spending.',
    },
    popularityScore: 3690,
    recommendedFor: 'Young Professional',
    keyTakeaways: [
      'A slightly smaller room in a walkable neighborhood often costs less overall than cheap rent far away.',
      'Checking state electricity rates (EDC) vs. marked-up building rates can save $15–$35/month.',
      'Batch-prepping lunches and sharing bulk staples with roommates cuts monthly food bills up to 30%.',
    ],
    sections: [
      {
        id: 'look-at-total-living-cost',
        heading: 'Compare Total Living Cost, Not Just Sticker Rent',
        paragraphs: [
          'A $120 room 35 minutes from your university or office can easily end up costing more than a $155 room within walking or short ride distance once you add daily tuk-tuk fares, extra takeout from arriving home late, and lost study hours.',
          'Before signing a lease, write down Rent + Estimated Electricity + Water + Commute + Laundry for your top three apartment options side by side.',
        ],
        bullets: [
          'Ask whether electricity is billed at state utility rates or a higher landlord flat rate.',
          'Check if moto parking, trash collection, and building Wi-Fi are included or billed extra.',
          'Consider a 2BR shared apartment with a vetted roommate to cut per-person utility and kitchen costs.',
        ],
      },
      {
        id: 'slash-utility-bills',
        heading: 'Lower Monthly Utility Bills Without Losing Comfort',
        paragraphs: [
          'Air conditioning and electric water heaters usually account for over 70% of a studio apartment’s electricity bill. Small adjustments add up fast across a 12-month lease.',
          'Clean the mesh dust filters inside your AC unit once a month—it takes five minutes in the shower and helps the room cool faster using less power.',
        ],
        bullets: [
          'Set AC to 25°C–26°C paired with a standing fan instead of running AC at 19°C all night.',
          'Use the 2-hour sleep timer so the room stays cool until morning without continuous compressor use.',
          'Unplug rice cookers, kettles, and gaming monitors when leaving for the day.',
        ],
      },
      {
        id: 'smart-food-and-bulk-habits',
        heading: 'Cook Smart & Share Staples',
        paragraphs: [
          'You do not need to cook gourmet meals from scratch every evening to save money. Preparing two versatile basics on Sunday—like a pot of steamed rice and marinated chicken or tofu—lets you assemble quick dinners in 10 minutes.',
          'If you live with roommates, split big bags of rice, cooking oil, laundry detergent, and tissue packs so nobody overpays for tiny single-use packets.',
        ],
        callout: {
          title: 'Negotiation Tip at Renewal',
          text: 'If you always pay rent on time and keep your unit spotless, politely ask your landlord for a small discount or free AC servicing when renewing for another 6 or 12 months.',
          tone: 'tip',
        },
      },
    ],
  },
  {
    id: 'art-rental-deposits-expenses',
    slug: 'understanding-rental-deposits-and-monthly-expenses',
    title: 'Understanding Rental Deposits and Monthly Expenses',
    shortDescription:
      'Learn how security deposits, advance rent, utility markups, and move-out deductions work so you never lose money to hidden lease surprises.',
    category: 'Financial Management',
    coverImageUrl: '/images/articles/rental-deposits-expenses.jpg',
    coverImageAlt:
      'Young renter reviewing a printed lease agreement with keys, utility bill folder, and pen on a wooden table',
    readTimeMinutes: 8,
    publishedAt: '2026-11-20',
    author: {
      name: 'Vannak Kim',
      role: 'Personal Finance Educator',
      bio: 'Financial literacy writer helping students and early-career renters master USD cash flow, rent ratios, and emergency savings.',
    },
    popularityScore: 4120,
    keyTakeaways: [
      'Understand the difference between a refundable security deposit and advance last-month rent.',
      'Always get a written, signed receipt showing the exact USD deposit amount and refund conditions.',
      'Calculate true move-in cash needed (deposit + first month + setup) before committing.',
    ],
    sections: [
      {
        id: 'what-deposits-cover',
        heading: 'Security Deposit vs. Advance Rent: Know the Difference',
        paragraphs: [
          'First-time renters are often surprised when a $180 room requires $360 or more upfront. Usually, landlords ask for one month’s rent in advance plus one month’s refundable security deposit.',
          'Your security deposit is NOT meant to cover normal wear and tear like faint floor scuffs or faded paint—it covers unpaid bills, broken furniture, or ending the lease early without agreed notice.',
        ],
        bullets: [
          'Standard rental structure: 1 month deposit + 1st month rent (sometimes 2 months deposit for newer condos).',
          'Never hand over cash without a written receipt stating the amount, unit number, and date.',
          'Verify the exact timeline for deposit return after move-out (typically 7–14 days after final utility meter check).',
        ],
      },
      {
        id: 'monthly-expense-breakdown',
        heading: 'Hidden Monthly Expenses to Confirm Before Signing',
        paragraphs: [
          'Two apartments listed at the exact same $175/month rent can differ by $45 per month once extra building charges are added. Always ask for a full breakdown in writing before paying a holding fee.',
        ],
        bullets: [
          'Electricity rate per kWh (state EDC rate vs. private building rate)',
          'Water billing (per cubic meter vs. fixed monthly fee per person)',
          'Trash collection, hallway cleaning, and 24-hour security/parking fees',
          'Mandatory AC servicing fees every 6 months if specified in the contract',
        ],
        callout: {
          title: 'Early Exit Clause Warning',
          text: 'Check what happens if a semester ends early or your job relocates. Many contracts forfeit the deposit if you leave before the minimum 6-month term without finding a replacement tenant.',
          tone: 'warning',
        },
      },
      {
        id: 'protecting-your-refund',
        heading: 'How to Guarantee a Smooth Deposit Refund',
        paragraphs: [
          'Give written notice according to your contract window—usually 30 days in advance. Schedule your final walk-through a day or two before leaving so you have time to wipe surfaces, replace burnt-out bulbs, and settle final meter readings.',
          'Compare your move-out condition side by side with the timestamped move-in photos you took on Day 1.',
        ],
      },
    ],
  },
];
