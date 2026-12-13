let clean;
function render(lang,next){
 if(clean) clean.abort();
 clean=new AbortController();
 const signal=clean.signal;
 const old=document.getElementById('bookingForm');
 const stay=old ? Object.fromEntries(['arrival','departure','guests','fullName','notes'].map(k=>[k,old.elements[k].value])) : null;
 const anchor=old && old.getBoundingClientRect().top<innerHeight && old.getBoundingClientRect().bottom>70?'prenota':location.hash.slice(1);
 const tipsOpen=document.querySelector('.tips-fold')?.open;

if(next){
 document.documentElement.lang=lang;
 document.body.replaceChildren(...next.body.childNodes);
 document.title=next.title;
 for(const tag of document.head.querySelectorAll('meta[name=description],meta[property],meta[name^=twitter],link[rel=canonical],script[type="application/ld+json"]')){
  const attr=['name','property','rel','type'].find(k=>tag.hasAttribute(k));
  const other=next.head.querySelector(tag.localName+'['+attr+'="'+tag.getAttribute(attr)+'"]');
  if(other) tag.replaceWith(other);
 }
}
 if(stay)for(const [k,v] of Object.entries(stay))document.getElementById('bookingForm').elements[k].value=v;
 const tips=document.querySelector('.tips-fold');
 function reveal(id){
  const dest=document.getElementById(id);
  if(!dest)return;
  if(tips.contains(dest))tips.open=true;
  dest.scrollIntoView();
 }
 if(tipsOpen)tips.open=true;
 document.querySelectorAll('.phone-body a').forEach(a=>a.addEventListener('click',()=>reveal(a.hash.slice(1))));
 if(anchor)requestAnimationFrame(()=>reveal(anchor));
 if(old && !anchor)window.scrollTo(0,0);
 if(window.IntersectionObserver && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const animate=new IntersectionObserver(items=>items.forEach(item=>{
   if(item.isIntersecting){item.target.classList.add('arrived');animate.unobserve(item.target)}
  }));
  document.querySelectorAll('.weave,.photo-card,#servizi article,.outing').forEach(el=>animate.observe(el));
  signal.addEventListener('abort',()=>animate.disconnect());
 }
 /* One language controller and one enquiry handler. No data is stored. */
(() => {
  'use strict';
  const form = document.querySelector('#bookingForm');
  document.querySelector('.concierge-access a').href='https://piccolabellavista-guida-ospiti.pages.dev/';
  const guestInput=form.elements.guests;
  const adjusters=form.querySelectorAll('[data-count]');
  function refreshCount(){
    adjusters.forEach(btn=>btn.disabled=guestInput.value=== (btn.dataset.count==='1'?'2':'1'));
  }
  adjusters.forEach(btn=>btn.onclick=()=>{
    guestInput.value=Math.min(2,Math.max(1,Number(guestInput.value)+Number(btn.dataset.count)));
    guestInput.dispatchEvent(new Event('input',{bubbles:true}));
  });
  guestInput.addEventListener('input',refreshCount);
  refreshCount();
  const message = document.querySelector('#bookingMessage');
  const language=lang;
  const copy = {
    it: {emailReady:'Bozza pronta. Invia la richiesta dalla tua app di posta.', nights:['notte', 'notti'], invalid:'Controlla nome, date e numero di ospiti (1 o 2). La partenza deve seguire l’arrivo e l’arrivo non può essere nel passato.',ready:'Richiesta preparata. Premi invio su WhatsApp per inviarla.',title:'Richiesta di disponibilità — Piccolabellavista',name:'Nome',arrival:'Arrivo',departure:'Partenza',guests:'Ospiti',notes:'Note'},
    en: {emailReady:'Draft ready. Send it from your email app.', nights:['night', 'nights'], invalid:'Check your name, dates and guest count (1 or 2). Departure must follow arrival and arrival cannot be in the past.',ready:'Request prepared. Press send in WhatsApp to send it.',title:'Availability request — Piccolabellavista',name:'Name',arrival:'Arrival',departure:'Departure',guests:'Guests',notes:'Notes'},
    de: {emailReady:'Entwurf bereit. Sende die Anfrage in deiner E-Mail-App.', nights:['Nacht', 'Nächte'], invalid:'Bitte Name, Reisedaten und Gästezahl (1 oder 2) prüfen. Die Abreise muss nach der Anreise liegen und die Anreise darf nicht in der Vergangenheit liegen.',ready:'Anfrage vorbereitet. Sende sie in WhatsApp ab.',title:'Verfügbarkeitsanfrage — Piccolabellavista',name:'Name',arrival:'Anreise',departure:'Abreise',guests:'Gäste',notes:'Anmerkungen'}
  };
  let pending=0;
  document.querySelectorAll('a[data-lang]').forEach(a=>a.addEventListener('click',async e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
    e.preventDefault();
    const id=++pending;
    if(a.dataset.lang===lang)return;
    const url=new URL(a.href);
    url.hash=location.hash;
    try{
      const response=await fetch(url,{signal});
      if(!response.ok)throw Error();
      const page=new DOMParser().parseFromString(await response.text(),'text/html');
      if(id!==pending || signal.aborted)return;
      if(!page.querySelector('.photo-book') || page.documentElement.lang!==a.dataset.lang)throw Error();
      history.replaceState(null,'',url);
      render(a.dataset.lang,page);
    }catch(error){if(!signal.aborted && id===pending)location.assign(url)}
  }));
  try {localStorage.setItem('pbv-lingua',lang)}catch{}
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
    signal.addEventListener("abort",()=>observer.disconnect());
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
    const wrong=arrival && departure && departure<=arrival;
    form.querySelector('.date-warning').textContent=wrong?{it:'Scegli una partenza successiva all’arrivo.',en:'Choose a departure date after arrival.',de:'Bitte wähle eine Abreise nach der Ankunft.'}[language]:'';
    form.elements.departure.setAttribute('aria-invalid',wrong?'true':'false');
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
  window.addEventListener('pageshow', () => { sending = false; updateLimits(); },{signal});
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


(() => {
  const menu = document.querySelector('.toggle');
  const nav = document.querySelector('#sections');
  const setOpen = open => {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  menu.hidden = false;
  menu.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setOpen(false);
  },{signal});
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.site-header')) setOpen(false);
  },{signal});
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      menu.focus();
    }
  },{signal});

  const dialog = document.querySelector('#foto dialog');
  if (!dialog?.showModal) return;
  dialog.querySelector('.estimate').onclick = () => dialog.close();
  const links = [...document.querySelectorAll('.photo-card a')];
  const photo = document.createElement('img');
  let current = 0;
  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    if(!photo.isConnected)dialog.querySelector('.close').after(photo);
    photo.alt = link.querySelector('img').alt;
    photo.src = link.href;
    dialog.querySelector('span').textContent =
      (current + 1) + ' / ' + links.length + '  ·  ' + link.nextElementSibling.textContent;
  }
  photo.onerror = () => {
    const fallback = links[current].querySelector('img').currentSrc;
    if (fallback && photo.src !== fallback) photo.src = fallback;
  };
  function open(event, index) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    dialog.showModal();
  }
  links.forEach((link, index) => link.addEventListener('click', event => open(event, index)));
  document.querySelector('.view-photos').addEventListener('click', event => open(event, 0));
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.querySelector('.prev').onclick = () => show(current - 1);
  dialog.querySelector('.next').onclick = () => show(current + 1);
  dialog.onkeydown = event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  };
  dialog.onclick = event => {
    if (event.target === dialog) dialog.close();
  };
  let start;
  photo.addEventListener('touchstart', event => { start = event.touches.length === 1 ? event.touches[0].clientX : null; });
  photo.addEventListener('touchend', event => {
    if (start == null) return;
    const dx = event.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    start = null;
  });
})();


}
render(document.documentElement.lang)
