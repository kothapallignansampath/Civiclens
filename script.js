// CivicLens demo interactions — all dashboard values are illustrative prototype data.
const navLinks = document.querySelectorAll('.nav-link');
const currentPage = document.getElementById('currentPage');
navLinks.forEach(link => link.addEventListener('click', () => {
  navLinks.forEach(item => item.classList.remove('active'));
  link.classList.add('active');
  if (currentPage) currentPage.textContent = link.textContent.trim();
  document.getElementById('sidebar').classList.remove('open');
}));

const menuToggle = document.getElementById('menuToggle');
menuToggle?.addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));

document.getElementById('dismissNotice')?.addEventListener('click', () => {
  document.querySelector('.notice').style.display = 'none';
});

document.getElementById('languageBtn')?.addEventListener('click', () => {
  const btn = document.getElementById('languageBtn');
  btn.textContent = btn.textContent === 'తెలుగు' ? 'English' : 'తెలుగు';
  alert('Language switching is a prototype interaction. Full translations can be added to the content.');
});

// Search and filter the sample dataset catalogue.
const datasetSearch = document.getElementById('datasetSearch');
const themeFilter = document.getElementById('themeFilter');
const datasetRows = [...document.querySelectorAll('#datasetRows tr')];
function filterDatasets() {
  const query = (datasetSearch.value || '').toLowerCase().trim();
  const theme = themeFilter.value;
  let visible = 0;
  datasetRows.forEach(row => {
    const matchesText = row.textContent.toLowerCase().includes(query);
    const matchesTheme = theme === 'all' || row.children[1].textContent.trim() === theme;
    row.hidden = !(matchesText && matchesTheme);
    if (!row.hidden) visible++;
  });
  document.getElementById('noResults').hidden = visible !== 0;
}
datasetSearch?.addEventListener('input', filterDatasets);
themeFilter?.addEventListener('change', filterDatasets);

// Interactive illustrative city-zone markers.
document.querySelectorAll('.map-pin').forEach(pin => pin.addEventListener('click', () => {
  document.getElementById('mapTooltip').textContent = `${pin.dataset.zone} zone · Illustrative map marker`;
}));

// Demo-only assistant. It responds from the sample figures visible on this page.
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');
const chatWindow = document.getElementById('chatWindow');
function addChat(text, who='bot') {
  const message = document.createElement('div');
  message.className = `chat-message ${who}`;
  if (who === 'bot') {
    const icon = document.createElement('span'); icon.textContent = '✧';
    message.appendChild(icon);
  }
  const p = document.createElement('p'); p.textContent = text;
  message.appendChild(p); chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}
function answerQuestion(question) {
  const q = question.toLowerCase();
  if (q.includes('budget') || q.includes('allocat') || q.includes('spend')) {
    return 'The illustrative FY 2025–26 development budget is ₹4,860 crore, with ₹3,646 crore reported spent. The largest sample allocation is Roads & Transport (₹1,420 crore), followed by Water & Sanitation (₹980 crore).';
  }
  if (q.includes('progress') || q.includes('project') || q.includes('sector')) {
    return 'In the sample tracker, Parks & Recreation shows 90% mean completion, Waste Management 71%, Education and Roads & Transport 63% each. Water Supply is shown at 32%.';
  }
  if (q.includes('quality') || q.includes('outdat') || q.includes('dataset') || q.includes('refresh')) {
    return 'The prototype catalogue lists 18 datasets: 6 are marked outdated and 7 incomplete. The dashboard shows 5 recent sample updates. These are illustrative records, not official live data.';
  }
  if (q.includes('zone') || q.includes('map') || q.includes('area')) {
    return 'The prototype covers 8 GVMC zones, with the overview extending from Gajuwaka to Bheemunipatnam. Select a marker in the City Map section to see its sample zone label.';
  }
  return 'I can answer questions about the sample budget, infrastructure progress, GVMC zones and dataset quality. Try one of the suggested questions below.';
}
chatForm?.addEventListener('submit', event => {
  event.preventDefault();
  const question = chatInput.value.trim();
  if (!question) return;
  addChat(question, 'user');
  chatInput.value = '';
  setTimeout(() => addChat(answerQuestion(question)), 250);
});
document.querySelectorAll('.suggestions button').forEach(button => button.addEventListener('click', () => {
  const question = button.dataset.question;
  addChat(question, 'user');
  setTimeout(() => addChat(answerQuestion(question)), 250);
}));

// Download the visible prototype summary as a CSV file.
document.getElementById('downloadReport')?.addEventListener('click', () => {
  const rows = [
    ['CivicLens — Visakhapatnam governance snapshot'],
    ['Metric','Illustrative value'],
    ['Datasets catalogued','18'],
    ['Infrastructure projects','12'],
    ['Development budget FY 2025-26','₹4,860 Cr'],
    ['Reported spend','₹3,646 Cr'],
    ['Outdated datasets','6'],
    ['Incomplete datasets','7'],
    ['GVMC zones covered','8'],
    [],
    ['Sector','Mean completion'],
    ['Parks & Recreation','90%'],
    ['Waste Management','71%'],
    ['Education','63%'],
    ['Roads & Transport','63%'],
    ['Public Health','55%'],
    ['Drainage','39%'],
    ['Water Supply','32%'],
    [],
    ['Disclaimer','All figures are illustrative hackathon prototype data, not verified official statistics.']
  ];
  const csv = rows.map(row => row.map(cell => `"${String(cell ?? '').replaceAll('"','""')}"`).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff' + csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'civiclens-visakhapatnam-report.csv';
  document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
});

// Highlight the currently visible navigation section while scrolling.
const sections = [...document.querySelectorAll('main section[id]')];
const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
  if (!visible) return;
  const matching = document.querySelector(`.nav-link[href="#${visible.target.id}"]`);
  if (matching) {
    navLinks.forEach(link => link.classList.toggle('active', link === matching));
    currentPage.textContent = matching.textContent.trim();
  }
}, {rootMargin:'-18% 0px -68% 0px', threshold:[0,.2,.5]});
sections.forEach(section => observer.observe(section));
