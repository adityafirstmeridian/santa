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
  stores?: StoreOption[];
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
    wishlistTag: 'Wishlist #01 · Electric Cycle or Party Game',
    headline: 'Your Secret Santa Mission: Electric Cycle or Game Night.',
    briefingNote: `Dear Santa 🎅,

All I want for Christmas is an electric cycle! 🚲

Bike taxis cost me ₹200 daily, and by month-end, my wallet makes me walk! 😂

Please save my legs and my salary! 🎁🙏`,
    itemTitle: 'Electric Cycle or Secret Hitler Board Game',
    itemSubtitle: 'Choose between Electric Commuter Cycle & Bluffing Board Game',
    imageSrc: '/assets/aistudio/cycle_3aba83b1.jpg',
    imageAlt: 'Electric commuter cycle in metallic blue finish with integrated battery pack',
    imageBackdropClass: 'bg-[#F2ECE1]',
    envelopeSubtitle: 'Includes 2 choice options with interactive preview and direct buy links',
    envelopeBadge: '2 Wish Options · Switch Below',
    subWishes: [
      {
        id: 'cycle',
        title: 'Option 1: Electric Cycle',
        subtitle: 'Electric Commuter Cycle · Save on Bike Taxis & Leg Power',
        imageSrc: '/assets/aistudio/cycle_3aba83b1.jpg',
        imageAlt: 'Electric commuter cycle in metallic blue finish',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 42,
            title: 'Integrated Battery Pack',
            detail: 'Sleek downtube battery frame for effortless daily commutes and long rides.'
          },
          {
            id: 2,
            xPercent: 70,
            yPercent: 65,
            title: 'Disk Brakes & Geared Drivetrain',
            detail: 'Reliable stopping power and multi-speed gearing for city traffic.'
          }
        ],
        url: 'https://www.amazon.in/s?k=electric+cycle+for+adults',
        storeName: 'Amazon India',
        stores: [
          {
            id: 'cycle-amazon',
            name: 'Amazon India',
            speedLabel: 'Prime 1–2 Days',
            description: 'Direct Amazon search for electric cycles and commuter ebikes.',
            ctaLabel: 'Buy Electric Cycle',
            url: 'https://www.amazon.in/s?k=electric+cycle+for+adults',
            drawReason: 'Policy Card Drawn: Amazon India! Direct search for electric cycle.',
            featured: true
          },
          {
            id: 'cycle-flipkart',
            name: 'Flipkart',
            speedLabel: 'Assured Delivery',
            description: 'Compare electric cycle models on Flipkart.',
            ctaLabel: 'Search on Flipkart',
            url: 'https://www.flipkart.com/search?q=electric+cycle+for+adults',
            drawReason: 'Policy Card Drawn: Flipkart! Fast dispatch.'
          }
        ]
      },
      {
        id: 'game',
        title: 'Option 2: Secret Hitler Board Game',
        subtitle: '4–10 Players · Bluffing & Hidden Roles Edition',
        imageSrc: '/assets/aistudio/Secret_Hitler_Game_Night_Sketch_1ca5f924.png',
        imageAlt: 'Hand-drawn sketch of the Secret Hitler board game box',
        hotspots: [
          {
            id: 1,
            xPercent: 28,
            yPercent: 32,
            title: 'Secret Hitler Base Box',
            detail: 'The iconic red party game box for 4 to 10 players.'
          }
        ],
        url: 'https://www.zepto.com/pn/awestuffs-secret-hitler-strategy-party-board-game-fast-paced-family-game-4-to-10-players/pvid/7080aca8-863e-4fde-8abc-fd91cc3c4682?srsltid=AYCX9vKQL0wO2qulQShSP2U57B7KnIYe6NBYKl1kJ2Zlryh9HLT2757feqc',
        storeName: 'Zepto',
        stores: [
          {
            id: 'zepto',
            name: 'Zepto',
            speedLabel: '10-Min Express',
            description: 'Direct product link for Awestuffs Secret Hitler (4–10 players).',
            ctaLabel: 'Open on Zepto',
            url: 'https://www.zepto.com/pn/awestuffs-secret-hitler-strategy-party-board-game-fast-paced-family-game-4-to-10-players/pvid/7080aca8-863e-4fde-8abc-fd91cc3c4682?srsltid=AYCX9vKQL0wO2qulQShSP2U57B7KnIYe6NBYKl1kJ2Zlryh9HLT2757feqc',
            drawReason: 'Policy Card Drawn: Zepto! 10-minute stealth delivery.',
            featured: true
          },
          {
            id: 'flipkart',
            name: 'Flipkart',
            speedLabel: 'Direct Listing',
            description: 'Direct link to Secret Hitler Card Game on Flipkart.',
            ctaLabel: 'Open on Flipkart',
            url: 'https://www.flipkart.com/nvf-toys-secret-hitler-card-game-board-accessories/p/itme107dd3110554?pid=BDGH8KEWXHEZR2P8&lid=LSTBDGH8KEWXHEZR2P8OH98UZ&marketplace=FLIPKART',
            drawReason: 'Policy Card Drawn: Flipkart! Fast dispatch.'
          }
        ]
      }
    ],
    hotspots: [
      {
        id: 1,
        xPercent: 50,
        yPercent: 42,
        title: 'Electric Cycle',
        detail: 'Sleek commute electric bicycle to save on bike taxi fares.'
      }
    ],
    specs: [
      { label: 'Option 1', value: 'Electric Cycle' },
      { label: 'Option 2', value: 'Secret Hitler Game' },
      { label: 'Commute Saver', value: '₹200 Daily' },
      { label: 'Fastest Dispatch', value: 'Prime / Zepto' }
    ],
    primaryStoreLabel: 'Amazon',
    primaryStoreUrl: 'https://www.amazon.in/s?k=electric+cycle+for+adults',
    copyTerm: 'electric cycle Secret Hitler board game',
    stores: [
      {
        id: 'aditya-cycle',
        name: 'Amazon India',
        speedLabel: 'Prime Delivery',
        description: 'Direct search for electric commuter cycles.',
        ctaLabel: 'Buy Electric Cycle',
        url: 'https://www.amazon.in/s?k=electric+cycle+for+adults',
        drawReason: 'Policy Card Drawn: Amazon India! Electric cycle search.',
        featured: true
      },
      {
        id: 'aditya-zepto',
        name: 'Zepto',
        speedLabel: '10-Min Express',
        description: 'Zepto 10-minute delivery for board game option.',
        ctaLabel: 'Open on Zepto',
        url: 'https://www.zepto.com/pn/awestuffs-secret-hitler-strategy-party-board-game-fast-paced-family-game-4-to-10-players/pvid/7080aca8-863e-4fde-8abc-fd91cc3c4682?srsltid=AYCX9vKQL0wO2qulQShSP2U57B7KnIYe6NBYKl1kJ2Zlryh9HLT2757feqc',
        drawReason: 'Policy Card Drawn: Zepto! Fast game delivery.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Aditya! Secret Santa got you covered with the electric cycle or game night. Enjoy! — ${alias}`,
    neinMessage: "You wouldn't veto an electric cycle or game night! Switch to ja! or click Amazon."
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
    wishlistTag: 'Wishlist #04 · Aesthetic Sipper or Body Massager',
    headline: 'Your Secret Santa Mission: Insulated Sipper or Cordless Body Massager.',
    briefingNote:
      'Drew Kavita for Secret Santa? She has two great options on her wishlist: an aesthetic insulated sipper tumbler or a good quality cordless body massager. Click below to switch between her wishes!',
    itemTitle: 'Aesthetic Sipper Tumbler or Cordless Body Massager',
    itemSubtitle: 'Choose between Matte Pastel Tumbler & Professional Massage Gun',
    imageSrc: '/src/assets/images/kavita_aesthetic_sipper_1796290137715.jpg',
    imageAlt: 'Matte pastel insulated sipper tumbler',
    imageBackdropClass: 'bg-[#EFEAE0]',
    envelopeSubtitle: 'Includes 2 choice options with interactive preview and direct buy links',
    envelopeBadge: '2 Wish Options · Switch Below',
    subWishes: [
      {
        id: 'sipper',
        title: 'Aesthetic Insulated Sipper Tumbler',
        subtitle: 'Matte Pastel Finish · Handle & Reusable Straw · Double-Wall Steel',
        imageSrc: '/src/assets/images/kavita_aesthetic_sipper_1796290137715.jpg',
        imageAlt: 'Matte pastel insulated stainless steel sipper tumbler with handle and straw',
        hotspots: [
          {
            id: 1,
            xPercent: 48,
            yPercent: 21,
            title: 'Reusable Straw & Lid',
            detail: 'Spill-resistant press-on lid paired with matching curved reusable straw.'
          },
          {
            id: 2,
            xPercent: 50,
            yPercent: 54,
            title: 'Matte Pastel Insulated Body',
            detail: 'Double-wall stainless steel body that keeps drinks cold for hours.'
          }
        ],
        url: 'https://www.amazon.in/s?k=aesthetic+insulated+sipper+tumbler+with+straw',
        storeName: 'Amazon India',
        stores: [
          {
            id: 'sipper-amazon',
            name: 'Amazon India',
            speedLabel: 'Prime 1–2 Days',
            description: 'Direct Amazon search for aesthetic sipper tumbler.',
            ctaLabel: 'Buy on Amazon',
            url: 'https://www.amazon.in/s?k=aesthetic+insulated+sipper+tumbler+with+straw',
            drawReason: 'Policy Card Drawn: Amazon India! Direct search for pastel sipper tumbler.',
            featured: true
          },
          {
            id: 'sipper-flipkart',
            name: 'Flipkart',
            speedLabel: 'Assured Delivery',
            description: 'Compare pastel sippers on Flipkart.',
            ctaLabel: 'Search on Flipkart',
            url: 'https://www.flipkart.com/search?q=aesthetic+sipper+tumbler',
            drawReason: 'Policy Card Drawn: Flipkart! Fast metro dispatch.'
          },
          {
            id: 'sipper-zepto',
            name: 'Zepto',
            speedLabel: '10-Min Express',
            description: 'Check instant local delivery for sippers.',
            ctaLabel: 'Search on Zepto',
            url: 'https://www.zepto.com/search?query=insulated+sipper+tumbler',
            drawReason: 'Policy Card Drawn: Zepto! Fast delivery option.'
          }
        ]
      },
      {
        id: 'massager',
        title: 'Good Quality Cordless Body Massager',
        subtitle: 'Professional Percussion Massage Gun · Multiple Heads · USB-C Rechargeable',
        imageSrc: '/src/assets/images/body_massager_1796633777240.jpg',
        imageAlt: 'Sleek cordless handheld percussion body massager with multiple massage heads',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 48,
            title: 'Ergonomic Massager Handle',
            detail: 'Sleek matte finish with multi-speed LED display and quiet percussion motor.'
          },
          {
            id: 2,
            xPercent: 72,
            yPercent: 52,
            title: 'Interchangeable Massage Heads',
            detail: 'Includes round, bullet, and flat attachments for deep tissue relief.'
          }
        ],
        url: 'https://www.amazon.in/s?k=cordless+percussion+body+massager+gun',
        storeName: 'Amazon India',
        stores: [
          {
            id: 'massager-amazon',
            name: 'Amazon India',
            speedLabel: 'Prime 1–2 Days',
            description: 'Direct Amazon search for cordless body massager gun.',
            ctaLabel: 'Buy on Amazon',
            url: 'https://www.amazon.in/s?k=cordless+percussion+body+massager+gun',
            drawReason: 'Policy Card Drawn: Amazon India! Direct search for body massager gun.',
            featured: true
          },
          {
            id: 'massager-flipkart',
            name: 'Flipkart',
            speedLabel: 'Assured Delivery',
            description: 'Compare massage guns on Flipkart.',
            ctaLabel: 'Search on Flipkart',
            url: 'https://www.flipkart.com/search?q=percussion+body+massager+gun',
            drawReason: 'Policy Card Drawn: Flipkart! Fast metro dispatch.'
          },
          {
            id: 'massager-zepto',
            name: 'Zepto',
            speedLabel: 'Quick Check',
            description: 'Check personal care options.',
            ctaLabel: 'Search on Zepto',
            url: 'https://www.zepto.com/search?query=massager',
            drawReason: 'Policy Card Drawn: Zepto! Check availability.'
          }
        ]
      }
    ],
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
      { label: 'Option 1', value: 'Aesthetic Sipper Tumbler' },
      { label: 'Option 2', value: 'Cordless Body Massager' },
      { label: 'Preferred Store', value: 'Amazon India' },
      { label: 'Fastest Dispatch', value: 'Prime Delivery' }
    ],
    primaryStoreLabel: 'Amazon',
    primaryStoreUrl: 'https://www.amazon.in/s?k=aesthetic+insulated+sipper+tumbler+with+straw',
    copyTerm: 'aesthetic insulated sipper tumbler body massager',
    stores: [
      {
        id: 'kavita-amazon',
        name: 'Amazon India',
        speedLabel: 'Prime 1–2 Days',
        description: 'Direct Amazon search and listing for Kavita’s sipper tumbler and cordless body massager.',
        ctaLabel: 'Buy on Amazon',
        url: 'https://www.amazon.in/s?k=aesthetic+insulated+sipper+tumbler+with+straw',
        drawReason: 'Policy Card Drawn: Amazon India! Direct search for Kavita’s wishlist items.',
        featured: true
      },
      {
        id: 'kavita-zepto',
        name: 'Zepto',
        speedLabel: '10-Min Express',
        description: 'Instant local delivery for pastel insulated tumblers and personal care items.',
        ctaLabel: 'Search on Zepto',
        url: 'https://www.zepto.com/search?query=insulated+sipper+tumbler',
        drawReason: 'Policy Card Drawn: Zepto! Fast delivery option.'
      },
      {
        id: 'kavita-flipkart',
        name: 'Flipkart',
        speedLabel: 'Assured Delivery',
        description: 'Compare sippers and body massagers on Flipkart.',
        ctaLabel: 'Search on Flipkart',
        url: 'https://www.flipkart.com/search?q=aesthetic+sipper+tumbler+body+massager',
        drawReason: 'Policy Card Drawn: Flipkart! Fast metro dispatch.'
      },
      {
        id: 'kavita-blinkit',
        name: 'Blinkit',
        speedLabel: '10-Min Backup',
        description: 'Rapid lifestyle and accessory backup.',
        ctaLabel: 'Open on Blinkit',
        url: 'https://blinkit.com/s/?q=insulated+sipper',
        drawReason: 'Policy Card Drawn: Blinkit! Rapid backup delivery.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Kavita! Secret Santa got you covered with your aesthetic sipper or cordless body massager. Enjoy! — ${alias}`,
    neinMessage:
      "Don't leave Kavita hanging — flip your vote to ja! or check Amazon and Zepto for her wishlist items."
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
    wishlistTag: 'Wishlist #06 · Body Lotion & Body Wash (Wants Both!)',
    headline: 'Your Secret Santa Mission: Body Lotion & Body Wash (Wants Both Items).',
    briefingNote:
      'Drew Sangeetha for Secret Santa? She wants BOTH items on her wishlist: the Bath & Body Works Japanese Cherry Blossom Daily Nourishing Body Lotion AND the matching Body Wash! Direct purchase links for both items are provided below.',
    itemTitle: 'Bath & Body Works Body Lotion & Body Wash',
    itemSubtitle: 'Wants Both Items · Japanese Cherry Blossom Edition',
    imageSrc: '/assets/aistudio/028019063_aa7323d6.jpg',
    imageAlt: 'Bath & Body Works Japanese Cherry Blossom Body Lotion and Body Wash bottles',
    imageBackdropClass: 'bg-[#FAF7F2]',
    envelopeSubtitle: 'Includes both items with interactive preview and separate direct buy links',
    envelopeBadge: 'Wants Both Items · Switch Between Lotion & Wash',
    subWishes: [
      {
        id: 'lotion',
        title: 'Item 1: Body Lotion',
        subtitle: 'Daily Nourishing Body Lotion (236ml) · 48-Hour Moisture with Shea Butter',
        imageSrc: '/assets/aistudio/028019063_aa7323d6.jpg',
        imageAlt: 'Bath & Body Works Japanese Cherry Blossom Body Lotion bottle',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 50,
            title: 'Daily Nourishing Body Lotion (236ml)',
            detail: 'Infused with shea butter and coconut oil for long-lasting hydration.'
          }
        ],
        url: 'https://share.google/vplmhztqZ22jmguHx',
        storeName: 'Direct Link',
        stores: [
          {
            id: 'lotion-store',
            name: 'Body Lotion Purchase Link',
            speedLabel: 'Direct Link',
            description: 'Direct purchase link for Sangeetha’s Body Lotion.',
            ctaLabel: 'Buy Body Lotion',
            url: 'https://share.google/vplmhztqZ22jmguHx',
            drawReason: 'Policy Card Drawn: Direct Link! Order Sangeetha’s body lotion.',
            featured: true
          },
          {
            id: 'lotion-nykaa',
            name: 'Nykaa',
            speedLabel: 'Beauty Store',
            description: 'Check Nykaa for body lotions.',
            ctaLabel: 'Search on Nykaa',
            url: 'https://www.nykaa.com/search/result/?q=Bath+and+Body+Works+body+lotion',
            drawReason: 'Policy Card Drawn: Nykaa! Beauty dispatch option.'
          }
        ]
      },
      {
        id: 'wash',
        title: 'Item 2: Body Wash',
        subtitle: 'Cleansing Shower Gel (295ml) · Enriched with Aloe & Vitamin B5',
        imageSrc: '/assets/aistudio/028019061_9e426ffa.jpg',
        imageAlt: 'Bath & Body Works Japanese Cherry Blossom Body Wash bottle',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 50,
            title: 'Body Wash (295ml)',
            detail: 'Refreshing shower gel enriched with pro-vitamin B5 and soothing aloe vera.'
          }
        ],
        url: 'https://share.google/MIqIbCVocStAKATmL',
        storeName: 'Direct Link',
        stores: [
          {
            id: 'wash-store',
            name: 'Body Wash Purchase Link',
            speedLabel: 'Direct Link',
            description: 'Direct purchase link for Sangeetha’s Body Wash.',
            ctaLabel: 'Buy Body Wash',
            url: 'https://share.google/MIqIbCVocStAKATmL',
            drawReason: 'Policy Card Drawn: Direct Link! Order Sangeetha’s body wash.',
            featured: true
          },
          {
            id: 'wash-nykaa',
            name: 'Nykaa',
            speedLabel: 'Beauty Store',
            description: 'Check Nykaa for body wash.',
            ctaLabel: 'Search on Nykaa',
            url: 'https://www.nykaa.com/search/result/?q=Bath+and+Body+Works+body+wash',
            drawReason: 'Policy Card Drawn: Nykaa! Fast beauty delivery.'
          }
        ]
      }
    ],
    hotspots: [
      {
        id: 1,
        xPercent: 50,
        yPercent: 50,
        title: 'Body Lotion & Wash',
        detail: 'Sangeetha wants both items from Bath & Body Works!'
      }
    ],
    specs: [
      { label: 'Item 1', value: 'Body Lotion (236ml)' },
      { label: 'Item 2', value: 'Body Wash (295ml)' },
      { label: 'Preference', value: 'Wants Both!' },
      { label: 'Brand', value: 'Bath & Body Works' }
    ],
    primaryStoreLabel: 'Direct Links',
    primaryStoreUrl: 'https://share.google/vplmhztqZ22jmguHx',
    copyTerm: 'Bath and Body Works Body Lotion and Body Wash',
    stores: [
      {
        id: 'sangeetha-lotion',
        name: 'Body Lotion Link',
        speedLabel: 'Direct Link',
        description: 'Direct purchase link for Sangeetha’s body lotion.',
        ctaLabel: 'Buy Body Lotion',
        url: 'https://share.google/vplmhztqZ22jmguHx',
        drawReason: 'Policy Card Drawn: Direct Link! Body lotion wishlist item.',
        featured: true
      },
      {
        id: 'sangeetha-wash',
        name: 'Body Wash Link',
        speedLabel: 'Direct Link',
        description: 'Direct purchase link for Sangeetha’s body wash.',
        ctaLabel: 'Buy Body Wash',
        url: 'https://share.google/MIqIbCVocStAKATmL',
        drawReason: 'Policy Card Drawn: Direct Link! Body wash wishlist item.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Sangeetha! Secret Santa got you covered with BOTH your body lotion and body wash! — ${alias}`,
    neinMessage: "You wouldn't veto Bath & Body Works lotion and wash! Switch to ja! or click the direct links."
  },
  {
    id: 'mayank',
    name: 'Mayank',
    shortName: 'Mayank',
    wishlistTag: 'Wishlist #07 · Apple Earphones or GTA 6',
    headline: 'Your Secret Santa Mission: Apple USB-C EarPods or GTA 6.',
    briefingNote:
      'Drew Mayank for Secret Santa? He has two awesome options on his wishlist: Apple Earphone Type C (EarPods with USB-C connector) or GTA 6 (Grand Theft Auto VI). Click below to switch between his wishes!',
    itemTitle: 'Apple Earphone Type C or GTA 6',
    itemSubtitle: 'Choose between Apple USB-C EarPods & Grand Theft Auto VI',
    imageSrc: '/src/assets/images/apple_earphone_type_c_1796633360405.jpg',
    imageAlt: 'Apple EarPods with USB-C connector in white minimalist box',
    imageBackdropClass: 'bg-[#F2ECE1]',
    envelopeSubtitle: 'Includes 2 choice options with interactive preview and direct buy links',
    envelopeBadge: '2 Wish Options · Switch Below',
    subWishes: [
      {
        id: 'earphone',
        title: 'Apple Earphone Type C',
        subtitle: 'Official Apple EarPods with USB-C Plug · Pristine Audio',
        imageSrc: '/src/assets/images/apple_earphone_type_c_1796633360405.jpg',
        imageAlt: 'Apple EarPods with USB-C connector',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 45,
            title: 'USB-C Connector',
            detail: 'Direct plug-and-play USB-C connector for modern iPhones, iPads, and Android devices.'
          },
          {
            id: 2,
            xPercent: 48,
            yPercent: 68,
            title: 'Ergonomic EarPods Design',
            detail: 'Engineered for comfort based on geometry of the ear for superior acoustic clarity.'
          }
        ],
        url: 'https://www.amazon.in/s?k=Apple+EarPods+with+USB-C',
        storeName: 'Amazon India'
      },
      {
        id: 'gta6',
        title: 'Grand Theft Auto VI (GTA 6)',
        subtitle: 'Next-Gen Open World Gaming · Vice City Experience',
        imageSrc: '/src/assets/images/gta_6_game_1796633379495.jpg',
        imageAlt: 'Grand Theft Auto VI game box art with tropical sunset aesthetic',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 38,
            title: 'GTA VI Box Art',
            detail: 'Iconic neon pink and blue tropical Vice City skyline and characters.'
          },
          {
            id: 2,
            xPercent: 50,
            yPercent: 82,
            title: 'Next-Gen Gaming Edition',
            detail: 'The most anticipated open-world blockbuster game of the decade.'
          }
        ],
        url: 'https://www.amazon.in/s?k=Grand+Theft+Auto+VI+game',
        storeName: 'Amazon India'
      }
    ],
    hotspots: [
      {
        id: 1,
        xPercent: 50,
        yPercent: 45,
        title: 'Apple USB-C EarPods',
        detail: 'Official Apple wired earphones with built-in remote and microphone.'
      }
    ],
    specs: [
      { label: 'Option 1', value: 'Apple Earphone Type C' },
      { label: 'Option 2', value: 'Grand Theft Auto VI' },
      { label: 'Preferred Store', value: 'Amazon India' },
      { label: 'Fastest Dispatch', value: 'Prime Delivery' }
    ],
    primaryStoreLabel: 'Amazon',
    primaryStoreUrl: 'https://www.amazon.in/s?k=Apple+EarPods+with+USB-C',
    copyTerm: 'Apple Earphone Type C GTA 6',
    stores: [
      {
        id: 'mayank-amazon',
        name: 'Amazon India',
        speedLabel: 'Prime 1–2 Days',
        description: 'Direct Amazon search and listing for Apple USB-C EarPods and GTA 6.',
        ctaLabel: 'Buy on Amazon',
        url: 'https://www.amazon.in/s?k=Apple+EarPods+with+USB-C',
        drawReason: 'Policy Card Drawn: Amazon India! Direct search for Mayank’s wishlist items.',
        featured: true
      },
      {
        id: 'mayank-flipkart',
        name: 'Flipkart',
        speedLabel: 'Assured Delivery',
        description: 'Compare gaming and audio gear pricing on Flipkart.',
        ctaLabel: 'Search on Flipkart',
        url: 'https://www.flipkart.com/search?q=Apple+USB-C+EarPods+GTA+6',
        drawReason: 'Policy Card Drawn: Flipkart! Fast metro dispatch.'
      },
      {
        id: 'mayank-zepto',
        name: 'Zepto',
        speedLabel: 'Quick Check',
        description: 'Check local electronics and quick-commerce availability.',
        ctaLabel: 'Search on Zepto',
        url: 'https://www.zepto.com/search?query=Apple+EarPods',
        drawReason: 'Policy Card Drawn: Zepto! Check instant local electronics.'
      },
      {
        id: 'mayank-blinkit',
        name: 'Blinkit',
        speedLabel: '10-Min Backup',
        description: 'Rapid electronics and accessory backup.',
        ctaLabel: 'Open on Blinkit',
        url: 'https://blinkit.com/s/?q=earphones',
        drawReason: 'Policy Card Drawn: Blinkit! Rapid backup delivery.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Mayank! Secret Santa got you covered with Apple Type-C Earphones / GTA 6. Enjoy! — ${alias}`,
    neinMessage: "You wouldn't veto Apple earphones or GTA 6! Switch to ja! or click Amazon."
  },
  {
    id: 'anoushka',
    name: 'Anoushka',
    shortName: 'Anoushka',
    wishlistTag: 'Wishlist #08 · Perfumes, Bath Goodies & Amazon Gift Card',
    headline: 'Your Secret Santa Mission: Thoughtful Surprises & Goodies.',
    briefingNote: `Dear Secret Santa,

I'm someone who loves a thoughtful surprise! ❤️ If you're looking for a little inspiration, perfumes, bath goodies, or an Amazon gift card would be absolutely lovely!

But honestly, it's not about the gift, it's about the thought behind it. Surprise me with something special and make my Christmas a little brighter!

Happy gifting & Merry Christmas! 🎄🎁`,
    itemTitle: 'Perfumes, Bath Goodies & Amazon Gift Card',
    itemSubtitle: 'Choose between Fragrances, Luxury Bath Sets, Gift Cards & Hampers',
    imageSrc: '/assets/aistudio/image_5e0f6312.png',
    imageAlt: 'Luxury perfume gift box with pink ribbon and roses',
    imageBackdropClass: 'bg-[#FAF7F2]',
    envelopeSubtitle: 'Includes 4 choice options with interactive preview and direct buy links',
    envelopeBadge: '4 Wish Options · Switch Below',
    subWishes: [
      {
        id: 'perfume',
        title: 'Option 1: Luxury Perfume',
        subtitle: 'Elegant Fragrance Bottle · Warm Floral & Golden Notes',
        imageSrc: '/assets/aistudio/image_5e0f6312.png',
        imageAlt: 'Luxury perfume bottle with gift box and ribbon',
        hotspots: [
          {
            id: 1,
            xPercent: 60,
            yPercent: 45,
            title: 'Gold-Cap Perfume Bottle',
            detail: 'Exquisite bottled fragrance with warm and inviting scent notes.'
          }
        ],
        url: 'https://www.amazon.in/s?k=luxury+perfume+for+women',
        storeName: 'Amazon India',
        stores: [
          {
            id: 'perfume-amazon',
            name: 'Amazon India',
            speedLabel: 'Prime Delivery',
            description: 'Direct Amazon search for luxury perfumes for women.',
            ctaLabel: 'Search on Amazon',
            url: 'https://www.amazon.in/s?k=luxury+perfume+for+women',
            drawReason: 'Policy Card Drawn: Amazon India! Luxury perfume search.',
            featured: true
          },
          {
            id: 'perfume-nykaa',
            name: 'Nykaa',
            speedLabel: 'Beauty Store',
            description: 'Check Nykaa for premium fragrances.',
            ctaLabel: 'Search on Nykaa',
            url: 'https://www.nykaa.com/search/result/?q=luxury+perfume+women',
            drawReason: 'Policy Card Drawn: Nykaa! Great fragrance gifting.'
          }
        ]
      },
      {
        id: 'bath',
        title: 'Option 2: Bath Goodies Set',
        subtitle: 'Gulistan Luxury Gift Box · Shower Gel, Lotion & Bath Salts',
        imageSrc: '/assets/aistudio/image_728af3a3.png',
        imageAlt: 'Kimirica Gulistan luxury bath and body care set in decorative gift box',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 50,
            title: '5-in-1 Luxury Bath Set',
            detail: 'Includes shower gel, hand & body lotion, bath salt, bathing bar, and hand cream.'
          }
        ],
        url: 'https://www.amazon.in/s?k=luxury+bath+and+body+care+gift+set',
        storeName: 'Amazon India',
        stores: [
          {
            id: 'bath-amazon',
            name: 'Amazon India',
            speedLabel: 'Prime Delivery',
            description: 'Direct Amazon search for luxury bath and body gift sets.',
            ctaLabel: 'Search on Amazon',
            url: 'https://www.amazon.in/s?k=luxury+bath+and+body+care+gift+set',
            drawReason: 'Policy Card Drawn: Amazon India! Luxury bath set search.',
            featured: true
          },
          {
            id: 'bath-nykaa',
            name: 'Nykaa',
            speedLabel: 'Beauty Store',
            description: 'Check Nykaa for Kimirica and bath gift hampers.',
            ctaLabel: 'Search on Nykaa',
            url: 'https://www.nykaa.com/search/result/?q=bath+gift+set',
            drawReason: 'Policy Card Drawn: Nykaa! Premium bath goodies.'
          }
        ]
      },
      {
        id: 'giftcard',
        title: 'Option 3: Amazon Gift Card',
        subtitle: 'Flexible Digital or Physical Gift Card · Endless Choices',
        imageSrc: '/assets/aistudio/image_8920f75f.png',
        imageAlt: 'Amazon gift card decorated with festive pine and warm lights',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 50,
            title: 'Amazon Gift Card',
            detail: 'Instant delivery or festive physical card for any amount.'
          }
        ],
        url: 'https://www.amazon.in/b?node=3704982031',
        storeName: 'Amazon India',
        stores: [
          {
            id: 'gc-amazon',
            name: 'Amazon India',
            speedLabel: 'Instant Delivery',
            description: 'Direct link to Amazon Gift Cards store.',
            ctaLabel: 'Get Gift Card',
            url: 'https://www.amazon.in/b?node=3704982031',
            drawReason: 'Policy Card Drawn: Amazon Gift Cards! Fast delivery.',
            featured: true
          }
        ]
      },
      {
        id: 'hamper',
        title: 'Option 4: Luxury Spa Hamper',
        subtitle: 'Festive Box with Bath Bombs, Body Butters & Fragrance',
        imageSrc: '/assets/aistudio/image_632a770f.png',
        imageAlt: 'Green festive luxury spa hamper with bath bombs and body lotions',
        hotspots: [
          {
            id: 1,
            xPercent: 50,
            yPercent: 50,
            title: 'Complete Spa Hamper',
            detail: 'Curated box filled with glowing body oils, bath bombs, and mists.'
          }
        ],
        url: 'https://www.amazon.in/s?k=luxury+spa+gift+hamper+for+women',
        storeName: 'Amazon India',
        stores: [
          {
            id: 'hamper-amazon',
            name: 'Amazon India',
            speedLabel: 'Prime Delivery',
            description: 'Direct Amazon search for luxury spa gift hampers.',
            ctaLabel: 'Search on Amazon',
            url: 'https://www.amazon.in/s?k=luxury+spa+gift+hamper+for+women',
            drawReason: 'Policy Card Drawn: Amazon India! Spa hamper search.',
            featured: true
          }
        ]
      }
    ],
    hotspots: [
      {
        id: 1,
        xPercent: 60,
        yPercent: 45,
        title: 'Thoughtful Surprises',
        detail: 'Perfumes, bath goodies, or Amazon gift card.'
      }
    ],
    specs: [
      { label: 'Option 1', value: 'Luxury Perfume' },
      { label: 'Option 2', value: 'Bath Goodies Set' },
      { label: 'Option 3', value: 'Amazon Gift Card' },
      { label: 'Option 4', value: 'Luxury Spa Hamper' }
    ],
    primaryStoreLabel: 'Amazon',
    primaryStoreUrl: 'https://www.amazon.in/s?k=luxury+perfume+for+women',
    copyTerm: 'Anoushka perfume bath goodies Amazon gift card',
    stores: [
      {
        id: 'anoushka-amazon',
        name: 'Amazon India',
        speedLabel: 'Prime Delivery',
        description: 'Direct Amazon search for Anoushka’s wishlist options.',
        ctaLabel: 'Search on Amazon',
        url: 'https://www.amazon.in/s?k=luxury+perfume+for+women',
        drawReason: 'Policy Card Drawn: Amazon India! Search for Anoushka’s gifts.',
        featured: true
      },
      {
        id: 'anoushka-nykaa',
        name: 'Nykaa',
        speedLabel: 'Beauty Store',
        description: 'Check Nykaa for perfumes and bath sets.',
        ctaLabel: 'Search on Nykaa',
        url: 'https://www.nykaa.com',
        drawReason: 'Policy Card Drawn: Nykaa! Beauty gift options.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Anoushka! Secret Santa got you a wonderful thoughtful surprise just like you asked. Merry Christmas! — ${alias}`,
    neinMessage: "You wouldn't veto a thoughtful surprise or gift card! Switch to ja! or check Amazon."
  },
  {
    id: 'shodhan',
    name: 'Shodhan',
    shortName: 'Shodhan',
    wishlistTag: 'Wishlist #09 · Perfume & Wallet Gift Set',
    headline: 'Your Secret Santa Mission: Signature Oud & Classic Leather.',
    briefingNote:
      'Drew Shodhan for Secret Santa? He picked the Ajmal Intense & Iconic Perfume Gift Set for Men featuring Oud of Dubai Eau de Parfum (100 ml) paired with a classic brown leather wallet. Check out the direct Amazon link below!',
    itemTitle: 'Ajmal Intense Iconic Perfume Gift Set for Men | Oud of Dubai Eau de Parfum 100 ml with Wallet | Long Lasting Premium Fragrance',
    itemSubtitle: 'Oud of Dubai EDP (100 ml) · Classic Brown Leather Wallet · Intense & Iconic Gift Box',
    imageSrc: '/assets/aistudio/71IN6NoZURL._SX522_PIbundle-2_TopRight_0_0_AA522SH20__18dcb356.jpg',
    imageAlt: 'Ajmal Intense Iconic Perfume Gift Set for Men with Oud of Dubai 100 ml Eau de Parfum bottle and brown leather wallet',
    imageBackdropClass: 'bg-white',
    envelopeSubtitle: 'Includes gift box preview, hotspots, and direct Amazon purchase link',
    envelopeBadge: '100ml EDP + Wallet · Ajmal Gift Set',
    hotspots: [
      {
        id: 1,
        xPercent: 39,
        yPercent: 61,
        title: 'Oud of Dubai Eau de Parfum (100 ml)',
        detail: 'Long-lasting premium fragrance with rich, warm Oud of Dubai notes in a dark glass flacon.'
      },
      {
        id: 2,
        xPercent: 72,
        yPercent: 61,
        title: 'Ajmal Classic Leather Wallet',
        detail: 'Sleek stitched brown leather bifold wallet included inside the Intense & Iconic gift box.'
      },
      {
        id: 3,
        xPercent: 22,
        yPercent: 30,
        title: 'Intense & Iconic Presentation Box',
        detail: 'Ready-to-gift 2-pack collector box — no extra gift wrapping stress required.'
      }
    ],
    specs: [
      { label: 'Brand', value: 'Ajmal Perfumes' },
      { label: 'Fragrance', value: 'Oud of Dubai (100 ml)' },
      { label: 'Bonus Gift', value: 'Leather Wallet' },
      { label: 'Preferred Store', value: 'Amazon India' }
    ],
    primaryStoreLabel: 'Amazon',
    primaryStoreUrl: 'https://share.google/4IKqMWg8T8iYLPl3x',
    copyTerm: 'Ajmal Intense Iconic Perfume Gift Set for Men Oud of Dubai 100 ml with Wallet',
    stores: [
      {
        id: 'shodhan-amazon',
        name: 'Amazon India',
        speedLabel: 'Direct Link',
        description: 'Direct link for the Ajmal Intense Iconic Perfume Gift Set (Oud of Dubai 100 ml + Wallet).',
        ctaLabel: 'Buy on Amazon',
        url: 'https://share.google/4IKqMWg8T8iYLPl3x',
        drawReason: 'Policy Card Drawn: Amazon India! Direct product link for Shodhan’s Ajmal gift set.',
        featured: true
      },
      {
        id: 'shodhan-amazon-search',
        name: 'Amazon Backup Search',
        speedLabel: 'Prime Search',
        description: 'Search Ajmal Intense Iconic Perfume Gift Set on Amazon India if pincode stock varies.',
        ctaLabel: 'Search on Amazon',
        url: 'https://www.amazon.in/s?k=Ajmal+Intense+Iconic+Perfume+Gift+Set+Oud+of+Dubai+Wallet',
        drawReason: 'Policy Card Drawn: Amazon Backup Search! Quick stock check.'
      },
      {
        id: 'shodhan-flipkart',
        name: 'Flipkart',
        speedLabel: 'Compare Price',
        description: 'Check Ajmal Oud of Dubai perfume gift sets on Flipkart.',
        ctaLabel: 'Search on Flipkart',
        url: 'https://www.flipkart.com/search?q=Ajmal+Oud+of+Dubai+perfume+gift+set+wallet',
        drawReason: 'Policy Card Drawn: Flipkart! Fast metro dispatch option.'
      }
    ],
    jaNoteTemplate: (alias: string) =>
      `Hey Shodhan! Secret Santa picked up the Ajmal Intense & Iconic Oud of Dubai perfume & wallet gift set for you. Enjoy! — ${alias}`,
    neinMessage: "You wouldn't veto Oud of Dubai and a fresh leather wallet! Switch to ja! or click Amazon."
  },
  ...[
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
      id: 'lenun',
      name: 'Lenun',
      roast: 'Handed Santa a blank cheque and said "give me anything" — brave move at FirstMeridian!'
    },

    {
      id: 'sandeep',
      name: 'Sandeep',
      roast: 'Zero hints, maximum suspense — playing Secret Santa on Extreme Difficulty.'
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
