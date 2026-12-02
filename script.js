/* ============ Маълумот ============ */
var KEY = "clinic_v2";
var DEPTS = ["Терапия", "Кардиология", "Неврология", "Педиатрия", "Стоматология", "Офтальмология", "Хирургия", "Гинекология"];
var DEPT_ICON = { "Терапия": "🩺", "Кардиология": "❤️", "Неврология": "🧠", "Педиатрия": "🧒", "Стоматология": "🦷", "Офтальмология": "👁️", "Хирургия": "🔪", "Гинекология": "🌸" };
var S = { isAdmin: false, q: "", dept: "", pq: "" };
var DB;

function seed() {
  DB = {
    pass: "admin123",
    doctors: [
      { id: 1, name: "Рустам Алиев", dept: "Терапия", phone: "+992 900 11 22 33", exp: 15, sch: "Дш–Ҷм 09:00–15:00" },
      { id: 2, name: "Мадина Каримова", dept: "Кардиология", phone: "+992 900 44 55 66", exp: 12, sch: "Дш–Ҷм 10:00–16:00" },
      { id: 3, name: "Фаррух Саидов", dept: "Неврология", phone: "+992 900 77 88 99", exp: 9, sch: "Дш–Пш 08:00–14:00" },
      { id: 4, name: "Зарина Раҳимова", dept: "Педиатрия", phone: "+992 901 12 34 56", exp: 7, sch: "Дш–Шн 09:00–17:00" },
      { id: 5, name: "Далер Назаров", dept: "Стоматология", phone: "+992 901 23 45 67", exp: 11, sch: "Дш–Ҷм 10:00–18:00" },
      { id: 6, name: "Нигора Шарифова", dept: "Офтальмология", phone: "+992 902 34 56 78", exp: 14, sch: "Сш–Шн 09:00–15:00" },
      { id: 7, name: "Бахтиёр Холов", dept: "Хирургия", phone: "+992 902 45 67 89", exp: 20, sch: "Дш–Ҷм 08:00–13:00" },
      { id: 8, name: "Шаҳноза Мирзоева", dept: "Гинекология", phone: "+992 903 56 78 90", exp: 10, sch: "Дш–Ҷм 09:00–16:00" },
      { id: 9, name: "Умеди Ёров", dept: "Терапия", phone: "+992 903 67 89 01", exp: 5, sch: "Дш–Шн 12:00–19:00" },
      { id: 10, name: "Лайло Гулов", dept: "Кардиология", phone: "+992 904 78 90 12", exp: 18, sch: "Сш–Ҷм 09:00–14:00" }
    ],
    patients: [
      { id: 101, name: "Азизов Комрон", phone: "+992 927 10 20 30", age: 34, date: "01.12.2026" },
      { id: 102, name: "Маҳмудова Сарвиноз", phone: "+992 927 20 30 40", age: 28, date: "01.12.2026" },
      { id: 103, name: "Неъматов Фирӯз", phone: "+992 928 30 40 50", age: 52, date: "30.11.2026" },
      { id: 104, name: "Юсупова Дилрабо", phone: "+992 928 40 50 60", age: 41, date: "30.11.2026" },
      { id: 105, name: "Ҷӯраев Сино", phone: "+992 929 50 60 70", age: 9, date: "29.11.2026" },
      { id: 106, name: "Раҷабова Мавзуна", phone: "+992 929 60 70 80", age: 63, date: "29.11.2026" },
      { id: 107, name: "Саидов Мирзо", phone: "+992 930 70 80 90", age: 37, date: "28.11.2026" },
      { id: 108, name: "Назарова Фарангис", phone: "+992 930 80 90 10", age: 25, date: "28.11.2026" }
    ],
    appts: [
      { id: 201, patient: "Азизов Комрон", phone: "+992 927 10 20 30", docId: 1, date: "2026-12-03", status: "wait" },
      { id: 202, patient: "Маҳмудова Сарвиноз", phone: "+992 927 20 30 40", docId: 8, date: "2026-12-03", status: "wait" },
      { id: 203, patient: "Неъматов Фирӯз", phone: "+992 928 30 40 50", docId: 2, date: "2026-12-02", status: "ok" },
      { id: 204, patient: "Ҷӯраев Сино", phone: "+992 929 50 60 70", docId: 4, date: "2026-12-02", status: "ok" },
      { id: 205, patient: "Раҷабова Мавзуна", phone: "+992 929 60 70 80", docId: 6, date: "2026-12-01", status: "no" }
    ],
    reviews: [
      { id: 301, name: "Комрон", stars: 5, text: "Духтурон хеле меҳрубонанд, тез хизмат карданд." },
      { id: 302, name: "Сарвиноз", stars: 5, text: "Клиникаи тоза ва қулай. Ташаккур!" },
      { id: 303, name: "Фирӯз", stars: 4, text: "Хуб буд, танҳо каме навбат интизор шудам." }
    ]
  };
}

