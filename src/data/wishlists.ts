export interface StoreOption {
  id: string;
  name: string;
  speedLabel: string;
  description: string;
  ctaLabel: string;
  url: string;
  drawReason: string;
  featured?: boolean;
}

export interface Hotspot {
  id: number;
  xPercent: number;
  yPercent: number;
  title: string;
  detail: string;
}

export interface WishlistSpec {
  label: string;
  value: string;
}

export interface RecipientWishlist {
  id: 'aditya' | 'yashaswini' | 'naveen' | 'kavita';
  name: string;
  shortName: string;
  wishlistTag: string;
  headline: string;
  briefingNote: string;
  itemTitle: string;
  itemSubtitle: string;
  imageSrc: string;
  imageAlt: string;
  imageBackdropClass: string;
  envelopeSubtitle: string;
  envelopeBadge: string;
  hotspots: Hotspot[];
  specs: WishlistSpec[];
  stores: StoreOption[];
  primaryStoreLabel: string;
  primaryStoreUrl: string;
  copyTerm: string;
  jaNoteTemplate: (alias: string) => string;
  neinMessage: string;
}

export const RECIPIENT_WISHLISTS: RecipientWishlist[] = [
  {
    id: 'aditya',
    name: 'Aditya',
    shortName: 'Aditya',
    wishlistTag: 'Wishlist #01 · Party Board Game',
    headline: 'Your Secret Santa Mission: Upgrade Game Night.',
    briefingNote:
      "Hey Santa — it's Aditya. If you drew my name and want a guaranteed hit for the whole crew, check out the exact board game on my wishlist below, complete with direct links to Zepto, Flipkart, FirstCry, and Amazon.",
    itemTitle: 'Secret Hitler Strategy Party Board Game',
    itemSubtitle: '4–10 Players · Bluffing & Hidden Roles Edition',
    imageSrc: '/assets/aistudio/Secret_Hitler_Game_Night_Sketch_1ca5f924.png',
    imageAlt:
      'Hand-drawn sketch of the Secret Hitler board game box, President and Chancellor placards, Policy, Ja, and Nein cards, and role envelopes on a wooden table',
    imageBackdropClass: 'bg-[#F2ECE1]',
    envelopeSubtitle: 'Includes sketch preview and instant Zepto, Flipkart, FirstCry & Amazon links',
    envelopeBadge: '4–10 Players · Party Board Game',
    hotspots: [
      {
        id: 1,
        xPercent: 28,
        yPercent: 32,
        title: 'Secret Hitler Base Box',
        detail: 'The iconic red party game box for 4 to 10 players — fast bluffing, hidden roles, and pure table drama.'
      },
      {
        id: 2,
        xPercent: 48,
        yPercent: 59,
        title: 'President & Chancellor Placards',
        detail: 'Tabletop wooden-style nameplates passed around every round to form a temporary government.'
      },
      {
        id: 3,
        xPercent: 35,
        yPercent: 80,
        title: 'Ja! / Nein & Policy Deck',
        detail: 'Secret ballot voting cards and kraft role envelopes included inside the standard edition.'
      }
    ],
    specs: [
      { label: 'Ideal Group Size', value: '4–10 Players' },
      { label: 'Round Duration', value: '45 Minutes' },
      { label: 'Preferred Edition', value: 'Board & Cards' },
      { label: 'Fastest Dispatch', value: '10 Mins (Zepto)' }
    ],
    primaryStoreLabel: 'Zepto',
    primaryStoreUrl:
      'https://www.zepto.com/pn/awestuffs-secret-hitler-strategy-party-board-game-fast-paced-family-game-4-to-10-players/pvid/7080aca8-863e-4fde-8abc-fd91cc3c4682?srsltid=AYCX9vKQL0wO2qulQShSP2U57B7KnIYe6NBYKl1kJ2Zlryh9HLT2757feqc',
    copyTerm: 'Secret Hitler board game',
    stores: [
      {
        id: 'zepto',
        name: 'Zepto',
        speedLabel: '10-Min Express',
        description: 'Direct product link for Awestuffs Secret Hitler (4–10 players). Fastest doorstep delivery.',
        ctaLabel: 'Open on Zepto',
        url: 'https://www.zepto.com/pn/awestuffs-secret-hitler-strategy-party-board-game-fast-paced-family-game-4-to-10-players/pvid/7080aca8-863e-4fde-8abc-fd91cc3c4682?srsltid=AYCX9vKQL0wO2qulQShSP2U57B7KnIYe6NBYKl1kJ2Zlryh9HLT2757feqc',
        drawReason: 'Policy Card Drawn: Zepto! Direct product link with 10-minute stealth delivery.',
        featured: true
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        speedLabel: 'Direct Listing',
        description: 'Direct link to NVF Toys Secret Hitler Card Game & Board Accessories with Flipkart Assured shipping.',
        ctaLabel: 'Open on Flipkart',
        url: 'https://www.flipkart.com/nvf-toys-secret-hitler-card-game-board-accessories/p/itme107dd3110554?pid=BDGH8KEWXHEZR2P8&lid=LSTBDGH8KEWXHEZR2P8OH98UZ&marketplace=FLIPKART&cmpid=content_board-game_8965229628_gmc',
        drawReason: 'Policy Card Drawn: Flipkart! Direct product listing ready for fast dispatch.'
      },
      {
        id: 'firstcry',
        name: 'FirstCry',
        speedLabel: 'Direct Listing',
        description: 'Direct product page for Kids Mandi Secret Hitler Strategy Party Board Game (Multicolor).',
        ctaLabel: 'Open on FirstCry',
        url: 'https://www.firstcry.com/kids-mandi/kids-mandi-secret-hitler-strategy-party-board-game-multicolor/21303753/product-detail?ref=GoogleShopping_5_103&srsltid=AYCX9vJ24h0a0Vx9dz02ovOnBXlqouaFWBPB99FOLj3NaB5m_2qhgAmgq8Q',
        drawReason: 'Policy Card Drawn: FirstCry! Direct multicolor strategy edition listing.'
      },
      {
        id: 'amazon',
        name: 'Amazon India',
        speedLabel: 'Prime Backup',
        description: 'Search results fallback if any direct listing goes out of stock in your delivery pincode.',
        ctaLabel: 'Open on Amazon',
        url: 'https://www.amazon.in/s?k=Secret+Hitler+board+game',
        drawReason: 'Policy Card Drawn: Amazon! Easy Prime delivery and built-in gift wrapping.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Aditya! Motion passed with a unanimous JA! Hope you're ready for Secret Hitler game night. — ${alias}`,
    neinMessage:
      "A veto won't stop game night. Flip that ballot to ja! or jump straight to Zepto for 10-minute delivery."
  },
  {
    id: 'yashaswini',
    name: 'S Yashaswini',
    shortName: 'Yashaswini',
    wishlistTag: 'Wishlist #02 · Clean Fragrance',
    headline: 'Your Secret Santa Mission: Gift Her Signature Scent.',
    briefingNote:
      'Drew S Yashaswini for Secret Santa? She has her eye on the Secret Alchemist Rose Oud Clean Perfume EDP (100ml) — a crisp blend of pink pepper, Turkish rose, and warm oud.',
    itemTitle: 'Secret Alchemist — Rose Oud Clean Perfume EDP',
    itemSubtitle: '100ml Bottle · Pink Pepper, Turkish Rose & Oud',
    imageSrc: '/assets/aistudio/alchemy_PDP-04_1_a8e94893.webp',
    imageAlt:
      'Secret Alchemist Rose Oud Clean Perfume 100ml glass bottle surrounded by fresh crimson roses',
    imageBackdropClass: 'bg-white',
    envelopeSubtitle: 'Includes bottle preview, fragrance notes, and direct Secret Alchemist buy link',
    envelopeBadge: '100ml EDP · Clean Perfumery',
    hotspots: [
      {
        id: 1,
        xPercent: 50,
        yPercent: 60,
        title: 'Rose Oud Clean Perfume (100ml)',
        detail: 'Full-size 100ml Eau de Parfum in Secret Alchemist’s signature glass bottle with matte black cap.'
      },
      {
        id: 2,
        xPercent: 64,
        yPercent: 24,
        title: 'Top & Heart Notes',
        detail: 'Opens with sparkling Pink Pepper and blooms into rich, velvety Turkish Rose.'
      },
      {
        id: 3,
        xPercent: 70,
        yPercent: 79,
        title: 'Warm Oud Base',
        detail: 'Clean-formulated woody Oud dry-down designed for long-lasting evening and festive wear.'
      }
    ],
    specs: [
      { label: 'Fragrance House', value: 'Secret Alchemist' },
      { label: 'Concentration', value: 'Eau de Parfum' },
      { label: 'Bottle Volume', value: '100 ml' },
      { label: 'Key Notes', value: 'Rose & Oud' }
    ],
    primaryStoreLabel: 'Secret Alchemist',
    primaryStoreUrl:
      'https://secretalchemist.com/products/rose-oud-clean-perfume-edp?variant=48134624542897&country=IN&currency=INR&utm_medium=product_sync&utm_source=google&utm_content=sag_organic&utm_campaign=sag_organic&gad_source=1&gad_campaignid=23958868026&gbraid=0AAAABAbmD507ZnPdWlaBeFIayDpwPqgBM&gclid=Cj0KCQiAw8TYBhCLARIsAORGCx6gGiFS2m8copURkzwnQblc4r2AkbQXBrPykzf_QYtw2xooz1HR5xoaAjDBEALw_wcB',
    copyTerm: 'Secret Alchemist Rose Oud Clean Perfume EDP 100ml',
    stores: [
      {
        id: 'secret-alchemist',
        name: 'Secret Alchemist',
        speedLabel: 'Official Store',
        description: 'Direct product link to the exact 100ml Rose Oud Clean Perfume EDP variant Yashaswini picked.',
        ctaLabel: 'Buy on Secret Alchemist',
        url: 'https://secretalchemist.com/products/rose-oud-clean-perfume-edp?variant=48134624542897&country=IN&currency=INR&utm_medium=product_sync&utm_source=google&utm_content=sag_organic&utm_campaign=sag_organic&gad_source=1&gad_campaignid=23958868026&gbraid=0AAAABAbmD507ZnPdWlaBeFIayDpwPqgBM&gclid=Cj0KCQiAw8TYBhCLARIsAORGCx6gGiFS2m8copURkzwnQblc4r2AkbQXBrPykzf_QYtw2xooz1HR5xoaAjDBEALw_wcB',
        drawReason: 'Policy Card Drawn: Secret Alchemist Official Store! Exact 100ml Rose Oud variant ready to order.',
        featured: true
      },
      {
        id: 'amazon-rose',
        name: 'Amazon India',
        speedLabel: 'Prime Search',
        description: 'Quick Amazon search for Secret Alchemist Rose Oud EDP if you prefer Prime shipping.',
        ctaLabel: 'Search on Amazon',
        url: 'https://www.amazon.in/s?k=Secret+Alchemist+Rose+Oud+perfume',
        drawReason: 'Policy Card Drawn: Amazon India! Check Prime delivery times in your city.'
      },
      {
        id: 'nykaa-rose',
        name: 'Nykaa',
        speedLabel: 'Beauty Store',
        description: 'Check Nykaa for fragrance gift-wrapping and express metro beauty dispatch.',
        ctaLabel: 'Search on Nykaa',
        url: 'https://www.nykaa.com/search/result/?q=Secret+Alchemist+Rose+Oud',
        drawReason: 'Policy Card Drawn: Nykaa! Great option for festive gift packaging.'
      },
      {
        id: 'zepto-rose',
        name: 'Zepto',
        speedLabel: 'Quick Check',
        description: 'Check instant local availability for Secret Alchemist perfumes near you.',
        ctaLabel: 'Search on Zepto',
        url: 'https://www.zepto.com/search?query=Secret+Alchemist+Rose+Oud',
        drawReason: 'Policy Card Drawn: Zepto! Worth checking for instant local delivery.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Dear S Yashaswini, Secret Santa checked the notes and picked Secret Alchemist Rose Oud just for you! — ${alias}`,
    neinMessage:
      "Don't bluff on fragrance night — switch to ja! or click straight through to Secret Alchemist for the exact 100ml bottle."
  },
  {
    id: 'naveen',
    name: 'Naveen Kulkarni',
    shortName: 'Naveen',
    wishlistTag: 'Wishlist #03 · The Classic Trio',
    headline: 'Your Secret Santa Mission: Stock the After-Party.',
    briefingNote:
      "Drew Naveen Kulkarni? No guesswork needed — his wishlist is loud and clear: a bottle of Johnnie Walker Black Label whiskey, a sutta pack, and crispy chakhna for the table.",
    itemTitle: 'Black Label Whiskey, Sutta Pack & Chakhna',
    itemSubtitle: 'Johnnie Walker 12-Year Scotch · Cigarettes · Masala Peanuts & Chips',
    imageSrc: '/assets/aistudio/348fdc60-4308-474d-b049-99d7ac4298c4_de3c246c.png',
    imageAlt:
      "Santa's wishlist card beside a Johnnie Walker Black Label whiskey bottle, glass on ice, cigarette pack, and bowls of masala peanuts and potato chips",
    imageBackdropClass: 'bg-[#21150E]',
    envelopeSubtitle: 'Includes the full trio preview plus quick links for chakhna, mixers, and bottle lookup',
    envelopeBadge: '21+ Party Trio · Whiskey, Sutta & Chakhna',
    hotspots: [
      {
        id: 1,
        xPercent: 20,
        yPercent: 34,
        title: 'Johnnie Walker Black Label',
        detail: '12-Year Blended Scotch Whisky — smooth smoky finish, best served on the rocks.'
      },
      {
        id: 2,
        xPercent: 57,
        yPercent: 86,
        title: 'Sutta Pack',
        detail: 'Classic red pack right on the checklist — grab from your nearest local pan/convenience counter or quick-commerce.'
      },
      {
        id: 3,
        xPercent: 67,
        yPercent: 64,
        title: 'Chakhna Bowls',
        detail: 'Spiced masala peanuts and salted potato chips — order in 10 minutes via Zepto or Blinkit.'
      }
    ],
    specs: [
      { label: 'Main Pour', value: 'Black Label 12Y' },
      { label: 'Smoke Sidekick', value: 'Sutta Pack' },
      { label: 'Table Crunch', value: 'Peanuts & Chips' },
      { label: 'Snack Dispatch', value: '10 Mins (Zepto)' }
    ],
    primaryStoreLabel: 'Zepto (Chakhna)',
    primaryStoreUrl: 'https://www.zepto.com/search?query=masala+peanuts+chips+chakhna',
    copyTerm: 'Johnnie Walker Black Label whiskey sutta pack masala peanuts chips',
    stores: [
      {
        id: 'zepto-chakhna',
        name: 'Zepto',
        speedLabel: '10-Min Chakhna',
        description: 'Instant 10-minute delivery for masala peanuts, chips, ice cubes, and soda mixers.',
        ctaLabel: 'Order Chakhna on Zepto',
        url: 'https://www.zepto.com/search?query=masala+peanuts+chips+chakhna',
        drawReason: 'Policy Card Drawn: Zepto! Lock down the chakhna, chips, and ice in 10 minutes.',
        featured: true
      },
      {
        id: 'living-liquidz',
        name: 'Living Liquidz',
        speedLabel: '21+ Bottle Lookup',
        description: 'Check Johnnie Walker Black Label pricing and city availability (select cities / local store pickup).',
        ctaLabel: 'Check Black Label',
        url: 'https://livingliquidz.com/search?q=Johnnie+Walker+Black+Label',
        drawReason: 'Policy Card Drawn: Living Liquidz! Check Black Label stock and local bottle rates.'
      },
      {
        id: 'blinkit-trio',
        name: 'Blinkit',
        speedLabel: '10-Min Snacks',
        description: 'Quick backup for roasted chakhna, disposables, ginger ale, and late-night party essentials.',
        ctaLabel: 'Open on Blinkit',
        url: 'https://blinkit.com/s/?q=masala+peanuts+chips',
        drawReason: 'Policy Card Drawn: Blinkit! Rapid snack & ice backup for the table.'
      },
      {
        id: 'amazon-barware',
        name: 'Amazon India',
        speedLabel: 'Snacks & Glasses',
        description: 'Bulk chakhna combos or crystal whiskey glasses if you want to add a keepsake with the bottle.',
        ctaLabel: 'Open on Amazon',
        url: 'https://www.amazon.in/s?k=Johnnie+Walker+whiskey+glass+masala+peanuts',
        drawReason: 'Policy Card Drawn: Amazon India! Pair crisp barware with party snacks.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Cheers Naveen! Secret Santa checked all three boxes — Black Label, sutta, and chakhna incoming. — ${alias}`,
    neinMessage:
      "You wouldn't veto Black Label and chakhna on a Friday night! Switch to ja! or grab the snacks on Zepto."
  },
  {
    id: 'kavita',
    name: 'Kavita',
    shortName: 'Kavita',
    wishlistTag: 'Wishlist #04 · Aesthetic Sipper',
    headline: 'Your Secret Santa Mission: Upgrade Her Daily Hydration.',
    briefingNote:
      'Drew Kavita for Secret Santa? She is looking for an aesthetic insulated sipper tumbler with a handle and reusable straw — matte pastel tones, minimal desk vibes, and easy to carry everywhere.',
    itemTitle: 'Aesthetic Insulated Sipper Tumbler',
    itemSubtitle: 'Matte Pastel Finish · Handle & Reusable Straw · Double-Wall Steel',
    imageSrc: '/src/assets/images/kavita_aesthetic_sipper_1796290137715.jpg',
    imageAlt:
      'Matte pastel sage and cream insulated stainless steel sipper tumbler with handle and matching reusable straw on a warm sunlit tabletop',
    imageBackdropClass: 'bg-[#EFEAE0]',
    envelopeSubtitle: 'Includes aesthetic sipper preview and instant Zepto, Amazon, Flipkart & Blinkit links',
    envelopeBadge: 'Insulated Tumbler · Handle & Straw',
    hotspots: [
      {
        id: 1,
        xPercent: 48,
        yPercent: 21,
        title: 'Reusable Straw & Cream Lid',
        detail: 'Spill-resistant press-on lid paired with a matching curved reusable straw for effortless desk sipping.'
      },
      {
        id: 2,
        xPercent: 50,
        yPercent: 54,
        title: 'Matte Pastel Insulated Body',
        detail: 'Double-wall stainless steel body in soft sage or pastel matte finish that keeps iced coffee and water cold for hours.'
      },
      {
        id: 3,
        xPercent: 65,
        yPercent: 51,
        title: 'Ergonomic Side Handle',
        detail: 'Color-matched grab handle designed for daily commutes, workouts, and aesthetic desk setups.'
      }
    ],
    specs: [
      { label: 'Style Vibe', value: 'Matte Aesthetic' },
      { label: 'Insulation', value: 'Double-Wall Steel' },
      { label: 'Includes', value: 'Lid & Straw' },
      { label: 'Fastest Dispatch', value: '10 Mins (Zepto)' }
    ],
    primaryStoreLabel: 'Zepto',
    primaryStoreUrl: 'https://www.zepto.com/search?query=aesthetic+insulated+sipper+tumbler+straw',
    copyTerm: 'aesthetic insulated sipper tumbler with straw and handle',
    stores: [
      {
        id: 'zepto-sipper',
        name: 'Zepto',
        speedLabel: '10-Min Express',
        description: 'Instant local delivery for pastel insulated tumblers, sipper bottles, and aesthetic travel mugs.',
        ctaLabel: 'Open on Zepto',
        url: 'https://www.zepto.com/search?query=aesthetic+insulated+sipper+tumbler+straw',
        drawReason: 'Policy Card Drawn: Zepto! Grab a pastel insulated sipper with 10-minute doorstep delivery.',
        featured: true
      },
      {
        id: 'amazon-sipper',
        name: 'Amazon India',
        speedLabel: 'Largest Variety',
        description: 'Wide range of pastel matte Stanley-style tumblers and aesthetic glass/steel sippers with gift wrap.',
        ctaLabel: 'Open on Amazon',
        url: 'https://www.amazon.in/s?k=aesthetic+insulated+sipper+tumbler+with+straw',
        drawReason: 'Policy Card Drawn: Amazon India! Pick from dozens of pastel sage, blush, and cream sippers.'
      },
      {
        id: 'flipkart-sipper',
        name: 'Flipkart',
        speedLabel: 'Assured Delivery',
        description: 'Compare budget-friendly aesthetic sippers with handles and stainless steel straws.',
        ctaLabel: 'Open on Flipkart',
        url: 'https://www.flipkart.com/search?q=aesthetic+insulated+sipper+tumbler+with+straw',
        drawReason: 'Policy Card Drawn: Flipkart! Fast metro dispatch on trendy insulated tumblers.'
      },
      {
        id: 'blinkit-sipper',
        name: 'Blinkit',
        speedLabel: '10-Min Backup',
        description: 'Check instant nearby stock for sipper mugs and insulated bottles if Zepto is out.',
        ctaLabel: 'Open on Blinkit',
        url: 'https://blinkit.com/s/?q=insulated+sipper+tumbler',
        drawReason: 'Policy Card Drawn: Blinkit! Rapid 10-minute backup for aesthetic hydration.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Kavita! Secret Santa got you an aesthetic sipper to keep every iced coffee and workday extra fresh. — ${alias}`,
    neinMessage:
      "Don't leave Kavita dehydrated — flip your vote to ja! or check Zepto and Amazon for pastel sippers."
  }
];
