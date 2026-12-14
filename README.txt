MYLIVEMAX WEBSITE
=================
Open index.html in a browser to preview. Upload every file and the images
folder to your web host for Mylivemax.com.

WHAT TO FILL IN (all in config.js)
- businessName, businessAddress: left empty for now (empty = hidden; the pages
  say "Mylivemax" instead). Type them between the quotes when the client sends them.
- licensedProvider, licenceRef (the provider you resell for and your agreement
  number): also left empty for now, and hidden while empty. Fill in the same way.
- wallets: USDT (TRC20) and BTC are set. Add more coins to the wallets list.
- plans: names, prices, months, devices
- images/wallet-qr.svg (USDT) and images/wallet-btc-qr.svg (BTC) are generated from the addresses. If the address
  ever changes, the QR code must be regenerated too.

The Terms, Privacy and Refund pages are starting templates. Have them checked
for the country you trade in before going live.

POSTERS
- Put poster pictures in images/posters/ (see PUT-POSTERS-HERE.txt there for the
  naming rules), then set the movies and series counts under "popular" in config.js.
