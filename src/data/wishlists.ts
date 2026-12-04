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

export interface FunnyGiftIdea {
  title: string;
  roast: string;
  storeName: string;
  url: string;
}

export interface SubWish {
  id: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  hotspots: Hotspot[];
  url: string;
  storeName: string;
}

export interface RecipientWishlist {
  id: string;
  name: string;
  shortName: string;
  isUndecided?: boolean;
  teaseRoast?: string;
  funnyIdeas?: FunnyGiftIdea[];
  subWishes?: SubWish[];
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
  },
  {
    id: 'prasanna',
    name: 'Prasanna',
    shortName: 'Prasanna',
    wishlistTag: 'Wishlist #05 · Scalp Massager or Retro Phone',
    headline: 'Your Secret Santa Mission: Scalp Relaxation or Retro Tech.',
    briefingNote:
      'Drew Prasanna for Secret Santa? He has two awesome options on his wishlist: the Frizty Head Massager for Scalp or the Moto Razor Retro phone. Click below to switch between his wishes!',
    itemTitle: 'Frizty Head Massager for Scalp or Moto Razor Retro',
    itemSubtitle: 'Choose between 96-Node Scalp Massager & Vintage Flip Phone',
    imageSrc: '/assets/aistudio/image_dbaf32e8.png',
    imageAlt: 'Frizty Head Massager for Scalp in purple finish with silicon massaging nodes',
    imageBackdropClass: 'bg-[#F2ECE1]',
    envelopeSubtitle: 'Includes 2 choice options with interactive preview and direct buy links',
    envelopeBadge: '2 Wish Options · Switch Below',
    subWishes: [
      {
        id: 'frizty',
        title: 'Frizty Head Massager for Scalp',
        subtitle: '96 Silicon Detachable Nodes · Soothing Scalp Therapy',
        imageSrc: '/assets/aistudio/image_dbaf32e8.png',
        imageAlt: 'Frizty Head Massager for Scalp in purple finish',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 42,
            title: 'Frizty Purple Dome Body',
            detail: 'Ergonomic matte purple finish with silver accent ring and easy control button.'
          },
          {
            id: 2,
            xPercent: 50,
            yPercent: 78,
            title: '96 Silicon Massaging Nodes',
            detail: 'Soft detachable silicone nodes engineered for deep tension release and scalp relaxation.'
          }
        ],
        url: 'https://www.amazon.in/Frizty-Warranty-Massager-96Silicon-Detachable/dp/B0DCGFBLBN?th=1',
        storeName: 'Amazon India'
      },
      {
        id: 'moto',
        title: 'Moto Razor Retro Flip Phone',
        subtitle: 'Classic Nostalgia Design · Vintage Silver Finish',
        imageSrc: '/src/assets/images/moto_razor_retro_1796376410231.jpg',
        imageAlt: 'Moto Razor Retro flip phone in vintage silver finish',
        hotspots: [
          {
            id: 1,
            xPercent: 68,
            yPercent: 34,
            title: 'Main Flip Screen',
            detail: 'Classic color display for retro mobile lovers and nostalgia seekers.'
          },
          {
            id: 2,
            xPercent: 32,
            yPercent: 65,
            title: 'Slim Clamshell Body',
            detail: 'Iconic slim metal folding form factor that defined an era of mobile tech.'
          }
        ],
        url: 'https://www.amazon.in/s?k=Moto+Razor+retro+phone',
        storeName: 'Amazon India'
      }
    ],
    hotspots: [
      {
        id: 1,
        xPercent: 50,
        yPercent: 42,
        title: 'Frizty Purple Body',
        detail: 'Ergonomic matte purple dome housing with silver accent ring and intuitive controls.'
      },
      {
        id: 2,
        xPercent: 50,
        yPercent: 78,
        title: '96 Silicon Massaging Nodes',
        detail: 'Rotating silicone massage heads designed for deep scalp relaxation and tension relief.'
      }
    ],
    specs: [
      { label: 'Option 1', value: 'Frizty Head Massager' },
      { label: 'Option 2', value: 'Moto Razor Retro' },
      { label: 'Preferred Store', value: 'Amazon India' },
      { label: 'Fastest Dispatch', value: 'Prime Delivery' }
    ],
    primaryStoreLabel: 'Amazon',
    primaryStoreUrl: 'https://www.amazon.in/Frizty-Warranty-Massager-96Silicon-Detachable/dp/B0DCGFBLBN?th=1',
    copyTerm: 'Frizty Head Massager For Scalp Moto Razor Retro',
    stores: [
      {
        id: 'prasanna-amazon',
        name: 'Amazon India',
        speedLabel: 'Prime 1–2 Days',
        description: 'Direct Amazon link for the Frizty Head Massager with 96 silicon detachable nodes.',
        ctaLabel: 'Buy on Amazon',
        url: 'https://www.amazon.in/Frizty-Warranty-Massager-96Silicon-Detachable/dp/B0DCGFBLBN?th=1',
        drawReason: 'Policy Card Drawn: Amazon India! Direct product link for Prasanna’s head massager.',
        featured: true
      },
      {
        id: 'prasanna-zepto',
        name: 'Zepto',
        speedLabel: 'Quick Check',
        description: 'Check instant delivery options for personal care and grooming items.',
        ctaLabel: 'Search on Zepto',
        url: 'https://www.zepto.com/search?query=head+massager',
        drawReason: 'Policy Card Drawn: Zepto! Check local delivery for personal care items.'
      },
      {
        id: 'prasanna-flipkart',
        name: 'Flipkart',
        speedLabel: 'Assured Delivery',
        description: 'Compare Moto Razor Retro and scalp massager pricing on Flipkart.',
        ctaLabel: 'Search on Flipkart',
        url: 'https://www.flipkart.com/search?q=Moto+Razor+retro+phone+head+massager',
        drawReason: 'Policy Card Drawn: Flipkart! Fast metro dispatch.'
      },
      {
        id: 'prasanna-blinkit',
        name: 'Blinkit',
        speedLabel: '10-Min Backup',
        description: 'Emergency personal care and grooming backup.',
        ctaLabel: 'Open on Blinkit',
        url: 'https://blinkit.com/s/?q=massager',
        drawReason: 'Policy Card Drawn: Blinkit! Rapid personal care backup.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Prasanna! Secret Santa got your back with the Frizty Head Massager / Moto Razor Retro. Enjoy! — ${alias}`,
    neinMessage: "You wouldn't veto a scalp massager or a retro Moto phone! Switch to ja! or click Amazon."
  },
  {
    id: 'sangeetha',
    name: 'Sangeetha',
    shortName: 'Sangeetha',
    wishlistTag: 'Wishlist #06 · Bath & Body Works Gift Set',
    headline: 'Your Secret Santa Mission: Japanese Cherry Blossom Fragrance.',
    briefingNote:
      'Drew Sangeetha for Secret Santa? She wants the Bath & Body Works Women Set of 3 Body Gift Set (Japanese Cherry Blossom featuring Daily Nourishing Body Lotion, Fine Fragrance Mist, and Body Wash). Check out the Myntra link below!',
    itemTitle: 'Bath & Body Works Japanese Cherry Blossom Set of 3',
    itemSubtitle: 'Body Lotion (236ml) · Fine Fragrance Mist (236ml) · Body Wash (295ml)',
    imageSrc: '/assets/aistudio/image_de1d3f36.png',
    imageAlt: 'Bath & Body Works Japanese Cherry Blossom set of 3 body gift set',
    imageBackdropClass: 'bg-[#FAF7F2]',
    envelopeSubtitle: 'Includes Bath & Body Works set preview and direct Myntra buy link',
    envelopeBadge: 'BBW Gift Set · Japanese Cherry Blossom',
    hotspots: [
      {
        id: 1,
        xPercent: 22,
        yPercent: 55,
        title: 'Daily Nourishing Body Lotion (236ml)',
        detail: 'Infused with shea butter and coconut oil for 48 hours of nourishing moisture.'
      },
      {
        id: 2,
        xPercent: 50,
        yPercent: 55,
        title: 'Fine Fragrance Mist (236ml)',
        detail: 'Lightweight fragrant mist for body and hair with classic cherry blossom notes.'
      },
      {
        id: 3,
        xPercent: 78,
        yPercent: 55,
        title: 'Body Wash (295ml)',
        detail: 'Cleansing shower gel enriched with pro-vitamin B5 and soothing aloe vera.'
      }
    ],
    specs: [
      { label: 'Brand', value: 'Bath & Body Works' },
      { label: 'Fragrance', value: 'Japanese Cherry Blossom' },
      { label: 'Set Includes', value: 'Lotion, Mist & Wash' },
      { label: 'Preferred Store', value: 'Myntra' }
    ],
    primaryStoreLabel: 'Myntra',
    primaryStoreUrl: 'https://www.myntra.com/body-mist-and-spray/bath-&-body-works/bath-&-body-works-women-set-of-3-body-gift-set/41950012/buy?utm_source=social_share&utm_medium=social_share_pdp&utm_campaign=PfSGRGv859V8OkVF&shared=true',
    copyTerm: 'Bath and Body Works Japanese Cherry Blossom set of 3',
    stores: [
      {
        id: 'sangeetha-myntra',
        name: 'Myntra',
        speedLabel: 'Direct PDP',
        description: 'Direct Myntra link for the Bath & Body Works Japanese Cherry Blossom Set of 3.',
        ctaLabel: 'Buy on Myntra',
        url: 'https://www.myntra.com/body-mist-and-spray/bath-&-body-works/bath-&-body-works-women-set-of-3-body-gift-set/41950012/buy?utm_source=social_share&utm_medium=social_share_pdp&utm_campaign=PfSGRGv859V8OkVF&shared=true',
        drawReason: 'Policy Card Drawn: Myntra! Direct product link for Sangeetha’s gift set.',
        featured: true
      },
      {
        id: 'sangeetha-nykaa',
        name: 'Nykaa',
        speedLabel: 'Beauty Store',
        description: 'Check Nykaa for Bath & Body Works gift sets and festive beauty dispatch.',
        ctaLabel: 'Search on Nykaa',
        url: 'https://www.nykaa.com/search/result/?q=Bath+and+Body+Works+Japanese+Cherry+Blossom',
        drawReason: 'Policy Card Drawn: Nykaa! Great for festive fragrance gift boxes.'
      },
      {
        id: 'sangeetha-amazon',
        name: 'Amazon India',
        speedLabel: 'Prime Delivery',
        description: 'Quick Amazon search for Bath & Body Works Japanese Cherry Blossom sets.',
        ctaLabel: 'Search on Amazon',
        url: 'https://www.amazon.in/s?k=Bath+and+Body+Works+Japanese+Cherry+Blossom+set',
        drawReason: 'Policy Card Drawn: Amazon India! Prime delivery option.'
      },
      {
        id: 'sangeetha-zepto',
        name: 'Zepto',
        speedLabel: 'Quick Check',
        description: 'Check instant local personal care delivery.',
        ctaLabel: 'Search on Zepto',
        url: 'https://www.zepto.com/search?query=Bath+and+Body+Works',
        drawReason: 'Policy Card Drawn: Zepto! Check local beauty stock.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Sangeetha! Secret Santa got you the Bath & Body Works Japanese Cherry Blossom set. Enjoy the fragrance! — ${alias}`,
    neinMessage: "You wouldn't veto a Bath & Body Works fragrance gift set! Switch to ja! or click Myntra."
  },
  ...[
    {
      id: 'anoushka',
      name: 'Anoushka',
      roast: 'Opened 42 shopping tabs, saved 0 items, and told Santa "surprise me."'
    },
    {
      id: 'ruth',
      name: 'Ruth',
      roast: 'Officially entered wishlist analysis paralysis — Santa now holds full executive control.'
    },
    {
      id: 'balu',
      name: 'Balu',
      roast: 'Too chill to fill out a wishlist — "give me anything" is a bold gamble.'
    },
    {
      id: 'nitin',
      name: 'Nitin',
      roast: 'Said "anything works" — the single riskiest sentence in Secret Santa history.'
    },
    {
      id: 'srhidhar',
      name: 'Srhidhar',
      roast: 'Left the wishlist blank like a mysterious thriller plot twist.'
    },
    {
      id: 'shreyash',
      name: 'Shreyash',
      roast: 'Still waiting for a sign from the universe (or a 10-minute Zepto miracle).'
    },
    {
      id: 'karthik',
      name: 'Karthik',
      roast: 'Could not pick between coffee, gadgets, or chaos — so Santa picks all the comedy.'
    },
    {
      id: 'archit',
      name: 'Archit',
      roast: 'Refused to commit to one wish — now officially at the mercy of Santa’s sense of humor.'
    },
    {
      id: 'shodhan',
      name: 'Shodhan',
      roast: 'Ghosted the wishlist deadline faster than a Friday 6 PM calendar invite.'
    },
    {
      id: 'lenun',
      name: 'Lenun',
      roast: 'Handed Santa a blank cheque and said "give me anything" — brave move at FirstMeridian!'
    },
  {
    id: 'sangeetha',
    name: 'Sangeetha',
    shortName: 'Sangeetha',
    wishlistTag: 'Wishlist #05 · Bath & Body Works Gift Set',
    headline: 'Your Secret Santa Mission: Japanese Cherry Blossom Fragrance.',
    briefingNote:
      'Drew Sangeetha for Secret Santa? She wants the Bath & Body Works Women Set of 3 Body Gift Set (Japanese Cherry Blossom featuring Daily Nourishing Body Lotion, Fine Fragrance Mist, and Body Wash). Check out the Myntra link below!',
    itemTitle: 'Bath & Body Works Japanese Cherry Blossom Set of 3',
    itemSubtitle: 'Body Lotion (236ml) · Fine Fragrance Mist (236ml) · Body Wash (295ml)',
    imageSrc: '/assets/aistudio/image_de1d3f36.png',
    imageAlt: 'Bath & Body Works Japanese Cherry Blossom set of 3 body gift set',
    imageBackdropClass: 'bg-[#FAF7F2]',
    envelopeSubtitle: 'Includes Bath & Body Works set preview and direct Myntra buy link',
    envelopeBadge: 'BBW Gift Set · Japanese Cherry Blossom',
    hotspots: [
      {
        id: 1,
        xPercent: 22,
        yPercent: 55,
        title: 'Daily Nourishing Body Lotion (236ml)',
        detail: 'Infused with shea butter and coconut oil for 48 hours of nourishing moisture.'
      },
      {
        id: 2,
        xPercent: 50,
        yPercent: 55,
        title: 'Fine Fragrance Mist (236ml)',
        detail: 'Lightweight fragrant mist for body and hair with classic cherry blossom notes.'
      },
      {
        id: 3,
        xPercent: 78,
        yPercent: 55,
        title: 'Body Wash (295ml)',
        detail: 'Cleansing shower gel enriched with pro-vitamin B5 and soothing aloe vera.'
      }
    ],
    specs: [
      { label: 'Brand', value: 'Bath & Body Works' },
      { label: 'Fragrance', value: 'Japanese Cherry Blossom' },
      { label: 'Set Includes', value: 'Lotion, Mist & Wash' },
      { label: 'Preferred Store', value: 'Myntra' }
    ],
    primaryStoreLabel: 'Myntra',
    primaryStoreUrl: 'https://www.myntra.com/body-mist-and-spray/bath-&-body-works/bath-&-body-works-women-set-of-3-body-gift-set/41950012/buy?utm_source=social_share&utm_medium=social_share_pdp&utm_campaign=PfSGRGv859V8OkVF&shared=true',
    copyTerm: 'Bath and Body Works Japanese Cherry Blossom set of 3',
    stores: [
      {
        id: 'sangeetha-myntra',
        name: 'Myntra',
        speedLabel: 'Direct PDP',
        description: 'Direct Myntra link for the Bath & Body Works Japanese Cherry Blossom Set of 3.',
        ctaLabel: 'Buy on Myntra',
        url: 'https://www.myntra.com/body-mist-and-spray/bath-&-body-works/bath-&-body-works-women-set-of-3-body-gift-set/41950012/buy?utm_source=social_share&utm_medium=social_share_pdp&utm_campaign=PfSGRGv859V8OkVF&shared=true',
        drawReason: 'Policy Card Drawn: Myntra! Direct product link for Sangeetha’s gift set.',
        featured: true
      },
      {
        id: 'sangeetha-nykaa',
        name: 'Nykaa',
        speedLabel: 'Beauty Store',
        description: 'Check Nykaa for Bath & Body Works gift sets and festive beauty dispatch.',
        ctaLabel: 'Search on Nykaa',
        url: 'https://www.nykaa.com/search/result/?q=Bath+and+Body+Works+Japanese+Cherry+Blossom',
        drawReason: 'Policy Card Drawn: Nykaa! Great for festive fragrance gift boxes.'
      },
      {
        id: 'sangeetha-amazon',
        name: 'Amazon India',
        speedLabel: 'Prime Delivery',
        description: 'Quick Amazon search for Bath & Body Works Japanese Cherry Blossom sets.',
        ctaLabel: 'Search on Amazon',
        url: 'https://www.amazon.in/s?k=Bath+and+Body+Works+Japanese+Cherry+Blossom+set',
        drawReason: 'Policy Card Drawn: Amazon India! Prime delivery option.'
      },
      {
        id: 'sangeetha-zepto',
        name: 'Zepto',
        speedLabel: 'Quick Check',
        description: 'Check instant local personal care delivery.',
        ctaLabel: 'Search on Zepto',
        url: 'https://www.zepto.com/search?query=Bath+and+Body+Works',
        drawReason: 'Policy Card Drawn: Zepto! Check local beauty stock.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Sangeetha! Secret Santa got you the Bath & Body Works Japanese Cherry Blossom set. Enjoy the fragrance! — ${alias}`,
    neinMessage: "You wouldn't veto a Bath & Body Works fragrance gift set! Switch to ja! or click Myntra."
  },
    {
      id: 'sandeep',
      name: 'Sandeep',
      roast: 'Zero hints, maximum suspense — playing Secret Santa on Extreme Difficulty.'
    },
    {
      id: 'mayank',
      name: 'Mayank',
      roast: 'Didn’t decide anything yet, which legally entitles Santa to pick a hilarious gag gift.'
    },
    {
      id: 'jaya',
      name: 'Jaya',
      roast: 'Undefeated at keeping everyone guessing — "anything is fine" means funny gifts win.'
    },
    {
      id: 'kishan',
      name: 'Kishan',
      roast: 'Wishlist status: 99% buffering, 0% decided — let’s tease him with a surprise.'
    },
    {
      id: 'meghesh',
      name: 'Meghesh',
      roast: 'Typed "give me anything" in his head and forgot to hit send — classic move.'
    },
    {
      id: 'neip',
      name: 'Neip',
      roast: 'No wishlist submitted — unlocking FirstMeridian’s Emergency Funny Gift Roulette!'
    }
  ].map((entry, idx) => {
    const ideaPool: FunnyGiftIdea[] = [
      {
        title: 'Decision Maker Magic 8-Ball',
        roast: `Since ${entry.name} couldn't pick a single wish, gift them an 8-Ball to make every life decision from now on.`,
        storeName: 'Amazon India',
        url: 'https://www.amazon.in/s?k=magic+8+ball+decision+maker+toy'
      },
      {
        title: 'Funny "I Couldn’t Decide" Mug',
        roast: `A permanent desk trophy celebrating ${entry.name}'s historic indecisiveness at FirstMeridian.`,
        storeName: 'Flipkart',
        url: 'https://www.flipkart.com/search?q=funny+sarcastic+office+coffee+mug'
      },
      {
        title: 'Emergency Desk Stress Duck / Squishy',
        roast: `For staring blankly at shopping apps for three hours and still closing them with zero items in cart.`,
        storeName: 'Amazon India',
        url: 'https://www.amazon.in/s?k=funny+desk+stress+ball+rubber+duck'
      },
      {
        title: '10-Min Mystery Snack & Chocolate Stash',
        roast: `Zero decision-making required: bribe ${entry.name} with crunchy snacks and chocolate before they complain.`,
        storeName: 'Zepto',
        url: 'https://www.zepto.com/search?query=chocolate+gift+pack+snacks'
      },
      {
        title: 'Dramatic Ring-For-Help Desk Bell',
        roast: `So ${entry.name} can loudly ring for backup the next time someone asks "what do you want for Secret Santa?"`,
        storeName: 'Amazon India',
        url: 'https://www.amazon.in/s?k=funny+desk+service+call+bell'
      },
      {
        title: 'Quirky Funky Socks Combo',
        roast: `The universal "you gave me zero hints, so enjoy pizza-patterned socks" Secret Santa classic.`,
        storeName: 'Flipkart',
        url: 'https://www.flipkart.com/search?q=quirky+funny+printed+socks+combo'
      }
    ];

    // Rotate pool per person so every colleague highlights a fresh lead tease
    const rotatedIdeas = [
      ...ideaPool.slice(idx % ideaPool.length),
      ...ideaPool.slice(0, idx % ideaPool.length)
    ];
    const leadIdea = rotatedIdeas[0];

    return {
      id: entry.id,
      name: entry.name,
      shortName: entry.name,
      isUndecided: true,
      teaseRoast: entry.roast,
      funnyIdeas: rotatedIdeas,
      wishlistTag: 'Status: Has Not Decided Yet',
      headline: `${entry.name} Has Not Decided Anything — Surprise Time!`,
      briefingNote: `${entry.name} hasn't decided anything yet and said "give me anything!" That means you get to tease them with a funny surprise gift — spin the funny idea roulette or pick one of the gag gift links below.`,
      itemTitle: 'Undecided ("Give Me Anything!")',
      itemSubtitle: `Lead Tease Idea: ${leadIdea.title}`,
      imageSrc: '',
      imageAlt: `${entry.name} undecided Secret Santa mystery card`,
      imageBackdropClass: 'bg-[#F2ECE1]',
      envelopeSubtitle: `Warning: ${entry.name} gave zero hints — tap to reveal funny tease ideas`,
      envelopeBadge: 'Undecided · Funny Gag Ideas Ready',
      hotspots: [],
      specs: [
        { label: 'Wishlist Status', value: 'Undecided' },
        { label: 'Hints Given', value: '0 Hints' },
        { label: 'Santa Freedom', value: '100% Chaos' },
        { label: 'Best Strategy', value: 'Tease & Surprise' }
      ],
      primaryStoreLabel: 'Zepto',
      primaryStoreUrl: 'https://www.zepto.com/search?query=chocolate+gift+pack+snacks',
      copyTerm: `${leadIdea.title} funny gift`,
      stores: [
        {
          id: `${entry.id}-zepto`,
          name: 'Zepto',
          speedLabel: '10-Min Mystery Box',
          description: 'Build an instant 10-minute mystery snack, chocolate, and iced coffee rescue hamper.',
          ctaLabel: 'Surprise on Zepto',
          url: 'https://www.zepto.com/search?query=chocolate+gift+pack+snacks',
          drawReason: `Policy Card Drawn: Zepto! Build a chaotic 10-minute snack box since ${entry.name} gave zero hints.`,
          featured: true
        },
        {
          id: `${entry.id}-amazon-gag`,
          name: 'Amazon India',
          speedLabel: 'Funny Gag Gifts',
          description: 'Magic 8-Ball, sarcastic desk signs, stress ducks, and quirky office gag gifts.',
          ctaLabel: 'Browse Gag Gifts',
          url: 'https://www.amazon.in/s?k=funny+office+gag+gifts+secret+santa',
          drawReason: `Policy Card Drawn: Amazon Gag Gifts! Pick something hilarious to tease ${entry.name}.`
        },
        {
          id: `${entry.id}-flipkart-mug`,
          name: 'Flipkart',
          speedLabel: 'Mugs & Quirky Socks',
          description: 'Sarcastic coffee mugs, funky printed socks, and budget-friendly mystery gifts.',
          ctaLabel: 'Open on Flipkart',
          url: 'https://www.flipkart.com/search?q=funny+sarcastic+office+coffee+mug',
          drawReason: `Policy Card Drawn: Flipkart! A sarcastic desk mug ${entry.name} will never live down.`
        },
        {
          id: `${entry.id}-blinkit-hamper`,
          name: 'Blinkit',
          speedLabel: '10-Min Backup',
          description: 'Quick emergency chocolates, quirky stationery, or party treats near you.',
          ctaLabel: 'Open on Blinkit',
          url: 'https://blinkit.com/s/?q=gift+hamper+chocolate',
          drawReason: `Policy Card Drawn: Blinkit! Last-minute surprise delivery for an undecided colleague.`
        }
      ],
      jaNoteTemplate: (alias: string) =>
        `Hey ${entry.name}! Since you couldn't decide what you wanted, Secret Santa took matters into their own hands. Enjoy the surprise! — ${alias}`,
      neinMessage: `Even ${entry.name} can't say nein when they left the wishlist blank! Switch to ja! or grab a funny gag gift.`
    } satisfies RecipientWishlist;
  })
];