function load() {
  try {
    var s = localStorage.getItem(KEY);
    if (s) DB = JSON.parse(s); else seed();
  } catch (e) { seed(); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }

/* ============ Ёрдамчиҳо ============ */
function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
}
function uid() { return Date.now() + Math.floor(Math.random() * 1000); }
function initials(n) { return n.split(" ").map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase(); }
function docName(id) { var d = DB.doctors.filter(function (x) { return x.id == id; })[0]; return d ? d.name : "—"; }
function today() { return new Date().toLocaleDateString("ru-RU"); }
var STATUS = { wait: ["Интизорӣ", "st-wait"], ok: ["Қабул шуд", "st-ok"], no: ["Бекор шуд", "st-no"] };

function lockedView() {
  return '<div class="panel locked"><div class="big">🔐</div><h2>Ин равзана барои админ аст</h2>' +
    '<p class="sub">Барои дидани маълумот аввал ба системаи админ дароед.</p>' +
    '<a href="#admin"><button class="btn">Вуруд ба админ</button></a></div>';
}

/* ============ Modal ============ */
var onSave = null;
function openModal(title, body, saveFn) {
  $("mTitle").textContent = title;
  $("mBody").innerHTML = body;
  onSave = saveFn;
  $("modal").hidden = false;
}
function closeModal() { $("modal").hidden = true; onSave = null; }
$("mCancel").onclick = closeModal;
$("mSave").onclick = function () { if (onSave && onSave() !== false) closeModal(); };

/* ============ Равзанаҳо ============ */
var NAV = [
  ["home", "🏠", "Асосӣ", false],
  ["doctors", "👨‍⚕️", "Духтурон", false],
  ["patients", "🧑", "Беморон", true],
  ["register", "📝", "Сабти ном", false],
  ["appts", "📅", "Қабулҳо", true],
  ["depts", "🏥", "Шӯъбаҳо", false],
  ["reviews", "⭐", "Шарҳҳо", false],
  ["admin", "🔐", "Админ", false]
];
var TITLES = {
  home: "Асосӣ", doctors: "Духтурон", patients: "Беморон", register: "Сабти ном (бемор)",
  appts: "Қабулҳо", depts: "Шӯъбаҳо", reviews: "Шарҳҳо", admin: "Админ"
};

var VIEWS = {};
var BIND = {};

