/* =========================================================
   MahaGPT — main.js
   Font size controls, language switching (EN/HI/MR), mobile nav
   ========================================================= */

/* ---------- Font size ---------- */
let fs = 16;
function setFont(d) {
  fs = d === 0 ? 16 : Math.min(19, Math.max(14, fs + d));
  document.documentElement.style.setProperty('--fs-base', fs + 'px');
  localStorage.setItem('mahagpt_fs', fs);
}

/* ---------- Translations ---------- */
const i18n = {
  en: {
    tagline: 'AI Knowledge Assistant<br>Government of Maharashtra',
    home: 'Home', about: 'About', resources: 'Resources', contact: 'Contact',
    heroTitle: 'Empowering Governance<br>through AI',
    heroSub: 'Trusted. Accurate. Accessible.',
    welcome: 'Welcome to MahaGPT',
    welcomeSub: 'Your AI Assistant for Government Knowledge',
    expand: 'Expand', clear: 'Clear Chat',
    introLead: 'I can help you find accurate and reliable information from official government sources.',
    introAsk: 'You can ask me about:',
    c1: 'Government Resolutions (GRs)', c2: 'Acts, Rules and Notifications',
    c3: 'Cabinet Decisions', c4: 'Court Orders and Judgments', c5: 'Policies, Circulars and more',
    aboutTitle: 'About MahaGPT',
    aboutBody: 'MahaGPT is an AI-powered knowledge assistant designed to help citizens and government officials access authentic and up-to-date information from Government of Maharashtra.',
    f1: 'Secure &<br>Reliable', f2: 'Multilingual<br>Support', f3: 'Available<br>24/7',
    placeholder: 'Type your question here...',
    disclaimer: 'MahaGPT may display inaccurate information. Please verify critical information.',
    grDesc: 'Access Government Resolutions and Orders',
    acts: 'Acts', actsDesc: 'Browse Acts passed by Legislature',
    cabinet: 'Cabinet Decisions', cabinetDesc: 'Explore Cabinet Decisions and Meeting Outcomes',
    court: 'Court Orders', courtDesc: 'Search and view Court Orders',
    viewMore: 'View More', rights: 'All Rights Reserved',
    privacy: 'Privacy Policy', terms: 'Terms of Use', discl: 'Disclaimer',
    access: 'Accessibility Statement', help: 'Help', follow: 'Follow us on :',
    reply: 'Thank you for your question! I am searching official Government of Maharashtra sources for the most accurate and up-to-date information. (Demo mode — connect the MahaGPT backend to enable live answers.)'
  },
  hi: {
    tagline: 'एआई ज्ञान सहायक<br>महाराष्ट्र शासन',
    home: 'होम', about: 'परिचय', resources: 'संसाधन', contact: 'संपर्क',
    heroTitle: 'एआई के माध्यम से<br>सुशासन का सशक्तिकरण',
    heroSub: 'विश्वसनीय. सटीक. सुलभ.',
    welcome: 'MahaGPT में आपका स्वागत है',
    welcomeSub: 'सरकारी जानकारी के लिए आपका एआई सहायक',
    expand: 'विस्तृत करें', clear: 'चैट साफ़ करें',
    introLead: 'मैं आधिकारिक सरकारी स्रोतों से सटीक और विश्वसनीय जानकारी खोजने में आपकी मदद कर सकता हूँ।',
    introAsk: 'आप मुझसे इनके बारे में पूछ सकते हैं:',
    c1: 'शासन निर्णय (GRs)', c2: 'अधिनियम, नियम और अधिसूचनाएँ',
    c3: 'मंत्रिमंडल के निर्णय', c4: 'न्यायालय के आदेश और निर्णय', c5: 'नीतियाँ, परिपत्र और अधिक',
    aboutTitle: 'MahaGPT के बारे में',
    aboutBody: 'MahaGPT एक एआई-संचालित ज्ञान सहायक है जो नागरिकों और सरकारी अधिकारियों को महाराष्ट्र शासन की प्रामाणिक और अद्यतन जानकारी उपलब्ध कराने के लिए बनाया गया है।',
    f1: 'सुरक्षित एवं<br>विश्वसनीय', f2: 'बहुभाषी<br>समर्थन', f3: 'उपलब्ध<br>24/7',
    placeholder: 'अपना प्रश्न यहाँ लिखें...',
    disclaimer: 'MahaGPT गलत जानकारी दिखा सकता है। कृपया महत्वपूर्ण जानकारी सत्यापित करें।',
    grDesc: 'शासन निर्णय और आदेश देखें',
    acts: 'अधिनियम', actsDesc: 'विधानमंडल द्वारा पारित अधिनियम ब्राउज़ करें',
    cabinet: 'मंत्रिमंडल निर्णय', cabinetDesc: 'मंत्रिमंडल के निर्णय और बैठक परिणाम देखें',
    court: 'न्यायालय आदेश', courtDesc: 'न्यायालय आदेश खोजें और देखें',
    viewMore: 'और देखें', rights: 'सर्वाधिकार सुरक्षित',
    privacy: 'गोपनीयता नीति', terms: 'उपयोग की शर्तें', discl: 'अस्वीकरण',
    access: 'सुगम्यता विवरण', help: 'सहायता', follow: 'हमें फॉलो करें :',
    reply: 'आपके प्रश्न के लिए धन्यवाद! मैं महाराष्ट्र शासन के आधिकारिक स्रोतों से सटीक जानकारी खोज रहा हूँ। (डेमो मोड — लाइव उत्तर के लिए MahaGPT बैकएंड कनेक्ट करें।)'
  },
  mr: {
    tagline: 'एआय ज्ञान सहाय्यक<br>महाराष्ट्र शासन',
    home: 'मुख्यपृष्ठ', about: 'परिचय', resources: 'संसाधने', contact: 'संपर्क',
    heroTitle: 'एआयद्वारे सुशासनाचे<br>सक्षमीकरण',
    heroSub: 'विश्वासार्ह. अचूक. सुलभ.',
    welcome: 'MahaGPT मध्ये आपले स्वागत आहे',
    welcomeSub: 'शासकीय माहितीसाठी आपला एआय सहाय्यक',
    expand: 'विस्तृत करा', clear: 'चॅट साफ करा',
    introLead: 'मी अधिकृत शासकीय स्रोतांमधून अचूक आणि विश्वासार्ह माहिती शोधण्यात आपली मदत करू शकतो.',
    introAsk: 'आपण मला याबद्दल विचारू शकता:',
    c1: 'शासन निर्णय (GRs)', c2: 'अधिनियम, नियम आणि अधिसूचना',
    c3: 'मंत्रिमंडळ निर्णय', c4: 'न्यायालयीन आदेश आणि निकाल', c5: 'धोरणे, परिपत्रके आणि बरेच काही',
    aboutTitle: 'MahaGPT विषयी',
    aboutBody: 'MahaGPT हा एआय-आधारित ज्ञान सहाय्यक असून नागरिक आणि शासकीय अधिकाऱ्यांना महाराष्ट्र शासनाची अस्सल आणि अद्ययावत माहिती उपलब्ध करून देण्यासाठी तयार करण्यात आला आहे.',
    f1: 'सुरक्षित आणि<br>विश्वासार्ह', f2: 'बहुभाषिक<br>समर्थन', f3: 'उपलब्ध<br>24/7',
    placeholder: 'आपला प्रश्न येथे टाइप करा...',
    disclaimer: 'MahaGPT चुकीची माहिती दाखवू शकते. कृपया महत्त्वाची माहिती पडताळून पाहा.',
    grDesc: 'शासन निर्णय आणि आदेश पाहा',
    acts: 'अधिनियम', actsDesc: 'विधिमंडळाने संमत केलेले अधिनियम पाहा',
    cabinet: 'मंत्रिमंडळ निर्णय', cabinetDesc: 'मंत्रिमंडळ निर्णय आणि बैठक निष्कर्ष पाहा',
    court: 'न्यायालयीन आदेश', courtDesc: 'न्यायालयीन आदेश शोधा आणि पाहा',
    viewMore: 'अधिक पाहा', rights: 'सर्व हक्क राखीव',
    privacy: 'गोपनीयता धोरण', terms: 'वापराच्या अटी', discl: 'अस्वीकरण',
    access: 'सुगम्यता निवेदन', help: 'मदत', follow: 'आम्हाला फॉलो करा :',
    reply: 'आपल्या प्रश्नाबद्दल धन्यवाद! मी महाराष्ट्र शासनाच्या अधिकृत स्रोतांमधून अचूक माहिती शोधत आहे. (डेमो मोड — थेट उत्तरांसाठी MahaGPT बॅकएंड जोडा.)'
  }
};

