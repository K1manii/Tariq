/*
 * MYLIVEMAX SITE SETTINGS
 * -----------------------
 * Edit the values below. Every page reads from this one file, so you only
 * change things here. Anything marked "FILL IN" is a placeholder.
 */
window.SITE = {
  brand: "Mylivemax",
  domain: "Mylivemax.com",

  // Legal / business details (shown in the footer and legal pages)
  businessName: "FILL IN: Registered business name",
  businessAddress: "FILL IN: Business address",
  licensedProvider: "FILL IN: Name of the licensed content provider",
  licenceRef: "FILL IN: Licence or reseller agreement number",

  // Contact (used for the payment-proof buttons too)
  email: "yourname@gmail.com",          // FILL IN: your Gmail address
  whatsapp: "254700000000",             // FILL IN: WhatsApp number, country code, digits only, no + or spaces
  whatsappDisplay: "+254 700 000 000",  // FILL IN: the same number, written for people to read

  // Crypto payment
  cryptoCoin: "USDT",                   // FILL IN: e.g. USDT, BTC
  cryptoNetwork: "TRC20 (Tron)",        // FILL IN: network the wallet is on
  walletAddress: "FILL-IN-YOUR-WALLET-ADDRESS",
  walletQr: "images/wallet-qr.svg",     // FILL IN: replace with a picture of your wallet's QR code

  currency: "$",
  // Plans: edit names, prices and device counts. "popular" highlights one card.
  plans: [
    { id: "1m",  name: "1 Month",   months: 1,  price: 15, devices: 1 },
    { id: "3m",  name: "3 Months",  months: 3,  price: 35, devices: 1 },
    { id: "6m",  name: "6 Months",  months: 6,  price: 55, devices: 2, popular: true },
    { id: "12m", name: "12 Months", months: 12, price: 90, devices: 2 }
  ],

  lastUpdated: "8 December 2026"
};