/* ---- Асосӣ ---- */
VIEWS.home = function () {
  var wait = DB.appts.filter(function (a) { return a.status == "wait"; }).length;
  var avg = DB.reviews.length ? (DB.reviews.reduce(function (s, r) { return s + r.stars; }, 0) / DB.reviews.length).toFixed(1) : "—";
  return '<div class="stats">' +
    '<div class="stat"><b>' + DB.doctors.length + '</b><span>Духтурон</span></div>' +
    '<div class="stat"><b>' + DB.patients.length + '</b><span>Беморон</span></div>' +
    '<div class="stat"><b>' + wait + '</b><span>Қабулҳои интизорӣ</span></div>' +
    '<div class="stat"><b>' + avg + ' ★</b><span>Баҳои миёна</span></div></div>' +
    '<div class="panel"><h2>Ба клиникаи «Шифо» хуш омадед</h2>' +
    '<p>Духтурони бомаҳорат, қабули қулай ва ғамхорӣ ба ҳар як бемор. Аз менюи чап равзанаи лозимаро интихоб кунед.</p>' +
    '<a href="#register"><button class="btn">Сабти ном</button></a> ' +
    '<a href="#doctors"><button class="btn sec">Духтуронро дидан</button></a></div>' +
    '<div class="panel"><h2>Шӯъбаҳо</h2><div class="grid">' +
    DEPTS.map(function (d) {
      var n = DB.doctors.filter(function (x) { return x.dept == d; }).length;
      return '<div class="card"><h3>' + DEPT_ICON[d] + ' ' + d + '</h3><span class="sub">' + n + ' духтур</span></div>';
    }).join("") + '</div></div>';
};

/* ---- Духтурон ---- */
function doctorCards() {
  var q = S.q.toLowerCase();
  var list = DB.doctors.filter(function (d) {
    return (!S.dept || d.dept == S.dept) && (!q || (d.name + " " + d.phone + " " + d.dept).toLowerCase().indexOf(q) > -1);
  });
  if (!list.length) return '<p class="empty">Духтур ёфт нашуд.</p>';
  return '<div class="grid">' + list.map(function (d) {
    return '<div class="card"><div class="doc-head"><div class="ava">' + esc(initials(d.name)) + '</div>' +
      '<div><h3>' + esc(d.name) + '</h3><span class="tag">' + esc(d.dept) + '</span></div></div>' +
      '<p>📞 <a href="tel:' + esc(d.phone.replace(/\s/g, "")) + '">' + esc(d.phone) + '</a></p>' +
      '<p>🎓 Собиқаи корӣ: ' + esc(d.exp) + ' сол</p>' +
      '<p>🕒 ' + esc(d.sch) + '</p>' +
      (S.isAdmin ? '<button class="btn red sm" data-act="delDoc" data-id="' + d.id + '">Нест кардан</button>' : '') +
      '</div>';
  }).join("") + '</div>';
}
VIEWS.doctors = function () {
  return '<div class="row"><input id="dq" placeholder="🔍 Ҷустуҷӯ: ном ё телефон..." value="' + esc(S.q) + '">' +
    '<select id="dd"><option value="">Ҳама шӯъбаҳо</option>' +
    DEPTS.map(function (d) { return '<option' + (S.dept == d ? " selected" : "") + '>' + d + '</option>'; }).join("") + '</select>' +
    (S.isAdmin ? '<button class="btn" data-act="addDoc">+ Духтур илова кардан</button>' : '') + '</div>' +
    '<div id="dlist">' + doctorCards() + '</div>';
};
BIND.doctors = function () {
  $("dq").oninput = function () { S.q = this.value; $("dlist").innerHTML = doctorCards(); };
  $("dd").onchange = function () { S.dept = this.value; $("dlist").innerHTML = doctorCards(); };
};

