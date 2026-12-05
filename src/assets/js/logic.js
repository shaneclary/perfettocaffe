// Pure helpers. build.mjs injects this file into the site.js IIFE; scripts/test-logic.mjs unit-tests it.
const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function localCalendar(now, tz) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: tz, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
  }).formatToParts(now).map(p => [p.type,p.value]));
  const day = new Date(Date.UTC(+parts.year,+parts.month-1,+parts.day));
  return { day: dayNames[day.getUTCDay()], iso: day.toISOString().slice(0,10), minute: +parts.hour*60 + +parts.minute, anchor: day };
}
function plusCalendarDay(anchor, offset) {
  const d = new Date(anchor.getTime()); d.setUTCDate(d.getUTCDate()+offset);
  return {day:dayNames[d.getUTCDay()], iso:d.toISOString().slice(0,10)};
}
function clockLabel(value) {
  const [h,m] = value.split(':').map(Number);
  return `${h%12||12}${m?':'+String(m).padStart(2,'0'):''} ${h>=12?'PM':'AM'}`;
}
function minuteValue(value) { const [h,m]=value.split(':').map(Number); return h*60+m; }
function computeOpenStatus({tz,hours,closures=[]}, date=new Date()) {
  const now=localCalendar(date,tz), byDay=Object.fromEntries(hours.map(h=>[h.day,h]));
  const closureMap=new Map((closures||[]).map(c=>[c.date,c]));
  const openDay=z=>byDay[z.day] && !byDay[z.day].closed && !closureMap.has(z.iso);
  const today=byDay[now.day];
  let state='closed', text='Closed now. Check our hours or call the café for the next opening.';
  if(openDay(now) && now.minute>=minuteValue(today.opens) && now.minute<minuteValue(today.closes)) {
    state='open'; text=`Open now until ${clockLabel(today.closes)}`;
  } else if(openDay(now) && now.minute<minuteValue(today.opens)) {
    text=`Closed now. Opens today at ${clockLabel(today.opens)}`;
  } else {
    for(let i=1;i<=21;i++) {
      const future=plusCalendarDay(now.anchor,i);
      if(openDay(future)) { text=`Closed now. Opens ${i===1?'tomorrow':i<=7?future.day:future.iso} at ${clockLabel(byDay[future.day].opens)}`; break; }
    }
  }
  const note=closureMap.get(now.iso)?.note;
  return {state,text:note?`${note}. ${text}`:text,day:now.day};
}
function normalizeMenuText(value) { return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); }
function matchesMenuItem({text,tags=[]}, query='', vegetarian=false) {
  const words=normalizeMenuText(query).trim().split(/\s+/).filter(Boolean);
  const haystack=normalizeMenuText(text);
  return words.every(w=>haystack.includes(w)) && (!vegetarian || tags.includes('v'));
}

// Rank within each section. Whole-word and explicit synonym matches avoid "ham" matching unrelated words.
function rankMenuItem({name='',description='',category='',tags=[]},query='',vegetarian=false) {
  if (vegetarian && !tags.includes('v')) return -1;
  const clean = s => normalizeMenuText(s).replace(/[^a-z0-9]+/g,' ').trim();
  const q = clean(query);
  if (!q) return 0;
  const n = clean(name), d = clean(description), c = clean(category);
  const words = s => s.split(' ');
  const aliases = { sandwich:['sando','panini','panino'], sando:['sandwich'], panino:['panini'], panini:['panino'], coffee:['espresso','cappuccino','latte','mocha'] };
  let score = 0;
  for (const term of words(q)) {
    if (words(n).includes(term)) score += 60;
    else if (words(n).some(w => term.length >= 3 && w.startsWith(term))) score += 45;
    else if (words(d).includes(term)) score += 40;
    else if (words(c).includes(term)) score += 20;
    else if ((aliases[term]||[]).some(a => words(n+' '+d+' '+c).includes(a))) score += 15;
    else return -1;
  }
  return score + (n === q ? 100 : n.startsWith(q+' ') ? 80 : 0);
}
