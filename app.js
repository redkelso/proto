
const data = {
  verseText: "No one has seen God at any time; the only begotten Son, who is in the bosom of the Father, he has made Him known.",
  variants: [
    {
      id: "john1_18_only_begotten_son",
      basePhrase: "only begotten Son",
      displayPhrase: "only begotten Son",
      impact: 4,
      category: "NT Alexandrian",
      source: "Codex Sinaiticus / later Byzantine tradition",
      date: "4th century onward",
      note: "Some manuscripts instead read 'only begotten God,' which changes how the phrase presents Christological emphasis.",
      timeline: [
        {year: "c. 200", event: "Early papyri attest close variant traditions."},
        {year: "4th century", event: "Codex Sinaiticus and Codex Vaticanus become major witnesses in textual criticism."},
        {year: "modern era", event: "Critical editions weigh manuscript age, distribution, and internal evidence."}
      ],
      resources: [
        {type: "Article", title: "Textual Variant in John 1:18"},
        {type: "Lecture", title: "How New Testament Variants Are Evaluated"},
        {type: "Lexicon", title: "Strong’s G3439 monogenes"}
      ]
    },
    {
      id: "john1_18_god",
      basePhrase: "God",
      displayPhrase: "God",
      impact: 2,
      category: "Critical Text",
      source: "Modern eclectic editions",
      date: "modern critical editions",
      note: "The wording is stable in most translations here, but apparatus notes often surface manuscript splits.",
      timeline: [
        {year: "16th century", event: "Printed Greek New Testaments normalize comparison across witnesses."},
        {year: "19th-21st centuries", event: "Critical apparatuses become more detailed and transparent."}
      ],
      resources: [
        {type: "Article", title: "Reading the Critical Apparatus"},
        {type: "Video", title: "Why manuscript families matter"}
      ]
    }
  ],
  filters: {
    "Dead Sea Scrolls": true,
    "LXX": true,
    "Masoretic": true,
    "Vulgate": true,
    "Peshitta": true,
    "Apocrypha": true,
    "NT Alexandrian": true,
    "Critical Text": true
  },
  quotes: [
    {ref:"Exodus 3:14", text:"I AM WHO I AM."},
    {ref:"Exodus 20:12", text:"Honor your father and your mother."},
    {ref:"Deuteronomy 6:5", text:"You shall love the LORD your God with all your heart..."}
  ],
  strongs: {
    code:"G3439",
    lemma:"monogenes",
    meaning:"only begotten; one of a kind; unique son",
    occurrences:["John 1:14","John 1:18","John 3:16","Luke 7:12","Hebrews 11:17"]
  }
};

const verseEl = document.getElementById('verseText');
const variantInfoEl = document.getElementById('variantInfo');
const filtersEl = document.getElementById('filters');
const quotesEl = document.getElementById('quotesPanel');
const strongsEl = document.getElementById('strongsPanel');
const timelineEl = document.getElementById('timelinePanel');
const speakBtn = document.getElementById('speakBtn');

function renderVerse(){
  let html = data.verseText;
  const activeCategories = Object.entries(data.filters).filter(([,v]) => v).map(([k]) => k);
  const shown = data.variants.filter(v => activeCategories.includes(v.category));

  shown.forEach(v => {
    const replacement = `<span class="variant impact-${v.impact}" data-id="${v.id}">${v.displayPhrase}</span>`;
    html = html.replace(v.basePhrase, replacement);
  });

  verseEl.innerHTML = html;
  document.querySelectorAll('.variant').forEach(el => {
    el.addEventListener('click', () => {
      const variant = data.variants.find(v => v.id === el.dataset.id);
      renderVariantInfo(variant);
    });
  });
}

function renderVariantInfo(variant){
  if(!variant){
    variantInfoEl.innerHTML = '<div class="muted">Tap a highlighted variant to inspect sources, impact, and timeline.</div>';
    return;
  }
  variantInfoEl.innerHTML = `
    <p class="info-row"><strong>Variant:</strong> ${variant.displayPhrase}</p>
    <p class="info-row"><strong>Category:</strong> ${variant.category}</p>
    <p class="info-row"><strong>Source:</strong> ${variant.source}</p>
    <p class="info-row"><strong>Date:</strong> ${variant.date}</p>
    <p class="info-row"><strong>Impact:</strong> <span class="badge impact-${variant.impact}">Level ${variant.impact}</span></p>
    <p class="info-row">${variant.note}</p>
    <div class="resource-list">
      ${variant.resources.map(r => `<div class="resource"><strong>${r.type}:</strong> ${r.title}</div>`).join('')}
    </div>
  `;
  renderTimeline(variant.timeline);
}

function renderFilters(){
  filtersEl.innerHTML = '';
  Object.entries(data.filters).forEach(([name, enabled]) => {
    const chip = document.createElement('label');
    chip.className = 'filter-chip';
    chip.innerHTML = `<input type="checkbox" ${enabled ? 'checked' : ''} data-name="${name}"> ${name}`;
    filtersEl.appendChild(chip);
  });

  filtersEl.querySelectorAll('input').forEach(input => {
    input.addEventListener('change', e => {
      data.filters[e.target.dataset.name] = e.target.checked;
      renderVerse();
    });
  });
}

function renderQuotes(){
  quotesEl.innerHTML = `<div class="quote-list">${
    data.quotes.map(q => `<div class="quote"><strong>${q.ref}</strong><div>${q.text}</div></div>`).join('')
  }</div>`;
}

function renderStrongs(){
  strongsEl.innerHTML = `
    <p><strong>${data.strongs.code}</strong> <code class="inline">${data.strongs.lemma}</code></p>
    <p>${data.strongs.meaning}</p>
    <div class="resource-list">
      ${data.strongs.occurrences.map(o => `<div class="resource">${o}</div>`).join('')}
    </div>
  `;
}

function renderTimeline(items = []){
  if(!items.length){
    timelineEl.innerHTML = '<div class="muted">Select a variant to show its timeline.</div>';
    return;
  }
  timelineEl.innerHTML = `<div class="timeline">${
    items.map(item => `<div class="time-item"><strong>${item.year}</strong><div>${item.event}</div></div>`).join('')
  }</div>`;
}

function speakVerse(){
  const cleaned = verseEl.textContent.replace(/^\d+\s*/, '');
  if(!('speechSynthesis' in window)){
    alert('Speech synthesis is not available in this browser.');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleaned);
  utterance.rate = 0.94;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

document.getElementById('showAllBtn').addEventListener('click', () => {
  Object.keys(data.filters).forEach(k => data.filters[k] = true);
  renderFilters();
  renderVerse();
});

document.getElementById('showNoneBtn').addEventListener('click', () => {
  Object.keys(data.filters).forEach(k => data.filters[k] = false);
  renderFilters();
  renderVerse();
  renderVariantInfo(null);
});

speakBtn.addEventListener('click', speakVerse);

renderFilters();
renderVerse();
renderQuotes();
renderStrongs();
renderTimeline();
