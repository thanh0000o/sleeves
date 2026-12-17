// ==UserScript==
// @name         Closet Digger for Vinted
// @namespace    thanh.closet-digger
// @version      0.9
// @description  Search a Vinted seller's closet for records and see what fits your Discogs. Only reads what is already loaded on your screen.
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAACEElEQVR42u1abbKDIAzcdLwRngnOJGcKZ8r7YXlFnijlS9t5mWEcWyfssoQktoRGJiIS3hMR4VNMRERBSeq+pz16OCUiYmGMIDG1AoxvspFb6B/81eCbBXEIfCQJagWchTefzzQDABwc3ZJADNwD9hZ/3osItQIeA8x9bhiBUkC9iVAv4KOI0OgJW/ul0ZK3nodSZfGoYzAmUl1XKahLSoHSeR+pbApABo+iLE7psoaHKkDrlqWm/YDDPAS8tTfryGoK2o8moKDfJnE3BUISMqwnnhOhx1JFAg5WzgJ7agFcJRZrfuakXCKLXmCsGRMDM63APXjN2+GJKUhSodiMNVj08lZMTDXgPXAA0HaL0gbzriQoSwlPwiuhoA+30qMWvLb0BzwAsCawpohEmRJdtpAHf2YhicvfSoSrX3a6lKlwFAuPnqtfq0LOidQ0kZFdx+1fbNkZt7GppTPR4wmcKmDc9vob0DY/mPeeTfmNM3M1gUW9riyAq3gb6fBKZqHfs7LCwaI4kR2tVI4K8TOxvyMFqlvKVEe2lw/iozIGHq7+XkdmzasKjYu6pgoYt7+VZiubEYNXnK9ALvhiBXLLaU/yrIiLFcgFX6xAqITiFeje8N+f+en0axGLYggLul/1sraQCloUtLzTUh4SGAFe8ZZALfBLFWgF/jIFmucBM7Bqe56c1IzARcXld/1lIcd+AFxMhIBqyRvsAAAAAElFTkSuQmCC
// @match        https://www.vinted.be/*
// @match        https://www.vinted.nl/*
// @match        https://www.vinted.fr/*
// @match        https://www.vinted.de/*
// @match        https://www.vinted.lu/*
// @match        https://www.vinted.com/*
// @match        https://www.vinted.co.uk/*
// @match        https://www.vinted.es/*
// @match        https://www.vinted.it/*
// @match        https://www.vinted.pt/*
// @match        https://www.vinted.pl/*
// @match        https://www.vinted.at/*
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.xmlHttpRequest
// @connect      api.discogs.com
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  /* ------------------------------------------------------------------ *
   * 0. Languages
   * ------------------------------------------------------------------ */

  const LANGS = { nl: 'Nederlands', en: 'English', de: 'Deutsch', fr: 'Français' };
  let lang = 'nl';
  const TEXT = { // nl, en, de, fr
    about: ["Jouw smaak volgens Discogs", "Your taste according to Discogs", "Dein Geschmack laut Discogs", "Tes goûts selon Discogs"],
    drop: ["{0} verwijderen", "Remove {0}", "{0} entfernen", "Supprimer {0}"],
    add: ["Voeg toe", "Add", "Hinzufügen", "Ajouter"],
    likeph: ["Bijvoorbeeld Breakcore", "For example Breakcore", "Zum Beispiel Breakcore", "Par exemple Breakcore"],
    ownph: ["Bijvoorbeeld Omni Trio", "For example Omni Trio", "Zum Beispiel Omni Trio", "Par exemple Omni Trio"],
    change: ["Wijzigen", "Change", "Ändern", "Modifier"],
    linked2: ["{0} op je wantlist, {1} in je collectie", "{0} in your wantlist, {1} in your collection", "{0} auf der Wantlist, {1} in der Sammlung", "{0} dans la wantlist, {1} dans la collection"],
    linked: ["Verbonden als {0}", "Connected as {0}", "Verbunden als {0}", "Connecté : {0}"],
    connect: ["Verbinden", "Connect", "Verbinden", "Connecter"],
    search: ["Zoek in deze kast", "Search this closet", "Hier suchen", "Chercher ici"],
    prev: ["Vorige treffer", "Previous match", "Vorheriger Treffer", "Résultat précédent"],
    next: ["Volgende treffer", "Next match", "Nächster Treffer", "Résultat suivant"],
    settings: ["Instellen", "Settings", "Einstellungen", "Réglages"],
    back: ["Terug", "Back", "Zurück", "Retour"],
    fold: ["Inklappen", "Minimise", "Minimieren", "Réduire"],
    lang: ["Taal", "Language", "Sprache", "Langue"],
    token: ["Plak hier je token", "Paste your token here", "Token hier einfügen", "Colle ton jeton ici"],
    tok1: ["Nog geen token? ", "No token yet? ", "Noch kein Token? ", "Pas encore de jeton ? "],
    tok2: ["Maak er een op Discogs", "Create one on Discogs", "Auf Discogs erstellen", "Crée-le sur Discogs"],
    tok3: [" met \"Generate new token\". Het gaat alleen naar Discogs.", " with \"Generate new token\". It is only sent to Discogs.", " mit \"Generate new token\". Er geht nur an Discogs.", " avec \"Generate new token\". Il n'est envoyé qu'à Discogs."],
    like: ["Stijlen", "Styles", "Stile", "Styles"],
    like2: ["Krijgen voorrang in je tips", "Get priority in your tips", "Haben Vorrang bei deinen Tipps", "Prioritaires dans tes suggestions"],
    own: ["Trefwoorden", "Keywords", "Suchbegriffe", "Mots-clés"],
    own2: ["Artiesten of platen die altijd bovenaan komen", "Artists or records that always come first", "Künstler oder Platten, die immer oben stehen", "Artistes ou disques toujours affichés en premier"],
    t_want: ["Gezocht", "Wanted", "Gesucht", "Recherché"],
    t_artist: ["Artiest", "Artist", "Künstler", "Artiste"],
    t_label: ["Label", "Label", "Label", "Label"],
    t_taste: ["Jouw smaak", "Your taste", "Dein Geschmack", "Tes goûts"],
    t_have: ["Heb je al", "Already yours", "Hast du schon", "Déjà à toi"],
    count_hits: ["{0|treffer|treffers} in {1} geladen spullen", "{0|match|matches} in {1} loaded items", "{0|Treffer|Treffer} in {1} geladenen Artikeln", "{0|résultat|résultats} sur {1} articles chargés"],
    scroll: ["Scroll eerst helemaal naar beneden op de pagina: {0} van {1} geladen.", "First scroll all the way down the page: {0} of {1} loaded.", "Scrolle zuerst ganz nach unten: {0} von {1} geladen.", "Fais d'abord défiler la page jusqu'en bas : {0} sur {1} chargés."],
    scroll0: ["Scroll eerst helemaal naar beneden op de pagina: {0} geladen.", "First scroll all the way down the page: {0} loaded.", "Scrolle zuerst ganz nach unten: {0} geladen.", "Fais d'abord défiler la page jusqu'en bas : {0} chargés."],
    all: ["Alles geladen: {0} spullen.", "Everything loaded: {0} items.", "Alles geladen: {0} Artikel.", "Tout est chargé : {0} articles."],
    more: ["Toon er nog {0}", "Show {0} more", "{0} weitere zeigen", "En afficher {0} de plus"],
    none_found: ["Nog niets gevonden in wat nu geladen is.", "Nothing found yet in what is loaded.", "In den geladenen Artikeln noch nichts gefunden.", "Rien trouvé pour l'instant dans ce qui est chargé."],
    none_tips: ["Nog geen tips in wat nu geladen is.", "No tips yet in what is loaded.", "In den geladenen Artikeln noch keine Tipps.", "Pas encore de suggestions dans ce qui est chargé."],
    hello: ["Typ hierboven een naam. Wil je ook tips? Zet bij Instellen je token van Discogs.", "Type a name above. Want tips too? Add your Discogs token in Settings.", "Tippe oben einen Namen ein. Auch Tipps? Trage in den Einstellungen deinen Discogs-Token ein.", "Tape un nom ci-dessus. Tu veux aussi des suggestions ? Ajoute ton jeton Discogs dans les réglages."],
    find_dc: ["Zoek op Discogs", "Search Discogs", "Auf Discogs suchen", "Chercher sur Discogs"],
    a_open: ["Open {0} op Vinted", "Open {0} on Vinted", "{0} auf Vinted öffnen", "Ouvrir {0} sur Vinted"],
    a_view: ["Bekijk {0} op Discogs", "View {0} on Discogs", "{0} auf Discogs ansehen", "Voir {0} sur Discogs"],
    a_find: ["Zoek {0} op Discogs", "Search for {0} on Discogs", "{0} auf Discogs suchen", "Chercher {0} sur Discogs"],
    styles: ["Jouw stijlen", "Your styles", "Deine Stile", "Tes styles"],
    labels: ["Jouw labels", "Your labels", "Deine Labels", "Tes labels"],
    nothing: ["nog geen", "none yet", "noch keine", "aucun pour l'instant"],
    foot: ["{0} op je wantlist, {1} in je collectie ({2}). ", "{0} in your wantlist, {1} in your collection ({2}). ", "{0} auf deiner Wantlist, {1} in deiner Sammlung ({2}). ", "{0} dans ta wantlist, {1} dans ta collection ({2}). "],
    paused: ["Gepauzeerd, nog {0|titel|titels} na te kijken.", "Paused, {0|title|titles} left to check.", "Pausiert, noch {0|Titel|Titel} zu prüfen.", "En pause, encore {0|titre|titres} à vérifier."],
    busy: ["Discogs kijkt nog {0|titel|titels} na, ongeveer {1|minuut|minuten}.", "Checking {0|more title|more titles} on Discogs, about {1|minute|minutes}.", "Discogs prüft noch {0|Titel|Titel}, etwa {1|Minute|Minuten}.", "Encore {0|titre|titres} à vérifier sur Discogs, environ {1|minute|minutes}."],
    resume: ["Verder", "Resume", "Weiter", "Reprendre"],
    pause: ["Pauze", "Pause", "Pause", "Pause"],
    empty: ["Gelukt, {0}, maar je wantlist en collectie zijn nog leeg. Voeg er platen aan toe voor tips.", "It worked, {0}, but your wantlist and collection are still empty. Add records to get tips.", "Geklappt, {0}, aber deine Wantlist und Sammlung sind noch leer. Füge Platten hinzu, um Tipps zu bekommen.", "C'est bon, {0}, mais ta wantlist et ta collection sont encore vides. Ajoute des disques pour avoir des suggestions."],
    of: ["{0}: {1} van {2}", "{0}: {1} of {2}", "{0}: {1} von {2}", "{0} : {1} sur {2}"],
    coll: ["Collectie", "Collection", "Sammlung", "Collection"],
    e_off: ["Discogs is niet bereikbaar.", "Discogs can't be reached.", "Discogs ist nicht erreichbar.", "Discogs est injoignable."],
    e_slow: ["Discogs antwoordt niet.", "Discogs isn't responding.", "Discogs antwortet nicht.", "Discogs ne répond pas."],
    e_code: ["Discogs gaf fout {0}.", "Discogs returned error {0}.", "Discogs meldet Fehler {0}.", "Discogs a renvoyé l'erreur {0}."],
    e_wait: ["Discogs vraagt om even te wachten. Probeer het over een paar minuten opnieuw.", "Discogs asks us to wait. Try again in a few minutes.", "Discogs bittet um etwas Geduld. Versuch es in ein paar Minuten noch einmal.", "Discogs demande de patienter. Réessaie dans quelques minutes."],
    e_token: ["Discogs aanvaardt dit token niet. Kijk of je het helemaal gekopieerd hebt.", "Discogs doesn't accept this token. Check that you copied all of it.", "Discogs akzeptiert diesen Token nicht. Prüfe, ob du ihn vollständig kopiert hast.", "Discogs refuse ce jeton. Vérifie que tu l'as copié en entier."],
    w_own: ["Op je eigen lijst: {0}", "On your own list: {0}", "Auf deiner eigenen Liste: {0}", "Dans ta propre liste : {0}"],
    w_want: ["Op je wantlist: {0}", "In your wantlist: {0}", "Auf deiner Wantlist: {0}", "Dans ta wantlist : {0}"],
    w_have: ["Je hebt al: {0}", "You already have: {0}", "Du hast schon: {0}", "Tu as déjà : {0}"],
    from_have: ["Van {0} heb je: {1}.", "You have from {0}: {1}.", "Von {0} hast du: {1}.", "De {0}, tu as : {1}."],
    from_want: ["Van {0} zoek je: {1}.", "You want from {0}: {1}.", "Von {0} suchst du: {1}.", "De {0}, tu cherches : {1}."],
    plus: ["{0} en nog {1}", "{0} and {1} more", "{0} und {1} weitere", "{0} et {1} de plus"],
    also_on: ["{0} bracht ook iets uit op {1}, een label dat je vaak hebt.", "{0} also released on {1}, a label you often buy.", "{0} hat auch auf {1} veröffentlicht, einem Label, das du oft hast.", "{0} est aussi sorti sur {1}, un label que tu as souvent."],
    on_label: ["Label {0}, daar heb je vaker platen van.", "Label {0}, which you often buy.", "Label {0}, davon hast du öfter Platten.", "Label {0}, que tu as souvent."],
    fit2: ["Past heel goed bij jouw stijlen: {0}", "Fits your styles very well: {0}", "Passt sehr gut zu deinen Stilen: {0}", "Correspond très bien à tes styles : {0}"],
    fit1: ["Past goed bij jouw stijlen: {0}", "Fits your styles: {0}", "Passt gut zu deinen Stilen: {0}", "Correspond à tes styles : {0}"],
    based: [" (afgaand op andere platen van {0})", " (based on other records by {0})", " (nach anderen Platten von {0})", " (d'après d'autres disques de {0})"],
  };

  // {0} becomes the value, {0|match|matches} becomes "1 match" or "5 matches"
  function tr(key, ...v) {
    const t = TEXT[key][Object.keys(LANGS).indexOf(lang)];
    return t.replace(/\{(\d)(?:\|([^|}]*)\|([^}]*))?\}/g, (m, i, one, many) => (one === undefined ? v[i] : `${v[i]} ${v[i] === 1 ? one : many}`));
  }
  const listed = (names, n) => (n > names.length ? tr('plus', names.join('; '), n - names.length) : names.join('; '));

  /* ------------------------------------------------------------------ *
   * 1. Making text comparable
   * ------------------------------------------------------------------ */

  const EXTRA = { 'ø': 'o', 'æ': 'ae', 'œ': 'oe', 'ß': 'ss', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'þ': 'th' };

  // "Björk  - Début (CD)" becomes "bjork debut cd"
  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[øæœßłđðþ]/g, (c) => EXTRA[c])
      .replace(/\b(?:[a-z]\.){2,}[a-z]?/g, (m) => m.replace(/\./g, ''))
      .replace(/['’`´]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  const JOINERS = new Set(['and', 'en', 'et', 'und']);
  const tokens = (s) => norm(s).split(' ').filter((t) => t && !JOINERS.has(t));
  const setOf = (s) => new Set(s.trim().split(/\s+/));

  // Words that show this is about music
  const MUSIC = setOf(`cd cds cdr 2cd 3cd 4cd cdsingle maxi vinyl vinyle vinyles vinyls vinile vinilo schallplatte
    lp lps 2lp 3lp 2xlp ep eps elpee plaat platen langspeelplaat album albums single singles 33t 45t 33tours 45tours
    disque disques cassette cassettes tape k7 minidisc promo picture boxset remix remixes soundtrack ost`);

  // Words that say nothing about the title
  const NOISE = new Set([...MUSIC, ...setOf(`the a an de het een le la les un une of van du des op in inch inches
    12inch 7inch 10inch tours rpm nieuw nieuwe new neuf neuve sealed zgan goed goede staat tres bon etat good very
    edition editie deluxe limited remaster remastered reissue original originele vol volume deel part lot set
    x stuk stuks jaar uk us eu import rare zeldzaam`)]);

  // A "Nirvana t-shirt" is not a record
  const CLOTHES = setOf(`shirt tshirt tee hoodie trui pull sweater sweat jeans broek pantalon jurk robe jas veste jacket
    schoenen chaussures shoes sneakers rok jupe top blouse maat taille size pet cap sokken socks tas sac bag poster
    boek livre book mok mug sjaal pyjama bikini legging short shorts`);

  // Artist names that are also ordinary words: only count them when this is clearly music
  const COMMON = setOf(`queen kiss prince blur pulp suede hole bush cream faith heart garbage placebo genesis live
    texas berlin europe japan train orange moby seal sade dido adele beck basement future shine baby enigma zero
    orbital goldie shadow photek vibes red blue black white pink gold classic summer angel energy rhythm
    air yes can free love low ash sun sky ice fire gas eve joy him her them muse rush toto cure doors who band clash
    jam fall verve police eagles cars killers strokes beat move nice spice mix dance house rock pop soul funk jazz
    solo duo trio star stars moon snow rain king girl girls boy boys man men baby home time day night one two`);

  const isYear = (t) => /^(19[4-9]\d|20[0-3]\d)$/.test(t);
  const isNumeral = (t) => /^\d{1,3}$/.test(t) || /^(ii|iii|iv|vi|vii|viii|ix)$/.test(t);

  function cleanArtist(name) {
    let n = String(name || '').replace(/\s*\(\d+\)\s*$/, '').replace(/\*$/, '').trim();
    const m = n.match(/^(.*),\s*(The|Les|De|La|Le)$/i);
    if (m) n = `${m[2]} ${m[1]}`;
    return n;
  }

  function artistTokens(name) {
    const t = tokens(cleanArtist(name));
    if (t.length > 1 && t[0] === 'the' && t[1] !== 'the') return t.slice(1);
    return t;
  }

  // "**Near Mint**", "(VG+/VG)" and "NM" describe the condition, not the record
  function cleanTitle(title) {
    return String(title || '')
      .replace(/\*+[^*]*\**\s*$/, ' ')
      .replace(/[([]\s*(?:near mint|mint|nm|m-|ex|vg|g)\b[^)\]]*[)\]]/gi, ' ')
      .replace(/\b(?:near mint|nm-?|vg\s?\+*)(?=\W|$)/gi, ' ')
      .trim();
  }

  // "Blame & Justice - Essence / Nemesis (Digital Remix)" split up: artists, A and B side, remixers
  function parseTitle(title) {
    const t = cleanTitle(title);
    const m = t.match(/^(.+?)\s+[-–—]\s+(.+)$/) || t.match(/^([^:]{2,40}):\s+(.+)$/);
    if (!m) return { dash: false, artist: '', rest: t, names: null, various: false };
    const strip = (x) => {
      const tk = artistTokens(x);
      while (tk.length > 1 && MUSIC.has(tk[0])) tk.shift();
      while (tk.length > 1 && MUSIC.has(tk[tk.length - 1])) tk.pop();
      return tk.join(' ');
    };
    const artist = m[1].replace(/\((?:aka|a\.k\.a\.?)[^)]*\)/gi, ' ').trim();
    const names = new Set();
    const add = (x) => { const k = strip(x); if (k) names.add(k); };
    add(m[1]); add(artist); add(artist.replace(/\([^)]*\)/g, ' '));
    m[1].split(/\s+\/\s+/).forEach(add);
    m[1].split(/\s*(?:\/|&|,|\+|\(|\)|\b(?:feat|ft|featuring|vs|and|x|aka|with|presents|pres)\b\.?)\s*/i).forEach(add);
    add(m[2].replace(/\([^)]*\)/g, ' ')); // some sellers write "Title - Artist"
    for (const x of m[2].matchAll(/\(([^)]*?)\s+(?:remix|mix|version|dub|vip|rmx|edit)\b/gi)) add(x[1]);
    return { dash: true, artist, rest: m[2], names, various: isVarious(artist) };
  }

  const isVarious = (n) => /^(various|various artists|unknown artist|no artist|v\/?a)$/i.test(cleanArtist(n));

  /* ------------------------------------------------------------------ *
   * 2. Turning your Discogs into a search index
   * ------------------------------------------------------------------ */

  function buildIndex(data, ownList) {
    const artists = new Map();   // "aphex twin" -> data
    const byFirst = new Map();   // first word -> artists
    const comps = [];            // compilations (Various)
    const compsByTok = new Map();
    const labels = [];

    const getArtist = (name) => {
      const tk = artistTokens(name);
      if (!tk.length) return null;
      const key = tk.join(' ');
      let a = artists.get(key);
      if (!a) {
        a = { name: cleanArtist(name), tk, want: [], have: [], viaLabel: null };
        artists.set(key, a);
        if (!byFirst.has(tk[0])) byFirst.set(tk[0], []);
        byFirst.get(tk[0]).push(a);
      }
      return a;
    };

    const addRelease = (r, kind) => {
      const rel = { title: r.t, tk: tokens(r.t), kind, id: r.id };
      for (const n of r.a) {
        if (isVarious(n)) {
          const sig = rel.tk.filter((t) => !NOISE.has(t));
          if (sig.length >= 2) {
            const c = { ...rel, sig };
            comps.push(c);
            const k = sig.slice().sort((x, y) => y.length - x.length)[0];
            if (!compsByTok.has(k)) compsByTok.set(k, []);
            compsByTok.get(k).push(c);
          }
        } else {
          const a = getArtist(n);
          if (a) a[kind].push(rel);
        }
      }
    };

    if (data) {
      (data.wants || []).forEach((r) => addRelease(r, 'want'));
      (data.coll || []).forEach((r) => addRelease(r, 'have'));
      for (const l of data.labels || []) {
        const tk = tokens(l.name);
        // Only look for the label name itself if it has at least two words
        if (tk.length >= 2) labels.push({ name: l.name, tk });
        for (const n of l.artists) {
          if (isVarious(n)) continue;
          const a = getArtist(n);
          if (a && !a.want.length && !a.have.length && !a.viaLabel) a.viaLabel = l.name;
        }
      }
    }

    const own = String(ownList || '').split('\n').map((line) => line.trim()).filter(Boolean)
      .map((line) => ({ line, tk: tokens(line) })).filter((o) => o.tk.length);

    return { byFirst, compsByTok, labels, own, size: artists.size };
  }

  const seqAt = (arr, seq, i) => seq.every((t, j) => arr[i + j] === t);

  function findSeq(arr, seq) {
    for (let i = 0; i + seq.length <= arr.length; i++) if (seqAt(arr, seq, i)) return i;
    return -1;
  }

  // Does the rest of the listing title belong to this record?
  function titleMatches(rel, rest, artistTk) {
    // "Led Zeppelin II" by Led Zeppelin: only "II" counts
    const own = artistTk.length && rel.tk.length > artistTk.length && seqAt(rel.tk, artistTk, 0)
      ? rel.tk.slice(artistTk.length) : rel.tk;
    const sig = own.filter((t) => !NOISE.has(t));
    const want = sig.length ? sig : own;
    const restSet = new Set(rest);
    const restSig = rest.filter((t) => !NOISE.has(t) && !isYear(t));

    // Self-titled record: only if the listing title says nothing else
    if (want.join(' ') === artistTk.join(' ')) {
      return restSig.length === 0 || findSeq(rest, want) !== -1;
    }

    const hit = want.filter((t) => restSet.has(t)).length;
    const words = want.filter((t) => !isNumeral(t));
    const wordHit = words.filter((t) => restSet.has(t)).length;
    if (!hit || (words.length && !wordHit)) return false;

    // Volume 3 is not volume 5
    const missing = want.filter((t) => isNumeral(t) && !restSet.has(t));
    const others = restSig.filter((t) => isNumeral(t) && !want.includes(t));
    if (missing.length && others.length) return false;

    return want.length <= 2 ? wordHit === words.length : hit / want.length >= 0.6;
  }

  const RANK = { want: 0, artist: 1, label: 2, taste: 2, have: 4 };

  function judge(title, ix) {
    const parts = parseTitle(title);
    const tk = tokens(cleanTitle(title));
    const restTk = new Set(tokens(parts.rest));
    if (!tk.length) return null;
    const tkSet = new Set(tk);
    const music = tk.some((t) => MUSIC.has(t));
    const clothes = !music && (tk.some((t) => CLOTHES.has(t)) || /\bt[- ]?shirt/i.test(title));
    let best = null;
    const offer = (tier, why, id) => { if (!best || RANK[tier] < RANK[best.tier]) best = { tier, why, id }; };

    for (const o of ix.own) if (o.tk.every((t) => tkSet.has(t))) offer('want', tr('w_own', o.line));
    if (clothes) return best;

    let artistHit = null;
    let owned = null;
    for (let i = 0; i < tk.length; i++) {
      for (const a of ix.byFirst.get(tk[i]) || []) {
        if (!seqAt(tk, a.tk, i)) continue;
        // "Burial Squad" is not a record by Burial
        if (parts.names && !parts.names.has(a.tk.join(' '))) continue;
        const rest = tk.slice(0, i).concat(tk.slice(i + a.tk.length));
        const w = a.want.find((r) => titleMatches(r, rest, a.tk));
        if (w) { offer('want', tr('w_want', `${a.name} - ${w.title}`), w.id); continue; }
        const h = a.have.find((r) => titleMatches(r, rest, a.tk));
        if (h) { owned = owned || { tier: 'have', why: tr('w_have', `${a.name} - ${h.title}`), id: h.id }; continue; }

        if (a.tk.length === 1) {
          const weak = a.tk[0].length <= 2 || COMMON.has(a.tk[0]) || NOISE.has(a.tk[0]);
          const startsWithIt = i === 0 && /^[^-–:]{1,30}\s*[-–:]\s*\S/.test(title)
            && norm(title.split(/\s[-–]\s|:/)[0]).replace(/^the /, '') === a.tk[0];
          if (weak && !music && !startsWithIt) continue;
          if (NOISE.has(a.tk[0]) && !startsWithIt) continue;
        }
        if (!artistHit || a.tk.length > artistHit.tk.length
          || (artistHit.viaLabel && !a.viaLabel)) artistHit = a;
      }
      for (const c of ix.compsByTok.get(tk[i]) || []) {
        if (!titleMatches(c, tk, [])) continue;
        // Compilations: nearly all words must match, and not be the name of another artist
        const where = parts.dash && !parts.various ? restTk : tkSet;
        if (c.sig.filter((t) => where.has(t)).length / c.sig.length < (c.sig.length <= 3 || where === restTk ? 1 : 0.75)) continue;
        if (c.kind === 'want') offer('want', tr('w_want', c.title), c.id);
        else owned = owned || { tier: 'have', why: tr('w_have', c.title), id: c.id };
      }
    }
    if (best) return best;
    if (owned) return owned;

    if (artistHit) {
      const a = artistHit;
      if (a.have.length) offer('artist', tr('from_have', a.name, listed(a.have.slice(0, 3).map((x) => x.title), a.have.length)));
      else if (a.want.length) offer('artist', tr('from_want', a.name, listed(a.want.slice(0, 3).map((x) => x.title), a.want.length)));
      else offer('label', tr('also_on', a.name, a.viaLabel));
    }
    if (!best) {
      for (const l of ix.labels) if (findSeq(tk, l.tk) !== -1) { offer('label', tr('on_label', l.name)); break; }
    }
    return best;
  }

  /* ------------------------------------------------------------------ *
   * 3. Loading Discogs (official API, gentle pace)
   * ------------------------------------------------------------------ */

  const API = 'https://api.discogs.com';
  const MAX_AGE = 6 * 60 * 60 * 1000; // Discogs: data may be at most 6 hours old
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let lastCall = 0;

  function rawGet(url, token) {
    return new Promise((resolve, reject) => {
      const headers = { Accept: 'application/json', 'User-Agent': 'ClosetDigger/0.9 (personal use)' };
      if (token) headers.Authorization = `Discogs token=${token}`;
      const p = GM.xmlHttpRequest({
        method: 'GET', url, headers, timeout: 20000,
        onload: (r) => resolve(r),
        onerror: () => reject(new Error(tr('e_off'))),
        ontimeout: () => reject(new Error(tr('e_slow'))),
      });
      if (p && typeof p.catch === 'function') p.catch(() => reject(new Error(tr('e_off'))));
    });
  }

  async function get(path, token) {
    const gap = 1100; // Discogs allows 60 requests per minute
    for (let attempt = 0; attempt < 3; attempt++) {
      const wait = lastCall + gap - Date.now();
      if (wait > 0) await sleep(wait);
      lastCall = Date.now();
      const r = await rawGet(API + path, token);
      if (r.status === 429) { await sleep(30000); continue; }
      if (r.status >= 200 && r.status < 300) return JSON.parse(r.responseText);
      const e = new Error(tr('e_code', r.status));
      e.status = r.status;
      throw e;
    }
    throw new Error(tr('e_wait'));
  }

  const slim = (r) => {
    const b = r.basic_information || {};
    return {
      id: b.id || r.id || 0,
      m: b.master_id || 0,
      a: (b.artists || []).map((x) => x.name),
      t: b.title || '',
      s: styleList(b.styles, b.genres),
      l: (b.labels || []).map((x) => ({ id: x.id, name: x.name })),
      stars: r.rating || 0,
    };
  };

  async function pages(path, key, token, say) {
    const out = [];
    for (let page = 1, total = 1; page <= total; page++) {
      const d = await get(`${path}?per_page=100&page=${page}`, token);
      total = (d.pagination && d.pagination.pages) || 1;
      out.push(...(d[key] || []).map(slim));
      say(out.length, (d.pagination && d.pagination.items) || out.length);
    }
    return out;
  }

  // On Discogs "Hardcore" is both rave and punk: only the electronic one counts
  const styleList = (styles, genres) => (styles || []).filter((x) => x !== 'Hardcore' || !(genres || []).length || genres.includes('Electronic'));

  // Closely related styles: if you own a lot of jungle, you want to see breakcore too
  const FAMILIES = [
    ['Drum n Bass', 'Jungle', 'Breakbeat', 'Breakcore', 'Breaks', 'Hardcore', 'Halftime'],
    ['UK Garage', 'Speed Garage', 'Bassline', 'Dubstep', 'Grime', 'UK Funky', 'Bass Music'],
    ['Downtempo', 'Trip Hop', 'Future Jazz', 'Broken Beat', 'Illbient', 'Leftfield', 'IDM', 'Ambient'],
    ['Techno', 'Electro', 'Acid', 'Bleep', 'Tech House'],
    ['House', 'Deep House', 'Garage House', 'Acid House'],
    ['Dub', 'Reggae', 'Dancehall', 'Ragga', 'Roots Reggae', 'Dub Techno'],
  ].map((f) => f.map(norm));
  const ROUGH = new Set(['Gabber', 'Hardstyle', 'Happy Hardcore', 'Speedcore', 'Hard Trance', 'Jumpstyle'].map(norm));
  const ALIAS = { dnb: 'drum n bass', 'd n b': 'drum n bass', 'd b': 'drum n bass', 'drum bass': 'drum n bass', garage: 'uk garage', ukg: 'uk garage', '2 step': 'uk garage', triphop: 'trip hop', 'breakbeat hardcore': 'breakbeat', rave: 'hardcore' };

  // Your styles from Discogs, the ones you picked yourself, and their relatives
  function likedStyles(styles, own) {
    const liked = new Map(styles.map(([n, v]) => [norm(n), v]));
    for (const x of String(own || '').split(/[,\n;]/)) {
      let k = tokens(x).join(' ');
      k = ALIAS[k] || ALIAS[norm(x)] || k;
      if (k) liked.set(k, 1);
    }
    const base = new Map(liked);
    for (const f of FAMILIES) {
      const best = Math.max(...f.map((x) => base.get(x) || 0));
      for (const x of f) liked.set(x, Math.max(liked.get(x) || 0, best * 0.75));
    }
    return liked;
  }

  const labelKey = (n) => norm(String(n).replace(/\s*\(\d+\)$/, ''));

  // What do you like? Count styles and labels, and weigh in your own star ratings
  function makeTaste(wants, coll) {
    const styles = new Map();
    const labels = new Map();
    const add = (r, w, kind) => {
      if (!w) return;
      const name = `${r.a.map(cleanArtist).join(' & ')} - ${r.t}`;
      for (const x of new Set(r.s)) styles.set(x, (styles.get(x) || 0) + w);
      const seen = new Set();
      for (const l of r.l) {
        const k = labelKey(l.name);
        if (!k || seen.has(k) || k.startsWith('not on label')) continue;
        seen.add(k);
        const c = labels.get(k) || { id: l.id, name: l.name.replace(/\s*\(\d+\)$/, ''), n: 0, have: [], want: [] };
        c.n++;
        c[kind].push(name);
        labels.set(k, c);
      }
    };
    wants.forEach((r) => add(r, 1, 'want'));
    coll.forEach((r) => add(r, [1, 0, 0, 1, 1.5, 2][r.stars] ?? 1, 'have'));
    const least = wants.length + coll.length >= 10 ? 2 : 1;
    const top = [...styles].filter(([, w]) => w >= least).sort((a, b) => b[1] - a[1]);
    // One record in eight in a style already means you really like it
    const all = wants.length + coll.length || 1;
    return {
      styles: top.map(([name, w]) => [name, Math.min(1, Math.sqrt(w / all / 0.12))]),
      labels: [...labels.values()].filter((l) => l.n >= 2).sort((a, b) => b.n - a.n),
    };
  }

  // How well do these styles fit you? 0 is not at all, 1 is perfect
  function tasteScore(styles, liked) {
    if (!styles.length) return 0;
    const v = styles.map((x) => liked.get(norm(x)) || 0).sort((a, b) => b - a);
    const base = v.length === 1 ? v[0] * 0.9 : v[0] * 0.8 + v[1] * 0.2;
    const share = v.filter((x) => x >= 0.3).length / v.length;
    const rough = styles.some((x) => ROUGH.has(norm(x)) && (liked.get(norm(x)) || 0) < 0.3);
    return base * (0.7 + 0.3 * share) * (rough ? 0.6 : 1);
  }

  // "You have from Moving Shadow: Foul Play - Open Your Mind. You want: Omni Trio - ..."
  function labelInfo(l) {
    return [l.haveN && tr('from_have', l.name, listed(l.have, l.haveN)), l.wantN && tr('from_want', l.name, listed(l.want, l.wantN))].filter(Boolean).join(' ');
  }

  async function fetchDiscogs(token, say) {
    let user;
    try {
      user = (await get('/oauth/identity', token)).username;
    } catch (e) {
      if (e.status === 401 || e.status === 403) throw new Error(tr('e_token'));
      throw e;
    }
    const u = encodeURIComponent(user);
    const wants = await pages(`/users/${u}/wants`, 'wants', token, (x, y) => say(tr('of', 'Wantlist', x, y)));
    const coll = await pages(`/users/${u}/collection/folders/0/releases`, 'releases', token, (x, y) => say(tr('of', tr('coll'), x, y)));
    const taste = makeTaste(wants, coll);

    // Other artists on the labels you own most of
    const labels = [];
    const top = taste.labels.filter((l) => l.id).slice(0, 12);
    for (let i = 0; i < top.length; i++) {
      const l = top[i];
      say(`${tr('of', 'Labels', i + 1, top.length)} (${l.name})`);
      try {
        const names = new Set();
        let total = 1;
        for (let page = 1; page <= Math.min(total, 3); page++) {
          const d = await get(`/labels/${l.id}/releases?per_page=100&page=${page}`, token);
          total = (d.pagination && d.pagination.pages) || 1;
          if (total > 15) { l.big = true; break; } // a major like Sony says nothing about your taste
          (d.releases || []).forEach((x) => String(x.artist || '').split(' / ').forEach((n) => names.add(n.trim())));
        }
        if (names.size) labels.push({ name: l.name, n: l.n, artists: [...names].filter(Boolean) });
      } catch (e) { /* één label overslaan is niet erg */ }
    }
    const strip = (x) => ({ id: x.id, m: x.m, a: x.a, t: x.t });
    return {
      user, at: Date.now(), wants: wants.map(strip), coll: coll.map(strip), labels,
      styles: taste.styles,
      liked: taste.labels.filter((l) => !l.big).slice(0, 200).map((l) => ({
        name: l.name, n: l.n, haveN: l.have.length, wantN: l.want.length, have: l.have.slice(0, 3), want: l.want.slice(0, 3),
      })),
    };
  }

  /* Look up unknown titles: this surfaces records by people you don't know yet */

  const DROP = new Set([...MUSIC, ...setOf(`nieuw nieuwe neuf neuve sealed zgan goede staat etat tres bon rare zeldzaam
    origineel originele inch 12inch 7inch 10inch tours rpm`)]);
  ['remix', 'remixes', 'soundtrack', 'ost', 'single'].forEach((x) => DROP.delete(x));
  const BUNDLE = setOf('lot lots pakket bundel bundle collectie collection verzameling');

  function words(text) {
    const bare = text
      .replace(/[([][^)\]]*[)\]]/g, (m) => (tokens(m).some((t) => MUSIC.has(t) || t === 'aka') ? ' ' : m)) // drop "(3x Vinyl Album Lp)"
      .replace(/\b(7|10|12)\s*(["”″]|''|inch)/gi, ' '); // 12" is a format, not a title
    return tokens(bare).filter((t) => !DROP.has(t) && !/^(x|\d+x|x\d+|vol|volume|pt|part|artists)$/.test(t));
  }

  function queryFor(title) {
    if (tokens(title).some((t) => BUNDLE.has(t))) return '';
    const q = words(cleanTitle(title));
    if (q.length > 2 && isYear(q[q.length - 1])) q.pop();
    return q.length > 1 || (q[0] || '').length > 4 ? q.slice(0, 12).join(' ') : '';
  }

  // Second try: only the artist and the A side, without brackets
  function shortQuery(title) {
    const p = parseTitle(title);
    if (!p.dash) return '';
    const bare = (x) => x.replace(/[([][^)\]]*[)\]]/g, ' ');
    return [...words(bare(p.artist)), ...words(bare(p.rest).split(/\s+\/\s+/)[0])].join(' ');
  }

  // Third try: what does this artist usually make?
  function artistStyles(name, results) {
    const key = artistTokens(name).join(' ');
    const mine = results.filter((x) => {
      const cut = String(x.title || '').indexOf(' - ');
      return cut > 0 && parseTitle(`${x.title.slice(0, cut)} - x`).names.has(key);
    });
    if (!mine.length) return null;
    const n = new Map();
    mine.forEach((x) => styleList(x.style, x.genre).forEach((g) => n.set(g, (n.get(g) || 0) + 1)));
    const st = [...n].filter(([, c]) => c / mine.length >= 0.3).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]);
    return st.length ? { half: true, artist: cleanArtist(name), s: st, l: [], y: '', u: '', t: '' } : null;
  }

  async function lookup(title, q, ask, memo) {
    let half = null;
    for (const x of new Set([q, shortQuery(title)])) {
      if (!x) continue;
      const f = pickResult(title, await ask(`q=${encodeURIComponent(x)}`));
      if (f && !f.half) return f;
      half = half || f;
    }
    const p = parseTitle(title);
    if (!p.dash || p.various) return half;
    const name = p.artist.replace(/\([^)]*\)/g, ' ').split(/\s+\/\s+|\s+&\s+|,\s+/)[0].trim();
    const key = norm(name);
    if (key.length < 2) return half;
    if (!(key in memo)) memo[key] = artistStyles(name, await ask(`artist=${encodeURIComponent(name)}`));
    return memo[key] || half;
  }

  // Is what Discogs returns really this record?
  function pickResult(title, results) {
    const p = parseTitle(title);
    const tk = tokens(cleanTitle(title));
    const has = new Set(tk);
    const restHas = new Set(tokens(p.rest));
    let half = null;
    for (const x of results) {
      const cut = String(x.title || '').indexOf(' - ');
      if (cut < 1) continue;
      const artist = x.title.slice(0, cut);
      const rel = { tk: tokens(x.title.slice(cut + 3)) };
      const sig = rel.tk.filter((t) => !NOISE.has(t));
      const out = { id: x.id, m: x.master_id || 0, s: styleList(x.style, x.genre), l: [...new Set(x.label || [])].slice(0, 4), y: x.year || '', u: x.uri || '', t: x.title };
      if (isVarious(artist)) {
        if (p.dash && !p.various ? sig.length >= 2 && sig.every((t) => restHas.has(t)) : sig.length >= 1 && titleMatches(rel, tk.filter((t) => t !== 'various' && t !== 'artists'), [])) return out;
        continue;
      }
      const a = artistTokens(artist);
      if (a.length && a.every((t) => has.has(t)) && (!p.names || p.names.has(a.join(' ')) || a.length > 1)) {
        if (titleMatches(rel, tk.filter((t) => !a.includes(t)), a)) return out;
        if (!half && a.length >= 2 && findSeq(tk, a) !== -1) half = { ...out, half: true, artist: cleanArtist(artist) };
      } else if (sig.length >= 3 && sig.every((t) => has.has(t))) return out;
    }
    return half;
  }

  function buildTaste(data, own) {
    if (!data) return null;
    const ids = (arr) => ({ id: new Set(arr.map((x) => x.id)), m: new Set(arr.map((x) => x.m).filter(Boolean)) });
    return {
      want: ids(data.wants), have: ids(data.coll),
      styles: likedStyles(data.styles, own), labels: new Map(data.liked.map((l) => [labelKey(l.name), l])),
    };
  }

  function judgeLookup(f, taste) {
    if (!f || !taste) return null;
    const inList = (x) => x.id.has(f.id) || (f.m && x.m.has(f.m));
    if (!f.half) {
      if (inList(taste.want)) return { tier: 'want', why: tr('w_want', f.t) };
      if (inList(taste.have)) return { tier: 'have', why: tr('w_have', f.t) };
    }
    const score = tasteScore(f.s, taste.styles) * (f.half ? 0.85 : 1);
    // A known label only counts if the style fits too, or it would recommend everything on Columbia
    if (!f.half && (score >= 0.4 || !f.s.length)) {
      for (const l of f.l) {
        const k = taste.labels.get(labelKey(l));
        if (k) return { tier: 'label', score, why: labelInfo(k) };
      }
    }
    if (score < 0.5) return null;
    const styles = f.s.filter((x) => (taste.styles.get(norm(x)) || 0) >= 0.3).sort((a, b) => taste.styles.get(norm(b)) - taste.styles.get(norm(a))).slice(0, 3).join(', ');
    return { tier: 'taste', score, why: tr(score >= 0.8 ? 'fit2' : 'fit1', styles) + (f.half ? tr('based', f.artist) : '') };
  }

  /* ------------------------------------------------------------------ *
   * 4. Reading the cards on the page
   * ------------------------------------------------------------------ */

  const FIELD = /,\s*(?:brand|merk|toestand|conditie|kwaliteit|marque|marke|marca|marka|condition|staat|état|etat|zustand|condizioni?|condición|condição|estado|stan|size|maat|taille|größe|taglia|talla|tamanho|rozmiar|model|modèle|modello|modelo)\s*:/i;
  const PRICE = /(?:€|£)\s?\d[\d.\s]*(?:[.,]\d{2})?|\d[\d.\s]*[.,]\d{2}\s?(?:€|£|zł)/;

  // Vinted sometimes moves the full title: try every place it can be
  function cardText(link, card) {
    const by = link.getAttribute('aria-labelledby');
    const inner = link.querySelector('[title]');
    const img = card.querySelector('img[alt]');
    const places = [
      link.getAttribute('title'),
      inner && inner.getAttribute('title'),
      by && by.split(/\s+/).map((id) => (document.getElementById(id) || {}).textContent || '').join(' '),
      link.getAttribute('aria-label'),
      img && img.getAttribute('alt'),
    ];
    return (places.find((x) => x && x.trim()) || '').replace(/\s+/g, ' ').trim();
  }

  function readCard(link) {
    const href = link.getAttribute('href') || '';
    const m = href.match(/\/items\/(\d+)(?:-([^/?#]*))?/);
    if (!m) return null;
    const card = link.closest('[data-testid="grid-item"], .feed-grid__item') || link.parentElement;
    if (!card) return null;
    const raw = cardText(link, card);
    // The text under the photo is usually the title, but for branded items it is the brand
    const shown = (card.querySelector('[data-testid$="--description-title"]') || {}).textContent || '';
    const exact = shown.trim() && raw.startsWith(`${shown.trim()},`);
    let title = exact ? shown.trim() : raw.split(FIELD)[0].trim() || shown.trim();
    if (!exact && title === raw && raw) {
      const p = raw.match(/,\s*(?:(?:€|£)\s?\d|\d[\d.\s]*[.,]\d{2}\s?(?:€|£|zł))/);
      if (p) title = raw.slice(0, p.index).trim();
    }
    if (!title && m[2]) { try { title = decodeURIComponent(m[2]).replace(/-/g, ' '); } catch (e) { title = m[2].replace(/-/g, ' '); } }
    if (!title) return null;
    const price = (raw.slice(title.length).match(PRICE) || [''])[0].trim();
    return { id: m[1], href: new URL(href, location.origin).href, title, price, card };
  }

  /* ------------------------------------------------------------------ *
   * 5. The panel
   * ------------------------------------------------------------------ */

  const TIERS = {
    want: { color: '#d62839' },
    artist: { color: '#1d5fd1' },
    label: { color: '#1f8a5b' },
    taste: { color: '#7a3fc4' },
    have: { color: '#8a8a86' },
  };

  const CSS = `
    :host { all: initial; }
    * { box-sizing: border-box; font-family: inherit; }
    .wrap { position: fixed; right: 16px; bottom: 16px; z-index: 2147483000; font: 14px/1.4 "Helvetica Neue", Arial, sans-serif; color: #1b1b1a; }
    button { font-size: inherit; color: inherit; background: none; border: 0; cursor: pointer; padding: 0; }
    button:focus-visible, input:focus-visible, textarea:focus-visible, a:focus-visible { outline: 2px solid #1d5fd1; outline-offset: 1px; }
    .pill { background: #1b1b1a; color: #fff; padding: 0 18px; height: 46px; border-radius: 4px; font-weight: 600; box-shadow: 0 4px 16px rgba(0,0,0,.25); }
    .pill b { display: inline-block; background: #d62839; border-radius: 3px; padding: 0 7px; margin-left: 8px; }
    .panel { width: 380px; max-height: min(640px, calc(100vh - 32px)); display: flex; flex-direction: column; background: #fbfaf7; border: 1px solid #1b1b1a; border-radius: 6px; box-shadow: 0 8px 30px rgba(0,0,0,.28); overflow: hidden; }
    .head { display: flex; align-items: center; background: #1b1b1a; color: #fff; padding-left: 14px; }
    .head strong { flex: 1; font-size: 15px; }
    .head button { height: 44px; padding: 0 13px; color: #fff; }
    .head button:hover { background: #3a3a38; }
    .search { display: flex; gap: 6px; padding: 12px 12px 6px; }
    .search input { flex: 1; min-width: 0; }
    input, textarea { font-size: 16px; padding: 9px 10px; border: 1px solid #8f8d86; border-radius: 4px; background: #fff; color: #1b1b1a; width: 100%; }
    .step { width: 42px; border: 1px solid #8f8d86 !important; border-radius: 4px; background: #fff !important; font-weight: 700; }
    .step:disabled { opacity: .4; cursor: default; }
    .load { margin: 0 12px 8px; padding: 8px 10px; font-size: 13px; background: #fff0b8; border-left: 4px solid #d99a00; }
    .load.full { background: #e4f3ea; border-color: #1f8a5b; }
    .bar { height: 6px; margin-top: 6px; background: #fff; }
    .bar i { display: block; height: 100%; background: #d99a00; }
    .count { padding: 0 12px 8px; font-size: 13px; color: #55534d; }
    .chips { display: flex; flex-wrap: wrap; gap: 5px; padding: 0 12px 10px; border-bottom: 1px solid #d9d6cd; }
    .chip { min-height: 32px; padding: 0 7px; border: 1px solid #b9b6ad; border-radius: 4px; background: #fff; font-size: 13px; }
    .chip i { display: inline-block; width: 9px; height: 9px; margin-right: 5px; border-radius: 1px; background: var(--c); }
    .chip[aria-pressed="true"] { background: #1b1b1a; color: #fff; border-color: #1b1b1a; }
    .scan { display: flex; align-items: center; gap: 10px; padding: 7px 12px; font-size: 13px; background: #f1ecfa; border-bottom: 1px solid #d9d6cd; }
    .scan span { flex: 1; }
    .scan button { min-height: 32px; padding: 0 8px; color: #5b2a9c; font-weight: 600; text-decoration: underline; }
    .list { overflow-y: auto; flex: 1; min-height: 80px; overscroll-behavior: contain; }
    .row { display: flex; align-items: stretch; border-bottom: 1px solid #e6e3da; border-left: 10px solid var(--c); background: #fff; }
    .row.now { background: #fff4c7; }
    .row .go { flex: 1; min-width: 0; text-align: left; padding: 9px 10px; }
    .row .go:hover { background: rgba(0,0,0,.04); }
    .row .t { display: block; font-weight: 600; overflow-wrap: anywhere; }
    .row .w { display: block; font-size: 12.5px; color: #55534d; overflow-wrap: anywhere; }
    .row .y { color: #1b1b1a; margin-top: 3px; }
    .row .side { display: flex; flex-direction: column; justify-content: center; align-items: flex-end; gap: 2px; padding: 6px 12px; font-size: 13px; white-space: nowrap; }
    .row .side b { font-weight: 600; }
    .row a { color: #1d4fae; text-decoration: none; padding: 2px 0; }
    .row a:hover { text-decoration: underline; }
    .empty { padding: 18px 14px; color: #55534d; }
    .foot { padding: 8px 12px; font-size: 12px; color: #55534d; border-top: 1px solid #d9d6cd; }
    .foot a { color: #1d4fae; }
    .head button:focus-visible { outline: 2px solid #fff; outline-offset: -5px; }
    .set { overflow-y: auto; }
    .set section { padding: 14px; border-bottom: 1px solid #e3e0d7; }
    .set h3 { margin: 0; font-size: 14px; font-weight: 700; }
    .set p { margin: 1px 0 8px; font-size: 13px; color: #55534d; }
    .set p a { color: #1d4fae; }
    .set h3 + div { margin-top: 8px; }
    .addrow { display: flex; gap: 6px; }
    .addrow input { flex: 1; min-width: 0; }
    .addrow + p { margin: 6px 0 0; }
    .plus { width: 42px; border: 1px solid #8f8d86 !important; border-radius: 4px; background: #fff !important; font-size: 20px !important; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .tag { display: inline-flex; align-items: center; max-width: 100%; padding-left: 10px; background: #e9e6dc; border-radius: 4px; font-size: 13px; overflow-wrap: anywhere; }
    .tag button { width: 32px; height: 32px; flex: none; color: #55534d; }
    .tag button:hover { color: #b01526; }
    .linked { display: flex; align-items: center; gap: 10px; }
    .linked div { flex: 1; min-width: 0; }
    .linked b, .linked span { display: block; overflow-wrap: anywhere; }
    .linked b { font-weight: 400; }
    .linked span { font-size: 13px; color: #55534d; }
    .linked button { min-height: 36px; padding: 0 4px; color: #1d4fae; text-decoration: underline; }
    .langs { display: flex; padding: 10px 14px 14px; gap: 4px; }
    .langs button { flex: 1; min-height: 34px; font-size: 13px; border-radius: 4px; color: #55534d; }
    .langs button:hover { background: #ece9e0; }
    .langs button[aria-pressed="true"] { background: #1b1b1a; color: #fff; }
    .main { background: #1b1b1a !important; color: #fff !important; min-height: 44px; padding: 0 16px !important; border-radius: 4px; font-weight: 600; white-space: nowrap; }
    .main:disabled { opacity: .6; cursor: default; }
    .msg { margin-top: 8px; font-size: 13px; }
    .msg:empty { display: none; }
    .mine { font-size: 13px; border-bottom: 1px solid #e3e0d7; }
    .mine summary { padding: 12px 14px; cursor: pointer; }
    .mine div { padding: 0 14px 12px; }
    .mine b { display: block; margin-top: 6px; }
    .msg.bad { color: #b01526; }
    [hidden] { display: none !important; }
    @media (max-width: 560px) {
      .wrap { right: 8px; left: 8px; bottom: 8px; text-align: right; }
      .panel { width: 100%; max-height: 56vh; text-align: left; }
    }
  `;

  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === 'class') n.className = v;
      else if (k === 'style') n.style.cssText = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (k in n && k !== 'list') n[k] = v;
      else n.setAttribute(k, v);
    }
    n.append(...kids.filter((x) => x != null));
    return n;
  };

  const S = {
    items: new Map(), total: 0, member: '', query: '', filter: null, now: null, open: true, settings: false,
    cfg: { token: '', own: '', like: '' }, data: null, ix: buildIndex(null, ''), taste: null, busy: false, limit: 60,
    look: { at: Date.now(), m: {} }, pause: false, running: false, edit: false, down: false, late: false,
  };

  const host = el('div', { id: 'closet-digger' });
  const root = host.attachShadow({ mode: 'open' });
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    root.adoptedStyleSheets = [sheet];
  } catch (e) {
    root.append(el('style', { textContent: CSS }));
  }
  // Keys pressed in our window must not trigger Vinted shortcuts
  for (const ev of ['keydown', 'keyup', 'keypress']) root.addEventListener(ev, (e) => e.stopPropagation());

  const ui = {};

  // List of tags: type, press Enter, click the cross to remove. Saves right away
  function tags(key, split, hint) {
    const list = el('div', { class: 'tags' });
    const input = el('input', {
      type: 'text', id: `f_${key}`, autocomplete: 'off', spellcheck: false,
      onkeydown: (e) => { if (e.key === 'Enter' || (e.key === ',' && key === 'like')) { e.preventDefault(); add(input.value); } },
      onpaste: (e) => {
        const t = e.clipboardData ? e.clipboardData.getData('text') : '';
        if (split.test(t)) { e.preventDefault(); add(t); }
      },
    });
    const plus = el('button', { class: 'plus', type: 'button', textContent: '+', onclick: () => { add(input.value); input.focus(); } });
    const read = () => String(S.cfg[key] || '').split(split).map((x) => x.trim()).filter(Boolean);
    const write = (a) => { S.cfg[key] = a.join(key === 'like' ? ', ' : '\n'); GM.setValue('cfg', S.cfg); draw(); rejudge(); };
    const add = (text) => {
      const now = read();
      for (const x of String(text).split(split).map((y) => y.trim()).filter(Boolean)) {
        if (!now.some((y) => norm(y) === norm(x))) now.push(x);
      }
      input.value = '';
      write(now);
    };
    const draw = () => {
      input.placeholder = tr(hint);
      plus.setAttribute('aria-label', tr('add'));
      const a = read();
      list.hidden = !a.length;
      list.replaceChildren(...a.map((x) => el('span', { class: 'tag' }, x,
        el('button', { type: 'button', 'aria-label': tr('drop', x), textContent: '✕', onclick: () => write(read().filter((y) => y !== x)) }))));
    };
    return { box: el('div', {}, el('div', { class: 'addrow' }, input, plus), list), draw };
  }
  ui.pill = el('button', { class: 'pill', type: 'button', onclick: () => setOpen(true) });
  ui.q = el('input', {
    type: 'search', autocomplete: 'off',
    oninput: () => { S.query = ui.q.value; S.now = null; S.limit = 60; render(); },
    onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); step(e.shiftKey ? -1 : 1); } },
  });
  ui.prev = el('button', { class: 'step', type: 'button', textContent: '↑', onclick: () => step(-1) });
  ui.next = el('button', { class: 'step', type: 'button', textContent: '↓', onclick: () => step(1) });
  ui.count = el('div', { class: 'count', role: 'status' });
  ui.loadText = el('span');
  ui.fill = el('i');
  ui.bar = el('div', { class: 'bar' }, ui.fill);
  ui.load = el('div', { class: 'load', role: 'status' }, ui.loadText, ui.bar);
  ui.chips = el('div', { class: 'chips' });
  ui.list = el('div', { class: 'list' });
  ui.foot = el('div', { class: 'foot' });
  ui.scan = el('div', { class: 'scan' });
  ui.token = el('input', { type: 'password', id: 't', autocomplete: 'off', onkeydown: (e) => { if (e.key === 'Enter') save(); } });
  ui.own = tags('own', /[\n;]+/, 'ownph');
  ui.like = tags('like', /[,\n;]+/, 'likeph');
  ui.save = el('button', { class: 'main', type: 'button', onclick: () => save() });
  ui.msg = el('div', { class: 'msg', role: 'status' });
  const ext = (href, text) => el('a', { href, target: '_blank', rel: 'noopener noreferrer', textContent: text });

  // Remember fixed texts so they change along with the language
  const fixed = [];
  const say1 = (tag, key, props) => { const n = el(tag, props); fixed.push([n, key]); return n; };
  ui.lang = el('div', { class: 'langs', role: 'group' }, ...Object.entries(LANGS).map(([k, n]) => el('button', {
    type: 'button', lang: k, 'data-l': k, textContent: n, onclick: () => setLang(k),
  })));
  ui.mine = el('details', { class: 'mine' }, say1('summary', 'about'), el('div'));
  ui.who = el('b');
  ui.sums = el('span');
  ui.linked = el('div', { class: 'linked' }, el('div', {}, ui.who, ui.sums),
    say1('button', 'change', { type: 'button', onclick: () => { S.edit = true; account(); ui.token.focus(); } }));
  ui.login = el('div', {}, el('div', { class: 'addrow' }, ui.token, ui.save),
    el('p', {}, say1('span', 'tok1'), say1('a', 'tok2', { href: 'https://www.discogs.com/settings/developers', target: '_blank', rel: 'noopener noreferrer' }), say1('span', 'tok3')));
  ui.fold = el('button', { type: 'button', textContent: '✕', onclick: () => setOpen(false) });

  // Connected? One line is enough, otherwise show the token field
  function account() {
    const on = !!S.data && !S.edit;
    ui.linked.hidden = !on;
    ui.login.hidden = on;
    if (!on) return;
    ui.who.textContent = tr('linked', S.data.user);
    ui.sums.textContent = tr('linked2', S.data.wants.length, S.data.coll.length);
  }

  function relabel() {
    for (const [n, key] of fixed) n.textContent = tr(key);
    for (const b of ui.lang.children) b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === lang));
    ui.lang.setAttribute('aria-label', tr('lang'));
    ui.save.textContent = tr('connect');
    ui.token.placeholder = tr('token');
    ui.token.setAttribute('aria-label', tr('token'));
    ui.own.draw();
    ui.like.draw();
    ui.q.placeholder = tr('search');
    ui.q.setAttribute('aria-label', tr('search'));
    ui.prev.setAttribute('aria-label', tr('prev'));
    ui.next.setAttribute('aria-label', tr('next'));
    ui.fold.setAttribute('aria-label', tr('fold'));
    host.setAttribute('lang', lang);
    layout();
  }

  function setLang(v) {
    lang = LANGS[v] ? v : 'en';
    S.cfg.lang = lang;
    GM.setValue('cfg', S.cfg);
    ui.msg.textContent = '';
    relabel();
    rejudge();
  }

  ui.search = el('div', { style: 'display:contents' },
    el('div', { class: 'search' }, ui.q, ui.prev, ui.next), ui.load, ui.count, ui.chips, ui.scan, ui.list, ui.foot);
  ui.set = el('div', { class: 'set' },
    el('section', {},
      el('h3', { textContent: 'Discogs' }),
      ui.linked, ui.login, ui.msg),
    el('section', {}, el('h3', {}, say1('label', 'own', { htmlFor: 'f_own' })), say1('p', 'own2'), ui.own.box),
    el('section', {}, el('h3', {}, say1('label', 'like', { htmlFor: 'f_like' })), say1('p', 'like2'), ui.like.box),
    ui.mine,
    ui.lang);
  ui.gear = el('button', { type: 'button', onclick: () => { S.settings = !S.settings; layout(); } });
  ui.panel = el('section', { class: 'panel', 'aria-label': 'Closet Digger' },
    el('div', { class: 'head' }, el('strong', { textContent: 'Closet Digger' }), ui.gear,
      ui.fold),
    ui.search, ui.set);
  root.append(el('div', { class: 'wrap' }, ui.pill, ui.panel));

  function setOpen(v) { S.open = v; GM.setValue('open', v); layout(); }

  function layout() {
    ui.panel.hidden = !S.open;
    ui.pill.hidden = S.open;
    ui.search.style.display = S.settings ? 'none' : 'contents';
    ui.set.hidden = !S.settings;
    ui.gear.textContent = tr(S.settings ? 'back' : 'settings');
  }

  // What should the list show right now?
  function hits() {
    const q = norm(S.query).split(' ').filter(Boolean);
    const all = [...S.items.values()];
    const byFilter = (it) => !S.filter || (it.hit && it.hit.tier === S.filter);
    if (q.length) return all.filter((it) => byFilter(it) && q.every((w) => it.norm.includes(w)));
    if (S.filter) return all.filter(byFilter);
    return all.filter((it) => it.hit && it.hit.tier !== 'have')
      .sort((a, b) => RANK[a.hit.tier] - RANK[b.hit.tier] || (b.hit.score || 0) - (a.hit.score || 0) || a.order - b.order);
  }

  function paint() {
    const searching = !!norm(S.query) || !!S.filter;
    const on = new Set(hits().map((h) => h.id));
    for (const it of S.items.values()) {
      const st = it.card.style;
      const c = it.hit && it.hit.tier !== 'have' ? TIERS[it.hit.tier].color : '';
      const isHit = searching ? on.has(it.id) : !!c;
      const line = it.id === S.now ? '5px solid #f2b705' : isHit ? `3px solid ${c || '#1b1b1a'}` : '';
      // Cards fade instead of disappearing: hiding them would shift the page and make Vinted load everything by itself
      const op = searching ? (isHit ? '' : '0.15') : (it.hit && it.hit.tier === 'have' ? '0.45' : '');
      if (st.outline !== line) st.outline = line;
      if (st.outlineOffset !== '2px') st.outlineOffset = '2px';
      if (st.opacity !== op) st.opacity = op;
    }
  }

  function render() {
    if (S.down) { S.late = true; return; } // don't refresh during a click
    const total = S.items.size;
    const found = hits();
    const searching = !!norm(S.query);
    const n = { want: 0, artist: 0, label: 0, taste: 0, have: 0 };
    for (const it of S.items.values()) if (it.hit) n[it.hit.tier]++;
    const tips = n.want + n.artist + n.label + n.taste;

    ui.pill.replaceChildren('Closet Digger', ...(tips ? [el('b', { textContent: String(tips) })] : []));
    ui.count.textContent = searching || S.filter ? tr('count_hits', found.length, total) : '';
    ui.count.hidden = !ui.count.textContent;
    // We can only search what is loaded: show how far you have scrolled
    const full = S.total > 0 && total >= S.total;
    ui.load.className = full ? 'load full' : 'load';
    ui.loadText.textContent = full ? tr('all', total) : S.total ? tr('scroll', total, S.total) : tr('scroll0', total);
    ui.bar.hidden = full || !S.total;
    ui.fill.style.width = `${S.total ? Math.min(100, total / S.total * 100) : 0}%`;
    ui.prev.disabled = ui.next.disabled = !found.length;

    ui.chips.hidden = !S.data && !S.ix.own.length;
    ui.chips.replaceChildren(...Object.entries(TIERS).map(([k, t]) => el('button', {
      class: 'chip', type: 'button', 'aria-pressed': String(S.filter === k), style: `--c:${t.color}`,
      onclick: () => { S.filter = S.filter === k ? null : k; S.now = null; S.limit = 60; render(); },
    }, el('i'), `${tr(`t_${k}`)} ${n[k]}`)));

    const rows = found.slice(0, S.limit).map((it) => {
      const tier = it.hit && TIERS[it.hit.tier];
      const dc = discogsLink(it);
      return el('div', { class: `row${it.id === S.now ? ' now' : ''}`, style: `--c:${tier ? tier.color : '#c9c6bd'}` },
        el('button', { class: 'go', type: 'button', onclick: () => jump(it) },
          el('span', { class: 't', textContent: it.title }),
          it.look && !it.look.half ? el('span', { class: 'w', textContent: [it.look.l[0], it.look.y, it.look.s.slice(0, 4).join(', ')].filter(Boolean).join(' | ') }) : null,
          it.hit ? el('span', { class: 'w y', textContent: it.hit.why }) : null),
        el('div', { class: 'side' },
          it.price ? el('b', { textContent: it.price }) : null,
          el('a', { href: it.href, target: '_blank', rel: 'noopener', 'aria-label': tr('a_open', it.title), textContent: 'Vinted' }),
          dc ? el('a', { href: dc.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': tr(dc.exact ? 'a_view' : 'a_find', it.title), textContent: dc.exact ? 'Discogs' : tr('find_dc') }) : null));
    });
    if (found.length > S.limit) {
      rows.push(el('button', { class: 'empty', type: 'button', textContent: tr('more', found.length - S.limit), onclick: () => { S.limit += 200; render(); } }));
    }
    if (!rows.length) {
      rows.push(el('div', { class: 'empty', textContent: searching || S.filter
        ? tr('none_found')
        : S.data || S.ix.own.length
          ? tr('none_tips')
          : tr('hello') }));
    }
    const top = ui.list.scrollTop;
    ui.list.replaceChildren(...rows);
    ui.list.scrollTop = top;

    if (S.data) {
      const when = new Date(S.data.at).toLocaleTimeString(lang === 'en' ? 'en-GB' : lang, { hour: '2-digit', minute: '2-digit' });
      const st = S.data.styles.slice(0, 4).map((x) => x[0]).join(', ');
      ui.foot.replaceChildren(`${st ? `${tr('styles')}: ${st}. ` : ''}${tr('foot', S.data.wants.length, S.data.coll.length, when)}`,
        ext('https://www.discogs.com', 'Data provided by Discogs.'));
    }
    account();
    ui.mine.hidden = !S.data || !S.data.styles.length;
    if (!ui.mine.hidden) {
      ui.mine.lastChild.replaceChildren(
        el('b', { textContent: tr('styles') }), S.data.styles.slice(0, 12).map((x) => x[0]).join(', '),
        el('b', { textContent: tr('labels') }), S.data.liked.slice(0, 25).map((l) => `${l.name} (${l.n})`).join(', ') || tr('nothing'));
    }
    ui.foot.hidden = !S.data && !ui.foot.textContent;
    status();
    paint();
  }

  function jump(it) {
    S.now = it.id;
    if (it.card.isConnected) {
      // Align to the top so our window doesn't cover the card
      it.card.style.scrollMarginTop = '90px';
      it.card.scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    render();
  }

  function step(d) {
    const h = hits();
    if (!h.length) return;
    const i = h.findIndex((x) => x.id === S.now);
    jump(h[i === -1 ? (d > 0 ? 0 : h.length - 1) : (i + d + h.length) % h.length]);
    const row = ui.list.querySelector('.now');
    if (row) row.scrollIntoView({ block: 'nearest' });
  }

  function verdict(it) {
    const j = judge(it.title, S.ix);
    const k = judgeLookup(it.look, S.taste);
    // Discogs sometimes knows the exact record where we only saw the artist or label
    if (j && k && (j.tier === 'artist' || j.tier === 'label') && (k.tier === 'want' || k.tier === 'have')) return k;
    if (j && j.tier === 'label' && it.look && !it.look.half) {
      // Now we know the style: if it doesn't fit you, the label alone is not a good tip
      if (it.look.s.length && S.taste && tasteScore(it.look.s, S.taste.styles) < 0.4) return null;
      if (k) return k;
    }
    return j || k;
  }

  // Straight to the record's page, or to the search results if we don't know it yet
  function discogsLink(it) {
    if (it.look && it.look.u && !it.look.half) return { href: `https://www.discogs.com${it.look.u}`, exact: true };
    if (it.hit && it.hit.id) return { href: `https://www.discogs.com/release/${it.hit.id}`, exact: true };
    if (!it.q) return null;
    return { href: `https://www.discogs.com/search/?type=release&q=${encodeURIComponent(it.q)}`, exact: false };
  }

  function rejudge() {
    S.ix = buildIndex(S.data, S.cfg.own);
    S.taste = buildTaste(S.data, S.cfg.like);
    for (const it of S.items.values()) it.hit = verdict(it);
    render();
    digest();
  }

  // New discoveries first, matches you can already see come after
  const turn = (it) => (!it.hit || it.hit.tier === 'label' ? 0 : 1);

  // Which titles are left to check on Discogs? The ones that surely are records go first
  function todo() {
    if (!S.data || !S.data.styles.length) return [];
    const open = [];
    let music = 0;
    for (const it of S.items.values()) {
      if (it.music) music++;
      // Matches without an exact record too, so they get a direct Discogs link
      if (it.q && it.look === undefined && !(it.hit && it.hit.id)) open.push(it);
    }
    const shop = music >= S.items.size * 0.3; // is this closet mostly music?
    return open.filter((it) => it.music || it.hit || shop)
      .sort((a, b) => turn(a) - turn(b) || (b.music > 0) - (a.music > 0) || a.order - b.order);
  }

  function status() {
    const left = new Set(todo().map((it) => it.q)).size;
    ui.scan.hidden = !left;
    if (!left) return;
    const min = Math.ceil(left * 1.6 / 60);
    const text = S.pause ? tr('paused', left) : tr('busy', left, min);
    if (!ui.scan.firstChild) {
      ui.scan.append(el('span'), el('button', { type: 'button', onclick: () => { S.pause = !S.pause; status(); digest(); } }));
    }
    ui.scan.firstChild.textContent = text;
    ui.scan.lastChild.textContent = tr(S.pause ? 'resume' : 'pause');
  }

  async function digest() {
    if (S.running) return;
    S.running = true;
    let since = 0;
    let fails = 0;
    try {
      while (!S.pause && !S.busy && S.data) {
        if (document.hidden) { await sleep(2000); continue; }
        const it = todo()[0];
        if (!it) break;
        if (!(it.q in S.look.m)) {
          let found = null;
          try {
            const ask = async (x) => (await get(`/database/search?type=release&per_page=25&${x}`, S.cfg.token)).results || [];
            found = await lookup(it.title, it.q, ask, S.look.a = S.look.a || {});
            fails = 0;
          } catch (e) {
            if (e.status === 401 || ++fails >= 4) { S.pause = true; say(e.message, true); break; }
          }
          S.look.m[it.q] = found;
          if (++since % 15 === 0) GM.setValue('look2', S.look);
        }
        for (const x of S.items.values()) {
          if (x.q !== it.q || x.look !== undefined) continue;
          x.look = S.look.m[it.q];
          x.hit = verdict(x);
        }
        if (it.hit) render(); else status();
      }
    } finally {
      S.running = false;
      if (since) GM.setValue('look2', S.look);
      status();
    }
  }

  const say = (t, bad) => {
    ui.msg.textContent = t;
    ui.msg.classList.toggle('bad', !!bad);
    if (!S.data) { ui.foot.hidden = false; ui.foot.textContent = t; }
  };

  async function load() {
    if (S.busy || !S.cfg.token) return;
    S.busy = true;
    ui.save.disabled = true;
    try {
      const d = await fetchDiscogs(S.cfg.token, say);
      S.data = d;
      await GM.setValue('data4', d);
      S.busy = false;
      S.pause = false;
      S.edit = false;
      rejudge();
      say(d.wants.length + d.coll.length ? '' : tr('empty', d.user));
    } catch (e) {
      say(e.message, true);
    } finally {
      S.busy = false;
      ui.save.disabled = false;
    }
  }

  async function save() {
    const token = ui.token.value.trim();
    if (token && token !== S.cfg.token) { S.data = null; ui.foot.textContent = ''; await GM.setValue('data4', null); }
    if (!token) { ui.token.focus(); return; }
    S.cfg.token = token;
    await GM.setValue('cfg', S.cfg);
    rejudge();
    await load();
  }

  root.addEventListener('pointerdown', () => { S.down = true; });
  const lift = () => setTimeout(() => { S.down = false; if (S.late) { S.late = false; render(); } }, 60);
  for (const ev of ['pointerup', 'pointercancel']) window.addEventListener(ev, lift, true);

  /* ------------------------------------------------------------------ *
   * 6. Following the page
   * ------------------------------------------------------------------ */

  const memberId = () => (location.pathname.match(/^\/member\/(\d+)/) || [])[1] || '';

  // Discogs asks to refresh data after six hours
  function fresh() {
    if (Date.now() - S.look.at > MAX_AGE) {
      S.look = { at: Date.now(), m: {} };
      for (const it of S.items.values()) it.look = undefined;
    }
    if (S.data && Date.now() - S.data.at > MAX_AGE) { S.data = null; rejudge(); }
    if (!S.data) load();
  }

  // Vinted shows the total as a heading above the items: "329 items"
  function readTotal() {
    for (const h of document.querySelectorAll('h2, h3')) {
      const m = h.textContent.match(/^\s*(\d[\d.,\s]*?)\s*\p{L}+\s*$/u);
      if (m && !h.closest('[data-testid="grid-item"]')) return Number(m[1].replace(/\D/g, ''));
    }
    return 0;
  }

  function scan() {
    const m = memberId();
    if (m !== S.member) {
      S.member = m; S.items.clear(); S.now = null; S.filter = null; S.query = ''; ui.q.value = ''; S.limit = 60;
      if (m) fresh();
    }
    if (!m) { host.remove(); return; }
    if (!host.isConnected) document.body.append(host);
    const total = readTotal();
    let changed = total !== S.total;
    S.total = total;
    for (const link of document.querySelectorAll('a[href*="/items/"]')) {
      const c = readCard(link);
      if (!c) continue;
      const old = S.items.get(c.id);
      if (old && old.title === c.title) {
        if (old.card !== c.card) { old.card = c.card; changed = true; }
        continue;
      }
      const it = { ...c, norm: norm(c.title), order: old ? old.order : S.items.size, music: 0, q: '' };
      const tk = tokens(c.title);
      // Many sellers just write "Artist - Title", without mentioning cd or vinyl
      it.music = tk.some((t) => MUSIC.has(t)) ? 2 : parseTitle(c.title).dash || cleanTitle(c.title) !== c.title.trim() ? 1 : 0;
      it.q = !it.music && tk.some((t) => CLOTHES.has(t)) ? '' : queryFor(c.title);
      it.look = it.q in S.look.m ? S.look.m[it.q] : undefined;
      it.hit = verdict(it);
      S.items.set(c.id, it);
      changed = true;
    }
    if (changed || !ui.loadText.textContent) { render(); digest(); } else paint();
  }

  async function start() {
    const cfg = (await GM.getValue('cfg', {})) || {};
    S.cfg = { token: cfg.token || '', own: cfg.own || '', like: cfg.like || '', lang: cfg.lang || '' };
    // Your own choice first, then Vinted's language, then your browser's
    const guess = [S.cfg.lang, document.documentElement.lang, navigator.language].map((x) => String(x || '').slice(0, 2).toLowerCase());
    lang = guess.find((x) => LANGS[x]) || 'en';
    S.cfg.lang = cfg.lang || '';
    S.data = (await GM.getValue('data4', null)) || null;
    S.look = (await GM.getValue('look2', null)) || S.look;
    const small = window.matchMedia('(max-width: 560px)').matches;
    S.open = (await GM.getValue('open', !small)) !== false;
    if (S.data && Date.now() - S.data.at > MAX_AGE) S.data = null;
    if (Date.now() - S.look.at > MAX_AGE) S.look = { at: Date.now(), m: {} };
    ui.token.value = S.cfg.token;
    S.ix = buildIndex(S.data, S.cfg.own);
    S.taste = buildTaste(S.data, S.cfg.like);
    relabel();
    scan();
    let t;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 200); })
      .observe(document.documentElement, { childList: true, subtree: true });
    let path = location.pathname;
    setInterval(() => { if (location.pathname !== path) { path = location.pathname; scan(); } }, 700);
    setInterval(() => { if (S.member && !document.hidden) fresh(); }, 10 * 60 * 1000);
  }

  start();
})();
