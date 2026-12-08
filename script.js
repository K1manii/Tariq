(function () {
  var S = window.SITE || {};
  var $$ = function (sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); };

  // Fill text placeholders: <span data-site="businessName"></span>
  $$("[data-site]").forEach(function (el) {
    var v = S[el.getAttribute("data-site")];
    if (v !== undefined) el.textContent = v;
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

  // Payment proof links include the chosen plan
  function chosenPlan() {
    if (!pick || !S.plans) return null;
    for (var i = 0; i < S.plans.length; i++) if (S.plans[i].id === pick.value) return S.plans[i];
    return null;
  }
  function updateProof() {
    var p = chosenPlan();
    var planText = p ? p.name + " (" + S.currency + p.price + ")" : "";
    var msg = "Hi " + S.brand + ", I have paid for the " + planText + " plan with " + S.cryptoCoin +
      ". My transaction screenshot is attached.\n\nName:\nDevice I will watch on:\nTransaction ID (optional):";
    $$("[data-proof=email]").forEach(function (a) { a.href = mailLink("Payment proof – " + planText, msg); });
    $$("[data-proof=whatsapp]").forEach(function (a) { a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener"; });
  }
  if (pick) pick.addEventListener("change", updateProof);
  updateProof();

  // Wallet
  var qr = document.getElementById("wallet-qr");
  if (qr && S.walletQr) qr.src = S.walletQr;
  var copy = document.getElementById("copy-wallet");
  if (copy) copy.addEventListener("click", function () {
    var done = function () { copy.textContent = "Copied"; setTimeout(function () { copy.textContent = "Copy"; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(S.walletAddress).then(done, done);
    else {
      var t = document.createElement("textarea"); t.value = S.walletAddress; document.body.appendChild(t);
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
