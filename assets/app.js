/* Wer bin ich jetzt? – Frontend (vanilla JS, keine Abhängigkeiten).
   Regeln: R1 keine Zahl ohne fact_id · R2 beleg nur mit gültiger fact_id · R5 kein Nutzertext in Logs/Storage */
(function () {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const state = { facts: {}, stand: "", demo: [], result: null, off: new Set(), quelle: "" };

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c != null && c !== false) n.append(c.nodeType ? c : String(c));
    return n;
  }
  const datum = (iso) => { const [y, m, d] = String(iso).split("-"); return d ? `${d}.${m}.${y}` : iso; };

  const EV = {
    beleg: { sym: "●", txt: "Beleg", cls: "ev-beleg" },
    einschaetzung: { sym: "◆", txt: "Einschätzung", cls: "ev-einschaetzung" },
    offen: { sym: "○", txt: "Offen", cls: "ev-offen" },
  };
  function evidenzOf(a) {
    if (a.evidenz === "beleg" && !(a.fakt_id && state.facts[a.fakt_id])) return "einschaetzung"; // R2
    return EV[a.evidenz] ? a.evidenz : "offen";
  }
  const badge = (e) => el("span", { class: "ev " + EV[e].cls }, `${EV[e].sym} ${EV[e].txt}`);

  // ---------- Laden ----------
  async function init() {
    try {
      const [f, d] = await Promise.all([fetch("data/facts.json").then((r) => r.json()), fetch("data/demo.json").then((r) => r.json())]);
      state.stand = f.meta.stand; // R6
      f.facts.forEach((x) => (state.facts[x.id] = x));
      state.demo = d.personas;
    } catch (e) {
      $("#facts-list").append(el("li", {}, "Faktenlage konnte nicht geladen werden."));
    }
    renderFacts();
    renderPersonas();
    bind();
  }

  function renderFacts() {
    $("#facts-stand").textContent = state.stand ? `Stand ${datum(state.stand)}` : "";
    const ul = $("#facts-list");
    Object.values(state.facts).forEach((f) => {
      ul.append(el("li", {},
        el("strong", {}, f.kurz + ". "), f.text, " ",
        el("span", { class: "src" }, "[", el("a", { href: f.url, target: "_blank", rel: "noopener" }, f.quelle), `, abgerufen ${datum(f.abgerufen)}]`),
        f.hinweis ? el("span", { class: "src" }, " Hinweis: " + f.hinweis) : null));
    });
  }

  function renderPersonas() {
    const box = $("#personas");
    state.demo.forEach((p) => {
      box.append(el("button", { type: "button", role: "listitem", onclick: () => pickPersona(p) }, p.label + (p.ergebnis ? "" : " ✎")));
    });
    box.append(el("p", { class: "small" }, "Beispiele mit ✎ füllen nur das Formular aus und brauchen die Live-Auswertung."));
  }

  function pickPersona(p) {
    $("#f1").value = p.eingabe.gemacht; $("#f2").value = p.eingabe.stolz; $("#f3").value = p.eingabe.gern;
    if (p.ergebnis) { state.quelle = `Beispiel: ${p.label} (vorab erstellt, keine echte Person)`; show(p.ergebnis); }
    else { $("#form").scrollIntoView({ behavior: "smooth" }); $("#f1").focus(); }
  }

  // ---------- Formular ----------
  const PII = [
    [/[\w.+-]+@[\w-]+\.[\w.]+/, "eine E-Mail-Adresse"],
    [/(\+49|0)[\d\s/-]{7,}/, "eine Telefonnummer"],
    [/\bDE\d{2}[\s\d]{18,}/i, "eine IBAN"],
    [/\b\d{5}\s+[A-ZÄÖÜ][a-zäöüß]+/, "PLZ und Ort"],
    [/[a-zäöüß]+(straße|str\.|weg|allee|platz)\s*\d+/i, "eine Adresse"],
  ];
  function checkPii() {
    const t = ["#f1", "#f2", "#f3"].map((s) => $(s).value).join(" ");
    const hits = PII.filter(([re]) => re.test(t)).map(([, n]) => n);
    const p = $("#pii");
    p.hidden = !hits.length;
    p.textContent = hits.length ? `Dein Text enthält vermutlich ${hits.join(" und ")}. Bitte entfernen, das brauchen wir nicht.` : "";
    return hits.length;
  }

  async function submit(ev) {
    ev.preventDefault();
    const msg = $("#form-msg"); msg.hidden = true;
    const body = { gemacht: $("#f1").value.trim(), stolz: $("#f2").value.trim(), gern: $("#f3").value.trim() };
    if ((body.gemacht + body.stolz + body.gern).length < 40) { msg.hidden = false; msg.textContent = "Erzähl noch ein bisschen mehr, mindestens ein paar Sätze zu Frage 1."; return; }
    if (checkPii()) { msg.hidden = false; msg.textContent = "Bitte zuerst die markierten persönlichen Angaben entfernen."; return; }
    const btn = ev.submitter || $("#form .primary"); btn.disabled = true; btn.textContent = "Übersetze …";
    try {
      const r = await fetch("/api/auswerten", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.fehler || "Auswertung gerade nicht möglich.");
      if (data.status === "zu_wenig") { msg.hidden = false; msg.textContent = data.rueckfrage; return; }
      state.quelle = "Live-Auswertung durch Claude (Anthropic)" + (data._prompt_version ? ` · Prompt ${data._prompt_version}` : "");
      show(data);
    } catch (e) {
      msg.hidden = false; msg.textContent = e.message + " Deine Eingabe ist nicht verloren.";
    } finally { btn.disabled = false; btn.textContent = "Übersetzen"; }
  }

  // ---------- Ergebnis ----------
  function drawer(a, e) {
    const f = a.fakt_id && state.facts[a.fakt_id];
    return el("div", { class: "drawer", hidden: true },
      el("p", {}, "Dein Text: ", a.zitat ? el("span", { class: "q" }, `„${a.zitat}“`) : el("span", {}, "kein direktes Zitat (allgemeine Einordnung)")),
      el("p", {}, "Begründung: ", a.begruendung || "–"),
      e === "beleg" && f ? el("p", {}, "Quelle: ", el("a", { href: f.url, target: "_blank", rel: "noopener" }, f.quelle), `, abgerufen ${datum(f.abgerufen)}. `, f.text) : el("p", {}, e === "offen" ? "Keine Quelle. Bitte selbst prüfen." : "Keine externe Quelle, Schluss aus deinem Text."));
  }
  function item(a) {
    const e = evidenzOf(a);
    const d = drawer(a, e);
    const b = el("button", { type: "button", class: "lupe", "aria-expanded": "false" }, "🔍 Woher?");
    b.addEventListener("click", () => { const o = d.hidden; d.hidden = !o; b.setAttribute("aria-expanded", String(o)); });
    return el("div", { class: "item" }, el("div", { class: "item-head" }, el("div", {}, badge(e), " ", a.text), b), d);
  }

  const SPALTEN = [
    ["kann_ki_heute_uebernehmen", "Kann KI heute schon übernehmen", "Technisch machbar heißt nicht, dass es passiert."], // R7
    ["veraendert_sich", "Verändert sich", "Aus Machen wird Prüfen, Einordnen, Steuern."],
    ["wird_wichtiger", "Wird wichtiger", "Hier liegt dein Spielraum."],
    ["bleibt_bei_dir", "Bleibt bei dir", "Urteil, Vertrauen, Verantwortung."],
  ];
  const jobsuche = (q) => "https://www.arbeitsagentur.de/jobsuche/suche?was=" + encodeURIComponent(q);

  function show(r) {
    state.result = r; state.off.clear();
    $("#r-kicker").textContent = state.quelle;

    const k = $("#r-koennen"); k.replaceChildren();
    r.koennen.forEach((c, i) => {
      const b = el("button", { type: "button", class: "tr", "aria-pressed": "false" },
        el("span", { class: "mine" }, c.zitat ? `„${c.zitat}“` : "(allgemein)"),
        el("span", { class: "arrow", "aria-hidden": "true" }, "→"),
        el("span", { class: "market" }, el("strong", {}, c.label), c.marktsprache));
      b.style.animationDelay = `${i * 80}ms`;
      b.addEventListener("click", () => {
        const off = !state.off.has(i); off ? state.off.add(i) : state.off.delete(i);
        b.classList.toggle("off", off); b.setAttribute("aria-pressed", String(off));
        b.title = off ? "Gestrichen – kommt nicht auf die Können-Karte" : "";
      });
      k.append(b);
    });

    const rad = $("#r-radar"); rad.replaceChildren();
    SPALTEN.forEach(([key, t, s]) => {
      const list = r.aufgaben[key] || [];
      rad.append(el("div", { class: "col" }, el("h3", {}, t), el("p", { class: "sub" }, s),
        list.length ? list.map(item) : el("p", { class: "sub" }, "Nichts Eindeutiges erkannt.")));
    });

    const nb = state.facts["wef-neighbor-44"];
    $("#r-neighbor").replaceChildren(...(nb ? [el("strong", {}, "Ein ähnlicher Job ist keine Sicherheit. "), nb.text, " ",
      el("span", { class: "src" }, "[", el("a", { href: nb.url, target: "_blank", rel: "noopener" }, nb.quelle), "]")] : []));

    const w = $("#r-wege"); w.replaceChildren();
    const NAEHE = { nah: "nah", mittel: "mittel", sprung: "Sprung" };
    r.wege.forEach((g) => w.append(el("article", { class: "weg" },
      el("span", { class: "naehe naehe-" + g.naehe }, NAEHE[g.naehe] || g.naehe),
      el("h3", {}, g.titel), el("p", {}, g.warum_passt),
      el("p", { class: "small" }, "Selbst prüfen in der Jobsuche:"),
      el("ul", { class: "tags" }, g.suchbegriffe.map((q) => el("li", {}, el("a", { href: jobsuche(q), target: "_blank", rel: "noopener" }, q + " ↗")))),
      el("p", { class: "small" }, "Was Arbeitgeber dort prüfen:"),
      el("ul", {}, g.arbeitgeber_pruefen.map((x) => el("li", {}, x))))));

    const l = $("#r-luecken"); l.replaceChildren();
    r.luecken.forEach((x) => l.append(el("div", { class: "card" },
      el("h3", {}, x.thema), el("p", {}, x.warum_wichtig),
      el("p", {}, el("strong", {}, "Beweisstück (≤ 2 Wochen): "), x.beweisstueck),
      el("p", { class: "small" }, "Kurse finden: ", el("a", { href: "https://www.mein-now.de/new-plan", target: "_blank", rel: "noopener" }, `„${x.kurssuche}“ in mein NOW suchen ↗`)))));

    $("#r-woche").replaceChildren(
      el("li", {}, el("strong", {}, "30 Minuten: "), r.diese_woche.min30),
      el("li", {}, el("strong", {}, "2 Stunden: "), r.diese_woche.h2),
      el("li", {}, el("strong", {}, "Wochenende: "), r.diese_woche.wochenende));
    $("#r-unsicher").textContent = r.unsicherheit;

    $("#s-start").hidden = true; $("#s-result").hidden = false;
    window.scrollTo({ top: 0 }); $("#h-result").focus?.();
  }

  // ---------- Können-Karte ----------
  function printCard() {
    const r = state.result; if (!r) return;
    const k = r.koennen.filter((_, i) => !state.off.has(i));
    $("#print-card").replaceChildren(el("div", { class: "pc" },
      el("h1", {}, "Meine Können-Karte"),
      el("p", {}, `Erstellt am ${new Date().toLocaleDateString("de-DE")} mit „Wer bin ich jetzt?“`),
      el("div", { class: "pc-grid" },
        el("div", {}, el("h2", {}, "Mein Können"), el("ul", {}, k.map((c) => el("li", {}, el("strong", {}, c.label), " – ", c.marktsprache)))),
        el("div", {}, el("h2", {}, "Meine Beweisstücke (geplant)"), el("ul", {}, r.luecken.map((x) => el("li", {}, el("strong", {}, x.thema + ": "), x.beweisstueck)))),
      ),
      el("h2", {}, "Mögliche Wege und Suchbegriffe"),
      el("ul", {}, r.wege.map((g) => el("li", {}, el("strong", {}, g.titel), ` (${g.naehe}): `, g.suchbegriffe.join(", ")))),
      el("p", { class: "mark" }, "Selbst erklärt. Belegt durch die genannten Beweisstücke, sobald sie erstellt sind. Nicht von einer Prüfstelle bestätigt. Entstanden mit KI-Unterstützung, Faktenstand " + datum(state.stand) + ".")));
    window.print();
  }

  function bind() {
    $("#form").addEventListener("submit", submit);
    ["#f1", "#f2", "#f3"].forEach((s) => $(s).addEventListener("input", checkPii));
    $("#btn-print").addEventListener("click", printCard);
    $("#btn-again").addEventListener("click", () => { $("#s-result").hidden = true; $("#s-start").hidden = false; window.scrollTo({ top: 0 }); });
    document.querySelector("[data-go=start]").addEventListener("click", (e) => { e.preventDefault(); $("#btn-again").click(); });
    $("#btn-beamer").addEventListener("click", (e) => { const on = document.body.classList.toggle("beamer"); e.currentTarget.setAttribute("aria-pressed", String(on)); });
    $("#h-result").setAttribute("tabindex", "-1");
  }

  init();
})();
