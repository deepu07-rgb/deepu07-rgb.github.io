/* The site's guide. It answers in English and Hindi, only from guide.json, which GitHub builds from the site's own files.
   It runs in the visitor's browser: no outside service, nothing sent anywhere. */
(() => {
  /* ── words ── */
  const nfc = s => String(s || '').toLowerCase().normalize('NFC').replace(/[\u093c\u200c\u200d]/g, '').replace(/ँ/g, 'ं').replace(/क्या\s/g, 'क्या ').replace(/[’']s\b/g, '').replace(/[^\p{L}\p{M}\p{N}.+₹]+/gu, ' ').replace(/\.(?!\d)/g, ' ').trim();
  const stem = w => /[\u0900-\u097f]/.test(w) || w.length < 4 ? w : w.replace(/ies$/, 'y').replace(/(ss|sh|ch|x)es$/, '$1').replace(/([^s])s$/, '$1').replace(/(\w{4,})ing$/, '$1').replace(/(\w{4,})ed$/, '$1').replace(/e$/, '');
  const table = (rows, m = new Map()) => { rows.trim().split('\n').forEach(r => { const [k, v] = r.split(':'); m.set(k.trim(), k.trim()); m.set(stem(k.trim()), k.trim()); v.trim().split(/\s+/).forEach(w => m.set(nfc(w), k.trim())) }); return m };
  /* Hindi and Hinglish words, and English ones that mean the same here. Left: the word the guide works with. */
  const SAME = table(`
tool: टूल टूल्स औजार सॉफ्टवेयर ऐप tools software softwares app apps program programs project projects product products
game: गेम गेम्स खेल games khel gaming play playing khelna खेलना
download: डाउनलोड downloads downloading install installer installing setup इंस्टॉल
contact: संपर्क संदेश ईमेल मेल contacts email mail message sampark reach write letter लिखना likhna
cv: सीवी resume रिज्यूमे biodata बायोडाटा
skill: हुनर कौशल स्किल skills skilled hunar ability abilities expertise
experience: अनुभव करियर career jobs job experiences anubhav worked position post designation पद
education: शिक्षा पढ़ाई पढाई डिग्री degree degrees study studied qualification qualifications padhai college university योग्यता
hobby: शौक hobbies shauk interests interest
language: भाषा भाषाएं languages bhasha
blog: ब्लॉग लेख blogs articles article posts lekh रिपोर्ट report reports library लाइब्रेरी
payroll: वेतन सैलरी तनख्वाह salary salaries vetan tankhwah pay
budget: बजट budgets budgeting
excel: एक्सेल spreadsheet spreadsheets xlsx
chart: चार्ट ग्राफ charts graph graphs
dashboard: डैशबोर्ड dashboards
data: डेटा डाटा
analysis: विश्लेषण analyse analyze analytics analyzer analyser analysing analyzing
hindi: हिंदी हिन्दी hinglish
english: अंग्रेजी इंग्लिश angrezi
offline: ऑफलाइन internet इंटरनेट online
free: मुफ्त फ्री निशुल्क muft
licence: लाइसेंस license licences licensing licensed कीमत दाम price cost paid kitne
run: चलता चलेगा चलती chalta chalega chalti runs running windows विंडोज mac macbook linux android phone mobile फोन मोबाइल laptop computer कंप्यूटर browser ब्राउजर work
invoice: बिल invoices bill bills
security: सुरक्षा secure suraksha cyber साइबर defence defense protection
office: दफ्तर ऑफिस कार्यालय daftar
file: फाइल फाइलें files
video: वीडियो videos
report autopilot: autopilot
status: ready finished complete तैयार taiyar
coming: soon upcoming pipeline जल्द आने next future planned planning बन
finance: वित्त वित्तीय financial
audit: ऑडिट audits
legal: कानूनी वकील law lawyer advocate
vaastu: वास्तु vastu
`);
    const STOP = new Set(nfc(`a an the is are am was were be been do does did done can could will would should may might i you your he she his her him they their them my me we us our it its this that these those there here of in on at to for from by with about as and or but if so not no yes any some all what which who whom whose when where why how tell show give list see find get got have has had want need like please kindly let know make made use used using using more much many every one two also just only really very thing things something anything neeraj purohit deepu site website page mithu s t re ve ll okay ok hey hi hello
बिना पढ़ने बनाने खेलने लेने क्या है हैं हूं हो था थी थे का की के को से में पर और या भी ही तो यह ये वह वो इस उस इसे उसे इसका इसकी इसके उनका उनकी उनके आप आपका मुझे मेरा मेरे मैं हम कौन कौनसा कौनसे कौन कब कहां क्यों कैसे कितना कितने कितनी कोई कुछ सब बताओ बताइए बताएं बता दिखाओ दिखाइए दिखाएं दो दीजिए करो करें करना करता करते करती कर सकता सकते सकती सकता चाहिए है जी नीरज पुरोहित साइट वेबसाइट बारे लिए साथ अपना ने वाला वाले वाली रहा रहे रही गया मिलेगा मिलेगी मिल
padhne banane khelne lene kya hai hain ka ki ke ko se mein me par aur ya bhi hi to ye yeh wo woh is us iska iski uska uske aap aapka mujhe mera kaun kab kahan kyu kyun kyon kaise kaisa kitna koi kuch sab batao bataiye bata dikhao dikhaiye do karo kare karna karta karte karti sakta sakte chahiye ji baare bare liye sath ne wala wale wali raha rahe gaya milega milegi hoga hota hoti bnaya banaya banaye banayi tha thi the`).split(' '));
  const HINGLISH = /\b(kya|hai|hain|kaun|kaise|kahan|kyu|kyun|batao|bataiye|dikhao|mujhe|chahiye|karo|karna|karta|karte|milega|kitne|kitna|aap|iska|uska|baare|khelna|likhna|konsa|kaunsa|banaya|banaye|namaste)\b/;
  const canon = w => { const m = SAME.get(w) || SAME.get(stem(w)); return m || stem(w) };
  const toks = (s, keepStop) => nfc(s).split(/\s+/).filter(Boolean).filter(w => keepStop || !STOP.has(w)).map(w => ({ w, c: canon(w) }));
  const near = (a, b) => { if (a === b) return true; if (a.length < 5 || Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false; const max = b.length > 7 ? 2 : 1; let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const r = [i]; for (let j = 1; j <= b.length; j++) r[j] = Math.min(p[j] + 1, r[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = r } return p[b.length] <= max };
  const lower = s => s ? s[0].toLowerCase() + s.slice(1) : s, stop = s => /[.!?।]$/.test(s) ? s : s + '.', stopHi = s => /[.!?।]$/.test(s) ? s : s + '।';
  const listing = (a, l) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (l === 'hi' ? ' और ' : ' and ') + a[a.length - 1];

  /* ── the guide ── */
  function guide(D) {
    const T = (en, hi) => ({ en, hi }), to = (label, u) => ({ label, u });
    const tools = D.tools.map(t => { const names = [t.t, ...(t.aka || [])].map(nfc); const lines = [t.d, ...(t.points || []), t.kind, t.why, t.built, t.result, t.get, t.runs, t.licence, ...String(t.x || '').split(/(?<=[.!?])\s+/)].filter(Boolean); return { ...t, names, lines, bag: new Set(lines.concat(t.t).flatMap(l => toks(l).map(x => x.c))) } });
    const faq = (D.answers || []).flatMap(a => a.ask.map(p => ({ a, need: [...new Set(nfc(p).split(' ').map(canon))] })));
    const contact = (en, hi) => ({ go: to(en || 'Write to Neeraj', D.contact.to), goHi: to(hi || 'नीरज को लिखें', D.contact.to) });
    /* everything a plain search can land on */
    const docs = [
      ...tools.map(t => ({ t, k: 'tool', text: [t.t, t.t, ...t.lines, ...(t.hi_points || []), t.hi || ''].join(' ') })),
      ...D.skills.map(t => ({ t, k: 'skill', text: [t.t, t.t, t.d, t.hi || ''].join(' ') })),
      ...D.posts.map(t => ({ t, k: 'post', text: [t.t, t.t, t.d, t.d, t.hi || '', t.x].join(' ') })),
      ...D.themes.map(t => ({ t, k: 'theme', text: [t.t, t.d, t.hi || '', ...(t.coming || []), ...(t.hi_coming || [])].join(' ') })),
      ...D.cv.experience.map(t => ({ t, k: 'job', text: [t.title, t.place, t.years, ...(t.points || []), t.hi || ''].join(' ') })),
      ...D.cv.education.map(t => ({ t, k: 'edu', text: [t.title, t.place, t.years, 'education'].join(' ') })),
    ].map(d => { const f = {}; toks(d.text).forEach(x => f[x.c] = (f[x.c] || 0) + 1); return { ...d, f, n: Object.values(f).reduce((a, b) => a + b, 0) } });
    const df = {}; docs.forEach(d => Object.keys(d.f).forEach(c => df[c] = (df[c] || 0) + 1));
    const idf = c => Math.log(1 + docs.length / ((df[c] || 0) + .5)), avg = docs.reduce((a, d) => a + d.n, 0) / docs.length;
    let last = null;
    const softly = s => /^\S+ [A-Z]/.test(s) ? s : lower(s);   // a name keeps its capitals
    const doneTools = tools.filter(t => t.status !== 'building'), wipTools = tools.filter(t => t.status === 'building'), gamesHere = D.themes.filter(h => /game/i.test(h.t)).flatMap(h => h.tools);

    const links = (t, hi) => [t.play && to(hi ? 'खेलें' : 'Play it', t.play), t.exe && to(hi ? 'Windows के लिए डाउनलोड' : 'Download for Windows', t.exe), t.file && { ...to(hi ? 'डाउनलोड करें' : 'Download', t.file), file: true }, t.mega && to(hi ? 'MEGA से डाउनलोड' : 'Download from MEGA', t.mega), t.repo && to('GitHub', t.repo), to(hi ? t.t + ' का पेज' : 'About ' + t.t, t.u)].filter(Boolean);
    const say = (l, en, hi, go = []) => ({ lang: l, text: [].concat(l === 'hi' ? hi : en).filter(Boolean), go: go.filter(Boolean) });

    const aboutTool = (t, l, extra, has, who) => {
      last = t; const hi = l === 'hi', en = [], h = [];
      const g = { licence: has('licence') || has('free') || (has('open') && has('sourc')) || has('ओपन'), get: has('download') || has('status') || has('coming'), run: has('run') || (has('offline') && !t.bag.has('offline')) };
      if (who) { en.push(`${t.t} is one of the things Neeraj has built or put together.`); h.push(`${t.t} नीरज का बनाया या जुटाया हुआ है।`) }
      if (g.licence) { en.push(t.licence ? stop(`${t.t}'s licence: ${/^[A-Z]{2}/.test(t.licence) ? t.licence : lower(t.licence)}`) : `The site doesn't name a licence for ${t.t}. ${stop(t.get || '')}`); h.push(t.licence ? stopHi(`${t.t} का लाइसेंस: ${t.hi_licence || t.licence}`) : `${t.t} के लाइसेंस के बारे में साइट पर कुछ नहीं लिखा है। ${t.hi_get || t.get || ''}`) }
      if (g.get) { en.push(stop(t.get || `The site doesn't say how to get ${t.t}`)); h.push(stopHi(t.hi_get || t.get || `${t.t} कैसे मिलेगा, यह साइट पर नहीं लिखा है`)) }
      if (g.run) { en.push(t.runs ? stop(`${t.t} runs on: ${lower(t.runs).replace(/^windows/, 'Windows')}`) : `The site doesn't say what ${t.t} runs on.`); h.push(t.runs ? stopHi(`${t.t} इस पर चलता है: ${t.hi_runs || t.runs}`) : `${t.t} किस पर चलता है, यह साइट पर नहीं लिखा है।`) }
      const known = extra.filter(x => t.bag.has(x.c)), missing = extra.filter(x => !t.bag.has(x.c));
      if (known.length) { const score = s => { const b = new Set(toks(s).map(x => x.c)); return known.filter(x => b.has(x.c)).length }; const best = t.lines.map((s, i) => [score(s), -i, s]).sort((a, b) => b[0] - a[0] || b[1] - a[1])[0][2], i = (t.points || []).indexOf(best); const e = stop(best); if (!en.includes(e)) { en.push(e); h.push(best === t.d && t.hi ? t.hi : i > -1 && t.hi_points?.[i] ? stopHi(t.hi_points[i]) : t.hi || e) } }
      if (missing.length) { const w = listing(missing.map(x => `"${x.w}"`), l); en.unshift(`${t.t}'s page doesn't say anything about ${w}.`); h.unshift(`${t.t} के पेज पर ${w} के बारे में कुछ नहीं लिखा है।`) }
      if (!en.length || (missing.length && en.length === 1)) { en.push(`${missing.length ? 'What it says: ' + t.d : t.t + ': ' + t.d}`); h.push(missing.length ? 'इतना लिखा है: ' + (t.hi || t.d) : `${t.t}: ${t.hi || t.d}`); if (!missing.length && t.points) { en.push(stop(t.points[0])); h.push(stopHi(t.hi_points?.[0] || t.points[0])) } }
      return say(l, en, h, links(t, hi));
    };
    const themeAnswer = (th, l) => { const list = tools.filter(t => th.tools.includes(t.t)), hi = l === 'hi'; last = list.length === 1 ? list[0] : null; const c = th.coming || [], ch = th.hi_coming || c;
      return say(l, [list.length ? `${th.t} has ${listing(list.map(t => t.t), l)}.` : `${th.filling ? `${th.t} is being filled now. Its details will appear here soon.` : `Nothing is finished in ${th.t} yet.`}`, ...list.map(t => `${t.t}: ${t.d}`), c.length && `Work in progress: ${listing(c.map(softly), l)}.`], [list.length ? `${th.t} में ये हैं: ${listing(list.map(t => t.t), l)}।` : `${th.filling ? `${th.t} की जानकारी अभी जोड़ी जा रही है।` : `${th.t} में अभी कुछ तैयार नहीं है।`}`, ...list.map(t => `${t.t}: ${t.hi || t.d}`), c.length && `अभी बन रहा है: ${listing(ch, l)}।`], [...list.map(t => t.play ? to(hi ? t.t + ' खेलें' : 'Play ' + t.t, t.play) : to(t.t, t.u)), to(hi ? th.t + ' देखें' : 'See ' + th.t, th.u)]) };
    const search = q => { const cs = [...new Set(q.map(x => x.c))]; if (!cs.length) return []; const total = cs.reduce((a, c) => a + idf(c), 0);
      return docs.map(d => { let s = 0, cover = 0; cs.forEach(c => { let f = d.f[c], w = 1; if (!f && c.length > 4) { const k = Object.keys(d.f).find(k => near(c, k)); if (k) { f = d.f[k]; w = .8 } } if (f) { s += w * idf(c) * f * 2.2 / (f + 1.2 * (.4 + .6 * d.n / avg)); cover += w * idf(c) } }); return { d, s, cover: cover / total } }).filter(r => r.cover >= .5 && r.s > 1.2).sort((a, b) => (b.cover + (b.d.k === 'tool') * .06) - (a.cover + (a.d.k === 'tool') * .06) || b.s - a.s) };

    function ask(q, prefer) {
      const n = nfc(q), hiQ = /[\u0900-\u097f]/.test(q), l = hiQ || HINGLISH.test(n) ? 'hi' : prefer === 'hi' && !/[a-z]{3}/.test(n) ? 'hi' : 'en', hi = l === 'hi';
      const all = toks(q, true), t = toks(q), set = new Set(all.map(x => x.c)), has = c => set.has(c), is = re => re.test(n), c1 = contact(), c = hi ? c1.goHi : c1.go;
      if (!n) return menu(l);
      /* who is talking */
      if (is(/\b(are|r) (you|u) (a |an )?(real|human|person|bot|robot|chatbot|ai|neeraj|there|automated|machine|parrot)|^who (are|r) (you|u)|your name|what are you|talking to|is this neeraj|chatgpt|claude|gemini|(tum|aap) (kaun|kon|neeraj|robot|insaan)|(तुम|आप) (कौन|नीरज|इंसान|रोबोट|असली|मशीन)|तुम्हारा नाम|आपका नाम|aapka naam|tumhara naam/)) return say(l, [`I'm ${D.name}, an automated guide and not Neeraj.`, 'I answer only from what is written on this site, right here in your browser. To reach Neeraj, use the contact page.'], [`मैं ${D.name_hi || D.name} हूँ, एक ऑटोमैटिक गाइड, नीरज नहीं।`, 'मैं सिर्फ़ वही बताता हूँ जो इस साइट पर लिखा है, और यहीं आपके ब्राउज़र में चलता हूँ। नीरज तक पहुँचने के लिए संपर्क पेज है।'], [c]);
      /* things that are not on the site, whatever else the question holds */
      if (is(/phone (no|number)|mobile (no|number)|contact number|whatsapp|home address|where does (he|she|they|neeraj) live|how old|\bage of|neeraj age|birthday|date of birth|married|wife|husband|children|family|religion|caste|(his|her|their|neeraj) (own )?(salary|income|pay)\b|(does|do) (he|she|they|neeraj) earn|kitna kamate|उम्र|जन्म|शादी|परिवार|पत्नी|पति|मोबाइल नंबर|फोन नंबर|घर का पता|जाति|कितना कमाते|नीरज का वेतन|नीरज की सैलरी|neeraj ki salary/)) return say(l, 'That isn\'t on this site, so I can\'t tell you. You can write to Neeraj and ask.', 'यह इस साइट पर नहीं है, इसलिए मैं नहीं बता सकता। आप नीरज को लिखकर पूछ सकते हैं।', [c]);
      if (!t.length || is(/^(hi|hello|hey|namaste|namaskar|नमस्ते|नमस्कार|राम राम|ram ram|खम्मा घणी|khamma ghani)\b/) && t.length < 2 && !tools.some(x => x.names.some(m => n.includes(m)))) {
        if (is(/\b(thanks|thank|thx|shukriya|dhanyavad)\b|धन्यवाद|शुक्रिया/)) return say(l, 'You\'re welcome. Ask me anything else about the site.', 'ख़ुशी हुई। साइट के बारे में कुछ और पूछिए।');
        if (is(/namaste|namaskar|नमस्ते|नमस्कार|^(hi|hello|hey)\b|राम राम|ram ram|खम्मा|khamma/)) return { ...menu(l), text: hi ? ['नमस्ते! पूछिए, क्या देखना है?'] : ['Namaste! What would you like to see?'] };
      }
      if (is(/^(thanks|thank you|thx|shukriya|dhanyavad|धन्यवाद|शुक्रिया)/)) return say(l, 'You\'re welcome. Ask me anything else about the site.', 'ख़ुशी हुई। साइट के बारे में कुछ और पूछिए।');
      if (is(/^(help|menu|मदद|madad)$|what can (you|i) (do|ask)\b|क्या पूछ|kya puch/)) return menu(l);
      /* a tool by name */
      const flat = n.replace(/ /g, ''), words = n.split(' ');
      const named = tools.map(x => { const m = x.names.find(m => (' ' + n + ' ').includes(' ' + m + ' ') || (m.includes(' ') && flat.includes(m.replace(/ /g, '')))) || x.names.find(m => !m.includes(' ') && m.length > 4 && words.some(w => near(w, m))); return m && { x, m } }).filter(Boolean);
      const GEN = new Set(['tool', 'game', 'download', 'licence', 'free', 'run', 'status', 'coming', 'offline', 'feature', 'detail', 'info', 'information', 'support', 'explain', 'describe', 'difference', 'compare', 'better', 'between', 'open', 'work', 'possible', 'help', 'good', 'benefit', 'purpose', 'jaankaari', 'jankari', 'जानकारी', 'काम', 'kaam', 'फायदा', 'link', 'लिंक', 'code', 'source', 'github', 'handle', 'read'].flatMap(w => [w, canon(w)]));
      const MADE = /^(built|made|created|developed|creator|developer|किसने|बनाया|kisne|banaya)$/, made = is(/\bwho\b.*(built|made|created|developed)|developer|creator|किसने|kisne/);
      if (named.length > 1) { last = null; return say(l, named.map(({ x }) => `${x.t}: ${x.d}`), named.map(({ x }) => `${x.t}: ${x.hi || x.d}`), named.map(({ x }) => to(x.t, x.u))) }
      const rest = (x, m) => { const nameWords = new Set(x.names.flatMap(k => k.split(' '))); return t.filter(y => !nameWords.has(y.w) && !GEN.has(y.c) && !(m && near(y.w, m))) };
      if (named.length) return aboutTool(named[0].x, l, rest(named[0].x, named[0].m).filter(y => !MADE.test(y.w)), has, made);
      if (is(/linkedin|github|लिंक्डइन|गिटहब/) && t.length < 3) return say(l, 'Neeraj is on LinkedIn, and the public code is on GitHub.', 'नीरज LinkedIn पर हैं, और सार्वजनिक कोड GitHub पर है।', [to('LinkedIn', D.contact.linkedin), to('GitHub', D.contact.github)]);
      const pron = is(/\b(it|its|this|that|iska|iski|isko|ye|yeh)\b|इसका|इसकी|इसके|इसे|इसमें|यह |ये /);
      if (last && (pron || words.length < 4 && t.every(y => GEN.has(y.c))) && !['skill', 'cv', 'experience', 'education', 'contact', 'blog', 'game', 'tool'].some(has)) { const r = rest(last); if (r.every(y => last.bag.has(y.c)) || pron && t.length) return aboutTool(last, l, r, has) }
      const year = n.match(/\b(?:19|20)\d\d\b/)?.[0];
      if (year) { const span = s => { const m = String(s).match(/\d{4}/g) || []; return +m[0] <= +year && +year <= (/now/.test(s) ? 9999 : +(m[1] || m[0])) }; const j = D.cv.experience.filter(e => span(e.years)), ed = D.cv.education.filter(e => span(e.years)); if (j.length || ed.length) return say(l, [...j.map(e => `${e.years}: ${e.title}, ${e.place}.`), ...ed.map(e => `${e.years}: ${e.title}, ${e.place}.`)], [...j.map(e => `${e.years}: ${e.title}, ${e.place}. ${e.hi || ''}`), ...ed.map(e => `${e.years}: ${e.title}, ${e.place}.`)], [to(hi ? 'CV खोलें' : 'Open the CV', D.cv.u)]) }
      if (is(/source code|सोर्स कोड|open source/)) { const r = tools.filter(x => x.repo); if (!r.length) return say(l, 'Neeraj\'s public code is on GitHub.', 'नीरज का सार्वजनिक कोड GitHub पर है।', [to('GitHub', D.contact.github)]); return say(l, `The code for these is public on GitHub: ${listing(r.map(x => x.t), l)}. Each one's page says how it may be used.`, `इनका कोड GitHub पर सबके पढ़ने के लिए है: ${listing(r.map(x => x.t), l)}। इस्तेमाल की शर्तें हर एक के पेज पर हैं।`, r.map(x => to(x.t, x.repo))) }
      /* answers written for the guide */
      const hit = faq.filter(f => f.need.every(w => set.has(w))).sort((a, b) => b.need.length - a.need.length)[0];
      if (hit && !(hit.need.length < 2 && t.length > 4)) { last = null; const a = hit.a; return say(l, a.en, a.hi || a.en, [a.link && to(hi ? a.link.label_hi || a.link.label : a.link.label, a.link.to), /write to neeraj|contact/i.test(a.en) && !a.link && c]) }
      if (is(/time|समय|बजे|samay|\bbaje\b/) && t.length < 4 && is(/jodhpur|जोधपुर|now|अभी|time is it|कितने|kitne/)) { const d = new Date().toLocaleTimeString(hi ? 'hi-IN' : 'en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }); return say(l, `It's ${d} in Jodhpur.`, `जोधपुर में अभी ${d} हुए हैं।`) }
      /* a named skill, theme or year */
      const skill = D.skills.map(s => ({ s, n: toks(s.t).filter(x => set.has(x.c)).length / Math.max(1, toks(s.t).length) })).filter(r => r.n === 1).sort((a, b) => b.s.t.length - a.s.t.length)[0]?.s;
      const personal = is(/\b(he|she|they|neeraj|know|knows|skilled|good at|used?|experience)\b|नीरज|आता|आती|aata|aati|अनुभव/);
      const theme = D.themes.map(h => ({ h, n: toks(h.t).filter(x => set.has(x.c)).length / toks(h.t).length })).filter(r => r.n >= .5).sort((a, b) => b.n - a.n)[0]?.h;
      const beyond = skill ? t.filter(y => !GEN.has(y.c) && !toks(skill.t).some(z => z.c === y.c)).length : 0;
      if (skill && !has('tool') && (personal ? beyond < 3 : !theme && beyond < 2)) { const rel = tools.filter(x => toks(skill.t).every(y => x.bag.has(y.c))).slice(0, 2); last = null; return say(l, [`Yes, ${/^[A-Z]{2}|Excel|Python|Rust|React|TypeScript|BigQuery|DuckDB/.test(skill.t) ? skill.t : lower(skill.t)} is one of Neeraj's skills.`, skill.d, rel.length && `Tools that use it: ${listing(rel.map(x => x.t), l)}.`], [`हाँ, ${skill.t} नीरज के हुनर में है।`, skill.hi || skill.d, rel.length && `इससे जुड़े टूल: ${listing(rel.map(x => x.t), l)}।`], [...rel.map(x => to(x.t, x.u)), to(hi ? 'सारे हुनर देखें' : 'See all the skills', '/skills/')]) }
      /* the parts of the site */
      const cvGo = to(hi ? 'CV खोलें' : 'Open the CV', D.cv.u), extra = t.filter(y => !GEN.has(y.c));
      if (has('hobby')) return D.cv.hobbies?.length ? say(l, `Outside work: ${listing(D.cv.hobbies, l)}.`, `काम के बाहर: ${listing(D.cv.hobbies, l)}।`, [cvGo]) : say(l, 'The site doesn\'t list any hobbies yet.', 'साइट पर अभी कोई शौक़ नहीं लिखा है।', [cvGo]);
      if (has('education')) return say(l, D.cv.education.map(e => `${e.title}, ${e.place}, ${e.years}.`), D.cv.education.map(e => `${e.title}, ${e.place}, ${e.years}।`), [cvGo]);
      if (has('experience') || is(/work history|काम का इतिहास/)) return say(l, D.cv.experience.map(e => `${e.years}: ${e.title}, ${e.place}.`), D.cv.experience.map(e => `${e.years}: ${e.title}, ${e.place}. ${e.hi || ''}`), [cvGo]);
      if (has('language') && !theme) return say(l, `Neeraj works in ${D.cv.languages}. You can ask me in either.`, 'नीरज हिंदी और English में काम करते हैं। मुझसे भी दोनों में पूछ सकते हैं।'.replace('नीरज हिंदी और English में काम करते हैं', 'नीरज के काम की भाषाएँ हिंदी और English हैं'), [cvGo]);
      if (has('contact') && extra.length < 3) return say(l, D.contact.email ? [`You can email Neeraj at ${D.contact.email}, or connect on LinkedIn.`, 'The contact page has both.'] : ['You can write to Neeraj from the contact page.', 'LinkedIn and GitHub are there too.'], D.contact.email ? [`नीरज का ईमेल है ${D.contact.email}। LinkedIn पर भी जुड़ सकते हैं।`, 'दोनों संपर्क पेज पर हैं।'] : ['संपर्क पेज से आप नीरज को लिख सकते हैं।', 'LinkedIn और GitHub भी वहीं हैं।'], [c, to('LinkedIn', D.contact.linkedin)]);
      if (has('coming')) { const all2 = D.themes.filter(h => h.coming?.length); return say(l, ['These are being built now. The site gives no dates for them.', wipTools.length && `${listing(wipTools.map(x => x.t), l)}.`, ...all2.map(h => `${h.t}: ${listing(h.coming.map(softly), l)}.`)], ['ये अभी बन रहे हैं। इनकी तारीख़ साइट पर नहीं है।', wipTools.length && `${listing(wipTools.map(x => x.t), l)}।`, ...all2.map(h => `${h.t}: ${listing(h.hi_coming || h.coming, l)}।`)]) }
      if (theme) return themeAnswer(theme, l);
      if (has('security')) { const s = D.themes.find(h => /cyber|security/i.test(h.t)); if (s) return themeAnswer(s, l) }
      if (has('download') && extra.length < 2) { const r = D.downloads.filter(d => d.ready), w = D.downloads.filter(d => !d.ready); return say(l, [`You can download ${listing(r.map(d => d.t), l)}.`, w.length && `Coming soon: ${listing(w.map(d => d.t), l)}.`], [`आप ये डाउनलोड कर सकते हैं: ${listing(r.map(d => d.t), l)}।`, w.length && `जल्द आएगा: ${listing(w.map(d => d.t), l)}।`], [to(hi ? 'डाउनलोड देखें' : 'See the downloads', '/downloads/')]) }
      if (has('blog') && extra.length < 2) return D.posts.length ? say(l, [`The library has ${D.posts.length === 1 ? 'one piece' : D.posts.length + ' pieces'}.`, ...D.posts.slice(0, 3).map(p => `${p.t}: ${p.d}`)], [`लाइब्रेरी में ${D.posts.length} लेख हैं।`, ...D.posts.slice(0, 3).map(p => `${p.t}: ${p.hi || p.d}`)], D.posts.slice(0, 3).map(p => to(p.t, p.u))) : say(l, 'The library is empty for now. New posts and reports will appear there.', 'लाइब्रेरी अभी ख़ाली है। नए लेख और रिपोर्ट वहीं आएँगे।', [to(hi ? 'लाइब्रेरी' : 'Open the library', '/library/')]);
      if (has('skill') && extra.length < 2) { const g = [...new Set(D.skills.map(s => s.g))]; return say(l, g.map(k => `${k}: ${D.skills.filter(s => s.g === k).map(s => s.t).join(', ')}.`), g.map(k => `${k}: ${D.skills.filter(s => s.g === k).map(s => s.t).join(', ')}।`), [to(hi ? 'पतंगों में देखें' : 'See them as kites', '/skills/')]) }
      if (has('cv') && extra.length < 2) return say(l, D.cv.summary, D.cv.hi || D.cv.summary, [cvGo]);
      if (has('tool') && !extra.filter(y => !/^(build|built|develop|create|बना|बनाए)/.test(y.c)).length || is(/what (has|have|did) (neeraj|he|she|they) (built|build|made|make|created)|^(क्या|कौन से) .*बनाए/)) return say(l, [`${doneTools.length} ${doneTools.every(x => gamesHere.includes(x.t)) ? 'games' : 'tools and games'} are ready here.`, ...doneTools.map(x => `${x.t}: ${lower(x.kind)}.`.replace(': 3d', ': 3D')), wipTools.length && `Work in progress: ${listing(wipTools.map(x => x.t), l)}.`], [`यहाँ ${doneTools.length} ${doneTools.every(x => gamesHere.includes(x.t)) ? 'गेम' : 'टूल और गेम'} तैयार हैं।`, ...doneTools.map(x => `${x.t}: ${x.hi || x.d}`), wipTools.length && `अभी बन रहा है: ${listing(wipTools.map(x => x.t), l)}।`], [to(hi ? 'सारे टूल देखें' : 'See all the tools', '/tools/')]);
      /* anything else: the best match, or an honest no */
      const r = search(extra.length ? extra : t), pick = has('tool') ? r.find(x => x.d.k === 'tool') || r[0] : r[0];
      if (pick) { const { t: x, k } = pick.d;
        if (k === 'tool') { const two = r.filter(y => y.d.k === 'tool' && y.cover >= pick.cover && y.s > pick.s * .6).slice(0, 3).map(y => y.d.t); if (two.length > 1) { last = null; return say(l, ['These fit what you asked.', ...two.map(y => `${y.t}: ${y.d}`)], ['ये आपके सवाल से मेल खाते हैं।', ...two.map(y => `${y.t}: ${y.hi || y.d}`)], two.map(y => to(y.t, y.u))) } last = x; const a = aboutTool(x, l, extra.filter(y => x.bag.has(y.c)), () => false); if (!a.text.join(' ').includes(x.t)) a.text[0] = `${x.t}: ${a.text[0]}`; return a }
        if (k === 'skill') return say(l, [`${x.t} is one of Neeraj's skills.`, x.d], [`${x.t} नीरज के हुनर में है।`, x.hi || x.d], [to(hi ? 'सारे हुनर देखें' : 'See all the skills', '/skills/')]);
        if (k === 'post') { const want = new Set(extra.map(y => y.c)), ss = x.x.split(/(?<=[.!?।])\s+/).map(s => [toks(s).filter(y => want.has(y.c)).length, s]).sort((a, b) => b[0] - a[0])[0]; return say(l, [`"${x.t}" in the library covers this.`, ss && ss[0] > 1 && ss[1].length < 260 ? ss[1] : x.d], [`लाइब्रेरी में "${x.t}" इसी बारे में है।`, x.hi || x.d], [to(hi ? 'पढ़ें' : 'Read it', x.u)]) }
        if (k === 'theme') return themeAnswer(x, l);
        if (k === 'job') return say(l, [`${x.years}: ${x.title}, ${x.place}.`, ...(x.points || []).map(stop)], [`${x.years}: ${x.title}, ${x.place}.`, x.hi || (x.points || []).join('. ')], [cvGo]);
        return say(l, `${x.title}, ${x.place}, ${x.years}.`, `${x.title}, ${x.place}, ${x.years}।`, [cvGo]) }
      return { ...say(l, 'I don\'t know that one. I can only answer from what\'s on this site, and it isn\'t here.', 'यह मुझे नहीं पता। मैं सिर्फ़ इस साइट पर लिखी बातें बता सकता हूँ, और यह यहाँ नहीं है।', [c]), unknown: true };
    }
    const menu = l => ({ ...say(l, 'I can tell you about the tools, games, downloads, skills and CV on this site.', 'मैं इस साइट के टूल, गेम, डाउनलोड, हुनर और CV के बारे में बता सकता हूँ।'), tries: l === 'hi' ? ['नीरज कौन हैं?', 'कौन से टूल हैं?', 'क्या डाउनलोड कर सकते हैं?', 'कोई गेम है?'] : ['Who is Neeraj?', 'What tools are here?', 'What can I download?', 'Is there a game?'] });
    return { ask, menu, reset: () => last = null };
  }
  if (typeof module !== 'undefined') { module.exports = guide; return }

  /* ── the panel ── */
  const $ = id => document.getElementById(id), box = $('guide'), fab = $('askGuide'); if (!box || !fab) return;
  const log = $('gLog'), form = $('gForm'), inp = $('gText'), store = { get: k => { try { return JSON.parse(sessionStorage.getItem(k)) } catch { return null } }, set: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)) } catch {} } };
  let G, loading, lang = 'en', past = store.get('guide') || [];
  try { lang = localStorage.getItem('guideLang') || (/^hi/.test(navigator.language) ? 'hi' : 'en') } catch {}
  const load = () => loading ||= (async () => { const inline = $('guideData'); G = guide(inline ? JSON.parse(inline.textContent) : await (await fetch(box.dataset.src)).json()) })().catch(() => { loading = null; throw 0 });
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e };
  const down = () => log.scrollTop = log.scrollHeight;
  const mine = q => { log.append(el('p', 'gq', q)); down() };
  const his = r => { const c = el('div', 'ga'); c.lang = r.lang; r.text.forEach(t => c.append(el('p', '', t)));
    if (r.go?.length) { const g = el('div', 'gg'); r.go.forEach(k => { const a = el('a', '', k.label); a.href = k.u; if (k.file) a.download = ''; if (/^https?:/.test(k.u)) a.rel = 'noopener'; g.append(a) }); c.append(g) }
    if (r.tries) { const g = el('div', 'gt'); r.tries.forEach(k => { const b = el('button', '', k); b.type = 'button'; g.append(b) }); c.append(g) }
    log.append(c); return c };
  const words = () => { const hi = lang === 'hi'; all('[data-hi]').forEach(e => { e.dataset.en ??= e.textContent; e.textContent = hi ? e.dataset.hi : e.dataset.en; e.lang = lang }); inp.placeholder = hi ? inp.dataset.phHi : inp.dataset.phEn; $('gLang').textContent = hi ? 'English' : 'हिंदी'; $('gLang').lang = hi ? 'en' : 'hi' };
  const all = q => [...box.querySelectorAll(q)];
  const greet = () => { log.textContent = ''; const hi = lang === 'hi', m = G.menu(lang); his({ ...m, text: hi ? ['नमस्ते! मैं मिट्ठू हूँ, इस शहर का तोता। मैं एक ऑटोमैटिक गाइड हूँ, नीरज नहीं।', 'साइट पर जो लिखा है, उसके बारे में हिंदी या English में पूछिए।'] : ['Namaste! I\'m Mithu, the parrot of this city. I\'m an automated guide, not Neeraj.', 'Ask me about anything on this site, in English or हिंदी.'] }) };
  const reply = q => { const r = G.ask(q, lang); box.classList.add('talk'); setTimeout(() => box.classList.remove('talk'), 900); return r };
  const put = q => { mine(q); load().then(() => { const c = his(reply(q)); past = [...past, q].slice(-12); store.set('guide', past); log.scrollTop = c.offsetTop - log.offsetTop - 60 }, () => { his({ lang, text: [lang === 'hi' ? 'अभी मैं साइट की जानकारी नहीं खोल पाया। थोड़ी देर में फिर कोशिश कीजिए।' : 'I couldn\'t open the site\'s information just now. Please try again in a moment.'], go: [] }); down() }) };
  const open = q => { box.hidden = false; fab.setAttribute('aria-expanded', 'true'); fab.classList.add('off'); words(); load().then(() => { if (!log.childElementCount) { greet(); past.forEach(p => { mine(p); his(G.ask(p, lang)) }); if (past.length) down() } if (q) put(q); if (matchMedia('(hover: hover)').matches || q === undefined) inp.focus({ preventScroll: true }) }, () => put(q || 'help')); store.set('guideOpen', 1) };
  const close = () => { box.hidden = true; fab.setAttribute('aria-expanded', 'false'); fab.classList.remove('off'); fab.focus({ preventScroll: true }); store.set('guideOpen', 0) };
  fab.addEventListener('click', () => open());
  $('gClose').addEventListener('click', close);
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close() } });
  form.addEventListener('submit', e => { e.preventDefault(); const q = inp.value.trim().slice(0, 300); if (!q) return; inp.value = ''; put(q) });
  log.addEventListener('click', e => { const b = e.target.closest('.gt button'); if (b) put(b.textContent); if (e.target.closest('a') && innerWidth < 700) store.set('guideOpen', 0) || close() });
  $('gLang').addEventListener('click', () => { lang = lang === 'hi' ? 'en' : 'hi'; try { localStorage.setItem('guideLang', lang) } catch {} words(); load().then(() => { if (!log.querySelector('.gq')) greet() }) });
  document.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) { e.preventDefault(); open(b.dataset.ask || undefined) } });
  if (store.get('guideOpen') && innerWidth >= 1100) { box.hidden = false; fab.classList.add('off'); fab.setAttribute('aria-expanded', 'true'); words(); load().then(() => { greet(); past.forEach(p => { mine(p); his(G.ask(p, lang)) }); if (past.length) down() }, () => {}) }
})();
