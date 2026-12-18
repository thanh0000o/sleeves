// ==UserScript==
// @name         Sleeves for Vinted
// @namespace    thanh.sleeves
// @version      0.18
// @description  Find the records you want on Vinted and the sellers who have most of them, based on your Discogs. Only reads what is already loaded on your screen.
// @homepageURL  https://github.com/thanh0000o/sleeves
// @updateURL    https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js
// @downloadURL  https://raw.githubusercontent.com/thanh0000o/sleeves/main/sleeves.user.js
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
    linked2: ["{0} op je wantlist, {1} in je collectie", "{0} in your wantlist, {1} in your collection", "{0} auf der Wantlist, {1} in der Sammlung", "{0} en wantlist, {1} en collection"],
    linked: ["Verbonden als {0}", "Connected as {0}", "Verbunden als {0}", "Connecté : {0}"],
    connect: ["Verbinden", "Connect", "Verbinden", "Connecter"],
    search: ["Zoek op deze pagina", "Search this page", "Auf dieser Seite suchen", "Chercher sur cette page"],
    prev: ["Vorige treffer", "Previous match", "Vorheriger Treffer", "Résultat précédent"],
    next: ["Volgende treffer", "Next match", "Nächster Treffer", "Résultat suivant"],
    settings: ["Instellingen", "Settings", "Einstellungen", "Réglages"],
    back: ["Terug", "Back", "Zurück", "Retour"],
    fold: ["Inklappen", "Minimise", "Minimieren", "Réduire"],
    lang: ["Taal", "Language", "Sprache", "Langue"],
    token: ["Plak hier je token", "Paste your token here", "Token hier einfügen", "Colle ton jeton ici"],
    tok1: ["Nog geen token? ", "No token yet? ", "Noch kein Token? ", "Pas encore de jeton ? "],
    tok2: ["Maak er een op Discogs", "Create one on Discogs", "Auf Discogs erstellen", "Crée-le sur Discogs"],
    tok3: [" met \"Generate new token\". Het gaat alleen naar Discogs.", " with \"Generate new token\". It is only sent to Discogs.", " mit \"Generate new token\". Er geht nur an Discogs.", " avec \"Generate new token\". Il n'est envoyé qu'à Discogs."],
    like: ["Stijlen die je goed vindt", "Styles you like", "Stile, die du magst", "Styles que tu aimes"],
    like2: ["Platen in deze stijlen krijg je eerder als tip", "Records in these styles are tipped first", "Platten in diesen Stilen werden dir eher empfohlen", "Les disques de ces styles sont suggérés en premier"],
    own: ["Altijd zoeken", "Always look for", "Immer suchen", "Toujours chercher"],
    own2: ["Artiesten of platen die bovenaan komen, ook als ze niet op je wantlist staan", "Artists or records that come first, even if they're not in your wantlist", "Künstler oder Platten, die oben stehen, auch wenn sie nicht auf der Wantlist sind", "Artistes ou disques affichés en premier, même hors de ta wantlist"],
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
    hello: ["Typ hierboven een naam. Wil je ook tips? Verbind je Discogs bij Instellingen.", "Type a name above. Want tips too? Connect your Discogs in Settings.", "Tippe oben einen Namen ein. Auch Tipps? Verbinde dein Discogs in den Einstellungen.", "Tape un nom ci-dessus. Tu veux aussi des suggestions ? Connecte ton Discogs dans les réglages."],
    find_dc: ["Zoek op Discogs", "Search Discogs", "Auf Discogs suchen", "Chercher sur Discogs"],
    a_open: ["Open {0} op Vinted", "Open {0} on Vinted", "{0} auf Vinted öffnen", "Ouvrir {0} sur Vinted"],
    a_view: ["Bekijk {0} op Discogs", "View {0} on Discogs", "{0} auf Discogs ansehen", "Voir {0} sur Discogs"],
    a_find: ["Zoek {0} op Discogs", "Search for {0} on Discogs", "{0} auf Discogs suchen", "Chercher {0} sur Discogs"],
    styles: ["Jouw stijlen", "Your styles", "Deine Stile", "Tes styles"],
    labels: ["Jouw labels", "Your labels", "Deine Labels", "Tes labels"],
    nothing: ["nog geen", "none yet", "noch keine", "aucun pour l'instant"],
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
    tab_find: ["Wantlist", "Wantlist", "Wantlist", "Wantlist"],
    tab_page: ["Deze pagina", "This page", "Diese Seite", "Cette page"],
    tab_sellers: ["Verkopers", "Sellers", "Verkäufer", "Vendeurs"],
    start: ["Verbind eerst je Discogs", "Connect your Discogs first", "Verbinde zuerst dein Discogs", "Connecte d'abord ton Discogs"],
    start2: ["Dan weet Sleeves welke platen je zoekt en wat bij je past.", "Then Sleeves knows which records you want and what suits you.", "Dann weiß Sleeves, welche Platten du suchst und was zu dir passt.", "Sleeves saura alors quels disques tu cherches et ce qui te plaît."],
    start3: ["Discogs verbinden", "Connect Discogs", "Discogs verbinden", "Connecter Discogs"],
    loading: ["Je Discogs wordt geladen", "Loading your Discogs", "Dein Discogs wird geladen", "Chargement de ton Discogs"],
    loading2: ["Dat duurt meestal minder dan een minuut.", "This usually takes less than a minute.", "Das dauert meist weniger als eine Minute.", "Cela prend en général moins d'une minute."],
    searchfor: ["Zoek {0}", "Search {0}", "{0} suchen", "Chercher {0}"],
    progress: ["{0} van {1} gedaan", "{0} of {1} done", "{0} von {1} erledigt", "{0} sur {1} faits"],
    skip: ["Overslaan", "Skip", "Überspringen", "Passer"],
    keyword: ["trefwoord", "keyword", "Suchbegriff", "mot-clé"],
    onlist: ["{0} op je wantlist", "{0} in your wantlist", "{0} auf der Wantlist", "{0} dans ta wantlist"],
    thispage: ["Deze pagina", "This page", "Diese Seite", "Cette page"],
    found: ["{0|resultaat|resultaten}, {1} voor jou", "{0|result|results}, {1} for you", "{0|Ergebnis|Ergebnisse}, {1} für dich", "{0|résultat|résultats}, {1} pour toi"],
    show: ["Bekijk", "Show", "Ansehen", "Voir"],
    nextpage: ["Volgende pagina", "Next page", "Nächste Seite", "Page suivante"],
    finished: ["Je hele lijst is gedaan", "You've been through your whole list", "Deine ganze Liste ist durch", "Toute ta liste est faite"],
    finished2: ["Na een week komt elke naam vanzelf terug, want er komen steeds nieuwe platen bij.", "Each name comes back after a week, because new records keep appearing.", "Nach einer Woche kommt jeder Name zurück, denn es gibt ständig neue Platten.", "Chaque nom revient après une semaine, car de nouveaux disques arrivent sans cesse."],
    tosellers: ["Naar de verkopers", "See the sellers", "Zu den Verkäufern", "Voir les vendeurs"],
    nowants: ["Je wantlist is nog leeg", "Your wantlist is still empty", "Deine Wantlist ist noch leer", "Ta wantlist est encore vide"],
    nowants2: ["Zet platen op je wantlist op Discogs, of voeg artiesten toe bij Altijd zoeken in Instellingen.", "Add records to your wantlist on Discogs, or add artists under Always look for in Settings.", "Füge auf Discogs Platten zu deiner Wantlist hinzu, oder trage Künstler unter Immer suchen in den Einstellungen ein.", "Ajoute des disques à ta wantlist sur Discogs, ou des artistes dans Toujours chercher dans les réglages."],
    how: ["Zo werkt het", "How it works", "So funktioniert es", "Comment ça marche"],
    how1: ["Klik bij Wantlist op de grote zwarte knop. Vinted zoekt dan de volgende artiest van je lijst.", "Under Wantlist, click the big black button. Vinted then searches for the next artist on your list.", "Klick unter Wantlist auf den großen schwarzen Knopf. Vinted sucht dann den nächsten Künstler deiner Liste.", "Dans Wantlist, clique sur le grand bouton noir. Vinted cherche alors l'artiste suivant de ta liste."],
    how2: ["Sleeves herkent de platen op de pagina en onthoudt wie ze verkoopt.", "Sleeves recognises the records on the page and remembers who sells them.", "Sleeves erkennt die Platten auf der Seite und merkt sich, wer sie verkauft.", "Sleeves reconnaît les disques de la page et retient qui les vend."],
    how3: ["Bij Verkopers zie je wie het meeste voor jou heeft. Bestel daar meer platen in een pakket.", "Under Sellers you see who has most for you. Order several records there in one parcel.", "Unter Verkäufer siehst du, wer am meisten für dich hat. Bestell dort mehrere Platten in einem Paket.", "Dans Vendeurs, tu vois qui a le plus pour toi. Commandes-y plusieurs disques en un seul colis."],
    results: ["{0|resultaat|resultaten} op deze pagina.", "{0|result|results} on this page.", "{0|Ergebnis|Ergebnisse} auf dieser Seite.", "{0|résultat|résultats} sur cette page."],
    nopage: ["Open een zoekopdracht of de kast van een verkoper. Dan staat hier wat er voor jou bij zit.", "Open a search or a seller's closet. You'll see here what's in it for you.", "Öffne eine Suche oder den Schrank eines Verkäufers. Dann siehst du hier, was für dich dabei ist.", "Ouvre une recherche ou le dressing d'un vendeur. Tu verras ici ce qu'il y a pour toi."],
    b_seller: ["Verkoper", "Seller", "Verkäufer", "Vendeur"],
    b_seller2: ["Verkoper, {0} voor jou", "Seller, {0} for you", "Verkäufer, {0} für dich", "Vendeur, {0} pour toi"],
    nosellers: ["Nog geen verkopers", "No sellers yet", "Noch keine Verkäufer", "Pas encore de vendeurs"],
    nosellers2: ["Zoek eerst een paar artiesten van je wantlist. Sleeves onthoudt wie er platen voor jou heeft.", "First search a few artists from your wantlist. Sleeves remembers who has records for you.", "Such zuerst ein paar Künstler deiner Wantlist. Sleeves merkt sich, wer Platten für dich hat.", "Cherche d'abord quelques artistes de ta wantlist. Sleeves retient qui a des disques pour toi."],
    tofind: ["Naar je wantlist", "Go to your wantlist", "Zu deiner Wantlist", "Voir ta wantlist"],
    noname: ["Verkoper {0}", "Seller {0}", "Verkäufer {0}", "Vendeur {0}"],
    foryou: ["{0} voor jou", "{0} for you", "{0} für dich", "{0} pour toi"],
    together: ["Samen {0}.", "Together {0}.", "Zusammen {0}.", "Ensemble {0}."],
    seen: ["Kast bekeken op {0}.", "Closet checked on {0}.", "Schrank geprüft am {0}.", "Dressing vu le {0}."],
    partly: ["Kast deels bekeken.", "Closet partly checked.", "Schrank teilweise geprüft.", "Dressing vu en partie."],
    unseen: ["Kast nog niet bekeken.", "Closet not checked yet.", "Schrank noch nicht geprüft.", "Dressing pas encore vu."],
    tothe: ["Open de kast", "Open closet", "Schrank öffnen", "Ouvrir le dressing"],
    youhere: ["Toon op deze pagina", "Show on this page", "Auf dieser Seite zeigen", "Voir sur cette page"],
    less: ["Toon minder", "Show less", "Weniger zeigen", "En voir moins"],
    allof: ["Toon alle {0}", "Show all {0}", "Alle {0} zeigen", "Voir les {0}"],
    hide: ["Verberg", "Hide", "Ausblenden", "Masquer"],
    unhide: ["Zet terug", "Put back", "Wieder einblenden", "Remettre"],
    showhidden: ["Toon {0} verborgen", "Show {0} hidden", "{0} ausgeblendete zeigen", "Voir {0} masqués"],
    hidehidden: ["Verborgen niet tonen", "Don't show hidden", "Ausgeblendete nicht zeigen", "Ne pas voir les masqués"],
    clear: ["Lijst wissen", "Clear list", "Liste leeren", "Vider la liste"],
    clear2: ["Zeker? Klik nog eens", "Sure? Click again", "Sicher? Noch einmal klicken", "Sûr ? Clique encore"],
    v_you: ["Mijn Discogs", "My Discogs", "Mein Discogs", "Mon Discogs"],
    v_likes: ["Mijn likes", "My likes", "Meine Favoriten", "Mes favoris"],
    likes_n: ["{0|like|likes}", "{0|like|likes}", "{0|Favorit|Favoriten}", "{0|favori|favoris}"],
    likes_0: ["Welke verkoper heeft het meeste van je likes?", "Which seller has most of your likes?", "Welcher Verkäufer hat die meisten deiner Favoriten?", "Quel vendeur a le plus de tes favoris ?"],
    likes_02: ["Open je likes op Vinted en scroll helemaal naar beneden. Sleeves zet ze dan per verkoper bij elkaar.", "Open your likes on Vinted and scroll all the way down. Sleeves then groups them by seller.", "Öffne deine Favoriten auf Vinted und scrolle ganz nach unten. Sleeves ordnet sie dann nach Verkäufer.", "Ouvre tes favoris sur Vinted et fais défiler jusqu'en bas. Sleeves les regroupe alors par vendeur."],
    likes_go: ["Open mijn likes", "Open my likes", "Meine Favoriten öffnen", "Ouvrir mes favoris"],
    likes_scroll: ["{0|like|likes} gelezen. Scroll helemaal naar beneden, dan heeft Sleeves ze allemaal.", "{0|like|likes} read. Scroll all the way down so Sleeves has them all.", "{0|Favorit|Favoriten} gelesen. Scrolle ganz nach unten, dann hat Sleeves alle.", "{0|favori lu|favoris lus}. Fais défiler jusqu'en bas pour que Sleeves les ait tous."],
    likes_sum: ["{0|like|likes} bij {1|verkoper|verkopers}", "{0|like|likes} from {1|seller|sellers}", "{0|Favorit|Favoriten} bei {1|Verkäufer|Verkäufern}", "{0|favori|favoris} chez {1|vendeur|vendeurs}"],
    likes_again: ["Werk bij", "Update", "Aktualisieren", "Mettre à jour"],
    likes_un: ["Van {0|like|likes} is de verkoper nog niet bekend.", "The seller of {0|like|likes} isn't known yet.", "Bei {0|Favorit|Favoriten} ist der Verkäufer noch nicht bekannt.", "Le vendeur de {0|favori|favoris} n'est pas encore connu."],
    also: ["Ook voor jou bij deze verkoper", "Also for you from this seller", "Auch für dich bei diesem Verkäufer", "Aussi pour toi chez ce vendeur"],
    liked: ["Je gaf een like", "You liked this", "Von dir favorisiert", "Dans tes favoris"],
    how4: ["Geef platen een hartje op Vinted. Bij Mijn likes zie je wie er het meeste van heeft, en met Maak bundel bestel je ze samen.", "Like records on Vinted. My likes shows who has most of them, and Make bundle lets you order them together.", "Gib Platten auf Vinted ein Herz. Meine Favoriten zeigt, wer die meisten davon hat, und mit Bundle erstellen bestellst du sie zusammen.", "Mets des disques en favoris sur Vinted. Mes favoris montre qui en a le plus, et Créer un lot permet de les commander ensemble."],
    bundle: ["Maak bundel", "Make bundle", "Bundle erstellen", "Créer un lot"],
    deal: ["Bundelkorting tot {0}%.", "Bundle discount up to {0}%.", "Bundle-Rabatt bis {0} %.", "Réduction sur les lots jusqu'à {0} %."],
    refresh: ["Ververs", "Refresh", "Neu laden", "Actualiser"],
    bundle_tip: ["Je likes staan bovenaan. Klik op Vinted onder elke plaat op Toevoegen.", "Your likes come first. Click Add under each record on Vinted.", "Deine Favoriten stehen oben. Klicke auf Vinted unter jeder Platte auf Hinzufügen.", "Tes favoris sont en haut. Clique sur Ajouter sous chaque disque sur Vinted."],
    saved: ["Alles wat je hier verandert, wordt vanzelf bewaard.", "Everything you change here is saved by itself.", "Alles, was du hier änderst, wird von selbst gespeichert.", "Tout ce que tu changes ici est enregistré tout seul."],
    view: ["Wat wil je zien?", "What do you want to see?", "Was möchtest du sehen?", "Que veux-tu voir ?"],
    view_simple: ["Alleen zoeken", "Just search", "Nur suchen", "Recherche seule"],
    view_simple2: ["Zoekveld en tips voor de pagina waar je bent", "A search field and tips for the page you are on", "Suchfeld und Tipps für die Seite, auf der du bist", "Un champ de recherche et des suggestions pour la page ouverte"],
    view_all: ["Alles", "Everything", "Alles", "Tout"],
    view_all2: ["Ook je wantlist aflopen, de beste verkopers en je likes", "Also your wantlist, the best sellers and your likes", "Auch deine Wantlist, die besten Verkäufer und deine Favoriten", "Aussi ta wantlist, les meilleurs vendeurs et tes favoris"],
    f_likely: ["Waarschijnlijk {0}", "Probably {0}", "Wahrscheinlich {0}", "Probablement {0}"],
    f_unknown: ["CD of vinyl?", "CD or vinyl?", "CD oder Vinyl?", "CD ou vinyle ?"],
    f_cd: ["CD", "CD", "CD", "CD"],
    f_vinyl: ["vinyl", "vinyl", "Vinyl", "vinyle"],
    f_tape: ["cassette", "cassette", "Kassette", "cassette"],
    f_both: ["CD en vinyl", "CD and vinyl", "CD und Vinyl", "CD et vinyle"],
    l_want: ["Wantlist", "Wantlist", "Wantlist", "Wantlist"],
    l_new: ["Nieuw voor jou", "New for you", "Neu für dich", "Nouveau pour toi"],
    l_have: ["Artiesten die je hebt", "Artists you own", "Künstler, die du hast", "Artistes que tu as"],
    l_label: ["Labels", "Labels", "Labels", "Labels"],
    l_style: ["Stijlen", "Styles", "Stile", "Styles"],
    h_want: ["Artiesten van je wantlist, en wat je bij Altijd zoeken zette.", "Artists in your wantlist, and what you put under Always look for.", "Künstler deiner Wantlist und was unter Immer suchen steht.", "Les artistes de ta wantlist, et ce que tu as mis dans Toujours chercher."],
    h_new: ["Artiesten die je nog niet hebt, op labels die je vaak koopt.", "Artists you don't own yet, on labels you often buy.", "Künstler, die du noch nicht hast, auf Labels, die du oft kaufst.", "Des artistes que tu n'as pas encore, sur des labels que tu achètes souvent."],
    h_have: ["Misschien vind je nog een andere plaat van ze.", "You may find another record of theirs.", "Vielleicht findest du noch eine andere Platte von ihnen.", "Tu trouveras peut-être un autre disque d'eux."],
    h_label: ["Labels die je vaak koopt. Niet elke verkoper zet het label in de titel.", "Labels you often buy. Not every seller puts the label in the title.", "Labels, die du oft kaufst. Nicht jeder Verkäufer nennt das Label im Titel.", "Les labels que tu achètes souvent. Tous les vendeurs ne mettent pas le label dans le titre."],
    h_style: ["Breed zoeken. Discogs kijkt daarna na wat bij je past.", "A broad search. Discogs then checks what suits you.", "Breit suchen. Discogs prüft danach, was zu dir passt.", "Une recherche large. Discogs vérifie ensuite ce qui te correspond."],
    ask: ["Of typ zelf een naam", "Or type a name yourself", "Oder tippe selbst einen Namen", "Ou tape un nom toi-même"],
    askgo: ["Zoek", "Search", "Suchen", "Chercher"],
    incoll: ["{0} in je collectie", "{0} in your collection", "{0} in der Sammlung", "{0} dans ta collection"],
    onl: ["op {0}", "on {0}", "auf {0}", "sur {0}"],
    nomatch: ["Niet in je lijsten. Klik op Zoek om het toch op Vinted te proberen.", "Not in your lists. Click Search to try it on Vinted anyway.", "Nicht in deinen Listen. Klick auf Suchen, um es trotzdem auf Vinted zu versuchen.", "Pas dans tes listes. Clique sur Chercher pour essayer quand même sur Vinted."],
    upnext: ["Volgende in {0}", "Next in {0}", "Als Nächstes in {0}", "Suivant dans {0}"],
    donelist: ["Gedaan ({0})", "Done ({0})", "Erledigt ({0})", "Fait ({0})"],
    donehint: ["Deze namen heb je al gezocht. Ze komen na een week vanzelf terug in de lijst, want er komen steeds nieuwe platen bij.", "You already searched for these. They return to the list after a week, because new records keep appearing.", "Nach diesen Namen hast du schon gesucht. Sie kommen nach einer Woche zurück in die Liste, denn es gibt ständig neue Platten.", "Tu as déjà cherché ces noms. Ils reviennent dans la liste après une semaine, car de nouveaux disques arrivent sans cesse."],
    backin: ["terug over {0|dag|dagen}", "back in {0|day|days}", "zurück in {0|Tag|Tagen}", "revient dans {0|jour|jours}"],
    putback: ["Zet terug", "Put back", "Zurücksetzen", "Remettre"],
    allback: ["Zet alles terug", "Put all back", "Alle zurücksetzen", "Tout remettre"],
    turnoff: ["Zet Sleeves uit", "Turn Sleeves off", "Sleeves ausschalten", "Désactiver Sleeves"],
    turnon: ["Zet Sleeves aan", "Turn Sleeves on", "Sleeves einschalten", "Activer Sleeves"],
    move: ["Sleep om te verplaatsen, dubbelklik om terug te zetten", "Drag to move, double-click to put back", "Ziehen zum Verschieben, Doppelklick zum Zurücksetzen", "Glisse pour déplacer, double-clique pour remettre"],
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
  const SOFT = setOf(`size top short pull sweat jeans shoes cap pet bag book robe veste jacket jas rok`);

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
    if (!m) return { dash: false, artist: '', rest: t, names: null, front: new Set(), various: false };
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
    const front = new Set(names);
    add(m[2].replace(/\([^)]*\)/g, ' ')); // some sellers write "Title - Artist"
    for (const x of m[2].matchAll(/\(([^)]*?)\s+(?:remix|mix|version|dub|vip|rmx|edit)\b/gi)) { add(x[1]); front.add(strip(x[1])); }
    return { dash: true, artist, rest: m[2], names, front, various: isVarious(artist) };
  }

  const isVarious = (n) => /^(various|various artists|unknown artist|no artist|v\/?a)$/i.test(cleanArtist(n));

  // CD or vinyl? First what the seller writes, "cd" and "vinyl" in one title means a mixed lot
  const CD = setOf('cd cds cdr 2cd 3cd 4cd 5cd 2xcd 3xcd cdsingle cdsingles');
  const VINYL = setOf(`vinyl vinyls vinyle vinyles vinile vinili vinilo vinilos winyl schallplatte schallplatten lp lps 2lp 3lp 4lp
    2xlp 3xlp elpee langspeelplaat 33t 45t 33tours 45tours 12inch 10inch 7inch`);
  const TAPE = setOf('cassette cassettes k7 musicassette cassettebandje kassette');
  function titleFormat(title) {
    const tk = tokens(title);
    const vinyl = tk.some((t) => VINYL.has(t)) || /(?:^|[^\d])(?:7|10|12)\s?(?:"|''|”|″|’’|inch\b)|\b(?:33|45)\s?(?:tours|rpm|toeren)\b/i.test(title);
    const cd = tk.some((t) => CD.has(t));
    if (cd && vinyl) return 'both';
    return cd ? 'cd' : vinyl ? 'vinyl' : tk.some((t) => TAPE.has(t)) ? 'tape' : '';
  }

  // What Discogs knows: only an answer if every edition of this record has the same format
  const FORMATS = { Vinyl: 'vinyl', Lathe: 'vinyl', CD: 'cd', CDr: 'cd', Cassette: 'tape' };
  function onlyFormat(hit, results) {
    const same = results.filter((x) => x.id === hit.id || (hit.master_id && x.master_id === hit.master_id) || norm(x.title) === norm(hit.title));
    const kinds = new Set(same.flatMap((x) => x.format || []).map((x) => FORMATS[x]).filter(Boolean));
    return kinds.size === 1 ? [...kinds][0] : '';
  }

  /* ------------------------------------------------------------------ *
   * 2. Turning your Discogs into a search index
   * ------------------------------------------------------------------ */

  // Discogs keeps artists with the same name apart with a number: "Foul Play (2)"
  const markOf = (name) => (String(name).match(/\((\d+)\)\*?\s*$/) || ['', ''])[1];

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
        a = { name: cleanArtist(name), tk, want: [], have: [], viaLabel: null, marks: new Set(), styles: new Set() };
        artists.set(key, a);
        if (!byFirst.has(tk[0])) byFirst.set(tk[0], []);
        byFirst.get(tk[0]).push(a);
      }
      a.marks.add(markOf(name));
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
          if (a) { a[kind].push(rel); (r.s || []).forEach((x) => a.styles.add(norm(x))); }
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
    // "Omni Trio - Byte Size Life" is a record: words like size only count when we don't know the artist
    const known = parts.dash && [...parts.names].some((n) => (ix.byFirst.get(n.split(' ')[0]) || []).some((a) => a.tk.join(' ') === n));
    const clothes = !music && (tk.some((t) => CLOTHES.has(t) && !(known && SOFT.has(t))) || /\bt[- ]?shirt/i.test(title));
    let best = null;
    const offer = (tier, why, id, by) => { if (!best || RANK[tier] < RANK[best.tier]) best = { tier, why, id, by }; };

    for (const o of ix.own) if (o.tk.every((t) => tkSet.has(t))) offer('want', tr('w_own', o.line));
    if (clothes) return best;

    let artistHit = null;
    let at = 0;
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
          || (artistHit.viaLabel && !a.viaLabel)) { artistHit = a; at = i; }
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
      const key = a.tk.join(' ');
      // Is the name really the artist here? Sure if it stands before the dash, otherwise Discogs has to confirm it
      const by = { key, marks: a.marks, styles: a.styles, sure: parts.front.has(key), first: a.tk.length > 1 && tk.slice(0, at).every((t) => MUSIC.has(t)) };
      if (a.have.length) offer('artist', tr('from_have', a.name, listed(a.have.slice(0, 3).map((x) => x.title), a.have.length)), 0, by);
      else if (a.want.length) offer('artist', tr('from_want', a.name, listed(a.want.slice(0, 3).map((x) => x.title), a.want.length)), 0, by);
      else offer('label', tr('also_on', a.name, a.viaLabel), 0, by);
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
      const headers = { Accept: 'application/json', 'User-Agent': 'Sleeves/0.18 (personal use)' };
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
      const out = { id: x.id, m: x.master_id || 0, s: styleList(x.style, x.genre), l: [...new Set(x.label || [])].slice(0, 4), y: x.year || '', u: x.uri || '', t: x.title, f: onlyFormat(x, results) };
      if (isVarious(artist)) {
        if (p.dash && !p.various ? sig.length >= 2 && sig.every((t) => restHas.has(t)) : sig.length >= 1 && titleMatches(rel, tk.filter((t) => t !== 'various' && t !== 'artists'), [])) return out;
        continue;
      }
      const a = artistTokens(artist);
      if (a.length && a.every((t) => has.has(t)) && (!p.names || p.names.has(a.join(' ')) || a.length > 1)) {
        if (titleMatches(rel, tk.filter((t) => !a.includes(t)), a)) return out;
        if (!half && a.length >= 2 && findSeq(tk, a) !== -1) half = { ...out, half: true, f: '', artist: cleanArtist(artist) };
      } else if (sig.length >= 3 && sig.every((t) => has.has(t))) return out;
    }
    return half;
  }

  // The name fits, but is it the same artist? Checks who made the record, the number behind the name and the style
  function sameArtist(by, look, taste) {
    if (look === undefined) return by.sure ? true : undefined; // not checked yet
    if (!look) return by.sure || by.first;
    const fits = () => !look.s.length || look.s.some((x) => by.styles.has(norm(x))) || (taste && tasteScore(look.s, taste.styles) >= 0.3);
    if (look.half) return (by.sure || artistTokens(look.artist).join(' ') === by.key) && fits();
    const credit = look.t.slice(0, look.t.indexOf(' - '));
    const names = [credit, ...credit.split(/\s*(?:\/|&|,|\+|\b(?:feat|ft|featuring|vs|and|x|with|presents|pres|meets)\b\.?)\s*/i)];
    const mine = names.filter((n) => artistTokens(n).join(' ') === by.key);
    if (!mine.length) return by.sure && fits(); // a remixer, or written differently
    // A different number is somebody else. Without a number the style decides
    return mine.some((n) => by.marks.has(markOf(n)) || (!markOf(n) && fits()));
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

  const GONE = /verkocht|sold|vendu|verkauft|vendid|sprzedan|reserv|réserv|riserv|zarezerw|verborgen|hidden|masqu|versteckt|verkoop in uitvoering/i;

  // Vinted sometimes moves the full title: try every place it can be
  function cardText(link, card) {
    const by = link && link.getAttribute('aria-labelledby');
    const inner = (link || card).querySelector('[title]');
    const img = card.querySelector('img[alt]');
    const places = [
      link && link.getAttribute('title'),
      inner && inner.getAttribute('title'),
      by && by.split(/\s+/).map((id) => (document.getElementById(id) || {}).textContent || '').join(' '),
      link && link.getAttribute('aria-label'),
      img && img.getAttribute('alt'),
    ];
    return (places.find((x) => x && x.trim()) || '').replace(/\s+/g, ' ').trim();
  }

  // On Vinted's bundle page the cards have no link, only a number in their test id
  function readCard(link, box) {
    const own = box && box.querySelector('[data-testid^="product-item-id-"]');
    const href = link ? link.getAttribute('href') || '' : `/items/${((own && own.getAttribute('data-testid').match(/\d+/)) || [''])[0]}`;
    const m = href.match(/\/items\/(\d+)(?:-([^/?#]*))?/);
    if (!m) return null;
    const card = box || link.closest('[data-testid="grid-item"], .feed-grid__item') || link.parentElement;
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
    // "Sold" or "Reserved" is shown as a bar over the photo. Other labels, like "Promoted", don't matter
    const bar = card.querySelector('[data-testid$="--status-text"], [data-testid$="--status"]');
    const sold = !!bar && GONE.test(bar.textContent);
    return { id: m[1], href: new URL(href, location.origin).href, title, price, card, sold };
  }

  /* ------------------------------------------------------------------ *
   * 5. The panel
   * ------------------------------------------------------------------ */

  const TIERS = {
    want: { color: '#d62839' },
    artist: { color: '#1d5fd1' },
    label: { color: '#1f8a5b' },
    taste: { color: '#d98300' },
    have: { color: '#8a8a86' },
  };
  const TIPS = ['want', 'artist', 'label', 'taste'];

  const CSS = `
    :host { all: initial; --ink: #1b1b1a; --mute: #5f5e5a; --line: #dddcd7; --soft: #f4f3f0; --blue: #1d5fd1; }
    * { box-sizing: border-box; font-family: inherit; }
    .wrap { position: fixed; right: 16px; bottom: 16px; z-index: 2147483000; font: 14px/1.4 "Helvetica Neue", Arial, sans-serif; color: var(--ink); pointer-events: none; }
    .pill, .panel { pointer-events: auto; }
    button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; padding: 0; }
    a { color: inherit; text-decoration: none; }
    :focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
    .pill { display: flex; align-items: center; gap: 10px; color: #fff; padding: 0 16px; height: 48px; border-radius: 4px; font-size: 15px; font-weight: 600; box-shadow: 0 4px 16px rgba(0,0,0,.25); background: var(--ink); }
    .pill b { background: #fff; color: var(--ink); border-radius: 12px; padding: 1px 9px; font-size: 14px; }
    .panel { --h: min(700px, calc(100vh - 32px)); width: 404px; height: var(--h); display: flex; flex-direction: column; background: #fff; border: 1px solid var(--ink); border-radius: 6px; box-shadow: 0 8px 30px rgba(0,0,0,.28); overflow: hidden; }
    .head { display: flex; align-items: center; padding-left: 16px; flex: none; background: var(--ink); color: #fff; }
    .head strong { flex: 1; font-size: 17px; font-weight: 700; }
    .head { gap: 8px; padding-right: 8px; height: 52px; }
    .head button { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 34px; min-width: 34px; border: 1px solid #77766f; border-radius: 4px; font-weight: 600; font-size: 13px; }
    .head .gear { padding: 0 11px; }
    .head svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .head .fold { border-color: transparent; font-size: 15px; }
    .head button:hover { background: #fff; color: var(--ink); border-color: #fff; }
    .redo.spin svg { transform: rotate(360deg); transition: transform .5s; }
    @media (prefers-reduced-motion: reduce) { .redo.spin svg { transition: none; } }
    /* Off: only the power button is left, in the same corner */
    .panel.off { width: 54px; height: 54px; margin: 0 0 calc(var(--h) - 54px) auto; border-color: transparent; background: none; box-shadow: none; overflow: visible; pointer-events: none; }
    .panel.off > :not(.head), .off .head > :not(.power) { display: none !important; }
    .off .head { justify-content: flex-end; padding-left: 0; background: none; }
    .off .head .power { pointer-events: auto; background: #fff; border-color: #8f8e89; color: #6b6a66; box-shadow: 0 2px 8px rgba(0,0,0,.2); }
    .off .head .power:hover { color: #fff; background: var(--ink); border-color: var(--ink); }
    @media (min-width: 561px) {
      .head { cursor: move; touch-action: none; user-select: none; }
      .head button, .pill { cursor: pointer; }
      .pill { margin-left: auto; touch-action: none; }
    }
    .wrap.up { bottom: 88px; }
    .wrap.up .panel { --h: min(640px, calc(100vh - 170px)); }
    .head button:focus-visible { outline-color: #fff; }

    .tabs { display: flex; flex: none; border-bottom: 1px solid var(--line); }
    .tabs button { flex: 1; height: 48px; font-weight: 600; color: var(--mute); border-bottom: 3px solid transparent; }
    .tabs button:hover { background: var(--soft); }
    .tabs button[aria-selected="true"] { color: var(--ink); border-color: var(--ink); }
    .tabs button:focus-visible { outline-offset: -4px; }
    .tabs b { display: inline-block; min-width: 20px; margin-left: 5px; padding: 0 6px; border-radius: 10px; background: #e9e8e4; color: var(--ink); font-size: 12px; line-height: 19px; }
    .tabs [aria-selected="true"] b { background: var(--ink); color: #fff; }

    .view { flex: 1; min-height: 0; display: flex; flex-direction: column; }
    .scroll { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; }
    .pad { padding: 14px 16px; }
    h2 { margin: 0 0 8px; font-size: 15px; font-weight: 700; }
    p { margin: 0; color: var(--mute); }

    .btn { display: inline-flex; align-items: center; justify-content: center; min-height: 34px; padding: 0 12px; border: 1px solid #aaa9a4; border-radius: 4px; background: #fff; color: var(--ink); font-size: 13px; font-weight: 600; white-space: nowrap; }
    .btn:hover { background: var(--soft); border-color: var(--ink); }
    .btn.main { min-height: 44px; padding: 0 18px; background: var(--ink); border-color: var(--ink); color: #fff; font-size: 15px; }
    .btn.main:hover { background: #3a3a38; }
    .btn.go { background: var(--ink); border-color: var(--ink); color: #fff; }
    .btn.go:hover { background: #3a3a38; }
    .btn:disabled { opacity: .45; cursor: default; }
    .btn.quiet { border-color: transparent; color: var(--mute); }
    .btns { display: flex; flex-wrap: wrap; gap: 6px; }

    .bead { display: inline-block; flex: none; width: 11px; height: 11px; border-radius: 50%; background: var(--c); }

    /* find */
    .hero { background: var(--soft); border-bottom: 1px solid var(--line); }
    .hero .btn.main { width: 100%; min-height: 52px; font-size: 17px; white-space: normal; text-align: center; }
    .hero .under { display: flex; align-items: center; justify-content: space-between; margin-top: 8px; font-size: 13px; color: var(--mute); }
    .found { display: flex; align-items: center; gap: 10px; border-bottom: 1px solid var(--line); }
    .found div { flex: 1; min-width: 0; }
    .found b, .found span { display: block; overflow-wrap: anywhere; }
    .found span { font-size: 13px; color: var(--mute); }
    .ask { display: flex; gap: 6px; padding: 12px 16px; border-bottom: 1px solid var(--line); }
    .kinds { padding: 12px 16px 0; }
    .hint { padding: 8px 16px 10px; font-size: 13px; }
    .queue svg { flex: none; width: 15px; height: 15px; fill: none; stroke: #73726d; stroke-width: 2.2; stroke-linecap: round; }
    .queue a:hover svg { stroke: var(--ink); }
    .next { margin: 0 0 6px; font-size: 13px; }
    .steps { height: 6px; margin-top: 10px; border-radius: 3px; background: #dddcd7; overflow: hidden; }
    .steps i { display: block; height: 100%; background: #1f8a5b; }
    .queue.past li { display: flex; align-items: center; gap: 8px; padding: 4px 16px; border-top: 1px solid var(--line); }
    .queue.past a { flex: 1; min-width: 0; padding: 4px 0; border: 0; min-height: 0; display: block; }
    .queue.past b { display: block; font-weight: 400; }
    .queue.past a:hover { background: none; text-decoration: underline; }
    .queue { list-style: none; margin: 0; padding: 0; }
    .queue a { display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 4px 16px; border-top: 1px solid var(--line); }
    .queue a:hover { background: var(--soft); }
    .queue b { flex: 1; min-width: 0; font-weight: 600; overflow-wrap: anywhere; }
    .queue span { font-size: 13px; color: var(--mute); }
    details { border-top: 1px solid var(--line); }
    summary { padding: 12px 16px; cursor: pointer; font-weight: 600; }
    details ol { margin: 0; padding: 0 16px 14px 34px; color: var(--mute); }
    details li { margin-bottom: 4px; }

    /* page */
    .search { display: flex; gap: 6px; padding: 12px 16px 8px; flex: none; }
    input { font: inherit; font-size: 16px; padding: 9px 11px; border: 1px solid #8f8e89; border-radius: 4px; background: #fff; color: var(--ink); width: 100%; min-width: 0; flex: 1; }
    .step { width: 42px; padding: 0; font-size: 16px; }
    .load { margin: 0 16px 10px; padding: 8px 10px; font-size: 13px; background: #fff4cc; border-left: 4px solid #e0a800; flex: none; }
    .load.full { background: var(--soft); border-color: #1f8a5b; }
    .bar { height: 6px; margin-top: 6px; background: #fff; }
    .bar i { display: block; height: 100%; background: #e0a800; }
    .chips { display: flex; flex-wrap: wrap; gap: 5px; padding: 0 16px 10px; flex: none; }
    .chip { display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 9px 0 7px; border: 1px solid #c4c3be; border-radius: 16px; font-size: 13px; }
    .chip:disabled { color: #73726d; border-style: dashed; cursor: default; background: none; }
    .chip:hover:enabled:not([aria-pressed="true"]) { background: var(--soft); }
    .chip[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
    .count { padding: 0 16px 8px; font-size: 13px; color: var(--mute); flex: none; }
    .row { padding: 11px 16px 12px 14px; border-top: 1px solid var(--line); }
    .row.now { background: #fff4cc; }
    .row .top { display: flex; align-items: flex-start; gap: 9px; width: 100%; text-align: left; }
    .row .top .bead { margin-top: 4px; }
    .row .t { flex: 1; min-width: 0; font-weight: 600; overflow-wrap: anywhere; }
    .row button.top:hover .t { text-decoration: underline; }
    .row .pr { font-weight: 700; white-space: nowrap; }
    .row .w { margin: 2px 0 0 20px; font-size: 13px; color: var(--mute); overflow-wrap: anywhere; }
    .fmt { display: inline-block; padding: 0 6px; border: 1px solid #aaa9a4; border-radius: 3px; background: #fff; color: var(--ink); font-size: 12px; font-weight: 600; line-height: 18px; }
    .row .y { color: var(--ink); }
    .row .btns { margin: 8px 0 0 20px; }
    .empty { padding: 18px 16px; color: var(--mute); }

    /* sellers */
    .heart { flex: none; color: #d62839; font-style: normal; line-height: 1.25; }
    .modes { display: flex; gap: 6px; padding: 12px 16px; border-bottom: 1px solid var(--line); flex: none; }
    .modes button { flex: 1; min-height: 36px; border: 1px solid #aaa9a4; border-radius: 4px; font-size: 13px; font-weight: 600; color: var(--mute); }
    .modes button:hover { background: var(--soft); }
    .modes button[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
    .sum { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 16px; background: var(--soft); border-bottom: 1px solid var(--line); font-size: 13px; }
    .modes + .scroll > .load { margin: 12px 16px; }
    .seller h3 { margin: 10px 0 0; font-size: 13px; font-weight: 600; color: var(--mute); }
    .seller h3 + ul { margin-top: 2px; }
    .seller { padding: 14px 16px; border-top: 1px solid var(--line); }
    .seller:first-child { border-top: 0; }
    .seller .name { display: flex; align-items: baseline; gap: 8px; }
    .seller .name b { flex: 1; min-width: 0; font-size: 16px; overflow-wrap: anywhere; }
    .seller .name span { font-weight: 700; white-space: nowrap; }
    .beads { display: flex; flex-wrap: wrap; gap: 4px 12px; margin: 5px 0 0; font-size: 13px; }
    .beads span { display: inline-flex; align-items: center; gap: 5px; }
    .seller .note { font-size: 13px; margin-top: 3px; }
    .seller ul { list-style: none; margin: 8px 0 0; padding: 0; }
    .seller li a { display: flex; align-items: flex-start; gap: 8px; padding: 4px 0; font-size: 13px; }
    .seller li a:hover span { text-decoration: underline; }
    .seller li .bead { width: 8px; height: 8px; margin-top: 5px; }
    .seller li span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .seller li em { font-style: normal; white-space: nowrap; color: var(--mute); }
    .seller .btns { margin-top: 10px; }
    .seller .end { margin-left: auto; padding: 0 4px; font-weight: 400; }
    .more { margin-top: 4px; padding: 4px 0; font-size: 13px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
    .tail { display: flex; flex-wrap: wrap; gap: 6px; padding: 12px 16px; border-top: 1px solid var(--line); }

    .scan { display: flex; align-items: center; gap: 10px; padding: 5px 8px 5px 16px; font-size: 13px; background: var(--soft); border-top: 1px solid var(--line); flex: none; }
    .scan span { flex: 1; }
    .foot { padding: 7px 16px; font-size: 12px; color: var(--mute); border-top: 1px solid var(--line); flex: none; }
    .foot a { color: var(--blue); text-decoration: underline; }

    /* settings */
    .set section { padding: 14px 16px; border-bottom: 1px solid var(--line); }
    .set h2 { margin: 0; }
    .set p { margin: 1px 0 8px; font-size: 13px; }
    .set p a { color: var(--blue); text-decoration: underline; }
    .set h2 + div { margin-top: 8px; }
    .set section { padding-bottom: 16px; }
    .addrow { display: flex; gap: 6px; }
    .addrow + p { margin: 6px 0 0; }
    .plus { width: 44px; padding: 0; font-size: 20px; }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    .tag { display: inline-flex; align-items: center; max-width: 100%; padding-left: 12px; background: var(--soft); border: 1px solid #c4c3be; border-radius: 16px; font-size: 13px; overflow-wrap: anywhere; }
    .tag button { width: 32px; height: 30px; flex: none; color: var(--mute); }
    .tag button:hover { color: #b01526; }
    .linked { display: flex; align-items: center; gap: 10px; }
    .linked div { flex: 1; min-width: 0; }
    .linked b, .linked span { display: block; overflow-wrap: anywhere; }
    .linked span { font-size: 13px; color: var(--mute); }
    .pick { display: flex; align-items: flex-start; gap: 10px; width: 100%; margin-top: 8px; padding: 10px 12px; text-align: left; border: 1px solid #aaa9a4; border-radius: 4px; }
    .pick:hover { background: var(--soft); }
    .pick i { flex: none; width: 16px; height: 16px; margin-top: 2px; border: 2px solid #8f8e89; border-radius: 50%; }
    .pick[aria-checked="true"] { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
    .pick[aria-checked="true"] i { border: 5px solid var(--ink); }
    .pick b, .pick span span { display: block; }
    .pick span span { font-size: 13px; color: var(--mute); }
    .langs { display: flex; gap: 6px; }
    .set .last { border: 0; }
    .set .last p { margin: 12px 0 0; }
    .langs button { flex: 1; min-height: 36px; font-size: 13px; border-radius: 4px; color: var(--mute); }
    .langs button:hover { background: var(--soft); }
    .langs button[aria-pressed="true"] { background: var(--ink); color: #fff; }
    .msg { margin-top: 8px; font-size: 13px; }
    .msg:empty { display: none; }
    .msg.bad { color: #b01526; }
    .mine { font-size: 13px; border-top: 0; border-bottom: 1px solid var(--line); }
    .mine div { padding: 0 16px 12px; }
    .mine b { display: block; margin-top: 6px; }
    [hidden] { display: none !important; }
    @media (max-width: 560px) {
      .wrap { right: 8px; left: 8px; bottom: 8px; }
      .pill { margin-left: auto; }
      .panel { --h: 62vh; width: 100%; }
      .wrap.up .panel { --h: 46vh; }
    }
  `;

  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null) continue;
      if (k === 'class') n.className = v;
      else if (k === 'style') n.style.cssText = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else if (k in n && k !== 'list') n[k] = v;
      else n.setAttribute(k, v);
    }
    n.append(...kids.filter((x) => x != null));
    return n;
  };
  const bead = (tier) => el('i', { class: 'bead', style: `--c:${TIERS[tier] ? TIERS[tier].color : '#c9c6bd'}` });

  // Small line drawings: a cog, a refresh arrow and an arrow back
  const ICONS = {
    cog: 'M12 5.5a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM12 9.8a2.2 2.2 0 1 0 0 4.4a2.2 2.2 0 1 0 0-4.4zM12 5.5V2.5M12 21.5v-3M5.5 12h-3M21.5 12h-3M7.4 7.4L5.3 5.3M18.7 18.7l-2.1-2.1M7.4 16.6l-2.1 2.1M18.7 5.3l-2.1 2.1',
    redo: 'M20 11.5a8 8 0 1 0-2.4 6.2M20 5v6.5h-6.5',
    back: 'M19 12H5M11 6l-6 6l6 6',
    power: 'M12 3.5v8M7.2 6.8a7.5 7.5 0 1 0 9.6 0',
    find: 'M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13zM15.5 15.5L20.5 20.5',
  };
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', ICONS[name]);
    svg.append(p);
    return svg;
  }
  const heart = () => el('i', { class: 'heart', 'aria-hidden': 'true', textContent: '♥' });

  const S = {
    items: new Map(), total: 0, page: '', key: '', query: '', filter: null, now: null, open: true, settings: false, tab: 'find',
    cfg: { token: '', own: '', like: '' }, data: null, ix: buildIndex(null, ''), taste: null, busy: false, limit: 60,
    look: { at: Date.now(), m: {} }, pause: false, running: false, edit: false, down: false, late: false,
    sellers: {}, hide: {}, done: {}, back: {}, sent: new Map(), wide: new Set(), all: false, sure: false,
    likes: {}, names: {}, deals: {}, mode: 'you', drawn: false, bundle: false, off: false, pos: null, list: 'want', ask: '', many: 12,
  };

  const host = el('div', { id: 'sleeves-panel' });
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
  // Remember fixed texts so they change along with the language
  const fixed = [];
  const say1 = (tag, key, props) => { const n = el(tag, props); fixed.push([n, key]); return n; };
  const ext = (href, text) => el('a', { href, target: '_blank', rel: 'noopener noreferrer', textContent: text });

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
    const plus = el('button', { class: 'btn plus', type: 'button', textContent: '+', onclick: () => { add(input.value); input.focus(); } });
    const read = () => String(S.cfg[key] || '').split(split).map((x) => x.trim()).filter(Boolean);
    const write = (a) => { S.cfg[key] = a.join(key === 'like' ? ', ' : '\n'); GM.setValue('cfg', S.cfg); draw(); rejudge(true); };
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
    return { box: el('div', {}, el('div', { class: 'addrow' }, input, plus), list), draw, read };
  }

  ui.pill = el('button', { class: 'pill', type: 'button', onclick: () => setOpen(true) });

  // Tab 1: work through your wantlist
  ui.ask = el('input', {
    type: 'search', autocomplete: 'off',
    oninput: () => { S.ask = ui.ask.value; S.many = 12; render(); },
    onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); askVinted(); } },
  });
  ui.findTop = el('div');
  ui.findList = el('div');
  ui.find = el('div', { class: 'view', role: 'tabpanel' }, el('div', { class: 'scroll' }, ui.findTop,
    ui.askRow = el('div', { class: 'ask' }, ui.ask, say1('button', 'askgo', { class: 'btn', type: 'button', onclick: () => askVinted() })), ui.findList));
  ui.how = el('details', {}, say1('summary', 'how'), el('ol', {}, say1('li', 'how1'), say1('li', 'how2'), say1('li', 'how3'), say1('li', 'how4')));

  ui.past = el('details', {}, el('summary'), el('div'));

  // Tab 2: what is on this page
  ui.q = el('input', {
    type: 'search', autocomplete: 'off',
    oninput: () => { S.query = ui.q.value; S.now = null; S.limit = 60; render(); },
    onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); step(e.shiftKey ? -1 : 1); } },
  });
  ui.prev = el('button', { class: 'btn step', type: 'button', textContent: '↑', onclick: () => step(-1) });
  ui.next = el('button', { class: 'btn step', type: 'button', textContent: '↓', onclick: () => step(1) });
  ui.loadText = el('span');
  ui.fill = el('i');
  ui.bar = el('div', { class: 'bar' }, ui.fill);
  ui.load = el('div', { class: 'load', role: 'status' }, ui.loadText, ui.bar);
  ui.count = el('div', { class: 'count', role: 'status' });
  ui.chips = el('div', { class: 'chips' });
  ui.list = el('div', { class: 'scroll list' });
  ui.tools = el('div', { style: 'display:contents' }, el('div', { class: 'search' }, ui.q, ui.prev, ui.next), ui.load, ui.chips, ui.count);
  ui.page = el('div', { class: 'view', role: 'tabpanel' }, ui.tools, ui.list);

  // Tab 3: who has most for you
  ui.modes = el('div', { class: 'modes', role: 'group' }, ...['you', 'likes'].map((k) => say1('button', `v_${k}`, {
    type: 'button', 'data-m': k, onclick: () => setMode(k),
  })));
  ui.owners = el('div', { class: 'scroll' });
  ui.sellers = el('div', { class: 'view', role: 'tabpanel' }, ui.modes, ui.owners);

  ui.scan = el('div', { class: 'scan' });
  ui.foot = el('div', { class: 'foot' });

  // Settings
  ui.token = el('input', { type: 'password', id: 't', autocomplete: 'off', onkeydown: (e) => { if (e.key === 'Enter') save(); } });
  ui.own = tags('own', /[\n;]+/, 'ownph');
  ui.like = tags('like', /[,\n;]+/, 'likeph');
  ui.save = el('button', { class: 'btn main', type: 'button', onclick: () => save() });
  ui.msg = el('div', { class: 'msg', role: 'status' });
  ui.lang = el('div', { class: 'langs', role: 'group' }, ...Object.entries(LANGS).map(([k, n]) => el('button', {
    type: 'button', lang: k, 'data-l': k, textContent: n, onclick: () => setLang(k),
  })));
  ui.mine = el('details', { class: 'mine' }, say1('summary', 'about'), el('div'));
  ui.who = el('b');
  ui.sums = el('span');
  ui.linked = el('div', { class: 'linked' }, el('div', {}, ui.who, ui.sums),
    say1('button', 'change', { class: 'btn', type: 'button', onclick: () => { S.edit = true; account(); ui.token.focus(); } }));
  ui.login = el('div', {}, el('div', { class: 'addrow' }, ui.token, ui.save),
    el('p', {}, say1('span', 'tok1'), say1('a', 'tok2', { href: 'https://www.discogs.com/settings/developers', target: '_blank', rel: 'noopener noreferrer' }), say1('span', 'tok3')));
  ui.views = el('div', { role: 'radiogroup' }, ...['simple', 'all'].map((k) => el('button', {
    class: 'pick', type: 'button', role: 'radio', 'data-v': k, onclick: () => setView(k),
  }, el('i'), el('span', {}, say1('b', `view_${k}`), say1('span', `view_${k}2`)))));
  ui.set = el('div', { class: 'scroll set' },
    el('section', {}, el('h2', { textContent: 'Discogs' }), ui.linked, ui.login, ui.msg),
    el('section', {}, say1('h2', 'view'), ui.views),
    el('section', {}, el('h2', {}, say1('label', 'own', { htmlFor: 'f_own' })), say1('p', 'own2'), ui.own.box),
    el('section', {}, el('h2', {}, say1('label', 'like', { htmlFor: 'f_like' })), say1('p', 'like2'), ui.like.box),
    ui.mine,
    el('section', { class: 'last' }, say1('h2', 'lang'), ui.lang, say1('p', 'saved')));

  ui.gear = el('button', { class: 'gear', type: 'button', onclick: () => { S.settings = !S.settings; layout(); render(); } });
  ui.title = el('strong');
  ui.redo = el('button', { class: 'redo', type: 'button', onclick: () => refresh() }, icon('redo'));
  ui.power = el('button', { class: 'power', type: 'button', onclick: () => power(S.off) }, icon('power'));
  ui.fold = el('button', { class: 'fold', type: 'button', textContent: '–', onclick: () => setOpen(false) });
  ui.tabs = el('div', { class: 'tabs', role: 'tablist' }, ...['page', 'find', 'sellers'].map((k) => el('button', {
    type: 'button', role: 'tab', 'data-t': k, onclick: () => setTab(k),
  })));
  ui.panel = el('section', { class: 'panel', 'aria-label': 'Sleeves' },
    ui.head = el('div', { class: 'head' }, ui.title, ui.redo, ui.gear, ui.fold, ui.power),
    ui.tabs, ui.find, ui.page, ui.sellers, ui.set, ui.scan, ui.foot);
  ui.wrap = el('div', { class: 'wrap' }, ui.pill, ui.panel);
  root.append(ui.wrap);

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
    ui.ask.placeholder = tr('ask');
    ui.ask.setAttribute('aria-label', tr('ask'));
    ui.q.placeholder = tr('search');
    ui.q.setAttribute('aria-label', tr('search'));
    ui.prev.setAttribute('aria-label', tr('prev'));
    ui.next.setAttribute('aria-label', tr('next'));
    ui.fold.setAttribute('aria-label', tr('fold'));
    ui.redo.setAttribute('aria-label', tr('refresh'));
    ui.redo.title = tr('refresh');
    ui.fold.title = tr('fold');
    ui.title.title = tr('move');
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

  // Off means off: nothing is read, coloured or asked until you turn it on again
  function power(on, keep) {
    S.off = !on;
    if (!keep) GM.setValue('off', S.off);
    if (S.off) {
      for (const it of S.items.values()) Object.assign(it.card.style, { outline: '', outlineOffset: '', opacity: '' });
      S.items.clear();
      S.sent.clear();
    } else S.open = true;
    S.key = null;
    layout();
    scan();
    if (on) { S.open = true; layout(); render(); digest(); }
  }

  function setOpen(v) { S.open = v; if (S.page !== 'item' && S.page !== 'home') GM.setValue('open', v); layout(); render(); }

  function setTab(k) {
    S.tab = k; S.settings = false; S.sure = false;
    GM.setValue('tab', k);
    layout();
    render();
  }

  // "Just search" keeps it to one screen, "Everything" adds the wantlist and the sellers
  const simple = () => S.cfg.view !== 'all';

  function setView(k) {
    S.cfg.view = k;
    GM.setValue('cfg', S.cfg);
    if (simple()) S.tab = 'page';
    S.sent.clear();
    layout();
    render();
    track();
  }

  function setMode(k) {
    S.mode = k; S.sure = false;
    GM.setValue('mode', k);
    ui.owners.scrollTop = 0;
    render();
  }

  // The window can be dragged by its bar. We keep the top right corner, so the power button stays put
  const phone = window.matchMedia('(max-width: 560px)');

  function place() {
    const w = ui.wrap.style;
    if (!S.pos || phone.matches) {
      w.right = w.top = w.bottom = '';
      ui.panel.style.removeProperty('--h');
      return;
    }
    const open = S.open && !S.off;
    const between = (v, max) => Math.round(Math.min(Math.max(0, v), Math.max(0, max)));
    const right = between(S.pos.r, document.documentElement.clientWidth - (open ? 404 : 60));
    const top = between(S.pos.t, window.innerHeight - (open ? 300 : 60));
    w.right = `${right}px`;
    w.top = `${top}px`;
    w.bottom = 'auto';
    // Lower on the screen means a shorter window, so it always fits
    ui.panel.style.setProperty('--h', `min(700px, calc(100vh - ${top + (S.bundle ? 88 : 16)}px))`);
  }

  function drag(e) {
    if (e.button || phone.matches) return;
    const b = e.target.closest('button');
    if (b && b !== ui.pill && !(S.off && b === ui.power)) return;
    const box = ui.wrap.getBoundingClientRect();
    const from = { x: e.clientX, y: e.clientY, r: document.documentElement.clientWidth - box.right, t: box.top };
    let moved = false;
    const move = (ev) => {
      if (!moved && Math.hypot(ev.clientX - from.x, ev.clientY - from.y) < 5) return; // still a click
      moved = true;
      ev.preventDefault();
      S.pos = { r: from.r - (ev.clientX - from.x), t: from.t + (ev.clientY - from.y) };
      place();
    };
    const stop = () => {
      window.removeEventListener('pointermove', move, true);
      window.removeEventListener('pointerup', stop, true);
      window.removeEventListener('pointercancel', stop, true);
      if (!moved) return;
      const now = ui.wrap.getBoundingClientRect();
      S.pos = { r: document.documentElement.clientWidth - now.right, t: now.top };
      GM.setValue('pos', S.pos);
      // Letting go is not a click on the button
      const skip = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
      root.addEventListener('click', skip, true);
      setTimeout(() => root.removeEventListener('click', skip, true), 50);
    };
    window.addEventListener('pointermove', move, true);
    window.addEventListener('pointerup', stop, true);
    window.addEventListener('pointercancel', stop, true);
  }
  ui.head.addEventListener('pointerdown', drag);
  ui.pill.addEventListener('pointerdown', drag);
  ui.head.addEventListener('dblclick', (e) => {
    if (e.target.closest('button')) return;
    S.pos = null;
    GM.setValue('pos', null);
    place();
  });
  window.addEventListener('resize', () => place());

  function layout() {
    ui.wrap.className = S.bundle ? 'wrap up' : 'wrap'; // stay clear of Vinted's own bar on the bundle page
    ui.panel.hidden = !S.open && !S.off;
    ui.panel.className = S.off ? 'panel off' : 'panel';
    ui.pill.hidden = S.open || S.off;
    const label = tr(S.off ? 'turnon' : 'turnoff');
    ui.power.setAttribute('aria-label', label);
    ui.power.title = label;
    place();
    ui.set.hidden = !S.settings;
    for (const k of ['find', 'page', 'sellers']) ui[k].hidden = S.settings || S.tab !== k;
    for (const b of ui.tabs.children) b.setAttribute('aria-selected', String(!S.settings && b.getAttribute('data-t') === S.tab));
    // Settings is a screen of its own, with one way back
    ui.title.textContent = S.settings ? tr('settings') : 'Sleeves';
    ui.gear.replaceChildren(icon(S.settings ? 'back' : 'cog'), tr(S.settings ? 'back' : 'settings'));
    ui.redo.hidden = ui.power.hidden = S.settings;
    ui.tabs.hidden = S.settings || simple();
    for (const b of ui.views.children) b.setAttribute('aria-checked', String((b.getAttribute('data-v') === 'all') === !simple()));
  }

  /* --- drawing ------------------------------------------------------ */

  function formatText(title, look, guess) {
    const here = (location.pathname.match(/^\/catalog\/(3039|3041)\b/) || [])[1]; // you are in Vinted's CD or vinyl category
    const sure = titleFormat(title) || (guess && { 3039: 'cd', 3041: 'vinyl' }[here]);
    const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
    if (sure) return cap(tr(`f_${sure}`));
    return look && look.f ? cap(tr('f_likely', tr(`f_${look.f}`))) : guess ? tr('f_unknown') : '';
  }

  const isTip = (it) => !!it.hit && it.hit.tier !== 'have' && !it.sold;

  // What should the list show right now?
  function hits() {
    const q = norm(S.query).split(' ').filter(Boolean);
    const all = [...S.items.values()];
    const byFilter = (it) => !S.filter || (!it.sold && (S.filter === 'like' ? it.liked : it.hit && it.hit.tier === S.filter));
    if (q.length) return all.filter((it) => byFilter(it) && q.every((w) => it.norm.includes(w)));
    if (S.filter) return all.filter(byFilter);
    const first = (it) => (S.bundle && it.liked && !it.sold ? 0 : 1); // making a bundle? Then your likes come first
    return all.filter((it) => isTip(it) || !first(it))
      .sort((a, b) => first(a) - first(b) || (first(a) ? 0 : a.order - b.order) || RANK[a.hit.tier] - RANK[b.hit.tier] || (b.hit.score || 0) - (a.hit.score || 0) || a.order - b.order);
  }

  function paint() {
    const searching = !!norm(S.query) || !!S.filter;
    const on = new Set(hits().map((h) => h.id));
    for (const it of S.items.values()) {
      const st = it.card.style;
      const c = isTip(it) ? TIERS[it.hit.tier].color : '';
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
    if (S.off) return;
    const n = { want: 0, artist: 0, label: 0, taste: 0, have: 0, like: 0 };
    for (const it of S.items.values()) {
      if (it.sold) continue;
      if (it.hit) n[it.hit.tier]++;
      if (it.liked) n.like++;
    }
    const tips = TIPS.reduce((a, k) => a + n[k], 0);
    const ranked = S.mode === 'likes' ? likeRanking() : ranking();

    ui.pill.replaceChildren('Sleeves', ...(tips ? [el('b', { textContent: String(tips) })] : []));
    const num = { find: 0, page: tips, sellers: ranked.length };
    for (const b of ui.tabs.children) {
      const k = b.getAttribute('data-t');
      b.replaceChildren(tr(`tab_${k}`), ...(num[k] ? [el('b', { textContent: String(num[k]) })] : []));
    }
    if (S.open && !S.settings) {
      if (S.tab === 'find') drawFind(tips);
      if (S.tab === 'page') drawPage(n);
      if (S.tab === 'sellers') drawSellers(ranked);
    }

    account();
    ui.mine.hidden = !S.data || !S.data.styles.length;
    if (!ui.mine.hidden) {
      ui.mine.lastChild.replaceChildren(
        el('b', { textContent: tr('styles') }), S.data.styles.slice(0, 12).map((x) => x[0]).join(', '),
        el('b', { textContent: tr('labels') }), S.data.liked.slice(0, 25).map((l) => `${l.name} (${l.n})`).join(', ') || tr('nothing'));
    }
    if (S.data) ui.foot.replaceChildren(`${tr('linked2', S.data.wants.length, S.data.coll.length)}. `, ext('https://www.discogs.com', 'Data provided by Discogs.'));
    ui.foot.hidden = !S.data && !ui.foot.textContent;
    status();
    paint();
  }

  // Keep the scroll position and keyboard focus when a list is redrawn
  function fill(box, nodes) {
    const top = box.scrollTop;
    const stops = () => [...box.querySelectorAll('a, button, summary')];
    const at = box.contains(root.activeElement) ? stops().indexOf(root.activeElement) : -1;
    box.replaceChildren(...nodes.filter(Boolean));
    box.scrollTop = top;
    if (at >= 0 && stops()[at]) stops()[at].focus({ preventScroll: true });
  }

  function drawFind(tips) {
    const scroller = ui.find.firstChild;
    const top = scroller.scrollTop;
    const ready = S.data || S.ix.own.length;
    ui.askRow.hidden = !ready;
    // Open the explanation the first time, until there are sellers to show
    if (!ui.how.dataset.set) { ui.how.dataset.set = '1'; ui.how.open = !Object.keys(S.sellers).length; }
    if (!ready) {
      fill(ui.findTop, [S.busy
        ? el('div', { class: 'pad hero' }, el('h2', { textContent: tr('loading') }), el('p', { textContent: tr('loading2') }))
        : el('div', { class: 'pad hero' }, el('h2', { textContent: tr('start') }), el('p', { textContent: tr('start2') }),
          el('div', { style: 'margin-top:12px' }, el('button', { class: 'btn main', type: 'button', textContent: tr('start3'), onclick: () => { S.settings = true; layout(); ui.token.focus(); } })))]);
      fill(ui.findList, [ui.how]);
      return;
    }
    const lists = ideas();
    const kinds = Object.keys(lists).filter((k) => lists[k].length);
    if (kinds.length && !lists[S.list].length) S.list = kinds[0];
    const list = lists[S.list];
    const open = list.filter((x) => !isDone(x.q));
    const now = open[0];
    const link = (x, cls, ...kids) => el('a', { class: cls, href: searchUrl(x.q), onclick: () => leave(x.q) }, ...kids);

    const head = [];
    if (S.page === 'catalog') {
      const text = new URLSearchParams(location.search).get('search_text') || '';
      head.push(el('div', { class: 'pad found' },
        el('div', {}, el('b', { textContent: text || tr('thispage') }), el('span', { textContent: tr('found', S.items.size, tips) })),
        tips ? el('button', { class: 'btn go', type: 'button', textContent: tr('show'), onclick: () => setTab('page') }) : null,
        nextPage() ? el('a', { class: 'btn', href: nextPage(), textContent: tr('nextpage') }) : null));
    }
    if (now) {
      head.push(el('div', { class: 'pad hero' },
        el('p', { class: 'next', textContent: tr('upnext', tr(`l_${S.list}`)) }),
        link(now, 'btn main', tr('searchfor', now.q)),
        el('div', { class: 'steps' }, el('i', { style: `width:${(list.length - open.length) / list.length * 100}%` })),
        el('div', { class: 'under' }, el('span', { textContent: tr('progress', list.length - open.length, list.length) }),
          el('button', { class: 'btn quiet', type: 'button', textContent: tr('skip'), onclick: () => { markDone(now.q); render(); } }))));
    } else if (list.length) {
      head.push(el('div', { class: 'pad hero' }, el('h2', { textContent: tr('finished') }), el('p', { textContent: tr('finished2') }),
        el('div', { class: 'btns', style: 'margin-top:12px' },
          el('button', { class: 'btn main', type: 'button', textContent: tr('tosellers'), onclick: () => setTab('sellers') }),
          el('button', { class: 'btn', type: 'button', textContent: tr('allback'), onclick: () => putBack(list) }))));
    } else {
      head.push(el('div', { class: 'pad hero' }, el('h2', { textContent: tr('nowants') }), el('p', { textContent: tr('nowants2') })));
    }
    fill(ui.findTop, head);

    // One list at a time. While you type, all lists are searched together
    const typed = norm(S.ask);
    const body = [];
    let rows;
    if (typed) {
      const seen = new Set();
      rows = Object.values(lists).flat().filter((x) => norm(x.q).includes(typed) && !seen.has(norm(x.q)) && seen.add(norm(x.q)));
    } else {
      body.push(el('div', { class: 'btns kinds' }, ...kinds.map((k) => el('button', {
        class: 'chip', type: 'button', 'aria-pressed': String(S.list === k),
        onclick: () => { S.list = k; S.many = 12; GM.setValue('list', k); render(); },
      }, `${tr(`l_${k}`)} ${lists[k].length}`))), el('p', { class: 'hint', textContent: tr(`h_${S.list}`) }));
      rows = open;
    }
    if (rows.length) {
      body.push(el('ul', { class: 'queue' }, ...rows.slice(0, S.many).map((x) => el('li', {}, link(x, '', icon('find'), el('b', { textContent: x.q }),
        el('span', { textContent: isDone(x.q) ? tr('backin', daysLeft(x.q)) : x.why }))))));
    }
    if (typed && !rows.length) body.push(el('p', { class: 'hint', textContent: tr('nomatch') }));
    if (rows.length > S.many) body.push(el('div', { class: 'tail' }, el('button', { class: 'btn', type: 'button', textContent: tr('more', Math.min(30, rows.length - S.many)), onclick: () => { S.many += 30; render(); } })));
    // What you already did has its own place: when it returns, and a way to get it back now
    const past = typed ? [] : list.filter((x) => isDone(x.q)).sort((x, y) => S.done[norm(y.q)] - S.done[norm(x.q)]);
    if (past.length) {
      ui.past.firstChild.textContent = tr('donelist', past.length);
      ui.past.lastChild.replaceChildren(el('p', { class: 'hint', textContent: tr('donehint') }),
        el('ul', { class: 'queue past' }, ...past.slice(0, 100).map((x) => el('li', {}, link(x, '', el('b', { textContent: x.q }), el('span', { textContent: tr('backin', daysLeft(x.q)) })),
          el('button', { class: 'btn', type: 'button', 'aria-label': `${tr('putback')}: ${x.q}`, textContent: tr('putback'), onclick: () => putBack([x]) })))),
        past.length > 1 ? el('div', { class: 'tail' }, el('button', { class: 'btn', type: 'button', textContent: tr('allback'), onclick: () => putBack(past) })) : '');
      body.push(ui.past);
    }
    if (!typed) body.push(ui.how);
    fill(ui.findList, body);
    scroller.scrollTop = top;
  }

  function drawPage(n) {
    const total = S.items.size;
    const found = hits();
    const searching = !!norm(S.query);
    const here = S.page === 'member' || S.page === 'catalog' || S.page === 'likes' || S.page === 'item';
    ui.tools.style.display = here ? 'contents' : 'none';
    if (!here) { fill(ui.list, [el('div', { class: 'empty', textContent: tr('nopage') })]); return; }

    ui.count.textContent = searching || S.filter ? tr('count_hits', found.length, total) : '';
    ui.count.hidden = !ui.count.textContent;
    // We can only search what is loaded: show how far you have scrolled
    const member = S.page === 'member';
    const full = !member || (S.total > 0 && total >= S.total);
    ui.load.className = full ? 'load full' : 'load';
    if (S.page === 'likes') ui.load.className = 'load';
    if (S.bundle) ui.load.className = 'load full';
    ui.loadText.textContent = S.bundle ? tr('bundle_tip') : S.page === 'likes' ? tr('likes_scroll', total) : !member ? tr('results', total) : full ? tr('all', total) : S.total ? tr('scroll', total, S.total) : tr('scroll0', total);
    ui.bar.hidden = full || !S.total;
    ui.fill.style.width = `${S.total ? Math.min(100, total / S.total * 100) : 0}%`;
    ui.prev.hidden = ui.next.hidden = !(searching || S.filter) || !found.length; // only useful when you are looking for something

    const tiers = S.data || S.ix.own.length ? Object.keys(TIERS) : []; // always all of them: this is the legend too
    if (n.like || S.filter === 'like') tiers.push('like');
    ui.chips.hidden = !tiers.length;
    ui.chips.replaceChildren(...tiers.map((k) => el('button', {
      class: 'chip', type: 'button', 'aria-pressed': String(S.filter === k), disabled: !n[k] && S.filter !== k,
      onclick: () => { S.filter = S.filter === k ? null : k; S.now = null; S.limit = 60; render(); },
    }, k === 'like' ? heart() : bead(k), k === 'like' ? tr('likes_n', n.like) : `${tr(`t_${k}`)} ${n[k]}`)));

    const mates = new Map();
    if (!member) for (const it of S.items.values()) if (it.seller && isTip(it)) mates.set(it.seller, (mates.get(it.seller) || 0) + 1);
    const rows = found.slice(0, S.limit).map((it) => {
      const dc = discogsLink(it);
      const more = mates.get(it.seller) || 0;
      return el('div', { class: `row${it.id === S.now ? ' now' : ''}` },
        el('button', { class: 'top', type: 'button', onclick: () => jump(it) }, bead(it.hit && it.hit.tier),
          el('span', { class: 't', textContent: it.title }), it.liked ? el('i', { class: 'heart', role: 'img', 'aria-label': tr('liked'), textContent: '♥' }) : null, it.price ? el('span', { class: 'pr', textContent: it.price }) : null),
        it.music || it.hit ? el('div', { class: 'w' }, el('span', { class: 'fmt', textContent: formatText(it.title, it.look, true) })) : null,
        it.look && !it.look.half ? el('div', { class: 'w', textContent: [it.look.l[0], it.look.y, it.look.s.slice(0, 4).join(', ')].filter(Boolean).join(' | ') }) : null,
        it.hit ? el('div', { class: 'w y', textContent: it.hit.why }) : null,
        el('div', { class: 'btns' },
          S.bundle ? el('button', { class: 'btn go', type: 'button', textContent: tr('youhere'), onclick: () => jump(it) })
            : el('a', { class: 'btn go', href: it.href, target: '_blank', rel: 'noopener', 'aria-label': tr('a_open', it.title), textContent: 'Vinted' }),
          dc ? el('a', { class: 'btn', href: dc.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': tr(dc.exact ? 'a_view' : 'a_find', it.title), textContent: dc.exact ? 'Discogs' : tr('find_dc') }) : null,
          !member && it.seller ? el('a', { class: 'btn', href: sellerUrl(it.seller), target: '_blank', rel: 'noopener', textContent: more > 1 ? tr('b_seller2', more) : tr('b_seller') }) : null));
    });
    if (found.length > S.limit) {
      rows.push(el('div', { class: 'tail' }, el('button', { class: 'btn', type: 'button', textContent: tr('more', found.length - S.limit), onclick: () => { S.limit += 200; render(); } })));
    }
    if (!rows.length) {
      rows.push(el('div', { class: 'empty', textContent: searching || S.filter ? tr('none_found') : S.data || S.ix.own.length ? tr('none_tips') : tr('hello') }));
      if (!S.data && !S.busy && !searching) rows.push(el('div', { style: 'padding:0 16px' }, el('button', { class: 'btn main', type: 'button', textContent: tr('start3'), onclick: () => { S.settings = true; layout(); ui.token.focus(); } })));
    }
    if (!member && nextPage()) rows.push(el('div', { class: 'tail' }, el('a', { class: 'btn', href: nextPage(), textContent: tr('nextpage') })));
    fill(ui.list, rows);
  }

  function drawSellers(ranked) {
    for (const b of ui.modes.children) b.setAttribute('aria-pressed', String(b.getAttribute('data-m') === S.mode));
    const out = [];
    const likes = S.mode === 'likes';
    const url = `${location.origin}${LIKES_PATH}`;
    const go = (cls, key) => el('a', { class: cls, href: url, textContent: tr(key) });

    if (likes && S.page === 'likes') out.push(el('div', { class: 'load', role: 'status', textContent: tr('likes_scroll', S.items.size) }));
    if (!ranked.length && likes) {
      if (S.page !== 'likes') out.push(el('div', { class: 'pad hero' }, el('h2', { textContent: tr('likes_0') }), el('p', { textContent: tr('likes_02') }), el('div', { style: 'margin-top:12px' }, go('btn main', 'likes_go'))));
    } else if (!ranked.length) {
      out.push(el('div', { class: 'pad hero' }, el('h2', { textContent: tr('nosellers') }), el('p', { textContent: tr('nosellers2') }),
        el('div', { style: 'margin-top:12px' }, el('button', { class: 'btn main', type: 'button', textContent: tr('tofind'), onclick: () => setTab('find') }))));
    } else if (likes && S.page !== 'likes') {
      out.push(el('div', { class: 'sum' }, el('span', { textContent: tr('likes_sum', ranked.reduce((n, r) => n + r.mine.length, 0), ranked.length) }), go('btn', 'likes_again')));
    }
    if (likes) {
      const lost = Object.values(S.likes).filter((x) => !x[2]).length;
      if (lost) out.push(el('p', { class: 'pad', textContent: tr('likes_un', lost) }));
    }

    const line = (x) => el('li', {}, el('a', { href: `${location.origin}/items/${x.id}`, target: '_blank', rel: 'noopener' },
      x.mine ? heart() : bead(x.tier), el('span', { textContent: x.title }), !x.mine && S.likes[x.id] ? heart() : null, el('em', { textContent: [formatText(x.title, S.look.m[queryFor(x.title)]), x.price].filter(Boolean).join(', ') })));
    for (const r of ranked.slice(0, 60)) {
      const tips = recordsOf(r.s).filter((x) => !likes || !S.likes[x.id]);
      const all = likes ? r.mine : tips;
      const wide = S.wide.has(r.id);
      const short = likes ? 5 : 3;
      const extra = likes ? tips.slice(0, wide ? tips.length : 2) : [];
      const left = Math.max(0, all.length - short) + (likes ? Math.max(0, tips.length - 2) : 0);
      const sum = sumPrices(all.map((x) => x.price));
      const here = S.page === 'member' && r.id === memberId();
      const count = {};
      // Vinted's own bundle page, where you pick the records yourself
      const many = all.length + (likes ? tips.length : 0) > 1 && !(here && S.bundle);
      tips.forEach((x) => { count[x.tier] = (count[x.tier] || 0) + 1; });
      out.push(el('div', { class: 'seller' },
        el('div', { class: 'name' }, el('b', { textContent: S.names[r.id] || r.s.n || tr('noname', r.id) }), el('span', { textContent: tr(likes ? 'likes_n' : 'foryou', all.length) })),
        likes ? null : el('div', { class: 'beads' }, ...TIPS.filter((k) => count[k]).map((k) => el('span', {}, bead(k), `${tr(`t_${k}`)} ${count[k]}`))),
        el('p', { class: 'note', textContent: [sum && all.length > 1 ? tr('together', sum) : '', S.deals[r.id] ? tr('deal', S.deals[r.id]) : '', r.s.full ? tr('seen', day(r.s.full)) : r.s.v ? tr('partly') : tr('unseen')].filter(Boolean).join(' ') }),
        el('ul', {}, ...all.slice(0, wide ? all.length : short).map(line)),
        extra.length ? el('h3', { textContent: tr('also') }) : null,
        extra.length ? el('ul', {}, ...extra.map(line)) : null,
        left || wide ? el('button', { class: 'more', type: 'button', textContent: wide ? tr('less') : tr('allof', all.length + (likes ? tips.length : 0)), onclick: () => { if (!S.wide.delete(r.id)) S.wide.add(r.id); render(); } }) : null,
        el('div', { class: 'btns' },
          many ? el('a', { class: 'btn go', href: `${sellerUrl(r.id)}/bundles/new`, textContent: tr('bundle') }) : null,
          here ? el('button', { class: many ? 'btn' : 'btn go', type: 'button', textContent: tr('youhere'), onclick: () => { setTab('page'); S.filter = likes ? 'like' : null; render(); } })
            : el('a', { class: many ? 'btn' : 'btn go', href: sellerUrl(r.id), textContent: tr('tothe') }),
          el('button', { class: 'btn quiet end', type: 'button', textContent: S.hide[r.id] ? tr('unhide') : tr('hide'), onclick: () => { if (S.hide[r.id]) delete S.hide[r.id]; else S.hide[r.id] = 1; GM.setValue('hide', S.hide); render(); } }))));
    }
    const hidden = Object.keys(S.hide).filter((id) => (likes ? Object.values(S.likes).some((x) => x[2] === id) : S.sellers[id])).length;
    if (ranked.length || hidden) {
      out.push(el('div', { class: 'tail' },
        hidden ? el('button', { class: 'btn', type: 'button', textContent: S.all ? tr('hidehidden') : tr('showhidden', hidden), onclick: () => { S.all = !S.all; render(); } }) : null,
        el('button', { class: 'btn quiet', type: 'button', textContent: tr(S.sure ? 'clear2' : 'clear'), onclick: () => {
          if (!S.sure) { S.sure = true; render(); return; }
          S.sure = false; S.wide.clear(); trackNow();
          if (likes) commitLikes((db) => { for (const k of Object.keys(db)) delete db[k]; });
          else commit((db) => { for (const k of Object.keys(db)) delete db[k]; });
        } })));
    }
    fill(ui.owners, out);
  }

  const day = (ts) => new Date(ts).toLocaleDateString(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long' });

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

  /* ------------------------------------------------------------------ *
   * 6. Your search queue
   * ------------------------------------------------------------------ */

  const WEEK = 7 * 24 * 60 * 60 * 1000;
  const MUSIC_PATH = '/catalog/3036-music'; // Vinted's category for records and CDs
  const searchUrl = (q) => `${location.origin}${MUSIC_PATH}?search_text=${encodeURIComponent(q)}`;
  const sellerUrl = (id) => `${location.origin}/member/${id}`;
  const isDone = (q) => Date.now() - (S.done[norm(q)] || 0) < WEEK;

  function markDone(q) {
    S.done[norm(q)] = Date.now();
    for (const k of Object.keys(S.done)) if (Date.now() - S.done[k] > WEEK) delete S.done[k];
    GM.setValue('done', S.done);
  }

  // You go to a search: remember it, and come back to this tab
  function leave(q) {
    markDone(q);
    GM.setValue('tab', 'find');
  }

  function askVinted() {
    const q = ui.ask.value.trim();
    if (!q) { ui.ask.focus(); return; }
    leave(q);
    location.href = searchUrl(q);
  }

  const daysLeft = (q) => Math.max(1, Math.ceil((S.done[norm(q)] + WEEK - Date.now()) / (24 * 60 * 60 * 1000)));

  function putBack(list) {
    for (const x of list) delete S.done[norm(x.q)];
    GM.setValue('done', S.done);
    render();
  }

  // Everything worth searching for, from what Discogs already told us. Made once per change
  let made = { key: null, lists: null };
  function ideas() {
    const key = [S.data && S.data.at, S.cfg.own, S.cfg.like, lang].join('|');
    if (made.key === key) return made.lists;
    const d = S.data || { wants: [], coll: [], labels: [], liked: [], styles: [] };
    const count = (records) => {
      const n = new Map();
      for (const x of records) for (const a of x.a) if (!isVarious(a)) { const k = cleanArtist(a); n.set(k, (n.get(k) || 0) + 1); }
      return [...n].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    };
    const once = (list, not = new Set()) => {
      const seen = new Set(not);
      return list.filter((x) => norm(x.q) && !seen.has(norm(x.q)) && seen.add(norm(x.q)));
    };
    const want = once([...ui.own.read().map((x) => ({ q: x.replace(/\s+[-–—]\s+/g, ' '), why: tr('keyword') })),
      ...count(d.wants).map(([q, n]) => ({ q, why: tr('onlist', n) }))]);
    const wanted = new Set(want.map((x) => norm(x.q)));
    const have = once(count(d.coll).map(([q, n]) => ({ q, why: tr('incoll', n) })), wanted);
    const known = new Set([...wanted, ...have.map((x) => norm(x.q))]);

    // Artists on your labels: those on several of them first, then one from each label in turn
    const on = new Map();
    d.labels.forEach((l, li) => [...new Set(l.artists.map(cleanArtist))].forEach((a, ai) => {
      if (isVarious(a) || norm(a).length < 3 || known.has(norm(a))) return;
      const x = on.get(norm(a)) || { q: a, labels: [], at: ai * 100 + li };
      x.labels.push(cleanArtist(l.name));
      on.set(norm(a), x);
    }));
    const found = [...on.values()].sort((a, b) => b.labels.length - a.labels.length || a.at - b.at).slice(0, 300)
      .map((x) => ({ q: x.q, why: tr('onl', x.labels.slice(0, 2).join(', ')) }));

    const label = once(d.liked.filter((l) => !/^(not on label|self[- ]released|white label|unknown)/i.test(l.name)).slice(0, 60)
      .map((l) => ({ q: cleanArtist(l.name), why: l.haveN ? tr('incoll', l.haveN) : tr('onlist', l.wantN) })));
    const style = once([...ui.like.read(), ...d.styles.slice(0, 30).map((x) => x[0])].map((x) => ({ q: x.replace(/^drum n bass$/i, 'Drum and Bass'), why: '' })));
    made = { key, lists: { want, new: found, have, label, style } };
    return made.lists;
  }

  function nextPage() {
    const a = document.querySelector('a[data-testid="catalog-pagination--next-page"]');
    const href = a && a.getAttribute('href');
    if (!href || a.getAttribute('aria-disabled') === 'true') return '';
    const page = (x) => Number(x.searchParams.get('page') || 1);
    const here = new URL(location.href);
    const next = page(new URL(href, location.origin));
    if (next <= page(here)) return '';
    // Vinted's own link forgets that you were searching in music, so we only take the page number
    here.searchParams.set('page', next);
    return here.href;
  }

  /* ------------------------------------------------------------------ *
   * 7. Remembering which sellers have records for you
   * ------------------------------------------------------------------ */

  const WEIGHT = { want: 5, artist: 3, label: 2, taste: 1 };
  const KEEP = 14 * 24 * 60 * 60 * 1000; // forget listings after two weeks
  let chain = Promise.resolve();

  // Several tabs can be open: always start from what is stored, then apply our change
  function commit(change) {
    chain = chain.then(async () => {
      const db = (await GM.getValue('sellers', null)) || {};
      change(db);
      const now = Date.now();
      for (const [id, s] of Object.entries(db)) {
        for (const [k, x] of Object.entries(s.it)) if (now - x[4] > KEEP) delete s.it[k];
        if (!Object.keys(s.it).length) delete db[id];
      }
      const ids = Object.keys(db);
      if (ids.length > 250) ids.sort((a, b) => points(db[a]) - points(db[b])).slice(0, ids.length - 250).forEach((id) => delete db[id]);
      S.sellers = db;
      await GM.setValue('sellers', db);
      render();
    }).catch(() => {});
    return chain;
  }

  // A heart on a record that also suits you counts extra
  const points = (s) => Object.entries(s.it).reduce((a, [id, x]) => a + (WEIGHT[x[1]] || 0) + (x[2] || 0) + (S.likes[id] ? 3 : 0), 0);

  function ranking() {
    return Object.entries(S.sellers).filter(([id, s]) => (S.all || !S.hide[id]) && Object.keys(s.it).length)
      .map(([id, s]) => ({ id, s, pts: points(s) })).sort((a, b) => b.pts - a.pts);
  }

  const recordsOf = (s) => Object.entries(s.it).map(([id, x]) => ({ id, title: x[0], tier: x[1], score: x[2] || 0, price: x[3] }))
    .sort((a, b) => WEIGHT[b.tier] + b.score - WEIGHT[a.tier] - a.score);

  /* Your likes: every heart on Vinted says itself whether you turned it on */

  const LIKES_PATH = '/member/items/favourite_list';
  const KEEP_LIKES = 60 * 24 * 60 * 60 * 1000;

  // id -> [title, price, seller, last seen]
  function commitLikes(change) {
    chain = chain.then(async () => {
      const db = (await GM.getValue('likes', null)) || {};
      change(db);
      for (const [id, x] of Object.entries(db)) if (Date.now() - x[3] > KEEP_LIKES) delete db[id];
      S.likes = db;
      await GM.setValue('likes', db);
      render();
    }).catch(() => {});
    return chain;
  }

  function trackLikes() {
    if (simple()) return;
    const now = Date.now();
    const ups = [];
    const drops = [];
    for (const it of S.items.values()) {
      const old = S.likes[it.id];
      if (it.liked && !it.sold) {
        const rec = [it.title.slice(0, 140), it.price, it.seller || (old && old[2]) || '', now];
        if (!old || old[0] !== rec[0] || old[1] !== rec[1] || old[2] !== rec[2] || now - old[3] > 24 * 60 * 60 * 1000) ups.push([it.id, rec]);
      } else if (old && (it.sold || it.liked === false)) drops.push(it.id);
    }
    // A closet that is fully loaded: likes that are no longer in it have been sold
    const me = S.page === 'member' ? memberId() : '';
    if (me && S.total > 0 && S.items.size >= S.total) {
      for (const [id, x] of Object.entries(S.likes)) if (x[2] === me && !S.items.has(id)) drops.push(id);
    }
    if (!ups.length && !drops.length) return;
    commitLikes((db) => {
      for (const [id, rec] of ups) db[id] = rec;
      for (const id of drops) delete db[id];
    });
  }

  function likeRanking() {
    const by = new Map();
    for (const [id, x] of Object.entries(S.likes)) {
      if (!x[2] || (!S.all && S.hide[x[2]])) continue;
      if (!by.has(x[2])) by.set(x[2], []);
      by.get(x[2]).push({ id, title: x[0], price: x[1], mine: true });
    }
    return [...by].map(([id, mine]) => ({ id, mine, s: S.sellers[id] || { n: '', it: {} } }))
      .sort((a, b) => b.mine.length - a.mine.length || points(b.s) - points(a.s));
  }

  // Names are only shown on a seller's own page, so remember them
  function learnName(id, name) {
    if (!id || !name || S.names[id] === name) return;
    S.names[id] = name;
    const ids = Object.keys(S.names);
    if (ids.length > 600) delete S.names[ids[0]];
    GM.setValue('names', S.names);
  }

  // "Get up to 10% off" on the seller's page
  function learnDeal(id) {
    let box = document.querySelector('[data-testid="buy-bundle-banner"]') || document.querySelector('[data-testid="buy-bundle-banner-shop-button"]');
    for (let i = 0; box && i < 6 && !/\d\s?%/.test(box.textContent); i++) box = box.parentElement;
    const m = box && box.textContent.length < 400 && box.textContent.match(/(\d{1,2})\s?%/);
    const pct = m ? Number(m[1]) : 0;
    if (!id || !pct || S.deals[id] === pct) return;
    S.deals[id] = pct;
    GM.setValue('deals', S.deals);
    S.drawn = false;
  }

  // "€ 23,00" and "8.00 €" both become a number
  function toNumber(p) {
    const m = String(p || '').match(/\d[\d.,\s]*/);
    if (!m) return null;
    const t = m[0].replace(/\s/g, '').replace(/[.,]$/, '');
    const cents = t.match(/[.,](\d{1,2})$/);
    const whole = (cents ? t.slice(0, -cents[0].length) : t).replace(/[.,]/g, '');
    return Number(whole) + (cents ? Number(cents[1].padEnd(2, '0')) / 100 : 0);
  }

  function sumPrices(list) {
    const v = list.map(toNumber).filter((x) => x != null);
    if (!v.length) return '';
    const s = list.join(' ');
    const currency = s.includes('£') ? 'GBP' : s.includes('zł') ? 'PLN' : 'EUR';
    return new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { style: 'currency', currency }).format(v.reduce((a, b) => a + b, 0));
  }

  let trackTimer;
  function track() { clearTimeout(trackTimer); trackTimer = setTimeout(trackNow, 900); }

  function trackNow() {
    clearTimeout(trackTimer);
    if (S.off || simple()) return; // nothing to remember when you only search
    trackLikes();
    if (!S.data && S.cfg.token) return; // Discogs is still loading, so we can't tell yet
    const now = Date.now();
    const ups = [];
    const drops = [];
    for (const it of S.items.values()) {
      if (!it.seller) continue;
      const rec = isTip(it) ? [it.title.slice(0, 140), it.hit.tier, Math.round((it.hit.score || 0) * 100) / 100, it.price, now] : null;
      if (!rec && !it.hit && !it.sold && it.q && it.look === undefined) continue; // still to be checked
      const sig = rec ? rec.slice(0, 4).join('|') : '';
      if (S.sent.get(it.id) === sig) continue;
      if (rec) ups.push([it.seller, it.id, rec]);
      else if (S.sent.has(it.id) || (S.sellers[it.seller] && S.sellers[it.seller].it[it.id])) drops.push([it.seller, it.id]);
      S.sent.set(it.id, sig);
    }
    const me = S.page === 'member' ? memberId() : '';
    const full = me && S.total > 0 && S.items.size >= S.total;
    const name = me ? memberName() : '';
    learnName(me, name);
    const known = me && S.sellers[me];
    const news = known && ((name && known.n !== name) || (full && now - (known.full || 0) > 60000));
    if (!ups.length && !drops.length && !news) return;
    const here = new Set(S.items.keys());
    const total = S.total;
    commit((db) => {
      for (const [sid, id, rec] of ups) {
        const s = db[sid] || (db[sid] = { n: '', it: {} });
        s.it[id] = rec;
        const ids = Object.keys(s.it);
        if (ids.length > 80) delete s.it[ids.sort((a, b) => s.it[a][4] - s.it[b][4])[0]];
      }
      for (const [sid, id] of drops) if (db[sid]) delete db[sid].it[id];
      if (me && db[me]) {
        db[me].n = name || db[me].n;
        db[me].v = now;
        // The whole closet is loaded: what is no longer there has been sold
        if (full) { db[me].full = now; db[me].tot = total; for (const id of Object.keys(db[me].it)) if (!here.has(id)) delete db[me].it[id]; }
      }
    });
  }

  // Your Discogs or keywords changed: look at the stored listings again
  function reassess() {
    if (!S.data && S.cfg.token) return;
    commit((db) => {
      const now = Date.now();
      for (const s of Object.values(db)) {
        for (const [id, x] of Object.entries(s.it)) {
          const j = judge(x[0], S.ix);
          if (j && j.by) continue; // needs Discogs to confirm it
          if (j && j.tier === 'have') delete s.it[id];
          else if (j && WEIGHT[j.tier] >= (WEIGHT[x[1]] || 0)) s.it[id] = [x[0], j.tier, x[2], x[3], x[4] || now];
          else if (!j && (x[1] === 'want' || x[1] === 'artist')) delete s.it[id];
        }
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * 8. Checking titles on Discogs in the background
   * ------------------------------------------------------------------ */

  function verdict(it) {
    let j = judge(it.title, S.ix);
    const k = judgeLookup(it.look, S.taste);
    it.maybe = false;
    if (j && j.by) {
      // Same name is not enough: "Goldie" can also be a word in the title, or somebody else
      const same = it.q ? sameArtist(j.by, it.look, S.taste) : j.by.sure || j.by.first;
      it.maybe = same === undefined;
      if (!same) j = null;
    }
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
    if (it.hit && it.hit.id) return { href: `https://www.discogs.com/release/${it.hit.id}`, exact: true };
    if (it.look && it.look.u && !it.look.half) return { href: `https://www.discogs.com${it.look.u}`, exact: true };
    if (!it.q) return null;
    return { href: `https://www.discogs.com/search/?type=release&q=${encodeURIComponent(it.q)}`, exact: false };
  }

  function rejudge(changed) {
    S.ix = buildIndex(S.data, S.cfg.own);
    S.taste = buildTaste(S.data, S.cfg.like);
    for (const it of S.items.values()) it.hit = verdict(it);
    if (changed) reassess();
    render();
    track();
    digest();
  }

  // New discoveries first, matches you can already see come after
  const turn = (it) => (it.maybe ? -1 : !it.hit || it.hit.tier === 'label' ? 0 : 1);

  // Which titles are left to check on Discogs? The ones that surely are records go first
  function todo() {
    if (!S.data || !S.data.styles.length) return [];
    const open = [];
    let music = 0;
    for (const it of S.items.values()) {
      if (it.music) music++;
      // Matches without an exact record too, so they get a direct Discogs link
      if (it.q && it.look === undefined && !it.sold && (!(it.hit && it.hit.id) || (isTip(it) && !titleFormat(it.title)))) open.push(it);
    }
    const shop = inMusic() || music >= S.items.size * 0.3; // is this page mostly music?
    return open.filter((it) => it.music || it.hit || it.maybe || shop)
      .sort((a, b) => turn(a) - turn(b) || (b.music > 0) - (a.music > 0) || a.order - b.order);
  }

  // Titles from search pages you already left: they are checked when this page is done
  const waiting = () => (!simple() && S.data && S.data.styles.length ? Object.entries(S.back).filter(([id]) => !S.items.has(id)) : []);

  let backTimer = 0;
  const gone = new Set();
  function saveBack(id) {
    if (simple()) return;
    if (id) { gone.add(id); delete S.back[id]; }
    if (backTimer) return;
    backTimer = setTimeout(() => {
      backTimer = 0;
      const now = Date.now();
      const add = {};
      if (S.page === 'catalog') for (const it of todo()) if (it.seller && !it.hit) add[it.id] = [it.title, it.price, it.seller, now];
      chain = chain.then(async () => {
        const db = { ...((await GM.getValue('back', null)) || {}), ...add };
        for (const k of gone) if (!add[k]) delete db[k];
        gone.clear();
        S.back = Object.fromEntries(Object.entries(db).filter(([, x]) => now - x[3] < 2 * 24 * 60 * 60 * 1000)
          .sort((x, y) => y[1][3] - x[1][3]).slice(0, 400));
        await GM.setValue('back', S.back);
        status();
        digest();
      }).catch(() => {});
    }, 1200);
  }

  function status() {
    const left = new Set(todo().map((it) => it.q)).size + waiting().length;
    ui.scan.hidden = !left || S.settings;
    if (!left) return;
    const min = Math.ceil(left * 1.6 / 60);
    const text = S.pause ? tr('paused', left) : tr('busy', left, min);
    if (!ui.scan.firstChild) {
      ui.scan.append(el('span'), el('button', { class: 'btn quiet', type: 'button', onclick: () => { S.pause = !S.pause; status(); digest(); } }));
    }
    ui.scan.firstChild.textContent = text;
    ui.scan.lastChild.textContent = tr(S.pause ? 'resume' : 'pause');
  }

  async function digest() {
    if (S.running || S.off) return;
    S.running = true;
    let since = 0;
    let fails = 0;
    try {
      while (!S.off && !S.pause && !S.busy && S.data) {
        if (document.hidden) { await sleep(2000); continue; }
        let it = todo()[0];
        let old = null;
        if (!it) {
          old = waiting()[0];
          if (!old) break;
          it = makeItem({ id: old[0], title: old[1][0], price: old[1][1] });
          it.seller = old[1][2];
          if (!it.q) { saveBack(old[0]); continue; }
        }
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
          if (++since % 15 === 0) GM.setValue('look3', S.look);
        }
        if (old) {
          it.look = S.look.m[it.q];
          it.hit = verdict(it);
          saveBack(it.id);
          if (isTip(it)) {
            const rec = [it.title.slice(0, 140), it.hit.tier, Math.round((it.hit.score || 0) * 100) / 100, it.price, old[1][3]];
            await commit((db) => { (db[it.seller] || (db[it.seller] = { n: '', it: {} })).it[it.id] = rec; });
          } else status();
          continue;
        }
        for (const x of S.items.values()) {
          if (x.q !== it.q || x.look !== undefined) continue;
          x.look = S.look.m[it.q];
          x.hit = verdict(x);
        }
        if (S.back[it.id]) saveBack(it.id);
        track();
        if (it.hit) render(); else status();
      }
    } finally {
      S.running = false;
      if (since) GM.setValue('look3', S.look);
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
    render();
    try {
      const d = await fetchDiscogs(S.cfg.token, say);
      S.data = d;
      await GM.setValue('data4', d);
      S.busy = false;
      S.pause = false;
      S.edit = false;
      rejudge(true);
      say(d.wants.length + d.coll.length ? '' : tr('empty', d.user));
    } catch (e) {
      say(e.message, true);
    } finally {
      S.busy = false;
      ui.save.disabled = false;
      render();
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
   * 9. Following the page
   * ------------------------------------------------------------------ */

  const memberId = () => (location.pathname.match(/^\/member\/(\d+)/) || [])[1] || '';
  const inMusic = () => /^\/catalog\/30(36|37|38|39|40|41)\b/.test(location.pathname) || /[?&]catalog(\[\]|%5B%5D)=30(36|37|38|39|40|41)\b/.test(location.search);

  const onBundle = () => /^\/member\/\d+[^/]*\/bundles/.test(location.pathname);

  // Only on the profile itself: other pages of a seller have a different heading
  function memberName() {
    const profile = /^\/member\/\d+[^/]*\/?$/.test(location.pathname);
    const n = document.querySelector('[data-testid="profile-username"]') || (profile && document.querySelector('h1'));
    return n ? n.textContent.trim().slice(0, 60) : '';
  }

  function pageKind() {
    if (memberId()) return 'member';
    if (location.pathname.startsWith(LIKES_PATH)) return 'likes';
    if (/^\/catalog(\/|$)/.test(location.pathname)) return 'catalog';
    if (/^\/items\/\d+/.test(location.pathname)) return 'item';
    return location.pathname === '/' ? 'home' : '';
  }

  // Search pages don't show the seller, but the page itself knows: read it there, without asking Vinted anything
  function readSellers() {
    const map = new Map();
    const take = (x) => {
      if (!x || typeof x !== 'object') return;
      const d = x.data || {};
      for (const p of [x, x.productItem, x.item, d, d.productItem, d.item]) {
        const u = p && p.id && p.user;
        if (!u || !u.id || map.has(String(p.id))) continue;
        map.set(String(p.id), String(u.id));
        learnName(String(u.id), u.login || u.username || '');
      }
    };
    const climb = (node, id) => {
      let f = null;
      for (let e = node, up = 0; e && !f && up < 6; e = e.parentElement, up++) {
        const n = e.wrappedJSObject || e; // Firefox keeps the page's own data apart
        const key = Object.keys(n).find((k) => k.startsWith('__reactFiber'));
        f = key && n[key];
      }
      for (let i = 0; f && i < 60 && !map.has(id); i++, f = f.return) {
        const props = f.memoizedProps;
        if (!props || typeof props !== 'object') continue;
        for (const v of Object.values(props)) {
          if (Array.isArray(v)) v.forEach(take); else take(v);
        }
      }
    };
    try {
      let misses = 0;
      for (const link of document.querySelectorAll('a[href*="/items/"]')) {
        if (link.closest('header')) continue;
        const id = (link.getAttribute('href').match(/\/items\/(\d+)/) || [])[1];
        if (!id || map.has(id)) continue;
        climb(link, id);
        if (!map.has(id) && ++misses > 5) break;
      }
    } catch (e) { /* not reachable here, the page source is next */ }
    if (map.size) return map;
    for (const s of document.scripts) {
      const t = s.textContent;
      if (!t.includes('productItem')) continue;
      for (const m of t.matchAll(/productItem\\?":\s*\{\\?"id\\?":\s*\\?"?(\d+)[\s\S]{0,6000}?\\?"user\\?":\s*\{\\?"id\\?":\s*\\?"?(\d+)/g)) map.set(m[1], m[2]);
    }
    return map;
  }

  // The page of one record: the seller, and the record itself
  function readItem() {
    const id = location.pathname.match(/\d+/)[0];
    const user = [...document.querySelectorAll('a[href*="/member/"]')].find((a) => /\/member\/\d+/.test(a.getAttribute('href')) && !a.closest('header, nav, footer'));
    const seller = user ? user.getAttribute('href').match(/\/member\/(\d+)/)[1] : '';
    const title = document.title.replace(/\s*\|\s*Vinted.*$/, '').trim(); // the heading can be a translation
    const price = ((document.querySelector('[data-testid="item-price"]') || {}).textContent || '').trim();
    const photo = document.querySelector('[data-testid="item-photo-1"]');
    const on = document.querySelector('[data-testid="favourite-button"][aria-pressed]');
    return { id, seller, title, price, photo, liked: on ? on.getAttribute('aria-pressed') === 'true' : undefined };
  }

  // Read everything again, for the refresh button and after going back
  async function refresh() {
    ui.redo.classList.add('spin');
    setTimeout(() => ui.redo.classList.remove('spin'), 600);
    for (const k of ['sellers', 'likes', 'names', 'deals', 'done', 'hide']) S[k] = (await GM.getValue(k, null)) || {};
    const { tab, mode, open } = S;
    S.key = null;
    scan();
    Object.assign(S, { tab, mode, open });
    S.pause = false;
    layout();
    render();
    digest();
  }

  // Which hearts are on? "aria-pressed" is there for screen readers, and works for us too
  function readHearts() {
    const map = new Map();
    if (document.querySelector('[data-testid="header--login-button"]')) return map; // signed out: every heart is off
    for (const b of document.querySelectorAll('[data-testid$="--favourite"][aria-pressed]')) {
      const m = b.getAttribute('data-testid').match(/(\d+)--favourite$/);
      if (m) map.set(m[1], b.getAttribute('aria-pressed') === 'true');
    }
    return map;
  }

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

  function makeItem(c) {
    const it = { ...c, norm: norm(c.title), order: 0, music: 0, q: '' };
    const tk = tokens(c.title);
    // Many sellers just write "Artist - Title", without mentioning cd or vinyl
    it.music = tk.some((t) => MUSIC.has(t)) ? 2 : parseTitle(c.title).dash || cleanTitle(c.title) !== c.title.trim() ? 1 : 0;
    it.q = !it.music && tk.some((t) => CLOTHES.has(t)) ? '' : queryFor(c.title);
    it.look = it.q in S.look.m ? S.look.m[it.q] : undefined;
    it.hit = verdict(it);
    return it;
  }

  function scan() {
    const kind = pageKind();
    if (S.off) {
      if (!kind) host.remove(); else if (!host.isConnected) document.body.append(host);
      return;
    }
    const url = new URL(location.href);
    for (const k of ['search_id', 'time']) url.searchParams.delete(k); // Vinted adds these later, it is still the same search
    const key = kind === 'member' ? `m${memberId()}${onBundle() ? 'b' : ''}` : kind === 'catalog' || kind === 'item' ? url.pathname + url.search : kind;
    if (key !== S.key) {
      const was = S.page;
      if (was === 'catalog' || was === 'likes') trackNow(); // keep what we found before the cards change
      S.key = key; S.page = kind; S.items.clear(); S.sent.clear(); S.total = 0; S.now = null; S.filter = null; S.query = ''; ui.q.value = ''; S.limit = 60;
      // A seller's page opens on the list, a search page keeps your place in the queue
      const tab = simple() ? 'page' : kind === 'likes' ? 'sellers' : kind === 'member' ? 'page' : kind === 'catalog' && S.tab === 'sellers' ? 'find' : kind === 'item' ? 'page' : kind === 'home' && S.tab === 'page' ? 'find' : S.tab;
      if (kind === 'likes') S.mode = 'likes';
      S.bundle = onBundle();
      if (kind === 'item' || (kind === 'home' && simple())) S.open = false; // keep the buy button free
      if (tab !== S.tab || was !== kind || S.bundle) { S.tab = tab; layout(); }
      const asked = kind === 'catalog' && new URLSearchParams(location.search).get('search_text');
      if (asked) markDone(asked);
      if (kind) fresh();
      S.drawn = false;
    }
    if (!kind) { host.remove(); return; }
    if (!host.isConnected) document.body.append(host);
    if (kind === 'home') { if (!S.drawn) { S.drawn = true; render(); } return; }

    const total = kind === 'member' ? readTotal() : 0;
    let changed = total !== S.total;
    S.total = total;
    const me = memberId();
    let owners = null;
    const list = kind === 'catalog' || kind === 'likes' || kind === 'item';
    const main = kind === 'item' ? readItem() : null;
    learnDeal(me || (main && main.seller));
    if (main) learnName(main.seller, memberName());
    const hearts = readHearts();
    if (list) {
      // The next page replaces the cards: forget the ones that are gone
      for (const [id, it] of S.items) if (!it.card.isConnected) { S.items.delete(id); changed = true; }
    }
    const liked = (id) => (hearts.has(id) ? hearts.get(id) : kind === 'likes' || undefined);
    const found = [...document.querySelectorAll('a[href*="/items/"]')].filter((a) => !a.closest('header')).map((a) => readCard(a));
    if (S.bundle) for (const box of document.querySelectorAll('[data-testid="grid-item"]')) if (!box.querySelector('a[href*="/items/"]')) found.push(readCard(null, box));
    if (main && main.title && main.photo) {
      hearts.set(main.id, main.liked);
      found.unshift({ id: main.id, href: location.href, title: main.title, price: main.price, card: main.photo, sold: false });
    }
    const owner = (c) => me || (main && (c.id === main.id || c.card.closest('[data-testid^="other_user_items"]') || c.card.querySelector('[data-testid^="other_user_items"]')) ? main.seller : '')
      || (owners = owners || readSellers()).get(c.id) || '';
    const once = new Set();
    for (const c of found) {
      if (!c || once.has(c.id)) continue;
      once.add(c.id);
      const old = S.items.get(c.id);
      if (old && old.title === c.title) {
        if (old.card !== c.card) { old.card = c.card; changed = true; }
        if (old.sold !== c.sold) { old.sold = c.sold; changed = true; }
        if (old.liked !== liked(c.id)) { old.liked = liked(c.id); changed = true; }
        if (!old.seller && list && owner(c)) { old.seller = owner(c); changed = true; }
        continue;
      }
      const it = makeItem(c);
      it.order = old ? old.order : S.items.size;
      it.seller = owner(c);
      it.liked = liked(c.id);
      S.items.set(c.id, it);
      changed = true;
    }
    if (changed || !S.drawn) { S.drawn = true; render(); track(); if (kind === 'catalog') saveBack(); digest(); } else paint();
  }

  // Once: artists that older versions recognised by name alone go back in line, to be confirmed by Discogs
  async function recheck() {
    if (!S.data) return;
    const now = Date.now();
    await commit((db) => {
      for (const [sid, s] of Object.entries(db)) {
        for (const [id, x] of Object.entries(s.it)) {
          if (x[1] !== 'artist' && x[1] !== 'label') continue;
          S.back[id] = [x[0], x[3], sid, now];
          delete s.it[id];
        }
      }
    });
    await GM.setValue('back', S.back);
    await GM.setValue('checked', true);
  }

  async function start() {
    const cfg = (await GM.getValue('cfg', {})) || {};
    S.cfg = { token: cfg.token || '', own: cfg.own || '', like: cfg.like || '', lang: cfg.lang || '', view: cfg.view || (cfg.token ? 'all' : 'simple') };
    // Your own choice first, then Vinted's language, then your browser's
    const guess = [S.cfg.lang, document.documentElement.lang, navigator.language].map((x) => String(x || '').slice(0, 2).toLowerCase());
    lang = guess.find((x) => LANGS[x]) || 'en';
    S.data = (await GM.getValue('data4', null)) || null;
    S.look = (await GM.getValue('look3', null)) || S.look;
    S.sellers = (await GM.getValue('sellers', null)) || {};
    S.likes = (await GM.getValue('likes', null)) || {};
    S.names = (await GM.getValue('names', null)) || {};
    S.deals = (await GM.getValue('deals', null)) || {};
    S.mode = (await GM.getValue('mode', null)) || 'you';
    S.list = { want: 1, new: 1, have: 1, label: 1, style: 1 }[await GM.getValue('list', null)] ? await GM.getValue('list', null) : 'want';
    S.off = !!(await GM.getValue('off', false));
    S.pos = (await GM.getValue('pos', null)) || null;
    S.hide = (await GM.getValue('hide', null)) || {};
    S.done = (await GM.getValue('done', null)) || {};
    S.back = (await GM.getValue('back', null)) || {};
    S.tab = (await GM.getValue('tab', null)) || 'page';
    const small = window.matchMedia('(max-width: 560px)').matches;
    S.open = (await GM.getValue('open', !small)) !== false;
    if (S.data && Date.now() - S.data.at > MAX_AGE) S.data = null;
    if (Date.now() - S.look.at > MAX_AGE) S.look = { at: Date.now(), m: {} };
    ui.token.value = S.cfg.token;
    S.ix = buildIndex(S.data, S.cfg.own);
    S.taste = buildTaste(S.data, S.cfg.like);
    relabel();
    if (Object.keys(S.sellers).length && !(await GM.getValue('checked', false))) await recheck();
    scan();
    render();
    digest();
    let t;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 200); })
      .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] });
    let path = location.href;
    setInterval(() => { if (location.href !== path) { path = location.href; scan(); } }, 700);
    setInterval(() => { if (S.page && !S.off && !document.hidden) fresh(); }, 10 * 60 * 1000);
    // The back button can bring a page back from memory, then we read it again
    window.addEventListener('pageshow', (e) => { if (e.persisted && !S.off) refresh(); });
    // Coming back from another tab: show what was found there
    document.addEventListener('visibilitychange', async () => {
      if (document.hidden) return;
      const off = !!(await GM.getValue('off', false));
      if (off !== S.off) power(!off, true); // switched in another tab
      S.sellers = (await GM.getValue('sellers', null)) || S.sellers;
      S.likes = (await GM.getValue('likes', null)) || S.likes;
      S.names = { ...((await GM.getValue('names', null)) || {}), ...S.names };
      S.done = (await GM.getValue('done', null)) || S.done;
      S.hide = (await GM.getValue('hide', null)) || S.hide;
      render();
    });
  }

  start();
})();