/* ---- Беморон (админ) ---- */
function patientRows() {
  var q = S.pq.toLowerCase();
  var list = DB.patients.filter(function (p) { return !q || (p.name + " " + p.phone).toLowerCase().indexOf(q) > -1; });
  if (!list.length) return '<p class="empty">Бемор ёфт нашуд.</p>';
  return '<div class="wrap"><table><tr><th>№</th><th>Ному насаб</th><th>Телефон</th><th>Синну сол</th><th>Сана</th><th></th></tr>' +
    list.map(function (p, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(p.name) + '</td><td>' + esc(p.phone) + '</td><td>' + esc(p.age || "—") +
        '</td><td>' + esc(p.date) + '</td><td><button class="btn red sm" data-act="delPat" data-id="' + p.id + '">Нест кардан</button></td></tr>';
    }).join("") + '</table></div>';
}
VIEWS.patients = function () {
  if (!S.isAdmin) return lockedView();
  return '<div class="row"><input id="pq" placeholder="🔍 Ҷустуҷӯ: ном ё телефон..." value="' + esc(S.pq) + '">' +
    '<button class="btn" data-act="addPat">+ Бемор илова кардан</button></div>' +
    '<div class="panel" id="plist">' + patientRows() + '</div>';
};
BIND.patients = function () {
  if (!S.isAdmin) return;
  $("pq").oninput = function () { S.pq = this.value; $("plist").innerHTML = patientRows(); };
};

/* ---- Сабти ном ---- */
VIEWS.register = function () {
  return '<div class="panel form"><h2>Ба қабул навишта шудан</h2>' +
    '<label>Ному насаб</label><input id="rn">' +
    '<label>Рақами телефон</label><input id="rp" type="tel" placeholder="+992 ...">' +
    '<label>Синну сол</label><input id="ra" type="number" min="0" max="120">' +
    '<label>Духтур</label><select id="rd">' +
    DB.doctors.map(function (d) { return '<option value="' + d.id + '">' + esc(d.name) + ' — ' + esc(d.dept) + '</option>'; }).join("") + '</select>' +
    '<label>Санаи қабул</label><input id="rdt" type="date">' +
    '<button class="btn" id="rb">Сабт кардан</button><div class="msg" id="rm"></div></div>';
};
BIND.register = function () {
  $("rb").onclick = function () {
    var n = $("rn").value.trim(), p = $("rp").value.trim(), dt = $("rdt").value;
    var m = $("rm");
    if (!n || !p || !dt) { m.className = "msg err"; m.textContent = "Ном, телефон ва санаро пур кунед."; return; }
    DB.patients.push({ id: uid(), name: n, phone: p, age: $("ra").value, date: today() });
    DB.appts.push({ id: uid(), patient: n, phone: p, docId: $("rd").value, date: dt, status: "wait" });
    save();
    $("rn").value = $("rp").value = $("ra").value = $("rdt").value = "";
    m.className = "msg"; m.textContent = "Сабт шуд! Мо бо шумо тамос мегирем.";
  };
};

/* ---- Қабулҳо (админ) ---- */
VIEWS.appts = function () {
  if (!S.isAdmin) return lockedView();
  if (!DB.appts.length) return '<p class="empty">Қабул нест.</p>';
  return '<div class="panel"><div class="wrap"><table><tr><th>Бемор</th><th>Телефон</th><th>Духтур</th><th>Сана</th><th>Ҳолат</th><th></th></tr>' +
    DB.appts.map(function (a) {
      return '<tr><td>' + esc(a.patient) + '</td><td>' + esc(a.phone) + '</td><td>' + esc(docName(a.docId)) + '</td><td>' + esc(a.date) + '</td>' +
        '<td><select data-status="' + a.id + '">' +
        Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (a.status == k ? " selected" : "") + '>' + STATUS[k][0] + '</option>'; }).join("") +
        '</select></td><td><button class="btn red sm" data-act="delAppt" data-id="' + a.id + '">Нест кардан</button></td></tr>';
    }).join("") + '</table></div></div>';
};

/* ---- Шӯъбаҳо ---- */
VIEWS.depts = function () {
  return '<div class="grid">' + DEPTS.map(function (d) {
    var list = DB.doctors.filter(function (x) { return x.dept == d; });
    return '<div class="card"><h3>' + DEPT_ICON[d] + ' ' + d + '</h3><p class="sub">' + list.length + ' духтур</p>' +
      '<p>' + (list.map(function (x) { return esc(x.name); }).join(", ") || "—") + '</p>' +
      '<button class="btn sm" data-act="goDept" data-d="' + d + '">Духтуронро дидан</button></div>';
  }).join("") + '</div>';
};

