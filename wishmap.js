/* Конструктор карты желаний — Art Therapy Platform */
(function(){
  const R = (ru, kz, uz) => ({ ru, kz, uz });
  const ZONES = [
    ["health", R("Здоровье","Денсаулық","Саломатлик"), "#d9f2e3"],
    ["love", R("Любовь и отношения","Махаббат және қарым-қатынас","Муҳаббат ва муносабатлар"), "#fde2e7"],
    ["family", R("Семья и друзья","Отбасы және достар","Оила ва дўстлар"), "#fff1d6"],
    ["money", R("Деньги и работа","Ақша және жұмыс","Пул ва иш"), "#fff8d6"],
    ["me", R("Я","Мен","Мен"), "#ffffff"],
    ["home", R("Дом","Үй","Уй"), "#ece4df"],
    ["travel", R("Путешествия","Саяхат","Саёҳат"), "#dcf1fb"],
    ["grow", R("Развитие и учёба","Даму және оқу","Ривожланиш ва ўқиш"), "#ebe4f7"],
    ["joy", R("Отдых и радость","Демалыс және қуаныш","Дам олиш ва қувонч"), "#fff3c4"]
  ];
  const TX = {
    ru:{ fmt:"Формат карты", fmts:["A4 альбомный","A4 книжный","A3 альбомный","A3 книжный","A2 (ватман) альбомный","A2 (ватман) книжный"], cut:"🖨️ Распечатать все картинки этой сферы", cutT:"Картинки для карты желаний", fmtHint:"A3 и A2 можно сохранить в PDF и распечатать в копицентре", pick:"Выберите картинки (до 4) или загрузите свои", up:"📷 Загрузить свою картинку", photo:"📷 Загрузить своё фото", cap:"Фраза в настоящем времени, например: «Я путешествую с семьёй»", capMe:"Ваше имя или главное намерение", print:"🖨️ Распечатать / сохранить в PDF", clear:"Очистить карту", ask:"Очистить всю карту желаний?", saved:"Карта сохраняется автоматически на этом устройстве", done:"Готово", title:"Моя карта желаний", tap:"Нажмите на зону, чтобы выбрать картинки", rm:"Убрать" },
    kz:{ fmt:"Карта форматы", fmts:["A4 көлденең","A4 тік","A3 көлденең","A3 тік","A2 (ватман) көлденең","A2 (ватман) тік"], cut:"🖨️ Осы саланың барлық суреттерін басып шығару", cutT:"Тілектер картасына арналған суреттер", fmtHint:"A3 мен A2-ні PDF-ке сақтап, көшіру орталығында басып шығаруға болады", pick:"Суреттерді таңдаңыз (4-ке дейін) немесе өзіңіздікін жүктеңіз", up:"📷 Өз суретіңізді жүктеу", photo:"📷 Өз фотоңызды жүктеу", cap:"Осы шақтағы сөйлем, мысалы: «Мен отбасыммен саяхаттаймын»", capMe:"Атыңыз немесе басты ниетіңіз", print:"🖨️ Басып шығару / PDF-ке сақтау", clear:"Картаны тазалау", ask:"Бүкіл тілектер картасын тазалау керек пе?", saved:"Карта осы құрылғыда автоматты түрде сақталады", done:"Дайын", title:"Менің тілектер картам", tap:"Суреттерді таңдау үшін аймақты басыңыз", rm:"Алып тастау" },
    uz:{ fmt:"Харита формати", fmts:["A4 горизонтал","A4 вертикал","A3 горизонтал","A3 вертикал","A2 (ватман) горизонтал","A2 (ватман) вертикал"], cut:"🖨️ Шу соҳанинг барча расмларини чоп этиш", cutT:"Истаклар харитаси учун расмлар", fmtHint:"A3 ва A2 ни PDF га сақлаб, нусха кўчириш марказида чоп этиш мумкин", pick:"Расмларни танланг (4 тагача) ёки ўзингизникини юкланг", up:"📷 Ўз расмингизни юклаш", photo:"📷 Ўз суратингизни юклаш", cap:"Ҳозирги замондаги жумла, масалан: «Мен оилам билан саёҳат қиламан»", capMe:"Исмингиз ёки асосий ниятингиз", print:"🖨️ Чоп этиш / PDF га сақлаш", clear:"Харитани тозалаш", ask:"Бутун истаклар харитасини тозалаш керакми?", saved:"Харита шу қурилмада автоматик сақланади", done:"Тайёр", title:"Менинг истаклар харитам", tap:"Расмларни танлаш учун ҳудудни босинг", rm:"Олиб ташлаш" }
  };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const L = (o, l) => o[l] || o.ru;

  function key(ctx){ return `wishmap:${ctx.prefix}:${ctx.user || "anon"}`; }
  function load(ctx){ try { return JSON.parse(localStorage.getItem(key(ctx)) || "{}"); } catch(e) { return {}; } }
  function save(ctx, d){ try { localStorage.setItem(key(ctx), JSON.stringify(d)); return true; } catch(e) { alert("Недостаточно места для сохранения картинок"); return false; } }

  function shrink(file, max, cb){
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => {
      const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement("canvas");
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      cb(c.toDataURL("image/jpeg", 0.82)); }; im.src = r.result; };
    r.readAsDataURL(file);
  }

  function cellInner(z, d, lang, big){
    const zone = d[z[0]] || {}, pics = zone.pics || [];
    const imgs = pics.length ? `<div class="wm-pics wm-n${Math.min(pics.length, 4)}">${pics.map(s => `<img src="${esc(s)}" alt="">`).join("")}</div>` : `<div class="wm-empty">${z[0] === "me" ? "🙂" : "＋"}</div>`;
    return `<b>${esc(L(z[1], lang))}</b>${imgs}${zone.cap ? `<i>${esc(zone.cap)}</i>` : ""}`;
  }
  const CSS = `
.wm{margin:12px 0 24px}.wm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:760px}
.wm-cell{border-radius:14px;padding:8px;min-height:150px;display:flex;flex-direction:column;cursor:pointer;color:#2d2f36;border:2px solid transparent;transition:border-color .2s;overflow:hidden}
.wm-cell:hover{border-color:#f07a6a}.wm-cell b{font-size:12px;line-height:1.2;margin-bottom:6px}
.wm-cell i{font-size:11.5px;line-height:1.3;margin-top:6px;font-style:normal;font-weight:600}
.wm-empty{flex:1;display:flex;align-items:center;justify-content:center;font-size:34px;opacity:.45}
.wm-pics{flex:1;display:grid;gap:4px}.wm-pics img{width:100%;height:100%;object-fit:cover;border-radius:8px;min-height:0}
.wm-n1{grid-template-columns:1fr}.wm-n2{grid-template-columns:1fr 1fr}.wm-n3,.wm-n4{grid-template-columns:1fr 1fr;grid-auto-rows:1fr}
.wm-me{background:#fff;border:2px dashed #f07a6a}
.wm-bar{display:flex;gap:10px;flex-wrap:wrap;margin:12px 0}
.wm-panel{margin:10px 0;padding:14px;border-radius:14px;background:rgba(0,0,0,.18);max-width:760px}
.wm-gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin:10px 0}
.wm-gal img{width:100%;border-radius:12px;cursor:pointer;border:3px solid transparent}.wm-gal img.on{border-color:#2bb3a6}
.wm-sel{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.wm-sel div{position:relative}.wm-sel img{width:70px;height:70px;object-fit:cover;border-radius:10px}
.wm-sel button{position:absolute;top:-6px;right:-6px;border:0;border-radius:50%;width:22px;height:22px;background:#f07a6a;color:#fff;cursor:pointer}
@media(max-width:600px){.wm-cell{min-height:112px}.wm-cell b{font-size:10.5px}.wm-cell i{font-size:10px}}`;

  function mount(el){
    const ctx = window.BLANKS_CTX ? window.BLANKS_CTX() : { lang:"ru", prefix:"art" };
    const lang = ctx.lang, T = TX[lang] || TX.ru;
    let d = load(ctx), open = null;
    if (!document.getElementById("wm-style")) { const st = document.createElement("style"); st.id = "wm-style"; st.textContent = CSS; document.head.appendChild(st); }
    function draw(){
      el.innerHTML = `<div class="wm"><p class="muted" style="font-size:14px;margin:0 0 10px">${esc(T.tap)}</p>
        <div class="wm-grid">${ZONES.map(z => `<div class="wm-cell ${z[0] === "me" ? "wm-me" : ""}" data-z="${z[0]}" style="background:${z[2]}">${cellInner(z, d, lang)}</div>`).join("")}</div>
        ${open ? panel(open) : ""}
        <div class="wm-bar" style="align-items:center"><label style="font-size:14px">${esc(T.fmt)}: <select class="wm-fmt" style="margin-left:6px">${T.fmts.map((f,i)=>`<option value="${i}" ${(+d._fmt||0)===i?"selected":""}>${esc(f)}</option>`).join("")}</select></label></div><p class="muted" style="font-size:12.5px;margin:-4px 0 8px">${esc(T.fmtHint)}</p><div class="wm-bar"><button class="btn" data-a="print">${esc(T.print)}</button><button class="btn ghost" data-a="clear">${esc(T.clear)}</button></div>
        <p class="muted" style="font-size:13px">${esc(T.saved)}</p></div>`;
      if (open) el.querySelector(".wm-panel").scrollIntoView({ behavior:"smooth", block:"nearest" });
    }
    function panel(zid){
      const z = ZONES.find(x => x[0] === zid), zone = d[zid] || {}, pics = zone.pics || [];
      const gal = zid === "me" ? "" : `<div class="wm-gal">${Array.from({length:16},(_,k)=>k+1).map(i => { const s = `media/wish/${zid}${i}.svg`; return `<img src="${s}" data-pic="${s}" class="${pics.includes(s) ? "on" : ""}" alt="">`; }).join("")}</div>`;
      return `<div class="wm-panel"><h3 style="margin:0 0 6px">${esc(L(z[1], lang))}</h3>
        ${zid === "me" ? "" : `<p class="muted" style="margin:0;font-size:13px">${esc(T.pick)}</p>`}${gal}
        <div class="wm-sel">${pics.filter(s => s.startsWith("data:")).map(s => `<div><img src="${s}"><button data-rm="${pics.indexOf(s)}" title="${esc(T.rm)}">×</button></div>`).join("")}</div>
        <label class="btn ghost" style="display:inline-block;cursor:pointer">${esc(zid === "me" ? T.photo : T.up)}<input type="file" accept="image/*" hidden data-up="1"></label>
        <input class="wm-cap" placeholder="${esc(zid === "me" ? T.capMe : T.cap)}" value="${esc(zone.cap || "")}" style="width:100%;margin:12px 0 10px;box-sizing:border-box">
        <button class="btn small" data-a="done">${esc(T.done)}</button>${zid === "me" ? "" : ` <button class="btn small ghost" data-a="cut">${esc(T.cut)}</button>`}</div>`;
    }
    function zone(zid){ d[zid] = d[zid] || { pics:[] }; d[zid].pics = d[zid].pics || []; return d[zid]; }
    el.addEventListener("click", e => {
      const c = e.target.closest(".wm-cell"); if (c) { open = open === c.dataset.z ? null : c.dataset.z; draw(); return; }
      const g = e.target.closest("[data-pic]"); if (g && open) { const z = zone(open), s = g.dataset.pic, i = z.pics.indexOf(s);
        if (i >= 0) z.pics.splice(i, 1); else if (z.pics.length < 4) z.pics.push(s); save(ctx, d); draw(); return; }
      const rm = e.target.closest("[data-rm]"); if (rm && open) { zone(open).pics.splice(+rm.dataset.rm, 1); save(ctx, d); draw(); return; }
      const a = e.target.closest("[data-a]"); if (!a) return;
      if (a.dataset.a === "done") { open = null; draw(); }
      if (a.dataset.a === "clear" && confirm(T.ask)) { const f = d._fmt; d = { _fmt:f }; open = null; save(ctx, d); draw(); }
      if (a.dataset.a === "print") printMap();
      if (a.dataset.a === "cut" && open) printCut(open);
    });
    el.addEventListener("change", e => {
      if (e.target.dataset.up && open && e.target.files[0]) {
        const z = zone(open);
        shrink(e.target.files[0], open === "me" ? 700 : 520, url => { if (open === "me") z.pics = [url]; else if (z.pics.length < 4) z.pics.push(url); else z.pics[3] = url; save(ctx, d); draw(); });
      }
    });
    el.addEventListener("change", e => { if (e.target.classList.contains("wm-fmt")) { d._fmt = +e.target.value; save(ctx, d); } });
    el.addEventListener("input", e => { if (e.target.classList.contains("wm-cap") && open) { zone(open).cap = e.target.value; save(ctx, d);
      const cell = el.querySelector(`.wm-cell[data-z="${open}"]`); if (cell) cell.innerHTML = cellInner(ZONES.find(x => x[0] === open), d, lang); } });
    const FMT = [[297,210],[210,297],[420,297],[297,420],[594,420],[420,594]];
    function printMap(){
      const base = location.href.replace(/[#?].*$/, "").replace(/[^/]*$/, "");
      const [W, H] = FMT[+d._fmt || 0], k = Math.min(W, H) / 210, m = 8 * k, head = 14 * k, gap = 3 * k;
      const rowH = ((H - 2 * m - head - 2 * gap) / 3).toFixed(1);
      const cells = ZONES.map(z => `<div class="c" style="background:${z[2]}">${cellInner(z, d, lang, true)}</div>`).join("");
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><base href="${base}"><title>${esc(T.title)}</title><style>
@page{size:${W}mm ${H}mm;margin:${m}mm}html,body{margin:0;font-family:"Fira Sans",Arial,sans-serif;color:#2d2f36}
h1{font-size:${16*k}pt;margin:0 0 ${4*k}mm;text-align:center;color:#2bb3a6}
.g{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,${rowH}mm);gap:${gap}mm}
.c{border-radius:${4*k}mm;padding:${2.5*k}mm;display:flex;flex-direction:column;overflow:hidden;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.c b{font-size:${9.5*k}pt;margin-bottom:${1.5*k}mm}.c i{font-size:${9.5*k}pt;font-style:normal;font-weight:600;margin-top:${1.5*k}mm}
.wm-empty{flex:1}.wm-pics{flex:1;display:grid;gap:${1.5*k}mm;min-height:0}.wm-pics img{width:100%;height:100%;object-fit:cover;border-radius:${2*k}mm;min-height:0}
.wm-n1{grid-template-columns:1fr}.wm-n2{grid-template-columns:1fr 1fr}.wm-n3,.wm-n4{grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
.c:nth-child(5){border:2px dashed #f07a6a;background:#fff}</style></head><body><h1>${esc(T.title)}</h1><div class="g">${cells}</div>
<script>window.onload=function(){setTimeout(function(){window.print()},800)}<\/script></body></html>`;
      const w = window.open("", "_blank"); if (!w) return; w.document.open(); w.document.write(html); w.document.close();
    }
    function printCut(zid){
      const base = location.href.replace(/[#?].*$/, "").replace(/[^/]*$/, "");
      const z = ZONES.find(x => x[0] === zid);
      const imgs = Array.from({length:16},(_,k)=>`<img src="media/wish/${zid}${k+1}.svg">`).join("");
      const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><base href="${base}"><title>${esc(T.cutT)}</title><style>
@page{size:A4 portrait;margin:10mm}body{margin:0;font-family:Arial,sans-serif}h1{font-size:14pt;text-align:center;color:#2bb3a6;margin:0 0 5mm}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:5mm}.g img{width:100%;border:1px dashed #bbb;border-radius:3mm;-webkit-print-color-adjust:exact;print-color-adjust:exact}</style></head>
<body><h1>${esc(T.cutT)}: ${esc(L(z[1], lang))}</h1><div class="g">${imgs}</div><script>window.onload=function(){setTimeout(function(){window.print()},800)}<\/script></body></html>`;
      const w = window.open("", "_blank"); if (!w) return; w.document.open(); w.document.write(html); w.document.close();
    }
    draw();
  }
  window.WishMap = { mount, mountAll(root){ (root || document).querySelectorAll("[data-wishmap]").forEach(el => { if (!el.dataset.done) { el.dataset.done = 1; mount(el); } }); } };
})();
