/*
 * Mylivemax help chat.
 * A built-in assistant that answers common questions from the details in
 * config.js and passes anything else to WhatsApp or Gmail. No server needed.
 * To change an answer, edit the "topics" list below.
 */
(function () {
  var S = window.SITE || {};
  var home = /(^|\/)(terms|privacy|refund)\.html/i.test(location.pathname) ? "index.html" : "";

  function esc(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }
  function wa(text) { return "https://wa.me/" + String(S.whatsapp || "").replace(/\D/g, "") + (text ? "?text=" + encodeURIComponent(text) : ""); }
  function mail(subject) { return "mailto:" + S.email + "?subject=" + encodeURIComponent(subject || (S.brand + " question")); }
  function money(n) { return (S.currency || "$") + n; }

  function plansText() {
    return (S.plans || []).map(function (p) {
      var per = p.months > 1 ? " (" + money((p.price / p.months).toFixed(2).replace(/\.00$/, "")) + " a month)" : "";
      return "<li><b>" + esc(p.name) + "</b>: " + money(p.price) + per + ", " + p.devices + (p.devices === 1 ? " device" : " devices") + "</li>";
    }).join("");
  }
  function walletsText() {
    return (S.wallets || []).map(function (w) {
      return "<li><b>" + esc(w.coin) + "</b> on " + esc(w.network) + "</li>";
    }).join("");
  }
  function contactButtons(note) {
    return '<div class="chat-actions">' +
      '<a class="chat-act wa" target="_blank" rel="noopener" href="' + esc(wa("Hi " + S.brand + ", " + (note || "I have a question."))) + '">WhatsApp us</a>' +
      '<a class="chat-act mail" href="' + esc(mail()) + '">Email us</a></div>';
  }
  function link(hash, label) { return '<a class="chat-link" href="' + home + hash + '">' + label + "</a>"; }

  // Each topic: words that trigger it, and the answer.
  var topics = [
    { words: ["price", "prices", "cost", "how much", "plan", "plans", "package", "subscription", "cheap", "month", "year", "pay for"],
      answer: function () { return "Here are our plans. Each is a single payment and does not renew automatically:<ul>" + plansText() + "</ul>" + link("#plans", "See all plans"); } },
    { words: ["pay", "payment", "crypto", "usdt", "btc", "bitcoin", "wallet", "address", "trc20", "tron", "coin", "send money"],
      answer: function () { return "We take payment in crypto:<ul>" + walletsText() + "</ul>Pick your plan and coin in the payment section. It shows the exact wallet address and QR code. Only send the coin on the network shown, or the payment can be lost.<br>" + link("#pay", "Go to payment"); } },
    { words: ["screenshot", "proof", "paid", "after paying", "confirm", "receipt", "transaction"],
      answer: function () { return "After paying, send a screenshot of the transaction by Gmail to <b>" + esc(S.email) + "</b> and on WhatsApp to <b>" + esc(S.whatsappDisplay) + "</b>. The buttons in the payment section open a message with your plan already filled in." + contactButtons("I have paid and here is my screenshot."); } },
    { words: ["how long", "activation", "activate", "when will", "waiting", "login", "details", "account"],
      answer: function () { return "Once your screenshot arrives and the payment shows on the blockchain, we usually send your login and setup guide within a few hours during working hours. Still waiting? Message us:" + contactButtons("I am waiting for my activation."); } },
    { words: ["device", "devices", "tv", "smart tv", "phone", "android", "iphone", "ios", "firestick", "fire tv", "box", "laptop", "computer", "pc", "tablet", "mac", "screens"],
      answer: function () { return "Mylivemax works on Smart TVs, Android TV boxes, Fire TV sticks, phones, tablets and computers. The number of devices you can watch on at the same time depends on your plan:<ul>" + plansText() + "</ul>"; } },
    { words: ["setup", "set up", "install", "app", "how to watch", "configure", "player"],
      answer: function () { return "When your account is active we send your login with step-by-step setup instructions for your device. If you get stuck, we will walk you through it on WhatsApp." + contactButtons("I need help setting up."); } },
    { words: ["internet", "speed", "mbps", "buffer", "buffering", "freez", "lag", "slow", "quality", "hd", "4k"],
      answer: function () { return "For smooth HD we suggest at least 15 Mbps. If you see buffering, restart your router and device, and use a cable instead of Wi-Fi if you can. Still having trouble? Tell us your device and we will help." + contactButtons("I have a buffering problem."); } },
    { words: ["refund", "money back", "cancel", "return"],
      answer: function () { return "You get a full refund if we cannot activate your service within 48 hours of confirming payment, and a part refund if it keeps failing on a supported device and we cannot fix it within 3 days. Full details are in our " + '<a class="chat-link" href="refund.html">Refund Policy</a>.'; } },
    { words: ["renew", "auto", "automatic", "expire", "extend"],
      answer: function () { return "Plans never renew automatically. We will message you before yours ends, and you can renew by paying for a new plan the same way."; } },
    { words: ["channel", "channels", "sport", "sports", "football", "match", "movie", "movies", "series", "show", "news", "kids", "vod"],
      answer: function () { return "Every plan includes live TV, sports, news and kids channels, plus our movie and series library. Have a look at what is popular right now:<br>" + link("#popular", "Popular movies and series"); } },
    { words: ["human", "agent", "person", "someone", "talk", "contact", "whatsapp", "email", "gmail", "call", "number", "support", "help me"],
      answer: function () { return "Of course. You can reach our team here:" + contactButtons(); } },
    { words: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "jambo", "habari"],
      answer: function () { return "Hello! How can I help you today? You can ask about prices, paying with crypto, devices or setup."; } },
    { words: ["thank", "thanks", "asante", "ok", "okay", "great", "cool"],
      answer: function () { return "You're welcome! Anything else I can help with?"; } }
  ];

  var quick = ["Prices", "How do I pay?", "I've paid, what next?", "Which devices work?", "Talk to a person"];

  function reply(q) {
    var t = " " + q.toLowerCase().replace(/[^a-z0-9 ]/g, " ") + " ";
    var best = null, bestScore = 0;
    topics.forEach(function (tp) {
      var score = 0;
      tp.words.forEach(function (w) { if (t.indexOf(" " + w) !== -1) score += w.indexOf(" ") !== -1 ? 2 : 1; });
      if (score > bestScore) { bestScore = score; best = tp; }
    });
    if (best) return best.answer();
    return "Sorry, I'm not sure about that one. Our team can answer it for you:" + contactButtons(q);
  }

  // ---- build the widget ----
  var launcher = document.createElement("button");
  launcher.className = "chat-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Open help chat");
  launcher.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 4V6a2 2 0 0 1 2-2z"/></svg><span>Help</span>';

  var panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Mylivemax help chat");
  panel.innerHTML =
    '<div class="chat-head"><div><b>' + esc(S.brand || "Help") + ' assistant</b><span>Instant answers · team on WhatsApp</span></div>' +
    '<button type="button" class="chat-close" aria-label="Close chat">×</button></div>' +
    '<div class="chat-body" aria-live="polite"></div>' +
    '<div class="chat-quick"></div>' +
    '<form class="chat-form"><input type="text" placeholder="Type your question…" aria-label="Your question" maxlength="300"><button type="submit" aria-label="Send">➤</button></form>';

  document.body.appendChild(panel);
  document.body.appendChild(launcher);

  var body = panel.querySelector(".chat-body");
  var form = panel.querySelector(".chat-form");
  var input = form.querySelector("input");
  var quickEl = panel.querySelector(".chat-quick");

  function add(html, who) {
    var m = document.createElement("div");
    m.className = "chat-msg " + who;
    m.innerHTML = html;
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
    return m;
  }
  function ask(q) {
    q = q.trim();
    if (!q) return;
    add(esc(q), "me");
    var typing = add('<span class="dots"><i></i><i></i><i></i></span>', "bot");
    setTimeout(function () { typing.innerHTML = reply(q); body.scrollTop = body.scrollHeight; }, 450);
  }

  quick.forEach(function (q) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "chat-chip"; b.textContent = q;
    b.addEventListener("click", function () { ask(q); });
    quickEl.appendChild(b);
  });

  var started = false;
  function open() {
    panel.classList.add("open");
    launcher.classList.add("hidden");
    if (!started) {
      started = true;
      add("Hi! I'm the " + esc(S.brand) + " assistant, an automated helper. Ask me about prices, paying with crypto, devices or setup. For anything else I'll connect you with our team.", "bot");
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { panel.classList.remove("open"); launcher.classList.remove("hidden"); launcher.focus(); }

  launcher.addEventListener("click", open);
  panel.querySelector(".chat-close").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) close(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); input.value = ""; });
  body.addEventListener("click", function (e) {
    if (e.target.classList && e.target.classList.contains("chat-link") && window.innerWidth < 720) close();
  });
})();