/* ---- Шарҳҳо ---- */
VIEWS.reviews = function () {
  return '<div class="panel form"><h2>Шарҳи худро гузоред</h2>' +
    '<label>Номи шумо</label><input id="vn">' +
    '<label>Баҳо</label><select id="vs"><option value="5">5 ★★★★★</option><option value="4">4 ★★★★</option><option value="3">3 ★★★</option><option value="2">2 ★★</option><option value="1">1 ★</option></select>' +
    '<label>Шарҳ</label><textarea id="vt" rows="3"></textarea>' +
    '<button class="btn" id="vb">Фиристодан</button><div class="msg err" id="vm"></div></div>' +
    (DB.reviews.length ? '<div class="grid">' + DB.reviews.map(function (r) {
      return '<div class="card"><span class="star">' + "★".repeat(r.stars) + "☆".repeat(5 - r.stars) + '</span><h3>' + esc(r.name) + '</h3><p>' + esc(r.text) + '</p>' +
        (S.isAdmin ? '<button class="btn red sm" data-act="delRev" data-id="' + r.id + '">Нест кардан</button>' : '') + '</div>';
    }).join("") + '</div>' : '<p class="empty">Аввалин шарҳро шумо гузоред.</p>');
};
BIND.reviews = function () {
  $("vb").onclick = function () {
    var n = $("vn").value.trim(), t = $("vt").value.trim();
    if (!n || !t) { $("vm").textContent = "Ном ва шарҳро нависед."; return; }
    DB.reviews.unshift({ id: uid(), name: n, stars: +$("vs").value, text: t });
    save(); route();
  };
};

/* ---- Админ ---- */
VIEWS.admin = function () {
  if (!S.isAdmin) {
    return '<div class="panel form"><h2>Вуруди админ</h2><label>Рамз</label><input id="ap" type="password">' +
      '<button class="btn" id="ab">Даромадан</button><div class="msg err" id="am"></div>' +
      '<p class="sub">Рамзи пешфарз: admin123</p></div>';
  }
  return '<div class="panel"><h2>Шумо админ ҳастед ✅</h2>' +
    '<p>Акнун ҳамаи равзанаҳо кушода аст: Беморон, Қабулҳо, илова ва нест кардан.</p>' +
    '<button class="btn sec" id="lo">Баромадан</button></div>' +
    '<div class="panel form"><h2>Иваз кардани рамз</h2><label>Рамзи нав</label><input id="np" type="password">' +
    '<button class="btn" id="cp">Нигоҳ доштан</button><div class="msg" id="cm"></div></div>' +
    '<div class="panel"><h2>Барқарор кардани маълумот</h2><p class="sub">Ҳамаи маълумот ба намунаи аввала бармегардад.</p>' +
    '<button class="btn red" id="rs">Барқарор кардан</button></div>';
};
BIND.admin = function () {
  if (!S.isAdmin) {
    var go = function () {
      if ($("ap").value == DB.pass) { S.isAdmin = true; route(); }
      else $("am").textContent = "Рамз нодуруст аст.";
    };
    $("ab").onclick = go;
    $("ap").onkeydown = function (e) { if (e.key == "Enter") go(); };
    return;
  }
  $("lo").onclick = function () { S.isAdmin = false; route(); };
  $("cp").onclick = function () {
    var v = $("np").value.trim();
    if (v.length < 4) { $("cm").className = "msg err"; $("cm").textContent = "Рамз бояд на кам аз 4 аломат бошад."; return; }
    DB.pass = v; save(); $("np").value = ""; $("cm").className = "msg"; $("cm").textContent = "Рамз иваз шуд.";
  };
  $("rs").onclick = function () {
    if (confirm("Ҳамаи маълумот тоза мешавад. Идома медиҳед?")) { var p = DB.pass; seed(); DB.pass = p; save(); route(); }
  };
};

