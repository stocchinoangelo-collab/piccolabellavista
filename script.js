/* One language controller and one enquiry handler. No data is stored. */
(() => {
  'use strict';
  const dictionaries = window.PBV_TRANSLATIONS;

  // Final copy pass: keep Angelo and Viviana as the human signature of the site,
  // without repeating their names in every operational sentence.
  const copyOverrides = {
    it: {
      service1Text: 'Prima del soggiorno ricevi indicazioni chiare per raggiungere la casa e organizzare l’arrivo.',
      service3Text: 'Per una domanda o un consiglio, siamo il tuo riferimento prima e durante il soggiorno.',
      beachesText: 'Dal Poetto alle baie della costa verso Villasimius: un assaggio del territorio. Nel Concierge trovi i nostri consigli per organizzare la giornata.',
      contactsTitle: 'Parla direttamente con noi.',
      conciergeText: 'Abbiamo raccolto e verificato consigli per aiutarti a vivere Cagliari. Il Concierge digitale incluso nel soggiorno organizza spiagge, ristoranti, luoghi da vedere, mobilità e informazioni pratiche.',
      conciergeHuman: 'La tecnologia organizza le informazioni. Noi restiamo il riferimento dell’ospite.',
      cityMore: 'Nel Concierge trovi la nostra selezione completa, riservata agli ospiti.',
      nearText: 'Abbiamo raccolto le cose essenziali che possono servire durante il soggiorno. Apri la ricerca sulla mappa per controllare sedi, orari e percorsi aggiornati.',
      step1: 'Verifichiamo le date e inviamo una proposta.',
      faqA4: 'Check-in dalle 15:00 alle 17:00, di persona. Per arrivi dopo le 17:00 avvisaci prima e ci organizziamo. Check-out entro le 11:00.',
      faqA6: 'La richiesta non conferma il soggiorno. Riceverai disponibilità, prezzo, acconto, condizioni di cancellazione ed eventuale imposta di soggiorno nella proposta da accettare.',
      teaserIntro: 'I consigli per il soggiorno sono nel Concierge riservato agli ospiti. Ricevi le informazioni di accesso prima dell’arrivo.',
      privacyForm: 'Il modulo prepara sul dispositivo nome, date, numero di ospiti ed eventuali note. Questo sito statico non registra la richiesta in un archivio prenotazioni. Quando prosegui, il testo viene incluso nel collegamento WhatsApp; l’invio avviene quando premi invio nell’app. Puoi contattarci anche via email a piccolabellavista1@gmail.com.',
      privacyExternal: 'WhatsApp, Google Maps e Booking.com si aprono solo quando scegli i relativi collegamenti. Questi servizi gestiscono i dati secondo le proprie informative. Per informazioni sui dati della tua richiesta, scrivici.'
    },
    en: {
      service1Text: 'Before your stay, you receive clear directions and practical arrival information.',
      service3Text: 'For questions or local advice, we are here before and during your stay.',
      beachesText: 'From Poetto to the bays along the coast towards Villasimius: a taste of the area. The Concierge includes our advice to help plan your day.',
      contactsTitle: 'Talk to us directly.',
      conciergeText: 'We have collected and checked practical recommendations to help you enjoy Cagliari. The digital Concierge included with your stay organises beaches, restaurants, places to visit, transport and useful information.',
      conciergeHuman: 'Technology organises the information. We remain your human point of contact.',
      cityMore: 'The Concierge contains our full selection, reserved for guests.',
      nearText: 'We have gathered the essentials you may need during your stay. Open the map search to check current locations, opening times and routes.',
      step1: 'We check the dates and send you a proposal.',
      faqA4: 'Check-in from 3:00 pm to 5:00 pm, in person. If you arrive after 5:00 pm, let us know in advance and we will arrange it. Check-out by 11:00 am.',
      faqA6: 'The request does not confirm the stay. You will receive availability, price, deposit, cancellation terms and any tourist tax in the proposal to accept.',
      teaserIntro: 'Stay recommendations are in the private guest Concierge. You receive access information before arrival.',
      privacyForm: 'The form prepares your name, dates, number of guests and optional notes on your device. This static site does not store the request in a booking database. When you continue, the text is included in the WhatsApp link; it is sent only when you press send in the app. You can also contact us at piccolabellavista1@gmail.com.',
      privacyExternal: 'WhatsApp, Google Maps and Booking.com open only when you choose their links. Those services process data under their own privacy policies. For questions about your request data, contact us.'
    },
    de: {
      service1Text: 'Vor dem Aufenthalt erhältst du klare Wegbeschreibungen und praktische Informationen zur Anreise.',
      service3Text: 'Bei Fragen oder für lokale Tipps sind wir vor und während des Aufenthalts für dich da.',
      beachesText: 'Vom Poetto bis zu den Buchten an der Küste Richtung Villasimius: ein erster Eindruck der Umgebung. Im Concierge findest du unsere Tipps für die Tagesplanung.',
      contactsTitle: 'Sprich direkt mit uns.',
      conciergeText: 'Wir haben praktische Empfehlungen gesammelt und geprüft, damit du Cagliari besser erleben kannst. Der digitale Concierge für Gäste ordnet Strände, Restaurants, Sehenswürdigkeiten, Mobilität und nützliche Informationen.',
      conciergeHuman: 'Die Technik ordnet die Informationen. Wir bleiben deine persönlichen Ansprechpartner.',
      cityMore: 'Im Concierge findest du unsere vollständige Auswahl, exklusiv für Gäste.',
      nearText: 'Wir haben die wichtigsten Dinge für deinen Aufenthalt zusammengestellt. Öffne die Kartensuche, um aktuelle Standorte, Öffnungszeiten und Wege zu prüfen.',
      step1: 'Wir prüfen die Reisedaten und senden dir ein Angebot.',
      faqA4: 'Check-in von 15:00 bis 17:00 Uhr, persönlich. Bei Ankunft nach 17:00 Uhr gib uns bitte vorher Bescheid, wir richten uns danach. Check-out bis 11:00 Uhr.',
      faqA6: 'Die Anfrage bestätigt den Aufenthalt noch nicht. Verfügbarkeit, Preis, Anzahlung, Stornobedingungen und gegebenenfalls die Kurtaxe erhältst du im Angebot zur Annahme.',
      teaserIntro: 'Die Empfehlungen für den Aufenthalt findest du im privaten Concierge für Gäste. Die Zugangsinformationen erhältst du vor der Anreise.',
      privacyForm: 'Das Formular bereitet Name, Reisedaten, Gästezahl und optionale Hinweise auf deinem Gerät vor. Diese statische Website speichert die Anfrage nicht in einer Buchungsdatenbank. Wenn du fortfährst, wird der Text in den WhatsApp-Link eingefügt; gesendet wird er erst, wenn du ihn in der App abschickst. Du kannst uns auch per E-Mail an piccolabellavista1@gmail.com kontaktieren.',
      privacyExternal: 'WhatsApp, Google Maps und Booking.com öffnen sich nur, wenn du die entsprechenden Links auswählst. Diese Dienste verarbeiten Daten nach ihren eigenen Datenschutzbestimmungen. Bei Fragen zu den Daten deiner Anfrage kannst du uns schreiben.'
    }
  };
  Object.entries(copyOverrides).forEach(([lang, values]) => Object.assign(dictionaries[lang], values));

  const conciergeAccessLabels = {
    it: 'Area ospiti · Accedi al Concierge',
    en: 'Guest area · Open the Concierge',
    de: 'Gästebereich · Concierge öffnen'
  };
  const conciergeContainer = document.querySelector('#concierge > div');
  let conciergeAccess = null;
  if (conciergeContainer) {
    const wrap = document.createElement('p');
    wrap.className = 'concierge-access';
    conciergeAccess = document.createElement('a');
    conciergeAccess.className = 'button primary';
    conciergeAccess.href = 'https://piccolabellavista-guida-ospiti.pages.dev/';
    conciergeAccess.target = '_blank';
    conciergeAccess.rel = 'noreferrer';
    conciergeAccess.dataset.umamiEvent = 'concierge';
    wrap.append(conciergeAccess);
    conciergeContainer.append(wrap);
  }

  const form = document.querySelector('#bookingForm');
  const message = document.querySelector('#bookingMessage');
  let language = 'it';
  const copy = {
    it: {emailReady:'Bozza pronta. Invia la richiesta dalla tua app di posta.', nights:['notte', 'notti'], invalid:'Controlla nome, date e numero di ospiti (1 o 2). La partenza deve seguire l’arrivo e l’arrivo non può essere nel passato.',ready:'Richiesta preparata. Premi invio su WhatsApp per inviarla.',title:'Richiesta di disponibilità — Piccolabellavista',name:'Nome',arrival:'Arrivo',departure:'Partenza',guests:'Ospiti',notes:'Note'},
    en: {emailReady:'Draft ready. Send it from your email app.', nights:['night', 'nights'], invalid:'Check your name, dates and guest count (1 or 2). Departure must follow arrival and arrival cannot be in the past.',ready:'Request prepared. Press send in WhatsApp to send it.',title:'Availability request — Piccolabellavista',name:'Name',arrival:'Arrival',departure:'Departure',guests:'Guests',notes:'Notes'},
    de: {emailReady:'Entwurf bereit. Sende die Anfrage in deiner E-Mail-App.', nights:['Nacht', 'Nächte'], invalid:'Bitte Name, Reisedaten und Gästezahl (1 oder 2) prüfen. Die Abreise muss nach der Anreise liegen und die Anreise darf nicht in der Vergangenheit liegen.',ready:'Anfrage vorbereitet. Sende sie in WhatsApp ab.',title:'Verfügbarkeitsanfrage — Piccolabellavista',name:'Name',arrival:'Anreise',departure:'Abreise',guests:'Gäste',notes:'Anmerkungen'}
  };
  function applyLanguage(lang) {
    language = Object.hasOwn(dictionaries, lang) ? lang : 'it';
    document.documentElement.lang = language;
    const dictionary = dictionaries[language];
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = dictionary[el.dataset.i18n]; });
    for (const attribute of ['placeholder', 'alt', 'aria-label']) {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach(el => {
        el.setAttribute(attribute, dictionary[el.getAttribute(`data-i18n-${attribute}`)]);
      });
    }
    if (conciergeAccess) conciergeAccess.textContent = conciergeAccessLabels[language];
    document.querySelectorAll('[data-lang]').forEach(button => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const hospitalLink = document.querySelector('[data-i18n="navHospitals"]');
    if (hospitalLink) hospitalLink.href = 'soggiorni-ospedali' + (language === 'it' ? '' : '-' + language) + '.html';
    if (message) message.textContent = '';
    try { localStorage.setItem('pbv-lingua', language); } catch { /* Storage is optional. */ }
  }
  // The home page has one address per language, so search engines can read each one.
  const homePages = { it: './', en: 'index-en.html', de: 'index-de.html' };
  const isHome = document.body.hasAttribute('data-home');
  const pageLanguage = document.documentElement.lang;
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => {
    const chosen = button.dataset.lang;
    if (isHome && Object.hasOwn(homePages, chosen)) {
      if (chosen === language) return;
      try { localStorage.setItem('pbv-lingua', chosen); } catch { /* Storage is optional. */ }
      window.location.assign(homePages[chosen] + window.location.hash);
      return;
    }
    applyLanguage(chosen);
  }));
  let saved;
  try { saved = localStorage.getItem('pbv-lingua'); } catch { /* Storage is optional. */ }
  applyLanguage(isHome ? pageLanguage : (saved || 'it'));
  if (!form) return;
  // Calendar dates use the guest's local day; UTC conversion can shift it.
  // Keep the generic shortcut clear of the main actions and the filled-in form.
  const shortcut = document.querySelector('.pbv-whatsapp-fisso');
  if (shortcut && 'IntersectionObserver' in window) {
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      shortcut.hidden = visible.size > 0;
    });
    document.querySelectorAll('.hero-actions, #prenota, .contact-grid').forEach(el => observer.observe(el));
  }

  function calendarDate(date) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  }
  function validDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T12:00:00`);
    return !Number.isNaN(date.getTime()) && calendarDate(date) === value;
  }
  // Direct nightly prices per studio, January to December. Checkout is exclusive.
  const rates2027 = [65, 65, 65, 75, 75, 90, 100, 110, 90, 75, 65, 65];
  const labels = {
    it: {
      total: 'Totale alloggio', pending: 'Prezzo su richiesta',
      note: 'Pulizie incluse. Imposta di soggiorno esclusa. La disponibilità è da confermare.',
      outside: 'Il calcolo copre solo le notti del 2027. Scrivici per il prezzo dell’intero soggiorno.',
      request: 'Potete confermare disponibilità e prezzo complessivo, indicando anche l’eventuale imposta di soggiorno?'
    },
    en: {
      total: 'Accommodation', pending: 'Price on request',
      note: 'Cleaning included. Tourist tax excluded. Availability is subject to confirmation.',
      outside: 'Only nights in 2027 are priced here. Contact us for the full cost of your stay.',
      request: 'Could you confirm availability and the total price, including any tourist tax?'
    },
    de: {
      total: 'Unterkunft gesamt', pending: 'Preis auf Anfrage',
      note: 'Reinigung inklusive. Kurtaxe nicht enthalten. Die Verfügbarkeit muss noch bestätigt werden.',
      outside: 'Die Berechnung gilt nur für Nächte im Jahr 2027. Frag uns nach dem Gesamtpreis für deinen Aufenthalt.',
      request: 'Könnt ihr mir die Verfügbarkeit und den Gesamtpreis einschließlich eventueller Kurtaxe bestätigen?'
    }
  };
  function calculateStay(arrival, departure) {
    if (arrival < '2027-01-01' || departure > '2028-01-01') return null;
    const rows = [];
    let total = 0;
    for (let day = Date.parse(arrival); day < Date.parse(departure); day += 86400000) {
      const month = new Date(day).getUTCMonth();
      const rate = rates2027[month];
      if (!rows.length || rows[rows.length - 1].month !== month) {
        rows.push({month, rate, count: 0});
      }
      rows[rows.length - 1].count++;
      total += rate;
    }
    return {rows, total};
  }
  const money = new Intl.NumberFormat(language === 'en' ? 'en-IE' : language, {
    style: 'currency', currency: 'EUR', minimumFractionDigits: 0
  });
  const quote = form.querySelector('.quote');
  function updateLimits() {
    form.elements.arrival.min = calendarDate(new Date());
    const arrival = form.elements.arrival.value;
    const next = validDate(arrival) ? new Date(`${arrival}T12:00:00`) : new Date();
    next.setDate(next.getDate() + 1);
    form.elements.departure.min = calendarDate(next);
    const departure = form.elements.departure.value;
    const nights = (Date.parse(departure) - Date.parse(arrival)) / 86400000;
    const valid = validDate(arrival) && validDate(departure) && nights > 0
      && arrival >= form.elements.arrival.min && form.elements.guests.validity.valid;
    const summary = form.querySelector('.stay-length');
    if (!summary) return;
    const duration = nights + ' ' + copy[language].nights[nights === 1 ? 0 : 1];
    summary.textContent = valid ? duration : '';
    if (!quote) return;
    quote.hidden = !valid;
    const total = quote.querySelector('.quote-total');
    const note = quote.querySelector('.quote-note');
    const breakdown = quote.querySelector('.quote-lines');
    breakdown.replaceChildren();
    total.textContent = note.textContent = '';
    if (!valid) return;
    const dayLabel = new Intl.DateTimeFormat(language, {day:'numeric', month:'short', timeZone:'UTC'});
    summary.textContent = duration + ' · ' + dayLabel.format(Date.parse(arrival)) + ' – ' + dayLabel.format(Date.parse(departure));
    const result = calculateStay(arrival, departure);
    const words = labels[language];
    if (!result) {
      total.textContent = words.pending;
      note.textContent = words.outside;
      return;
    }
    const monthName = new Intl.DateTimeFormat(language, {month:'long', timeZone:'UTC'});
    for (const {month, rate, count} of result.rows) {
      const line = document.createElement('div');
      const monthLabel = monthName.format(Date.UTC(2027, month, 1));
      const amount = document.createElement('span');
      amount.textContent = money.format(count * rate);
      line.append(monthLabel + ' · ' + count + ' × ' + money.format(rate) + ' ', amount);
      breakdown.append(line);
    }
    total.textContent = words.total + ' ' + money.format(result.total);
    note.textContent = words.note;
  }
  form.addEventListener('change', updateLimits);
  form.addEventListener('input', () => {
    message.textContent = '';
    updateLimits();
  });
  // One request per submit: ignore repeated clicks while WhatsApp is opening.
  let sending = false;
  window.addEventListener('pageshow', () => { sending = false; updateLimits(); });
  updateLimits();
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (sending) return;
    updateLimits();
    const values = Object.fromEntries(new FormData(form));
    const text = copy[language];
    const guests = Number(values.guests);
    const valid = values.fullName.trim() && validDate(values.arrival) && validDate(values.departure)
      && values.arrival >= calendarDate(new Date()) && values.departure > values.arrival
      && Number.isInteger(guests) && guests >= 1 && guests <= 2;
    if (!valid || !form.checkValidity()) {
      message.textContent = text.invalid;
      message.className = 'form-message error';
      form.reportValidity();
      return;
    }
    const lines = [text.title, `${text.name}: ${values.fullName.trim()}`, `${text.arrival}: ${values.arrival}`, `${text.departure}: ${values.departure}`, `${text.guests}: ${guests}`];
    if (quote && !quote.hidden) {
      lines.push(quote.querySelector('.stay-length').textContent + ' · ' + quote.querySelector('.quote-total').textContent);
      lines.push(quote.querySelector('.quote-note').textContent);
      lines.push(labels[language].request);
    }
    if (values.notes.trim()) lines.push(`${text.notes}: ${values.notes.trim()}`);
    const email = event.submitter?.value === 'email';
    message.textContent = email ? text.emailReady : text.ready;
    message.className = 'form-message success';
    // Same-tab navigation works without relying on a popup being allowed.
    const target = email
      ? `mailto:piccolabellavista1@gmail.com?subject=${encodeURIComponent(text.title)}&body=${encodeURIComponent(lines.join('\r\n'))}`
      : `https://wa.me/393931104422?text=${encodeURIComponent(lines.join('\n'))}`;
    sending = true;
    const go = () => {
      // External apps can leave the tab open. Allow retries or another channel.
      setTimeout(() => { sending = false; }, 1200);
      window.location.assign(target);
    };
    // Count the request in the visit statistics, then open WhatsApp even if counting fails or is slow.
    let counted = null;
    try {
      if (window.umami && typeof window.umami.track === 'function') counted = Promise.resolve(window.umami.track(email ? 'bozza-email' : 'bozza-whatsapp'));
    } catch (error) {
      counted = null; // Statistics must never stop the request.
    }
    if (counted) {
      Promise.race([counted, new Promise(resolve => setTimeout(resolve, 600))]).then(go, go);
    } else {
      go();
    }
  });
  form.querySelectorAll('[type="submit"]').forEach(button => { button.disabled = false; });
})();
