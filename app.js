// Asha static mockup. Plain front-end only: no camera, no network calls, no AI.
// Requests are kept in memory for this page only and "delivery" is simulated with timers.
(function () {
  "use strict";

  var BN = {
    banner: "AetherMind 2026 রাউন্ড ১-এর জন্য স্ট্যাটিক মকআপ। ক্যামেরা, এআই বা কোনো ডেটা পাঠানো হয় না। সব তথ্য নমুনা।",
    navPatient: "রোগী", navCare: "পরিচর্যাকারী", navWell: "সুস্থতা", navAbout: "কীভাবে কাজ করে",
    eyebrow: "চিকিৎসা ও স্বাস্থ্যসেবা · জাতিসংঘ SDG 3.8",
    heroTitle: "যাঁরা কথা বলতে বা নড়তে পারেন না, তাঁদের কণ্ঠ।",
    heroLead: "স্ট্রোক, ALS, সেরিব্রাল পালসি বা মেরুদণ্ডের আঘাতের পর বাংলাদেশে অনেকেই সাহায্য চাইতে পারেন না। আশা ফোনের ক্যামেরাকে সাহায্য চাওয়ার উপায় বানায়: তাকিয়ে, চোখ পিটপিট করে, হাতের ইশারায় বা কয়েকটি কথায়। পরিবারের সদস্য নিজের ফোনে অনুরোধ পান।",
    ctaPatient: "রোগীর স্ক্রিন দেখুন", ctaCare: "পরিচর্যাকারীর দিক দেখুন",
    flowH: "মূল ধাপ",
    s1b: "চাওয়ার উপায় বাছুন।", s1: "চোখ, পলক, হাতের ইশারা বা কণ্ঠ, পরিবারের সাথে একবার সেট করা।",
    s2b: "যা দরকার বাছুন।", s2: "পানি, টয়লেট, ব্যথা, পাশ ফেরানো, পরিবারকে ডাকা, বা বানান করে লেখা।",
    s3b: "নিশ্চিত করুন।", s3: "নিশ্চিত না করা পর্যন্ত কিছু পাঠানো হয় না, তাই ভুল পলকে সতর্কবার্তা যায় না।",
    s4b: "পরিবার জানে।", s4: "পরিচর্যাকারীর ফোনে অনুরোধ আসে; রোগী দেখেন পাঠানো, পৌঁছেছে, দেখেছেন।",
    patEyebrow: "রোগী · রহিমা, ৬২ (নমুনা)", patTitle: "আপনার কী দরকার?",
    mEyes: "চোখ", mHands: "হাত", mVoice: "কণ্ঠ",
    hintEyes: "একটি টাইলের দিকে তাকিয়ে দুবার পলক ফেলুন। এই মকআপে ক্লিক বা ট্যাপ করুন।",
    hintHands: "শেখানো হাতের ইশারা তিনবার ধরে রাখুন। এই মকআপে ক্লিক বা ট্যাপ করুন।",
    hintVoice: "\"পানি\" বা \"ব্যথা\" বলুন, আশা পুরো বাক্য বানিয়ে আপনাকে জিজ্ঞেস করবে। এই মকআপে ক্লিক বা ট্যাপ করুন।",
    nWater: "পানি", nToilet: "টয়লেট", nPain: "আমার ব্যথা হচ্ছে", nTurn: "পাশ ফেরান", nFamily: "পরিবারকে ডাকুন", nType: "বানান করে লিখুন",
    tSent: "পাঠানো হয়েছে", tRecv: "পৌঁছেছে", tAck: "দেখেছেন",
    patFoot: "জরুরি সাহায্য? আশা জরুরি সেবা নয়। ৯৯৯-এ কল করুন।",
    typeEyebrow: "চোখ দিয়ে বানান", typeTitle: "একটি দল, তারপর একটি অক্ষর বাছুন", typeHint: "বড় দলে কম নিখুঁত দৃষ্টি লাগে। শব্দের পরামর্শে পরিশ্রম কমে।",
    tBack: "পেছনে", tSpace: "স্পেস", tDel: "মুছুন", tSend: "পরিবারকে পাঠান",
    cgEyebrow: "পরিচর্যাকারী · করিম (ছেলে, নমুনা)", cgTitle: "অনুরোধ", cgPeople: "যাঁদের দেখাশোনা করেন",
    cgR: "স্ট্রোক থেকে সেরে ওঠা · চোখ ও কণ্ঠ · বাসা, মিরপুর", cgA: "ALS · শুধু চোখ · বাসা, সিলেট", online: "অনলাইন", lastSeen: "২ ঘণ্টা আগে",
    wbEyebrow: "দৈনিক সুস্থতা · নমুনা সপ্তাহ", wbTitle: "ছোট, নিয়মিত অগ্রগতি",
    wbMove: "নড়াচড়া", wbMoveM: "স্ক্রিনে ভঙ্গির পরামর্শসহ চেয়ারে ব্যায়াম", wbFood: "পুষ্টি", wbFoodM: "ছবি দিয়ে বাংলাদেশি খাবার লিখুন: ভাত, ডাল, মাছ, শাক",
    wbBreath: "শ্বাস পরীক্ষা", wbBreathM: "বিশ্রামে প্রতি মিনিটে শ্বাস, পরিবারের সাথে শেয়ার", days: "দিন", chartNote: "প্রতিদিন নির্দেশিত নড়াচড়ার মিনিট (নমুনা)",
    abEyebrow: "আশা কীভাবে কাজ করবে", abTitle: "কম দামি ফোন ও বাংলাভাষীদের জন্য তৈরি", abArch: "পরিকল্পিত কাঠামো (ডিসেম্বর ১১–২০ তৈরি হবে)",
    a1b: "ফোনেই সেন্সিং", a1: "মুখ, চোখ ও হাতের ল্যান্ডমার্ক ব্রাউজারে চলে, তাই ক্যামেরার ছবি ফোন ছাড়ে না।",
    a2b: "অনুরোধ সেবা", a2: "নিশ্চিত অনুরোধ পরিবারের ফোনে পাঠায়, পাঠানো, পৌঁছেছে ও দেখেছেন রসিদসহ।",
    a3b: "বাংলা সহকারী", a3: "অস্পষ্ট কথা বা কয়েকটি শব্দকে পুরো বাক্যে রূপ দেয়, পাঠানোর আগে রোগী নিশ্চিত করেন।",
    a4b: "প্রগ্রেসিভ ওয়েব অ্যাপ", a4: "যেকোনো অ্যান্ড্রয়েড ফোনে লিংক থেকে খোলে; অ্যাপ স্টোর বা বিশেষ যন্ত্র লাগে না।",
    abSdg: "জাতিসংঘ SDG লক্ষ্য 3.8",
    sdg: "সর্বজনীন স্বাস্থ্যসেবার মধ্যে গুরুতর প্রতিবন্ধী মানুষের সেবা পাওয়াও আছে। আমরা মাপব: প্রতি সপ্তাহে আশা ব্যবহারকারী, ৫ মিনিটে সাড়া পাওয়া অনুরোধ, এবং রাতে কম উঠতে হয় বলে জানানো পরিচর্যাকারী।",
    abPlans: "প্ল্যান", pFree: "ফ্রি", pFreeM: "একজন রোগী ও একজন পরিচর্যাকারীর মূল অনুরোধ", pFamily: "প্লাস", pFamilyM: "চোখে টাইপ, সুস্থতা, ৫ জন পর্যন্ত পরিচর্যাকারী",
    pClinic: "প্রো", pClinicM: "একাধিক রোগী, পরিচর্যা দল ও সাপ্তাহিক রিপোর্ট", perMonth: "/মাস",
    abFoot: "আশা একটি সহায়ক যোগাযোগ টুল, চিকিৎসা যন্ত্র বা জরুরি সেবা নয়।",
    dlgText: "করিমকে (ছেলে) পাঠাবেন?", no: "না, ফিরে যান", yes: "হ্যাঁ, পাঠান"
  };
  var EN = {};
  var lang = "en";

  var NEEDS = {
    water: { en: "I need water", bn: "আমার পানি দরকার" },
    toilet: { en: "I need the toilet", bn: "আমার টয়লেটে যাওয়া দরকার" },
    pain: { en: "I am in pain", bn: "আমার ব্যথা হচ্ছে", urgent: true },
    turn: { en: "Please turn me", bn: "আমাকে পাশ ফেরান" },
    family: { en: "Please come to me", bn: "আমার কাছে আসুন" }
  };

  var requests = [
    { text: { en: "Please turn me", bn: "আমাকে পাশ ফেরান" }, who: "Abdul", time: "07:40", ack: true }
  ];

  function t(key) { return lang === "bn" && BN[key] ? BN[key] : EN[key]; }

  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-t]").forEach(function (el) {
      var k = el.getAttribute("data-t");
      if (!(k in EN)) EN[k] = el.textContent;
      el.textContent = t(k);
    });
    document.getElementById("lang").textContent = lang === "bn" ? "English" : "বাংলা";
    renderRequests();
  }

  // Routing
  function route() {
    var path = (location.hash || "#/").slice(1) || "/";
    var found = false;
    document.querySelectorAll(".view").forEach(function (v) {
      var on = v.getAttribute("data-view") === path;
      v.hidden = !on;
      if (on) found = true;
    });
    if (!found) document.querySelector('[data-view="/"]').hidden = false;
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.classList.toggle("on", a.getAttribute("href") === "#" + path);
    });
    window.scrollTo(0, 0);
  }

  // Patient: way to ask
  var hintKey = { eyes: "hintEyes", hands: "hintHands", voice: "hintVoice" };
  EN.hintHands = "Hold a trained hand sign three times. In this mockup, click or tap.";
  EN.hintVoice = "Say \"water\" or \"pain\" and Asha turns it into a full sentence for you to confirm. In this mockup, click or tap.";
  document.querySelectorAll(".mode button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".mode button").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
      b.setAttribute("aria-selected", "true");
      var hint = document.getElementById("modeHint");
      hint.setAttribute("data-t", hintKey[b.dataset.mode]);
      hint.textContent = t(hintKey[b.dataset.mode]);
    });
  });

  // Confirm dialog
  var pending = null;
  var dlg = document.getElementById("dlg");
  function ask(textObj, urgent) {
    pending = { text: textObj, urgent: !!urgent };
    document.getElementById("dlgTitle").textContent = "“" + textObj[lang] + "”";
    dlg.hidden = false;
    document.getElementById("dlgYes").focus();
  }
  document.getElementById("dlgNo").addEventListener("click", function () { dlg.hidden = true; pending = null; });
  document.getElementById("dlgYes").addEventListener("click", function () {
    dlg.hidden = true;
    if (pending) send(pending);
    pending = null;
  });

  document.querySelectorAll(".tile[data-need]").forEach(function (b) {
    b.addEventListener("click", function () {
      var n = NEEDS[b.dataset.need];
      ask({ en: n.en, bn: n.bn }, n.urgent);
    });
  });

  // Simulated delivery
  var timers = [];
  function send(p) {
    var now = new Date();
    var req = { text: p.text, who: "Rahima", time: pad(now.getHours()) + ":" + pad(now.getMinutes()), ack: false, urgent: p.urgent };
    requests.unshift(req);
    renderRequests();
    timers.forEach(clearTimeout); timers = [];
    var box = document.getElementById("status");
    box.hidden = false;
    document.getElementById("statusMsg").textContent = "“" + p.text[lang] + "”";
    ["tSent", "tRecv", "tAck"].forEach(function (id) { document.getElementById(id).classList.remove("done"); });
    step("tSent", 300);
    step("tRecv", 1500);
    timers.push(setTimeout(function () { req.ack = true; renderRequests(); document.getElementById("tAck").classList.add("done"); }, 3500));
    if (location.hash !== "#/patient") location.hash = "#/patient";
  }
  function step(id, ms) { timers.push(setTimeout(function () { document.getElementById(id).classList.add("done"); }, ms)); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function renderRequests() {
    var ul = document.getElementById("requests");
    ul.innerHTML = "";
    requests.forEach(function (r, i) {
      var li = document.createElement("li");
      var d = document.createElement("div");
      var b = document.createElement("b"); b.textContent = "“" + r.text[lang] + "”";
      var m = document.createElement("span"); m.className = "meta"; m.textContent = r.who + " · " + r.time;
      d.appendChild(b); d.appendChild(m); li.appendChild(d);
      if (r.ack) {
        var s = document.createElement("span"); s.className = "pill ok"; s.textContent = lang === "bn" ? "দেখেছেন" : "Acknowledged"; li.appendChild(s);
      } else {
        var btn = document.createElement("button"); btn.className = "btn primary"; btn.type = "button";
        btn.textContent = lang === "bn" ? "আসছি" : "I'm coming";
        btn.addEventListener("click", function () { requests[i].ack = true; renderRequests(); });
        if (r.urgent) { var u = document.createElement("span"); u.className = "pill urgent"; u.textContent = lang === "bn" ? "জরুরি" : "Urgent"; li.appendChild(u); }
        li.appendChild(btn);
      }
      ul.appendChild(li);
    });
  }

  // Eye typing: letter groups -> letters, plus word suggestions (a fixed sample list, no model).
  var GROUPS = ["ABCDE", "FGHIJ", "KLMNO", "PQRST", "UVWXYZ"];
  var WORDS = ["WATER", "PAIN", "TOILET", "THANK YOU", "COLD", "HOT", "TIRED", "HUNGRY", "MEDICINE", "TURN ME", "LIGHT OFF", "YES", "NO", "LOVE YOU"];
  var typed = "";
  var openGroup = null;
  function renderTyping() {
    document.getElementById("typed").textContent = typed;
    var g = document.getElementById("groups");
    g.innerHTML = "";
    var items = openGroup ? openGroup.split("") : GROUPS;
    items.forEach(function (label) {
      var b = document.createElement("button");
      b.className = "btn"; b.type = "button"; b.textContent = label;
      b.addEventListener("click", function () {
        if (openGroup) { typed += label; openGroup = null; } else { openGroup = label; }
        renderTyping();
      });
      g.appendChild(b);
    });
    var last = typed.split(" ").pop();
    var s = document.getElementById("suggest");
    s.innerHTML = "";
    if (last) {
      WORDS.filter(function (w) { return w.indexOf(last) === 0; }).slice(0, 3).forEach(function (w) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = w;
        b.addEventListener("click", function () { typed = typed.slice(0, typed.length - last.length) + w + " "; openGroup = null; renderTyping(); });
        s.appendChild(b);
      });
    }
  }
  document.getElementById("back").addEventListener("click", function () { openGroup = null; renderTyping(); });
  document.getElementById("space").addEventListener("click", function () { typed += " "; renderTyping(); });
  document.getElementById("del").addEventListener("click", function () { typed = typed.slice(0, -1); renderTyping(); });
  document.getElementById("sendTyped").addEventListener("click", function () {
    var msg = typed.trim();
    if (!msg) return;
    ask({ en: msg, bn: msg }, false);
    typed = ""; openGroup = null; renderTyping();
  });

  document.getElementById("lang").addEventListener("click", function () { lang = lang === "en" ? "bn" : "en"; applyLang(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !dlg.hidden) { dlg.hidden = true; pending = null; } });
  window.addEventListener("hashchange", route);

  applyLang();
  renderTyping();
  route();
})();
