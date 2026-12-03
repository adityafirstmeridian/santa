export interface StoreOption {
  id: 'zepto' | 'flipkart' | 'firstcry' | 'amazon';
  name: string;
  speedLabel: string;
  description: string;
  ctaLabel: string;
  url: string;
  drawReason: string;
  featured?: boolean;
}

export const ZEPTO_PRODUCT_URL =
  'https://www.zepto.com/pn/awestuffs-secret-hitler-strategy-party-board-game-fast-paced-family-game-4-to-10-players/pvid/7080aca8-863e-4fde-8abc-fd91cc3c4682?srsltid=AYCX9vKQL0wO2qulQShSP2U57B7KnIYe6NBYKl1kJ2Zlryh9HLT2757feqc';

export const FLIPKART_PRODUCT_URL =
  'https://www.flipkart.com/nvf-toys-secret-hitler-card-game-board-accessories/p/itme107dd3110554?pid=BDGH8KEWXHEZR2P8&lid=LSTBDGH8KEWXHEZR2P8OH98UZ&marketplace=FLIPKART&cmpid=content_board-game_8965229628_gmc';

export const FIRSTCRY_PRODUCT_URL =
  'https://www.firstcry.com/kids-mandi/kids-mandi-secret-hitler-strategy-party-board-game-multicolor/21303753/product-detail?ref=GoogleShopping_5_103&srsltid=AYCX9vJ24h0a0Vx9dz02ovOnBXlqouaFWBPB99FOLj3NaB5m_2qhgAmgq8Q';

export const AMAZON_SEARCH_URL = 'https://www.amazon.in/s?k=Secret+Hitler+board+game';

export const STORE_OPTIONS: StoreOption[] = [
  {
    id: 'zepto',
    name: 'Zepto',
    speedLabel: '10-Min Express',
    description: 'Direct product link for Awestuffs Secret Hitler (4–10 players). Fastest doorstep delivery.',
    ctaLabel: 'Open on Zepto',
    url: ZEPTO_PRODUCT_URL,
    drawReason: 'Policy Card Drawn: Zepto! Direct product link with 10-minute stealth delivery.',
    featured: true
  },
  {
    id: 'flipkart',
    name: 'Flipkart',
    speedLabel: 'Direct Listing',
    description: 'Direct link to NVF Toys Secret Hitler Card Game & Board Accessories with Flipkart Assured shipping.',
    ctaLabel: 'Open on Flipkart',
    url: FLIPKART_PRODUCT_URL,
    drawReason: 'Policy Card Drawn: Flipkart! Direct product listing ready for fast dispatch.'
  },
  {
    id: 'firstcry',
    name: 'FirstCry',
    speedLabel: 'Direct Listing',
    description: 'Direct product page for Kids Mandi Secret Hitler Strategy Party Board Game (Multicolor).',
    ctaLabel: 'Open on FirstCry',
    url: FIRSTCRY_PRODUCT_URL,
    drawReason: 'Policy Card Drawn: FirstCry! Direct multicolor strategy edition listing.'
  },
  {
    id: 'amazon',
    name: 'Amazon India',
    speedLabel: 'Prime Backup',
    description: 'Search results fallback if any direct listing goes out of stock in your delivery pincode.',
    ctaLabel: 'Open on Amazon',
    url: AMAZON_SEARCH_URL,
    drawReason: 'Policy Card Drawn: Amazon! Easy Prime delivery and built-in gift wrapping.'
  }
];
