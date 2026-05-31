
// ============================================================
//  FILES DATABASE
//  HOW TO ADD YOUR FILE:
//  1. Upload your file to your GitHub repo (e.g. /files/ folder)
//  2. Copy the block below and fill in your details
//  3. The "path" is the URL or relative path to your file
//  4. Save and push — done!
// ============================================================

var FILES = [
  // ---- EXAMPLE FILES — replace or add yours below ----
{
  id: 1,
  name: "forza.rar",
  desc: "Forza Horizon",
  category: "software",
  size: "10.400 KB",
  sizeBytes: 2516582,
  date: "2026-05-30",
  path: "files/forza.rar",
  downloads: 0
},
  {
    id: 2,
    name: "Windows-RAT.rar",
    desc: "yoriq noma!! rat file uchun biz sizga yoriq noma bera olmaymiz",
    category: "docs",
    size: "289.323 KB",
    sizeBytes: 289.323,
    date: "28-05-2026",
    path: "files/Windows-RAT.rar",
    downloads: 0
  },
  {
    id: 3,
    name: "unlock.rar",
    desc: "Encryption",
    category: "other",
    size: "14.372 KB",
    sizeBytes: 348160,
    date: "31.05.2026",
    path: "files/unlock.rar",
    downloads: 0
  },
  {
    id: 4,
    name: "my-app-v1.0.exe",
    desc: "My application version 1.0. Windows 7/8/10/11 compatible.",
    category: "software",
    size: "5.1 MB",
    sizeBytes: 5349222,
    date: "2024-01-13",
    path: "files/my-app-v1.0.exe",
    downloads: 0
  },
  {
    id: 5,
    name: "wallpaper-pack.zip",
    desc: "A collection of wallpapers.",
    category: "media",
    size: "18.7 MB",
    sizeBytes: 19607552,
    date: "2024-01-12",
    path: "files/wallpaper-pack.zip",
    downloads: 0
  },
  {
    id: 6,
    name: "scripts-collectionaa.zip",
    desc: "Useful scripts collection.",
    category: "other",
    size: "88 KB",
    sizeBytes: 90112,
    date: "2024-01-10",
    path: "files/scripts-collection.zip",
    downloads: 0
  }
  // ---- ADD MORE FILES HERE ----
];

// ============================================================
//  ICON MAP — file extension → emoji icon
// ============================================================
var ICONS = {
  zip: "🗜", rar: "🗜", "7z": "🗜", tar: "🗜", gz: "🗜",
  exe: "⚙️", msi: "⚙️", dmg: "⚙️", deb: "⚙️", apk: "📱",
  pdf: "📄", doc: "📝", docx: "📝", txt: "📄", xls: "📊", xlsx: "📊",
  mp3: "🎵", wav: "🎵", flac: "🎵", ogg: "🎵",
  mp4: "🎬", avi: "🎬", mkv: "🎬", mov: "🎬",
  jpg: "🖼", jpeg: "🖼", png: "🖼", gif: "🖼", bmp: "🖼", webp: "🖼",
  js: "💾", py: "💾", java: "💾", cpp: "💾", c: "💾", html: "💾", css: "💾",
  iso: "💿", img: "💿"
};
function getIcon(filename) {
  var ext = filename.split('.').pop().toLowerCase();
  return ICONS[ext] || "📁";
}

// ============================================================
//  STATE
// ============================================================
var currentCat = 'all';
var currentSearch = '';
var PAGE_SIZE = 10;
var currentPage = 1;

// ============================================================
//  FILTER + RENDER
// ============================================================
function getFiltered() {
  return FILES.filter(function(f) {
    var catOk = currentCat === 'all' || f.category === currentCat;
    var q = currentSearch.toLowerCase();
    var searchOk = !q || f.name.toLowerCase().indexOf(q) >= 0 || f.desc.toLowerCase().indexOf(q) >= 0;
    return catOk && searchOk;
  });
}

function renderList() {
  var filtered = getFiltered();
  var total = filtered.length;
  var pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (currentPage > pages) currentPage = pages;
  var start = (currentPage - 1) * PAGE_SIZE;
  var pageFiles = filtered.slice(start, start + PAGE_SIZE);

  document.getElementById('list-count').textContent = total + ' file' + (total !== 1 ? 's' : '');

  var list = document.getElementById('file-list');
  // Keep header row
  var header = list.querySelector('.header-row');
  list.innerHTML = '';
  list.appendChild(header);

  if (pageFiles.length === 0) {
    var empty = document.createElement('div');
    empty.style.cssText = 'padding:24px;text-align:center;color:#555;font-size:12px;';
    empty.textContent = 'No files found.';
    list.appendChild(empty);
  } else {
    pageFiles.forEach(function(f) {
      var row = document.createElement('div');
      row.className = 'file-row';
      row.innerHTML =
        '<div class="col-icon"><span class="file-icon">' + getIcon(f.name) + '</span></div>' +
        '<div class="col-name">' +
          '<a class="file-name" href="#" onclick="openModal(' + f.id + ');return false;">' + escHtml(f.name) + '</a>' +
          '<span class="file-desc">' + escHtml(f.desc) + '</span>' +
        '</div>' +
        '<div class="col-size">' + escHtml(f.size) + '</div>' +
        '<div class="col-date">' + escHtml(f.date) + '</div>' +
        '<div class="col-dl">' +
          '<a class="btn-dl" href="' + escHtml(f.path) + '" download onclick="countDownload(' + f.id + ')">&#8659; Download</a>' +
          '<span class="dl-count">' + f.downloads + ' dl</span>' +
        '</div>';
      list.appendChild(row);
    });
  }

  renderPagination(pages);
  updateStats();
}

