/*
 * MYLIVEMAX SITE SETTINGS
 * -----------------------
 * Edit the values below. Every page reads from this one file, so you only
 * change things here. Anything marked "FILL IN" is a placeholder.
 */
window.SITE = {
  brand: "Mylivemax",
  domain: "Mylivemax.com",

  // Legal / business details (shown in the footer and legal pages).
  // Left empty for now: while empty, the pages say "Mylivemax" instead of a
  // business name and the address line is hidden. Type them between the quotes
  // when the client sends them, e.g. businessName: "Example Media Ltd",
  businessName: "",
  businessAddress: "",
  // Licensed provider and licence / reseller agreement number. Also left empty
  // for now: while empty, the "authorised reseller of ..." and licence lines
  // are hidden. Type them between the quotes when the client sends them.
  licensedProvider: "",
  licenceRef: "",

  // Contact (used for the payment-proof buttons too)
  email: "ngugif190@gmail.com",
  whatsapp: "254718873276",             // country code + number, digits only
  whatsappDisplay: "+254 718 873 276",  // the same number, written for people to read

  // Crypto wallets. Customers pick one on the payment section.
  // Each QR image must be regenerated if its address changes.
  wallets: [
    { coin: "USDT", network: "TRC20 (Tron)",    address: "TUzTviwVZW2P3ve6PhudKsxGBkVXduAGwe", qr: "images/wallet-qr.svg" },
    { coin: "BTC",  network: "Bitcoin",         address: "1WBKqoiJdDpQxp5gHxW8vtwyg5u3DC6F6",  qr: "images/wallet-btc-qr.svg" }
  ],

  currency: "$",
  // Plans: edit names, prices and device counts. "popular" highlights one card.
  plans: [
    { id: "1m",  name: "1 Month",   months: 1,  price: 26, devices: 1 },
    { id: "3m",  name: "3 Months",  months: 3,  price: 46, devices: 1 },
    { id: "6m",  name: "6 Months",  months: 6,  price: 59, devices: 2, popular: true },
    { id: "12m", name: "12 Months", months: 12, price: 79, devices: 2 }
  ],

  // Popular movies & series: two rows of posters that scroll by themselves.
  // Put the pictures in images/posters/ named movie-1.jpg, movie-2.jpg ...
  // and series-1.jpg, series-2.jpg ... (.jpg, .jpeg, .png or .webp all work).
  // Then set how many of each you added:
  popular: {
    folder: "images/posters/",
    movies: 10,          // number of movie posters
    series: 10,          // number of series posters
    // Names of the movie posters, in order: the 1st name is movie-1, the 2nd is movie-2 ...
    // (used as the picture's description for screen readers and search engines)
    movieTitles: [
      "Bad Day",              // movie-1
      "The Man with the Bag", // movie-2
      "Trinity",              // movie-3
      "Dune: Part Three",     // movie-4
      "Avengers: Doomsday",   // movie-5
      "Spider-Man: Brand New Day", // movie-6
      "Lord of War",          // movie-7
      "Jaws",                 // movie-8
      "Street Fighter",       // movie-9
      "Back to the Future"    // movie-10
    ],
    seriesTitles: [
      "Black Doves",                  // series-1
      "Dexter: Resurrection",         // series-2
      "The Rings of Power",           // series-3
      "Outer Banks",                  // series-4
      "1899",                         // series-5
      "Blade Runner 2099",            // series-6
      "Avatar: The Last Airbender",   // series-7
      "Pride and Prejudice",          // series-8
      "Wednesday",                    // series-9
      "Stranger Things"               // series-10
    ],
    secondsPerPoster: 3.5 // scroll speed: bigger number = slower
  },

  lastUpdated: "8 December 2026"
};