/* ============ Амалҳои умумӣ (клик) ============ */
document.addEventListener("click", function (e) {
  var b = e.target.closest("[data-act]");
  if (!b) return;
  var a = b.dataset.act, id = b.dataset.id;

  if (a == "delDoc" && confirm("Духтур нест карда шавад?")) {
    DB.doctors = DB.doctors.filter(function (x) { return x.id != id; }); save(); route();
  }
  if (a == "delPat" && confirm("Бемор нест карда шавад?")) {
    DB.patients = DB.patients.filter(function (x) { return x.id != id; }); save(); route();
  }
  if (a == "delAppt" && confirm("Қабул нест карда шавад?")) {
    DB.appts = DB.appts.filter(function (x) { return x.id != id; }); save(); route();
  }
  if (a == "delRev" && confirm("Шарҳ нест карда шавад?")) {
    DB.reviews = DB.reviews.filter(function (x) { return x.id != id; }); save(); route();
  }
  if (a == "goDept") { S.dept = b.dataset.d; S.q = ""; location.hash = "#doctors"; }

  if (a == "addDoc") {
    openModal("Духтури нав",
      '<label>Ному насаб</label><input id="md_n">' +
      '<label>Шӯъба</label><select id="md_d">' + DEPTS.map(function (d) { return "<option>" + d + "</option>"; }).join("") + '</select>' +
      '<label>Телефон</label><input id="md_p" type="tel" placeholder="+992 ...">' +
      '<label>Собиқаи корӣ (сол)</label><input id="md_e" type="number" min="0">' +
      '<label>Ҷадвали кор</label><input id="md_s" placeholder="Дш–Ҷм 09:00–15:00">',
      function () {
        var n = $("md_n").value.trim(), p = $("md_p").value.trim();
        if (!n || !p) { alert("Ном ва телефонро пур кунед."); return false; }
        DB.doctors.push({ id: uid(), name: n, dept: $("md_d").value, phone: p, exp: $("md_e").value || 0, sch: $("md_s").value || "—" });
        save(); route();
      });
  }
  if (a == "addPat") {
    openModal("Бемори нав",
      '<label>Ному насаб</label><input id="mp_n">' +
      '<label>Телефон</label><input id="mp_p" type="tel" placeholder="+992 ...">' +
      '<label>Синну сол</label><input id="mp_a" type="number" min="0">',
      function () {
        var n = $("mp_n").value.trim(), p = $("mp_p").value.trim();
        if (!n || !p) { alert("Ном ва телефонро пур кунед."); return false; }
        DB.patients.push({ id: uid(), name: n, phone: p, age: $("mp_a").value, date: today() });
        save(); route();
      });
  }
});

/* Тағйири ҳолати қабул */
document.addEventListener("change", function (e) {
  var id = e.target.dataset && e.target.dataset.status;
  if (!id) return;
  DB.appts.forEach(function (x) { if (x.id == id) x.status = e.target.value; });
  save();
});

/* ============ Роутер ============ */
function route() {
  var h = (location.hash || "#home").slice(1);
  if (!VIEWS[h]) h = "home";

  $("nav").innerHTML = NAV.map(function (n) {
    return '<a href="#' + n[0] + '" class="' + (n[0] == h ? "on" : "") + '"><span class="ic">' + n[1] + '</span>' + n[2] +
      (n[3] && !S.isAdmin ? '<span class="lock">🔒</span>' : '') + '</a>';
  }).join("");

  $("title").textContent = TITLES[h];
  $("badge").textContent = S.isAdmin ? "Админ" : "Меҳмон";
  $("badge").className = "badge" + (S.isAdmin ? " admin" : "");
  $("sideFoot").textContent = "© 2026 Клиникаи «Шифо»";

  $("view").innerHTML = VIEWS[h]();
  if (BIND[h]) BIND[h]();
  window.scrollTo(0, 0);
}

load();
window.addEventListener("hashchange", route);
route();