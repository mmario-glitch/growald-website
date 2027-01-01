// Own booking page in the growald design (own look on purpose, see APP Builder\Nachbau step 4): day -> time -> details -> done. Backend: Vertrieb\Buchungskalender\backend\Code.gs (runs as Mario).
// Link: termin.html?utm_source=<code>[&utm_content=<place>][&lang=en] · applicants: termin.html?job=<code> (codes only in the backend) · manage: termin.html#t=<token>
const ADRESSE = "https://script.google.com/macros/s/AKfycbyNFfOE4MCvqRpg43RTkBNJ5XHDCFJi4fKGMOYIeh_go90NXx8q52nW5ReVd2kcPZmI/exec";   // https://script.google.com/macros/s/.../exec

(() => {
  const q = new URLSearchParams(location.search), lokal = ["127.0.0.1", "localhost"].includes(location.hostname);
  const basis = lokal && q.get("test") ? "http://127.0.0.1:8791/" : ADRESSE;
  const token = (location.hash.match(/^#t=([\w.-]+)$/) || [])[1], einmal = q.get("einmal") || "", job = q.get("job") || "";
  const $ = (id) => document.getElementById(id);
  const TEXT = {
    de: { andere: "English", titel: "Gespräch mit Growald", min: " Minuten", meet: "Video über Google Meet", online: "Online",
      text: "Danke, dass du dir Zeit nimmst. Wir sprechen per Video über dein Anliegen und klären, wie ich dir helfen kann.\n\nIch freue mich auf unser Gespräch!",
      impressum: "Impressum", schutz: "Datenschutz", zurueck: "Zurück", vor: "Voriger Monat", nach: "Nächster Monat",
      wahl: "Wann passt es dir?", zuerst: "Wähle einen hellgrünen Tag, dann siehst du hier die freien Uhrzeiten.", schritte: ["Tag", "Uhrzeit", "Angaben"], teile: ["Vormittag", "Nachmittag", "Abend"], zone: "Zeitzone", weiter: "Weiter", details: "Deine Angaben", waehlen: "Bitte wählen", gast: "Noch jemand dabei?",
      senden: "Termin buchen", schieben: "Termin verschieben", sende: "Einen Moment …", neuzeit: "Neue Zeit bestätigen",
      fertig: "Dein Termin steht", verschoben: "Dein Termin ist verschoben", mail: "Die Einladung mit dem Videolink ist per E-Mail unterwegs. Darin findest du auch den Link zum Verschieben oder Absagen.",
      dein: "Dein gebuchter Termin", neu: "Verschieben", absagen: "Absagen", sicher: "Ja, wirklich absagen", abgesagt: "Dein Termin ist abgesagt", abtext: "Du bekommst dazu eine E-Mail.",
      hinweis: 'Deine Angaben nutzen wir nur für diesen Termin. Mehr in der <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a>.',
      keine: "Gerade sind keine Zeiten frei. Schreib kurz an info@growald-agency.de, dann finden wir einen Termin.", leer: "Bitte ausfüllen", falsch: "Bitte prüfen",
      f: { name: "Name", mail: "E-Mail-Adresse", gaeste: "E-Mail-Adressen der Gäste (höchstens 3, mit Komma getrennt)", ziel: "Was soll das Gespräch dir bringen?", website: "Firmen-Website", telefon: "Mobil / WhatsApp", thema: "Wobei können wir helfen?", notiz: "Sonstiges, oder worüber haben wir schon gesprochen?" },
      w: { thema: ["KI-Agenten und Automatisierung", "Amazon und E-Commerce (Ads, Listings, Videos)", "Gegenseitig empfehlen, Netzwerk", "Einkauf und Lieferanten", "Etwas anderes"] },
      e: { belegt: "Diese Zeit wurde gerade vergeben. Bitte wähle eine andere.", schon: "Mit dieser E-Mail-Adresse sind schon zwei Termine gebucht. Verschieben geht über den Link in der Einladung.", voll: "Das klappt gerade nicht. Bitte versuche es später noch einmal.", link: "Bitte Links nur im Feld Firmen-Website eintragen.", weg: "Diesen Termin gibt es nicht mehr.", vorbei: "Dieser Termin ist schon vorbei.", einmal: "Dieser Link wurde schon benutzt.", ungueltig: "Der Link ist unvollständig. Bitte öffne den Link aus der Einladung.", technik: "Schreib kurz an info@growald-agency.de, dann finden wir einen Termin." } },
    en: { andere: "Deutsch", titel: "Meeting with Growald", min: " minutes", meet: "Video via Google Meet", online: "Online",
      text: "Thank you for taking the time. We will talk by video about what you need and how I can help.\n\nLooking forward to our conversation!",
      impressum: "Legal notice", schutz: "Privacy", zurueck: "Back", vor: "Previous month", nach: "Next month",
      wahl: "When suits you?", zuerst: "Pick a light green day to see the available times here.", schritte: ["Day", "Time", "Details"], teile: ["Morning", "Afternoon", "Evening"], zone: "Time zone", weiter: "Next", details: "Your details", waehlen: "Please choose", gast: "Bringing someone along?",
      senden: "Book meeting", schieben: "Move meeting", sende: "One moment …", neuzeit: "Confirm the new time",
      fertig: "You are booked", verschoben: "Your meeting has been moved", mail: "The invitation with the video link is on its way by email. It also contains the link to reschedule or cancel.",
      dein: "Your booking", neu: "Reschedule", absagen: "Cancel", sicher: "Yes, cancel it", abgesagt: "Your meeting is cancelled", abtext: "You will receive an email about it.",
      hinweis: 'We use these details only for this meeting. More in our <a href="en/privacy-policy.html" target="_blank" rel="noopener">privacy policy</a>.',
      keine: "All times are taken right now. Send a short email to info@growald-agency.de and we will find a slot.", leer: "Please fill in", falsch: "Please check",
      f: { name: "Name", mail: "Email", gaeste: "Guest email addresses (up to 3, separated by commas)", ziel: "What should this call achieve for you?", website: "Company website", telefon: "Mobile / WhatsApp", thema: "What would you like help with?", notiz: "Anything else, or what did we talk about before?" },
      w: { thema: ["AI agents and automation", "Amazon and e-commerce (ads, listings, videos)", "Referrals and networking", "Sourcing and suppliers", "Something else"] },
      e: { belegt: "That time was just taken. Please choose another one.", schon: "Two meetings are already booked with this email. Use the link in the invitation to reschedule.", voll: "That does not work right now. Please try again later.", link: "Please enter links only in the company website field.", weg: "This meeting no longer exists.", vorbei: "This meeting is already over.", einmal: "This link has already been used.", ungueltig: "The link is incomplete. Please open the link from your invitation.", technik: "Send a short email to info@growald-agency.de and we will find a slot." } }
  };
  const BEWERBUNG = {   // applicants see these instead
    de: { titel: "Bewerbungsgespräch mit Mario Moosbauer", text: "Danke für deine Bewerbung. In diesem Videogespräch lernen wir uns kennen und sprechen über die Stelle und deine Erfahrung.\n\nIch freue mich auf unser Gespräch!",
      keine: "Gerade sind keine Zeiten frei. Antworte kurz auf unsere Nachricht, dann finden wir einen Termin.", hinweis: 'Deine Angaben nutzen wir nur für deine Bewerbung und diesen Termin. Mehr in der <a href="datenschutz.html" target="_blank" rel="noopener">Datenschutzerklärung</a>.', f: { rolle: "Auf welche Stelle bewirbst du dich?" },
      e: { link: "Bitte keine Internetadressen eintragen.", ungueltig: "Der Link ist unvollständig. Bitte öffne den Link aus unserer Nachricht.", technik: "Antworte kurz auf unsere Nachricht, dann finden wir einen Termin." } },
    en: { titel: "Job interview with Mario Moosbauer", text: "Thank you for your application. In this video call we get to know each other and talk about the role and your experience.\n\nI look forward to meeting you!",
      keine: "All times are taken right now. Please reply to our message and we will find a slot.", hinweis: 'We use these details only for your application and this meeting. More in our <a href="en/privacy-policy.html" target="_blank" rel="noopener">privacy policy</a>.', f: { rolle: "What role are you applying for?" },
      e: { link: "Please do not enter web addresses.", ungueltig: "The link is incomplete. Please open the link from our message.", technik: "Please reply to our message and we will find a slot." } } };
  let sp = q.get("lang") || (!job && /^de/i.test(navigator.language) ? "de" : "en"); if (!TEXT[sp]) sp = "de";
  let T, info = { bewerbung: !!job, dauer: 30, ort: { art: "meet" }, felder: [], pflicht: [], gaeste: 0 }, zeiten = [], nachTag = {}, tag = null, zeit = null, monat = null, schiebt = false, eigener = null, abschluss = null, schritt = "laden";
  let zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // all dates are shown in the chosen time zone, not the one of the device
  const cache = {}, sprachen = () => sp === "de" ? "de-DE" : /^en/i.test(navigator.language) ? navigator.language : "en-GB";
  const form = (d, o, z = zone, l = sprachen()) => (cache[l + z + JSON.stringify(o)] ||= new Intl.DateTimeFormat(l, { timeZone: z, ...o })).format(d);
  const key = (d) => form(d, { year: "numeric", month: "2-digit", day: "2-digit" }, zone, "en-CA");
  const uhr = (d, z) => form(d, { hour: "2-digit", minute: "2-digit" }, z);
  const lang = (d) => `${uhr(d)} – ${uhr(new Date(+d + info.dauer * 6e4))}, ${form(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(/(\d+\.?) (?=\S+ \d{4})/, "$1\u00a0")}`;
  const zonenName = (z) => { try { return new Intl.DateTimeFormat(sprachen(), { timeZone: z, timeZoneName: "longGeneric" }).formatToParts(new Date()).find((x) => x.type === "timeZoneName").value; } catch (e) { return z; } };

  const melde = (t, fehler) => { $("meldung").textContent = t || ""; $("meldung").className = fehler ? "fehler" : ""; };
  const rufe = async (d) => {
    if (!basis) return { fehler: "technik" };
    try {   // text/plain keeps this a simple request: Apps Script cannot answer a CORS preflight
      const r = await fetch(d ? basis : `${basis}?` + (schiebt ? `t=${token}` : `job=${encodeURIComponent(job)}&einmal=${encodeURIComponent(einmal)}`), d ? { method: "POST", body: JSON.stringify(d) } : {});
      return await r.json();
    } catch (e) { return { fehler: "technik" }; }
  };

  function setze(s) {
    schritt = s; $("karte").dataset.schritt = s;
    const w = s === "verwalten" ? eigener : s === "details" || s === "fertig" ? zeit || eigener : null;
    $("zwann").hidden = $("zzone").hidden = !w;
    const nr = { tag: 1, zeit: 2, details: 3 }[s] || 0;
    $("schritte").hidden = !nr && s !== "laden"; [1, 2, 3].forEach((i) => { $("s" + i).className = i < nr ? "war" : ""; $("s" + i).toggleAttribute("aria-current", false); if (i === nr) $("s" + i).setAttribute("aria-current", "step"); });
    if (w) { $("wann").textContent = lang(w); $("wzone").textContent = zonenName(zone); }
  }
  // forward steps go into the browser history, so the back gesture on a phone goes one step back instead of leaving the page
  function gehe(s) { setze(s); try { history.pushState({ s }, ""); } catch (e) { /* works without */ } if (innerWidth <= 860) scrollTo(0, 0); }
  addEventListener("popstate", (e) => { if (["fertig", "laden"].includes(schritt)) return; melde(""); setze((e.state && e.state.s) || (zeiten.length ? "tag" : "verwalten")); if (schritt === "tag") { tag = zeit = null; } if (["tag", "zeit"].includes(schritt)) kalender(); });
  $("zurueck").onclick = () => { melde(""); if (history.state && history.state.s === schritt) return history.back(); if (schritt === "zeit") tag = zeit = null; setze(schritt === "details" ? "zeit" : "tag"); kalender(); };

  function texte() {
    T = TEXT[sp]; const b = BEWERBUNG[sp]; if (info.bewerbung) T = { ...T, ...b, titel: (info.titel || {})[sp] || b.titel, f: { ...T.f, ...b.f }, e: { ...T.e, ...b.e } }; document.documentElement.lang = sp; document.title = T.titel + " | growald";
    for (const [id, t] of Object.entries({ titel: T.titel, dauer: info.dauer + T.min, ort: info.ort.art === "meet" ? T.meet : info.ort.art === "vorort" ? info.ort.text : T.online, text: T.text, impressum: T.impressum, schutz: T.schutz, sprache: T.andere, hwahl: T.wahl, lzone: T.zone,
      hdetails: schiebt ? T.neuzeit : T.details, senden: schiebt ? T.schieben : T.senden, hverwalten: T.dein, tzurueck: T.zurueck, weiter: T.weiter, s1: T.schritte[0], s2: T.schritte[1], s3: T.schritte[2], neu: T.neu, absagen: T.absagen })) $(id).textContent = t;
    blatt(); if (abschluss) [$("hfertig").textContent, $("tfertig").textContent] = { neu: [T.fertig, T.mail], verschoben: [T.verschoben, T.mail], abgesagt: [T.abgesagt, T.abtext] }[abschluss];
    $("schutz").href = sp === "de" ? "datenschutz.html" : "en/privacy-policy.html";
    $("hinweis").innerHTML = T.hinweis; $("hinweis").hidden = schiebt;
    for (const id of ["vor", "nach"]) $(id).setAttribute("aria-label", T[id]);
    zonen([zone]); setTimeout(() => zonen([...new Set([zone, ...(Intl.supportedValuesOf ? Intl.supportedValuesOf("timeZone") : [])])].sort()), 400);
  }

  function blatt() {   // calendar leaf on the confirmation, not after a cancellation
    const d = abschluss === "abgesagt" ? null : zeit; $("blatt").hidden = !d; if (!d) return;
    $("bmonat").textContent = form(d, { month: "long" }); $("btag").textContent = form(d, { day: "numeric" }).replace(".", ""); $("buhr").textContent = `${form(d, { weekday: "short" })} ${uhr(d)}`;
  }

  function zonen(liste) {
    const jetzt = new Date(), s = $("zone"); s.textContent = "";
    liste.forEach((z) => { const stadt = z.split("/").pop().replace(/_/g, " "); s.add(new Option((z === zone ? `${zonenName(z)}, ${stadt}` : z.replace(/_/g, " ")) + ` (${uhr(jetzt, z)})`, z, false, z === zone)); });
  }

  function sortiere() { nachTag = {}; zeiten.forEach((d) => (nachTag[key(d)] ||= []).push(d)); }

  function kalender() {
    const [j, m] = monat || (monat = (zeiten.length ? key(zeiten[0]) : key(new Date())).split("-").map(Number));
    const erster = new Date(Date.UTC(j, m - 1, 1, 12)), zahl = new Date(Date.UTC(j, m, 0)).getUTCDate(), kurz = `${j}-${String(m).padStart(2, "0")}`, heute = key(new Date()), alle = Object.keys(nachTag).sort();
    $("monat").textContent = form(erster, { month: "long", year: "numeric" }, "UTC");
    $("vor").disabled = !alle.length || kurz <= alle[0].slice(0, 7); $("nach").disabled = !alle.length || kurz >= alle.at(-1).slice(0, 7);
    const box = $("tage"), fokus = document.activeElement && document.activeElement.dataset.k; box.textContent = "";
    for (let i = 0; i < 7; i++) { const s = document.createElement("span"); s.textContent = form(new Date(Date.UTC(2024, 0, 1 + i, 12)), { weekday: "short" }, "UTC"); box.append(s); }
    for (let t = 1; t <= zahl; t++) {
      const k = `${kurz}-${String(t).padStart(2, "0")}`, b = document.createElement("button"); b.type = "button"; b.textContent = t; b.dataset.k = k; b.disabled = !nachTag[k];
      if (t === 1) b.style.gridColumnStart = (erster.getUTCDay() + 6) % 7 + 1;
      if (k === heute) b.className = "heute";
      b.setAttribute("aria-label", form(new Date(Date.UTC(j, m - 1, t, 12)), { weekday: "long", day: "numeric", month: "long" }, "UTC")); b.setAttribute("aria-pressed", k === tag);
      b.onclick = () => { tag = k; zeit = null; melde(""); kalender(); if (schritt !== "zeit") gehe("zeit"); }; box.append(b);
    }
    if (fokus) { const b = box.querySelector(`[data-k="${fokus}"]`); if (b) b.focus(); }
    const liste = nachTag[tag] || [], z = $("zeiten"); $("tagtitel").textContent = liste.length ? form(liste[0], { weekday: "long", day: "numeric", month: "long" }) : zeiten.length ? T.zuerst : ""; $("tagtitel").className = liste.length ? "" : "leer"; z.textContent = "";
    const stunde = (d) => +form(d, { hour: "2-digit", hourCycle: "h23" }, zone, "en-GB");
    T.teile.forEach((name, i) => {
      const teil = liste.filter((d) => (stunde(d) < 12 ? 0 : stunde(d) < 17 ? 1 : 2) === i); if (!teil.length) return;
      const g = document.createElement("div"), p = document.createElement("p"); p.textContent = name; g.append(p); g.setAttribute("role", "group"); g.setAttribute("aria-label", name);
      teil.forEach((d) => {
        const b = document.createElement("button"); b.type = "button"; b.textContent = uhr(d); b.setAttribute("aria-pressed", !!zeit && +zeit === +d);
        b.onclick = () => { zeit = d; kalender(); $("weiter").focus({ preventScroll: true }); }; g.append(b);
      });
      z.append(g);
    });
    $("auswahl").hidden = !zeit || !tag; if (zeit) $("gewaehlt").textContent = lang(zeit);
  }
  $("weiter").onclick = () => { formular(); gehe("details"); const f = $("felder").querySelector("input"); if (f && innerWidth > 860) f.focus(); };

  function feld(k, muss) {
    const w = T.w[k], gross = ["ziel", "notiz"].includes(k), d = document.createElement("div"), l = document.createElement("label"), f = document.createElement(w ? "select" : gross ? "textarea" : "input");
    d.className = "feld"; f.id = "f-" + k; f.name = k; f.required = muss; l.htmlFor = f.id; l.textContent = T.f[k];
    if (muss) { const s = document.createElement("i"); s.textContent = " *"; s.setAttribute("aria-hidden", "true"); l.append(s); }
    if (w) { f.add(new Option(T.waehlen, "")); w.forEach((x) => f.add(new Option(x, x))); }
    else { f.maxLength = gross ? 600 : k === "gaeste" ? 380 : 120; const auto = { name: "name", mail: "email", telefon: "tel", website: "url" }[k]; if (auto) f.autocomplete = auto; if (k === "mail") f.type = "email"; if (k === "telefon") f.type = "tel"; if (k === "website") f.inputMode = "url"; }
    f.oninput = () => fehlerAn(f, ""); d.append(l, f); return d;
  }

  function fehlerAn(f, t) {
    const alt = f.parentNode.querySelector("small"); if (alt) alt.remove();
    f.toggleAttribute("aria-invalid", false); f.removeAttribute("aria-describedby"); if (!t) return;
    const s = document.createElement("small"); s.id = f.id + "-e"; s.textContent = t; f.after(s); f.setAttribute("aria-invalid", "true"); f.setAttribute("aria-describedby", s.id);
  }

  function formular() {
    const alt = Object.fromEntries(new FormData($("formular"))), box = $("felder"), index = box.querySelector("select") ? box.querySelector("select").selectedIndex : 0; box.textContent = "";
    if (schiebt) return;
    ["name", "mail"].forEach((k) => box.append(feld(k, true)));
    if (info.gaeste) {
      const zeige = () => { const d = feld("gaeste", false); g.replaceWith(d); return d.lastChild; }, g = document.createElement("div"), b = document.createElement("button");
      g.className = "feld"; b.type = "button"; b.className = "neben"; b.textContent = T.gast; b.onclick = () => zeige().focus(); g.append(b); box.append(g); if (alt.gaeste) zeige();
    }
    info.felder.forEach((k) => box.append(feld(k, info.pflicht.includes(k))));
    for (const [k, v] of Object.entries(alt)) { const f = $("formular").elements[k]; if (f && f.tagName !== "SELECT") f.value = v; }
    if (index) box.querySelector("select").selectedIndex = index;   // survives a language switch
  }

  async function lade() {
    setze("laden"); melde(""); monat = tag = zeit = null; kalender();
    const r = await rufe();
    if (!r.ok) return melde(T.e[["einmal", "ungueltig"].includes(r.fehler) ? r.fehler : "technik"], true);
    info = r; zeiten = r.zeiten.map((z) => new Date(z)); sortiere(); monat = null; texte(); setze("tag"); kalender();
    if (!zeiten.length) melde(T.keine);
  }

  function ende(was) { abschluss = was; texte(); setze("fertig"); scrollTo(0, 0); $("hfertig").focus(); }

  $("formular").onsubmit = async (e) => {
    e.preventDefault(); melde("");
    const f = $("formular"), schlecht = [...f.elements].filter((x) => x.willValidate && !x.checkValidity());
    schlecht.forEach((x) => fehlerAn(x, x.value.trim() ? T.falsch : T.leer)); if (schlecht.length) return schlecht[0].focus();
    const { name, mail, firma2, gaeste, ...werte } = Object.fromEntries(new FormData(f));
    $("senden").disabled = true; $("senden").textContent = T.sende;
    const r = await rufe(schiebt ? { aktion: "verschieben", t: token, start: zeit.toISOString() }
      : { aktion: "buchen", start: zeit.toISOString(), name, mail, firma2, werte, gaeste: (gaeste || "").split(/[\s,;]+/).filter(Boolean), job, einmal, sprache: sp, zone, code: q.get("utm_source") || "", stelle: q.get("utm_content") || "" });
    $("senden").disabled = false; $("senden").textContent = schiebt ? T.schieben : T.senden;
    if (r.ok && !schiebt && /^https:\/\//.test(info.weiter || "")) { location.href = info.weiter; return; }
    if (r.ok) return ende(schiebt ? "verschoben" : "neu");
    if (r.fehler === "belegt") { await lade(); return melde(T.e.belegt, true); }
    const x = f.elements[r.fehler]; if (x && T.f[r.fehler]) { fehlerAn(x, T.falsch); return x.focus(); }
    melde(T.e[r.fehler] || T.e.technik, true); $("meldung").scrollIntoView({ block: "center" });
  };
  const blaettern = (n) => { const d = new Date(Date.UTC(monat[0], monat[1] - 1 + n, 1)); monat = [d.getUTCFullYear(), d.getUTCMonth() + 1]; kalender(); };
  $("vor").onclick = () => blaettern(-1); $("nach").onclick = () => blaettern(1);
  $("zone").onchange = () => { zone = $("zone").value; sortiere(); monat = null; if (tag) { tag = zeit ? key(zeit) : nachTag[tag] ? tag : null; if (tag) monat = tag.split("-").map(Number); else setze("tag"); } zonen([...$("zone").options].map((o) => o.value)); kalender(); };
  $("sprache").onclick = () => { sp = sp === "de" ? "en" : "de"; texte(); if (["tag", "zeit"].includes(schritt)) kalender(); if (schritt === "details") formular(); setze(schritt); };
  $("neu").onclick = () => { schiebt = true; texte(); lade(); };
  $("absagen").onclick = async () => {
    if ($("absagen").textContent !== T.sicher) { $("absagen").textContent = T.sicher; return; }
    const r = await rufe({ aktion: "absagen", t: token }); if (r.ok) ende("abgesagt"); else melde(T.e[r.fehler] || T.e.technik, true);
  };

  texte();
  if (location.hash.startsWith("#t=")) {
    kalender();
    rufe({ aktion: "termin", t: token || "" }).then((r) => {
      if (!r.ok) return melde(T.e[r.fehler] || T.e.technik, true);
      info = { ...info, ...r }; eigener = new Date(r.start); texte(); setze("verwalten");
    });
  } else lade();
})();
