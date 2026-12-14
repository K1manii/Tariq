(function () {
  var S = window.SITE || {};
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  var filled = function (key) { return typeof S[key] === "string" ? S[key].trim() !== "" : S[key] !== undefined; };

  // Fill text placeholders: <span data-site="businessName"></span>
  // data-fallback="brand" shows another setting when this one is left empty.
  // If both are empty, any text already written inside the span stays.
  $$("[data-site]").forEach(function (el) {
    var key = el.getAttribute("data-site"), alt = el.getAttribute("data-fallback");
    if (!filled(key) && alt && filled(alt)) key = alt;
    if (filled(key)) el.textContent = S[key];
  });

  // Hide a piece of text while its setting is empty: <span data-show-if="businessAddress">
  $$("[data-show-if]").forEach(function (el) {
    if (!filled(el.getAttribute("data-show-if"))) el.parentNode.removeChild(el);
  });

  function waLink(text) {
    return "https://wa.me/" + String(S.whatsapp).replace(/\D/g, "") + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  function mailLink(subject, body) {
    return "mailto:" + S.email + "?subject=" + encodeURIComponent(subject || "") + "&body=" + encodeURIComponent(body || "");
  }

  $$("[data-link=email]").forEach(function (a) { a.href = mailLink(S.brand + " enquiry", ""); });
  $$("[data-link=whatsapp]").forEach(function (a) {
    a.href = waLink("Hi " + S.brand + ", I have a question.");
    a.target = "_blank"; a.rel = "noopener";
  });

  // Plans
  var plansEl = document.getElementById("plans-grid");
  var pick = document.getElementById("plan-pick");
  if (plansEl && S.plans) {
    S.plans.forEach(function (p) {
      var perMonth = (p.price / p.months).toFixed(2).replace(/\.00$/, "");
      var card = document.createElement("div");
      card.className = "card plan" + (p.popular ? " popular" : "");
      card.innerHTML =
        (p.popular ? '<span class="badge">Most popular</span>' : "") +
        "<h3>" + p.name + "</h3>" +
        '<div class="price">' + S.currency + p.price + "</div>" +
        '<div class="per">One payment for ' + p.months + (p.months === 1 ? " month" : " months") +
        (p.months > 1 ? " (" + S.currency + perMonth + " a month)" : "") + "</div>" +
        "<ul>" +
        "<li>Live TV, sports, news and kids channels</li>" +
        "<li>Movie and series library</li>" +
        "<li>HD and Full HD where available</li>" +
        "<li>" + p.devices + (p.devices === 1 ? " device" : " devices") + " at a time</li>" +
        "<li>Setup help on WhatsApp</li>" +
        "</ul>" +
        '<a class="btn ' + (p.popular ? "btn-primary" : "btn-ghost") + ' btn-block" href="#pay" data-plan="' + p.id + '">Choose ' + p.name + "</a>";
      plansEl.appendChild(card);
    });
  }
  if (pick && S.plans) {
    S.plans.forEach(function (p) {
      var o = document.createElement("option");
      o.value = p.id;
      o.textContent = p.name + " – " + S.currency + p.price;
      if (p.popular) o.selected = true;
      pick.appendChild(o);
    });
  }
  $$("[data-plan]").forEach(function (a) {
    a.addEventListener("click", function () { if (pick) { pick.value = a.getAttribute("data-plan"); updateProof(); } });
  });

  // Popular movies & series: auto-scrolling poster rows
  var P = S.popular || {};
  var exts = P.extensions || ["jpg", "jpeg", "png", "webp"];
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var grads = [["#2ee6c5","#145f54"],["#ffb547","#8a4a0c"],["#7a8cff","#2c3680"],["#ff6b8b","#7d2236"],["#55c7ff","#164f6e"],["#b38cff","#45297d"]];

  function posterCard(prefix, n) {
    var card = document.createElement("div");
    card.className = "poster";
    var img = document.createElement("img");
    var names = (prefix === "movie" ? P.movieTitles : P.seriesTitles) || [];
    var name = names[n - 1];
    img.alt = name ? name + " poster" : (prefix === "movie" ? "Movie" : "Series") + " poster";
    if (name) card.title = name;
    img.loading = "eager";
    img.decoding = "async";
    var k = 0;
    img.onerror = function () {
      k++;
      if (k < exts.length) { img.src = (P.folder || "images/posters/") + prefix + "-" + n + "." + exts[k]; return; }
      // No picture found: show a coloured placeholder instead
      var g = grads[(n - 1) % grads.length];
      card.innerHTML = '<div class="art" style="background:linear-gradient(160deg,' + g[0] + "," + g[1] + ')"><span>' + prefix + "-" + n + ".jpg</span></div>";
    };
    img.src = (P.folder || "images/posters/") + prefix + "-" + n + "." + exts[0];
    card.appendChild(img);
    return card;
  }

  $$(".marquee").forEach(function (m) {
    var kind = m.getAttribute("data-kind");
    var prefix = kind === "movies" ? "movie" : "series";
    var count = parseInt(P[kind], 10) || 0;
    var track = m.querySelector(".marquee-track");
    if (!track || !count) { m.style.display = "none"; return; }
    var i;
    for (i = 1; i <= count; i++) track.appendChild(posterCard(prefix, i));
    if (reduce) { m.classList.add("static"); return; }
    // Second copy so the loop is seamless
    for (i = 1; i <= count; i++) {
      var c = posterCard(prefix, i);
      c.setAttribute("aria-hidden", "true");
      track.appendChild(c);
    }
    track.style.animationDuration = Math.max(20, count * (P.secondsPerPoster || 3.5)) + "s";
    // Pause while a finger is on it
    m.addEventListener("touchstart", function () { m.classList.add("paused"); }, { passive: true });
    m.addEventListener("touchend", function () { m.classList.remove("paused"); });
    m.addEventListener("touchcancel", function () { m.classList.remove("paused"); });
  });

  // Start moving only when the visitor reaches the section
  var popSec = document.getElementById("popular");
  if (popSec && !reduce) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { popSec.classList.toggle("in-view", e.isIntersecting); });
      }, { threshold: 0.2 }).observe(popSec);
    } else {
      popSec.classList.add("in-view");
    }
  }

  // Payment proof links include the chosen plan
  function chosenPlan() {
    if (!pick || !S.plans) return null;
    for (var i = 0; i < S.plans.length; i++) if (S.plans[i].id === pick.value) return S.plans[i];
    return null;
  }
  function updateProof() {
    var p = chosenPlan();
    var planText = p ? p.name + " (" + S.currency + p.price + ")" : "";
    var w = activeWallet();
    var msg = "Hi " + S.brand + ", I have paid for the " + planText + " plan with " + (w ? w.coin + " on " + w.network : "crypto") +
      ". My transaction screenshot is attached.\n\nName:\nDevice I will watch on:\nTransaction ID (optional):";
    $$("[data-proof=email]").forEach(function (a) { a.href = mailLink("Payment proof – " + planText, msg); });
    $$("[data-proof=whatsapp]").forEach(function (a) { a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener"; });
  }
  if (pick) pick.addEventListener("change", updateProof);

  // Wallets
  var wallets = S.wallets || [];
  var walletIdx = 0;
  function activeWallet() { return wallets[walletIdx] || null; }
  function showWallet(i) {
    walletIdx = i;
    var w = activeWallet();
    if (!w) return;
    $$("[data-wallet]").forEach(function (el) { el.textContent = w[el.getAttribute("data-wallet")] || ""; });
    var qr = document.getElementById("wallet-qr");
    if (qr) { qr.src = w.qr; qr.alt = w.coin + " wallet QR code"; }
    $$("#coin-tabs .tab").forEach(function (b, j) {
      b.classList.toggle("active", j === i); b.setAttribute("aria-selected", j === i ? "true" : "false");
    });
    updateProof();
  }
  var coinTabs = document.getElementById("coin-tabs");
  if (coinTabs) wallets.forEach(function (w, i) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "tab"; b.setAttribute("role", "tab");
    b.textContent = w.coin + " · " + w.network;
    b.addEventListener("click", function () { showWallet(i); });
    coinTabs.appendChild(b);
  });
  var coinsList = document.getElementById("coins-list");
  if (coinsList) coinsList.textContent = wallets.map(function (w) { return w.coin + " on " + w.network; }).join(" and ");
  showWallet(0);
  var copy = document.getElementById("copy-wallet");
  if (copy) copy.addEventListener("click", function () {
    var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(activeWallet().address).then(done, done);
    else {
      var t = document.createElement("textarea"); t.value = activeWallet().address; document.body.appendChild(t);
      t.select(); try { document.execCommand("copy"); } catch (e) {} document.body.removeChild(t); done();
    }
  });

  // Mobile menu
  var tog = document.querySelector(".menu-toggle"), nav = document.querySelector("nav.main");
  if (tog && nav) {
    tog.addEventListener("click", function () { nav.classList.toggle("open"); });
    $$("nav.main a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); }); });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
