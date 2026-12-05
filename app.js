// Asha static mockup. Plain front-end only: no camera, no network calls, no AI.
// FaceSpeak and FingerSpeak on the patient screen are scripted SVG animations, not tracking.
// Requests are kept in memory for this page only and "delivery" is simulated with timers.
(function () {
  "use strict";

  var BN = {
    banner: "AetherMind 2026 রাউন্ড ১-এর জন্য স্ট্যাটিক মকআপ। ক্যামেরা, এআই বা কোনো ডেটা পাঠানো হয় না। মুখ ও হাতের ট্র্যাকিং সিমুলেটেড অ্যানিমেশন, সব তথ্য নমুনা।",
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
    mEyes: "ফেসস্পিক", mHands: "ফিঙ্গারস্পিক", mVoice: "কণ্ঠ",
    sTracking: "ট্র্যাক করছে", camTag: "সিমুলেটেড ক্যামেরা · কোনো ভিডিও নেওয়া হয় না", demo: "▶ ডেমো চালান",
    hintEyes: "একটি টাইলের দিকে তাকিয়ে দুবার পলক ফেলুন; লম্বা পলকে পাঠানো হয়। অথবা টাইলে ট্যাপ করুন।",
    hintHands: "পরিবারের সাথে শেখানো হাতের ইশারা ধরে রাখুন; 👍 দেখালে পাঠানো হয়। অথবা টাইলে ট্যাপ করুন।",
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
    if (typeof setMode === "function" && svg) setMode(mode);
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
  EN.hintHands = "Hold a hand sign the family set up with you; thumbs up sends. Or tap a tile.";
  EN.hintVoice = "Say \"water\" or \"pain\" and Asha turns it into a full sentence for you to confirm. In this mockup, click or tap.";
  document.querySelectorAll(".mode button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".mode button").forEach(function (x) { x.setAttribute("aria-selected", "false"); });
      b.setAttribute("aria-selected", "true");
      var hint = document.getElementById("modeHint");
      hint.setAttribute("data-t", hintKey[b.dataset.mode]);
      hint.textContent = t(hintKey[b.dataset.mode]);
      setMode(b.dataset.mode);
    });
  });

  // Confirm dialog
  var pending = null;
  var dlg = document.getElementById("dlg");
  var dlgHow = document.getElementById("dlgHow");
  function resetDlgExtras() {
    dlgHow.hidden = true;
    document.getElementById("dlgSim").hidden = true;
    document.getElementById("dlgMeterWrap").hidden = true;
    document.getElementById("dlgMeter").style.width = "0";
  }
  function ask(textObj, urgent, how, simLabel) {
    pending = { text: textObj, urgent: !!urgent };
    document.getElementById("dlgTitle").textContent = "“" + textObj[lang] + "”";
    resetDlgExtras();
    if (how) { dlgHow.textContent = how; dlgHow.hidden = false; }
    if (simLabel) { var sb = document.getElementById("dlgSim"); sb.textContent = simLabel; sb.hidden = false; }
    dlg.hidden = false;
    document.getElementById("dlgYes").focus();
  }
  document.getElementById("dlgNo").addEventListener("click", function () { dlg.hidden = true; pending = null; resetDlgExtras(); runId++; });
  document.getElementById("dlgYes").addEventListener("click", function () {
    dlg.hidden = true;
    resetDlgExtras();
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

  // ---------------------------------------------------------------------------
  // Simulated FaceSpeak and FingerSpeak.
  // These are drawings moved by a script, so judges can see the flow. No camera
  // is opened, no image is read and no model runs. In the build phase
  // (Dec 11-20) the same screen will be driven by on-device face and hand landmarks.
  // ---------------------------------------------------------------------------
  var SVGNS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("senseSvg");
  var senseBox = document.getElementById("sense");
  var ring = document.getElementById("gazeRing");
  var mode = "eyes";
  var runId = 0;
  var NEEDKEY = { water: "nWater", toilet: "nToilet", pain: "nPain", turn: "nTurn", family: "nFamily" };
  var TXT = {
    faceFound: { en: "Face found", bn: "মুখ পাওয়া গেছে" },
    faceSub: { en: "Look at a tile, then blink twice", bn: "টাইলের দিকে তাকান, তারপর দুবার পলক" },
    handFound: { en: "Hand found", bn: "হাত পাওয়া গেছে" },
    handSub: { en: "Hold a sign for three counts", bn: "ইশারাটি তিন গোনা ধরে রাখুন" },
    looking: { en: "Looking at: ", bn: "তাকিয়ে আছেন: " },
    blink: { en: "Blink ", bn: "পলক " },
    chosen: { en: "Chosen: ", bn: "বাছাই: " },
    hold: { en: "Hold ", bn: "ধরে রাখুন " },
    longBlink: { en: "Long blink: sending", bn: "লম্বা পলক: পাঠানো হচ্ছে" },
    thumbs: { en: "Thumbs up: sending", bn: "বুড়ো আঙুল: পাঠানো হচ্ছে" },
    howEyes: { en: "Long blink to send, or tap", bn: "পাঠাতে লম্বা পলক, অথবা ট্যাপ করুন" },
    howHands: { en: "Show 👍 to send, or tap", bn: "পাঠাতে 👍 দেখান, অথবা ট্যাপ করুন" },
    sent: { en: "Sent to Karim", bn: "করিমকে পাঠানো হয়েছে" },
    look: { en: "👀 Look", bn: "👀 তাকান" },
    blink2: { en: "😉 Blink twice", bn: "😉 দুবার পলক" },
    long: { en: "😌 Long blink", bn: "😌 লম্বা পলক" },
    yes: { en: "Yes", bn: "হ্যাঁ" },
    simThumb: { en: "👍 Thumbs up (simulated)", bn: "👍 বুড়ো আঙুল উপরে (সিমুলেটেড)" },
    simLong: { en: "😌 Long blink (simulated)", bn: "😌 লম্বা পলক (সিমুলেটেড)" }
  };
  var SIGNS = {
    two: { emo: "✌️", need: "water", label: { en: "Two fingers", bn: "দুই আঙুল" } },
    one: { emo: "☝️", need: "toilet", label: { en: "One finger", bn: "এক আঙুল" } },
    fist: { emo: "✊", need: "pain", label: { en: "Closed fist", bn: "মুষ্টি" } },
    open: { emo: "🖐️", need: "family", label: { en: "Open palm", bn: "খোলা হাত" } },
    thumb: { emo: "👍", yes: true, label: { en: "Thumbs up", bn: "বুড়ো আঙুল উপরে" } }
  };
  function L(o) { return o[lang] || o.en; }
  function digits(n) { var s = String(n); return lang === "bn" ? s.replace(/\d/g, function (d) { return "০১২৩৪৫৬৭৮৯"[d]; }) : s; }
  function needLabel(n) { return t(NEEDKEY[n]); }

  function sleep(ms, id) {
    return new Promise(function (res, rej) { setTimeout(function () { if (id !== runId) rej("cancel"); else res(); }, ms); });
  }
  function tween(ms, fn, id) {
    return new Promise(function (res, rej) {
      var t0 = performance.now();
      (function f(now) {
        if (id !== runId) return rej("cancel");
        var k = Math.min(1, Math.max(0, (now - t0) / ms));
        fn(k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
        if (k < 1) requestAnimationFrame(f); else res();
      })(t0);
    });
  }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (parent || svg).appendChild(e);
    return e;
  }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }

  // Readout on the right of the camera view
  function readout(sign, label, sub, meter) {
    if (sign !== null) document.getElementById("senseSign").textContent = sign;
    if (label !== null) document.getElementById("senseLabel").textContent = label;
    if (sub !== null) document.getElementById("senseSub").textContent = sub;
    if (meter !== null) document.getElementById("senseMeter").style.width = Math.round(meter * 100) + "%";
  }

  // ---- Hand: 21 points in the usual hand-landmark order -------------------
  var H = {
    wrist: [100, 186], cmc: [76, 164],
    mcp: { i: [80, 114], m: [98, 108], r: [115, 112], p: [130, 122] },
    len: { i: [28, 18, 15], m: [31, 20, 16], r: [28, 18, 14], p: [21, 14, 12] },
    ang: { i: -99, m: -90, r: -81, p: -71 },
    w: [14, 12.5, 13, 12, 10.5]
  };
  function chain(base, ang, len) {
    var a = ang * Math.PI / 180, x = base[0], y = base[1];
    return len.map(function (l) { x += Math.cos(a) * l; y += Math.sin(a) * l; return [x, y]; });
  }
  function folded(b) { return [[b[0], b[1] - 9], [b[0] + 1, b[1] - 1], [b[0] + 1, b[1] + 8]]; }
  var THUMB = {
    side: chain(H.cmc, -140, [19, 16, 13]),
    relax: [[85, 152], [90, 140], [94, 131]],
    tuck: [[88, 151], [99, 142], [108, 135]],
    up: chain([H.cmc[0] + 2, H.cmc[1] - 4], -95, [25, 22, 18])
  };
  var POSES = {
    relax: { c: { i: .25, m: .3, r: .35, p: .4 }, th: "relax" },
    open: { c: { i: 0, m: 0, r: 0, p: 0 }, th: "side", sp: { i: -8, m: -2, r: 4, p: 10 } },
    two: { c: { i: 0, m: 0, r: 1, p: 1 }, th: "tuck", sp: { i: -9, m: 7 } },
    one: { c: { i: 0, m: 1, r: 1, p: 1 }, th: "tuck" },
    fist: { c: { i: 1, m: 1, r: 1, p: 1 }, th: "tuck" },
    thumb: { c: { i: 1, m: 1, r: 1, p: 1 }, th: "up" }
  };
  function handPoints(name) {
    var P = POSES[name], sp = P.sp || {};
    var out = [H.wrist, H.cmc].concat(THUMB[P.th]);
    ["i", "m", "r", "p"].forEach(function (f) {
      var e = chain(H.mcp[f], H.ang[f] + (sp[f] || 0), H.len[f]), d = folded(H.mcp[f]), c = P.c[f];
      out.push(H.mcp[f]);
      for (var j = 0; j < 3; j++) out.push([e[j][0] + (d[j][0] - e[j][0]) * c, e[j][1] + (d[j][1] - e[j][1]) * c]);
    });
    return out;
  }
  var BONES = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20]];
  var FINGERS = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
  var hand = null, handNow = null;

  function buildHand() {
    svg.innerHTML = "";
    var g = el("g", { transform: "translate(6,-24) scale(1.12)" });
    hand = { g: g, fingers: [], bones: [], dots: [] };
    el("path", { d: "M84 186 L82 200 L122 200 L120 186 Z", fill: "#dfa67f" }, g);
    hand.palm = el("path", { fill: "#e7b28c", stroke: "#c88e69", "stroke-width": 2, "stroke-linejoin": "round" }, g);
    [4, 3, 2, 1, 0].forEach(function (k) {
      var o = el("polyline", { fill: "none", stroke: "#c88e69", "stroke-width": H.w[k] + 2.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      var s = el("polyline", { fill: "none", stroke: "#e7b28c", "stroke-width": H.w[k], "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      hand.fingers[k] = [o, s];
    });
    hand.box = el("rect", { fill: "none", stroke: "rgba(90,200,255,.55)", "stroke-width": 1.2, "stroke-dasharray": "4 3", rx: 6 }, g);
    BONES.forEach(function () { hand.bones.push(el("line", { stroke: "#5ac8ff", "stroke-width": 1.6, opacity: .9 }, g)); });
    for (var i = 0; i < 21; i++) hand.dots.push(el("circle", { r: i === 0 ? 3.2 : 2.6, fill: "#ffffff", stroke: "#1a5af5", "stroke-width": 1.4 }, g));
    handNow = handPoints("relax");
    drawHand(handNow);
  }
  function drawHand(p) {
    hand.palm.setAttribute("d", "M86 188 L" + pts([p[1], p[5], p[9], p[13], p[17]]).replace(/ /g, " L") + " L120 190 Z");
    FINGERS.forEach(function (f, k) {
      var line = pts(f.map(function (i) { return p[i]; }));
      hand.fingers[k][0].setAttribute("points", line);
      hand.fingers[k][1].setAttribute("points", line);
    });
    BONES.forEach(function (b, k) {
      var l = hand.bones[k];
      l.setAttribute("x1", p[b[0]][0]); l.setAttribute("y1", p[b[0]][1]);
      l.setAttribute("x2", p[b[1]][0]); l.setAttribute("y2", p[b[1]][1]);
    });
    p.forEach(function (q, i) { hand.dots[i].setAttribute("cx", q[0]); hand.dots[i].setAttribute("cy", q[1]); });
    var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; });
    var x0 = Math.min.apply(0, xs) - 10, y0 = Math.min.apply(0, ys) - 10;
    hand.box.setAttribute("x", x0); hand.box.setAttribute("y", y0);
    hand.box.setAttribute("width", Math.max.apply(0, xs) + 10 - x0); hand.box.setAttribute("height", Math.max.apply(0, ys) + 10 - y0);
  }
  function morph(name, ms, id) {
    var a = handNow, b = handPoints(name);
    return tween(ms, function (k) {
      handNow = a.map(function (q, i) { return [q[0] + (b[i][0] - q[0]) * k, q[1] + (b[i][1] - q[1]) * k]; });
      drawHand(handNow);
    }, id);
  }

  // ---- Face: a simple face with landmark points on brows, eyes, nose, lips, jaw ----
  var face = null, fs = { c: 0, gx: 0, gy: 0, s: 0 };
  var EYES = [[93, 90], [127, 90]];
  function buildFace() {
    svg.innerHTML = "";
    var g = el("g", { transform: "translate(4,0)" });
    face = { g: g, lids: [], lash: [], iris: [], pupil: [], glint: [], dots: [], lines: [] };
    el("path", { d: "M26 184 Q34 150 82 143 L138 143 Q186 150 194 184 Z", fill: "#3f5f96" }, g);
    el("rect", { x: 97, y: 128, width: 26, height: 20, fill: "#d9a27d" }, g);
    el("ellipse", { cx: 110, cy: 84, rx: 52, ry: 58, fill: "#2a1f1d" }, g);
    el("ellipse", { cx: 65, cy: 96, rx: 6, ry: 10, fill: "#dfa67f" }, g);
    el("ellipse", { cx: 155, cy: 96, rx: 6, ry: 10, fill: "#dfa67f" }, g);
    el("ellipse", { cx: 110, cy: 94, rx: 44, ry: 53, fill: "#e7b28c" }, g);
    el("path", { d: "M66 84 Q68 36 110 34 Q152 36 154 84 Q142 60 112 57 Q80 58 66 84 Z", fill: "#2a1f1d" }, g);
    var defs = el("defs", {}, g);
    EYES.forEach(function (e, k) {
      var cp = el("clipPath", { id: "eyeClip" + k }, defs);
      el("ellipse", { cx: e[0], cy: e[1], rx: 9.5, ry: 5.3 }, cp);
      var eg = el("g", { "clip-path": "url(#eyeClip" + k + ")" }, g);
      el("ellipse", { cx: e[0], cy: e[1], rx: 9.5, ry: 5.3, fill: "#fbf7f2" }, eg);
      face.iris[k] = el("circle", { r: 4.1, fill: "#5a3a26" }, eg);
      face.pupil[k] = el("circle", { r: 1.9, fill: "#141010" }, eg);
      face.glint[k] = el("circle", { r: .9, fill: "#ffffff" }, eg);
      face.lids[k] = el("path", { fill: "#dca07a" }, eg);
      face.lash[k] = el("path", { fill: "none", stroke: "#3a2a24", "stroke-width": 1.8, "stroke-linecap": "round" }, g);
      el("path", { d: "M" + (e[0] - 11) + " 77 Q" + e[0] + " 71.5 " + (e[0] + 11) + " 76", fill: "none", stroke: "#2a1f1d", "stroke-width": 3, "stroke-linecap": "round" }, g);
    });
    el("path", { d: "M110 94 Q107 106 104 110 Q110 113.5 116 110", fill: "none", stroke: "#c4875f", "stroke-width": 1.6, "stroke-linecap": "round" }, g);
    face.mouth = el("path", { fill: "none", stroke: "#a24f45", "stroke-width": 2.6, "stroke-linecap": "round" }, g);
    face.box = el("rect", { x: 58, y: 30, width: 104, height: 124, rx: 8, fill: "none", stroke: "rgba(90,200,255,.55)", "stroke-width": 1.2, "stroke-dasharray": "4 3" }, g);
    for (var i = 0; i < 4; i++) face.lines.push(el("polyline", { fill: "none", stroke: "#5ac8ff", "stroke-width": 1, opacity: .55 }, g));
    drawFace();
  }
  function facePoints() {
    var c = fs.c, s = fs.s, out = { jaw: [], brows: [], eyes: [], iris: [], nose: [], lips: [] };
    for (var a = 12; a <= 168; a += 13) { var r = a * Math.PI / 180; out.jaw.push([110 + 44 * Math.cos(r), 94 + 53 * Math.sin(r)]); }
    EYES.forEach(function (e) {
      out.brows.push([e[0] - 10, 76.5], [e[0] - 4, 73.6], [e[0] + 3, 73.4], [e[0] + 10, 75.8]);
      var up = e[1] - 4.8 + 9.4 * c;
      out.eyes.push([e[0] - 9.5, e[1]], [e[0] - 4, up], [e[0] + 4, up], [e[0] + 9.5, e[1]], [e[0] + 4, e[1] + 4.6], [e[0] - 4, e[1] + 4.6]);
      out.iris.push([e[0] + fs.gx * 4.6, e[1] + fs.gy * 1.8]);
    });
    out.nose.push([110, 96], [109, 103], [104, 110], [110, 112], [116, 110]);
    out.lips.push([98, 123], [104, 121.6], [110, 121.2], [116, 121.6], [122, 123], [116, 125.6 + s * 3], [110, 126.6 + s * 5], [104, 125.6 + s * 3]);
    return out;
  }
  function drawFace() {
    var P = facePoints();
    EYES.forEach(function (e, k) {
      var ctrl = e[1] - 10.6 + 21.2 * fs.c, x = e[0], y = e[1];
      face.lids[k].setAttribute("d", "M" + (x - 11) + " " + (y - 8) + " L" + (x + 11) + " " + (y - 8) + " L" + (x + 11) + " " + y + " L" + (x + 9.5) + " " + y + " Q" + x + " " + ctrl + " " + (x - 9.5) + " " + y + " L" + (x - 11) + " " + y + " Z");
      face.lash[k].setAttribute("d", "M" + (x - 9.5) + " " + y + " Q" + x + " " + ctrl + " " + (x + 9.5) + " " + y);
      var ir = P.iris[k];
      face.iris[k].setAttribute("cx", ir[0]); face.iris[k].setAttribute("cy", ir[1]);
      face.pupil[k].setAttribute("cx", ir[0]); face.pupil[k].setAttribute("cy", ir[1]);
      face.glint[k].setAttribute("cx", ir[0] + 1.3); face.glint[k].setAttribute("cy", ir[1] - 1.3);
    });
    face.mouth.setAttribute("d", "M98 123 Q110 " + (124.5 + fs.s * 9) + " 122 123");
    face.lines[0].setAttribute("points", pts(P.jaw));
    face.lines[1].setAttribute("points", pts(P.eyes.slice(0, 6).concat([P.eyes[0]])));
    face.lines[2].setAttribute("points", pts(P.eyes.slice(6, 12).concat([P.eyes[6]])));
    face.lines[3].setAttribute("points", pts(P.lips.concat([P.lips[0]])));
    var all = P.jaw.concat(P.brows, P.eyes, P.nose, P.lips), irises = P.iris;
    while (face.dots.length < all.length + 2) face.dots.push(el("circle", { r: 1.7, fill: "#9fe3ff" }, face.g));
    all.forEach(function (q, i) { face.dots[i].setAttribute("cx", q[0]); face.dots[i].setAttribute("cy", q[1]); });
    irises.forEach(function (q, i) {
      var d = face.dots[all.length + i];
      d.setAttribute("cx", q[0]); d.setAttribute("cy", q[1]); d.setAttribute("r", 2.2); d.setAttribute("fill", "#ffd166");
    });
  }
  function faceTo(target, ms, id) {
    var a = { c: fs.c, gx: fs.gx, gy: fs.gy, s: fs.s };
    return tween(ms, function (k) {
      for (var key in target) fs[key] = a[key] + (target[key] - a[key]) * k;
      drawFace();
    }, id);
  }

  // ---- Gaze ring over the tiles -------------------------------------------
  var gazeNeed = null;
  function tileOf(need) { return document.querySelector('.tile[data-need="' + need + '"]'); }
  function lookAt(need, id) {
    var tile = tileOf(need), box = document.getElementById("tiles");
    var cx = tile.offsetLeft + tile.offsetWidth / 2, cy = tile.offsetTop + tile.offsetHeight / 2;
    ring.hidden = false;
    ring.style.left = cx + "px"; ring.style.top = cy + "px";
    gazeNeed = need;
    readout("👀", L(TXT.looking) + needLabel(need), "", 0);
    return faceTo({ gx: (cx / box.offsetWidth) * 2 - 1, gy: (cy / box.offsetHeight) * 2 - 1 }, 650, id);
  }
  function blink(id, hold) {
    return faceTo({ c: 1 }, 110, id).then(function () { return sleep(hold || 60, id); }).then(function () { return faceTo({ c: 0 }, 140, id); });
  }

  // ---- Shared steps ---------------------------------------------------------
  function choose(need) {
    var tile = tileOf(need), n = NEEDS[need];
    tile.classList.add("chosen");
    setTimeout(function () { tile.classList.remove("chosen"); }, 900);
    ask({ en: n.en, bn: n.bn }, n.urgent, L(mode === "hands" ? TXT.howHands : TXT.howEyes), L(mode === "hands" ? TXT.simThumb : TXT.simLong));
  }
  function fillConfirm(id) {
    var wrap = document.getElementById("dlgMeterWrap"), bar = document.getElementById("dlgMeter");
    wrap.hidden = false;
    return tween(1000, function (k) { bar.style.width = Math.round(k * 100) + "%"; }, id).then(function () {
      document.getElementById("dlgYes").click();
      readout(null, L(TXT.sent), null, 1);
    });
  }

  // FaceSpeak steps
  function lookNext(id) {
    var order = ["water", "toilet", "pain", "turn", "family"];
    return lookAt(order[(order.indexOf(gazeNeed) + 1) % order.length], id);
  }
  function blinkTwice(id) {
    if (!gazeNeed) return lookNext(id);
    readout("😉", null, L(TXT.blink) + digits(1) + " ✓", .5);
    return blink(id).then(function () { return sleep(160, id); }).then(function () {
      readout(null, null, L(TXT.blink) + digits(1) + " ✓  " + L(TXT.blink) + digits(2) + " ✓", 1);
      return blink(id);
    }).then(function () {
      readout(null, L(TXT.chosen) + needLabel(gazeNeed), null, null);
      choose(gazeNeed);
    });
  }
  function longBlink(id) {
    if (dlg.hidden) return Promise.resolve();
    readout("😌", L(TXT.longBlink), "", 1);
    return faceTo({ c: 1 }, 120, id).then(function () {
      return fillConfirm(id);
    }).then(function () { return faceTo({ c: 0 }, 160, id); });
  }

  // FingerSpeak steps
  function showSign(name, id) {
    var S = SIGNS[name];
    readout(S.emo, L(S.label), "", 0);
    var p = morph(name, 450, id);
    [1, 2, 3].forEach(function (k) {
      p = p.then(function () {
        return tween(380, function (x) { readout(null, null, L(TXT.hold) + digits(k) + "/" + digits(3), (k - 1 + x) / 3); }, id);
      });
    });
    return p.then(function () {
      if (S.yes) {
        if (dlg.hidden) return;
        readout(null, L(TXT.thumbs), null, 1);
        return fillConfirm(id);
      }
      readout(null, L(S.label) + " → " + needLabel(S.need), null, 1);
      choose(S.need);
    });
  }

  // ---- Demos ----------------------------------------------------------------
  function run(fn) {
    var id = ++runId;
    document.body.setAttribute("data-sim", "running");
    fn(id).then(function () { if (id === runId) document.body.setAttribute("data-sim", "done"); })
      .catch(function () { /* cancelled */ });
  }
  function faceDemo(id) {
    return faceTo({ c: 0, gx: 0, gy: 0, s: 0 }, 200, id)
      .then(function () { return sleep(300, id); })
      .then(function () { return lookAt("water", id); }).then(function () { return sleep(350, id); })
      .then(function () { return lookAt("toilet", id); }).then(function () { return sleep(250, id); })
      .then(function () { return lookAt("turn", id); }).then(function () { return sleep(700, id); })
      .then(function () { return blinkTwice(id); }).then(function () { return sleep(700, id); })
      .then(function () { return longBlink(id); }).then(function () { return sleep(400, id); })
      .then(function () { return faceTo({ s: 1 }, 400, id); });
  }
  function handDemo(id) {
    return morph("relax", 250, id)
      .then(function () { return sleep(400, id); })
      .then(function () { return showSign("two", id); }).then(function () { return sleep(600, id); })
      .then(function () { return showSign("thumb", id); }).then(function () { return sleep(500, id); })
      .then(function () { return morph("relax", 400, id); });
  }

  function renderChips() {
    var c = document.getElementById("chips");
    c.innerHTML = "";
    var items = mode === "hands"
      ? Object.keys(SIGNS).map(function (k) {
          var S = SIGNS[k];
          return { label: S.emo + " " + (S.yes ? L(TXT.yes) : needLabel(S.need)), go: function (id) { return showSign(k, id); } };
        })
      : [{ label: L(TXT.look), go: lookNext }, { label: L(TXT.blink2), go: blinkTwice }, { label: L(TXT.long), go: longBlink }];
    items.forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = it.label;
      b.addEventListener("click", function () { run(it.go); });
      c.appendChild(b);
    });
  }
  function setMode(m) {
    runId++;
    mode = m;
    senseBox.hidden = m === "voice";
    ring.hidden = true; gazeNeed = null;
    if (m === "hands") { buildHand(); readout("✋", L(TXT.handFound), L(TXT.handSub), 0); }
    if (m === "eyes") { fs = { c: 0, gx: 0, gy: 0, s: 0 }; buildFace(); readout("👀", L(TXT.faceFound), L(TXT.faceSub), 0); }
    renderChips();
  }
  document.getElementById("demoBtn").addEventListener("click", function () {
    window.scrollTo({ top: senseBox.getBoundingClientRect().top + window.scrollY - 8, behavior: "smooth" });
    run(mode === "hands" ? handDemo : faceDemo);
  });
  document.getElementById("dlgSim").addEventListener("click", function () {
    run(mode === "hands" ? function (id) { return showSign("thumb", id); } : longBlink);
  });
  window.addEventListener("hashchange", function () { runId++; });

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
  setMode("eyes");
  route();
})();