function renderPagination(pages) {
  var pg = document.getElementById('pagination');
  if (pages <= 1) { pg.innerHTML = ''; return; }
  var html = '<span>Page:</span>';
  for (var i = 1; i <= pages; i++) {
    html += '<a href="#" onclick="goPage(' + i + ');return false;"' + (i === currentPage ? ' class="cur"' : '') + '>' + i + '</a>';
  }
  pg.innerHTML = html;
}

function goPage(n) {
  currentPage = n;
  renderList();
  window.scrollTo(0, 0);
}

// ============================================================
//  SIDEBAR
// ============================================================
function renderSidebar() {
  // Stats
  document.getElementById('sb-total').textContent = FILES.length;
  document.getElementById('stat-total').textContent = FILES.length;
  document.getElementById('stat-dl').textContent = FILES.reduce(function(a,f){return a+f.downloads;},0);

  // Category counts
  var cats = {software:0, docs:0, media:0, other:0};
  FILES.forEach(function(f){ if(cats[f.category]!==undefined) cats[f.category]++; });
  var catNames = {software:'Software', docs:'Documents', media:'Media', other:'Other'};
  var html = '';
  Object.keys(cats).forEach(function(k){
    html += '<li><a href="#" onclick="filterCat(\'' + k + '\',null);return false;">' + catNames[k] + '</a><span class="cat-badge">' + cats[k] + '</span></li>';
  });
  document.getElementById('cat-sidebar').innerHTML = html;

  // Recent
  var sorted = FILES.slice().sort(function(a,b){ return b.date.localeCompare(a.date); }).slice(0,5);
  var rhtml = sorted.map(function(f){
    return '<div class="recent-item"><a href="#" onclick="openModal(' + f.id + ');return false;">' + escHtml(f.name) + '</a><div class="recent-meta">' + f.size + ' &mdash; ' + f.date + '</div></div>';
  }).join('');
  document.getElementById('recent-sidebar').innerHTML = rhtml;
}

function updateStats() {
  document.getElementById('stat-dl').textContent = FILES.reduce(function(a,f){return a+f.downloads;},0);
}

// ============================================================
//  FILTER ACTIONS
// ============================================================
function filterCat(cat, btn) {
  currentCat = cat;
  currentSearch = '';
  currentPage = 1;
  document.getElementById('search-input').value = '';

  // Tab highlight
  var tabs = document.querySelectorAll('#cat-tabs button');
  tabs.forEach(function(b){ b.classList.remove('active'); });
  if (btn) {
    btn.classList.add('active');
  } else {
    tabs.forEach(function(b){
      if (b.getAttribute('onclick') && b.getAttribute('onclick').indexOf("'" + cat + "'") >= 0) {
        b.classList.add('active');
      }
    });
  }

  var catLabels = {all:'All Files', software:'Software', docs:'Documents', media:'Media', other:'Other'};
  document.getElementById('list-title').textContent = catLabels[cat] || cat;
  document.getElementById('breadcrumb-cur').textContent = catLabels[cat] || cat;
  renderList();
}

function showCat(cat) { filterCat(cat, null); }

function doSearch(e) {
  if (e) e.preventDefault();
  currentSearch = document.getElementById('search-input').value.trim();
  currentCat = 'all';
  currentPage = 1;

  var tabs = document.querySelectorAll('#cat-tabs button');
  tabs.forEach(function(b,i){ b.classList.remove('active'); if(i===0) b.classList.add('active'); });

  document.getElementById('list-title').textContent = currentSearch ? 'Search: ' + currentSearch : 'All Files';
  document.getElementById('breadcrumb-cur').textContent = currentSearch ? 'Search results' : 'All Files';
  renderList();
}

// ============================================================
//  MODAL
// ============================================================
function openModal(id) {
  var f = FILES.filter(function(x){ return x.id === id; })[0];
  if (!f) return;
  document.getElementById('modal-title').textContent = f.name;
  document.getElementById('modal-body').innerHTML =
    '<div class="modal-file-icon">' + getIcon(f.name) + '</div>' +
    '<table class="modal-info-table">' +
      '<tr><td>File name</td><td>' + escHtml(f.name) + '</td></tr>' +
      '<tr><td>Category</td><td style="text-transform:capitalize">' + escHtml(f.category) + '</td></tr>' +
      '<tr><td>File size</td><td>' + escHtml(f.size) + '</td></tr>' +
      '<tr><td>Date added</td><td>' + escHtml(f.date) + '</td></tr>' +
      '<tr><td>Downloads</td><td>' + f.downloads + '</td></tr>' +
    '</table>' +
    '<div class="modal-desc">' + escHtml(f.desc) + '</div>' +
    '<a class="modal-dl-btn" href="' + escHtml(f.path) + '" download onclick="countDownload(' + id + ')">&#8659;&nbsp; Download Free</a>';
  document.getElementById('modal-overlay').className = 'open';
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('modal-overlay') || e.target === document.getElementById('modal-close')) {
    document.getElementById('modal-overlay').className = '';
  }
}

document.addEventListener('keydown', function(e){
  if (e.key === 'Escape') closeModal({target: document.getElementById('modal-overlay')});
});

// ============================================================
//  DOWNLOAD COUNTER  (in-session only — no server needed)
// ============================================================
function countDownload(id) {
  FILES.forEach(function(f){ if (f.id === id) f.downloads++; });
  renderList();
  renderSidebar();
}

// ============================================================
//  HELPERS
// ============================================================
function escHtml(s) {
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

// ============================================================
//  INIT
// ============================================================
renderList();
renderSidebar();