let lang = localStorage.getItem('mahagpt_lang') || 'en';

function setLang(l) {
  lang = l;
  localStorage.setItem('mahagpt_lang', l);
  document.querySelectorAll('#langSeg button').forEach(function (b) {
    b.classList.toggle('active', b.dataset.lang === l);
  });
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    const k = el.dataset.i18n;
    if (i18n[l][k] !== undefined) el.innerHTML = i18n[l][k];
  });
  const inp = document.getElementById('chatInput');
  if (inp) inp.placeholder = i18n[l].placeholder;
}

/* ---------- Mobile nav ---------- */
function toggleNav() {
  const links = document.querySelector('.nav-links');
  if (links) links.classList.toggle('open');
}

/* ---------- Init on page load ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const savedFs = parseInt(localStorage.getItem('mahagpt_fs'), 10);
  if (savedFs) {
    fs = savedFs;
    document.documentElement.style.setProperty('--fs-base', fs + 'px');
  }
  setLang(lang);
});

/* =========================================================
   GIGW 3.0 additions
   ========================================================= */

/* ---- High contrast / dark view toggle ---- */
function toggleContrast() {
  const on = document.documentElement.classList.toggle('contrast-filter');
  localStorage.setItem('mahagpt_contrast', on ? '1' : '0');
}

/* ---- Site search (demo: redirects to sitemap with query) ---- */
function siteSearch(e) {
  if (e) e.preventDefault();
  const q = document.getElementById('siteSearch');
  if (q && q.value.trim()) {
    // TODO: point this to your real search results page / API
    window.location.href = 'sitemap.html?q=' + encodeURIComponent(q.value.trim());
  }
  return false;
}

/* ---- Visitor counter (demo — replace with server-side counter/analytics) ---- */
function initVisitorCounter() {
  const el = document.getElementById('visitorCount');
  if (!el) return;
  let n = parseInt(localStorage.getItem('mahagpt_visits') || '102384', 10);
  n += 1;
  localStorage.setItem('mahagpt_visits', n);
  el.textContent = n.toLocaleString('en-IN');
}

document.addEventListener('DOMContentLoaded', function () {
  if (localStorage.getItem('mahagpt_contrast') === '1') {
    document.documentElement.classList.add('contrast-filter');
  }
  initVisitorCounter();
});
