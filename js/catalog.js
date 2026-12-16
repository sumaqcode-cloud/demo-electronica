/* =========================================================
   catalog.js — Catálogo con buscador, oferta del día y servicio técnico
   Los equipos se dibujan como ilustraciones SVG (no requieren fotos).
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC, cfg = SC.cfg, esc = SC.esc;

    /* ---------- Gradientes compartidos para las ilustraciones ---------- */
    var defs = document.createElement('div');
    defs.setAttribute('aria-hidden', 'true');
    defs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    defs.innerHTML = '<svg width="0" height="0"><defs>' +
        '<linearGradient id="g-screen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#6366f1"/><stop offset="1" stop-color="#a855f7"/></linearGradient>' +
        '<linearGradient id="g-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#0b1220"/></linearGradient>' +
        '</defs></svg>';
    document.body.appendChild(defs);

    var B = 'fill="url(#g-body)" stroke="#334155" stroke-width="2"';
    var S = 'fill="url(#g-screen)"';
    var L = 'fill="none" stroke="#22d3ee" stroke-width="2.5" stroke-linecap="round"';
    var ICONS = {
        phone: '<rect x="38" y="12" width="44" height="96" rx="9" ' + B + '/><rect x="43" y="20" width="34" height="78" rx="4" ' + S + '/><rect x="54" y="15" width="12" height="3" rx="1.5" fill="#475569"/><path d="M50 40h20M50 48h14" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="102" r="2" fill="#475569"/>',
        laptop: '<rect x="20" y="22" width="80" height="54" rx="5" ' + B + '/><rect x="26" y="28" width="68" height="42" rx="2" ' + S + '/><path d="M8 80h104l-7 12H15z" ' + B + '/><path d="M50 84h20" stroke="#475569" stroke-width="3" stroke-linecap="round"/><path d="M34 40h28M34 48h18M34 56h24" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>',
        tablet: '<rect x="24" y="16" width="72" height="90" rx="9" ' + B + '/><rect x="30" y="24" width="60" height="74" rx="3" ' + S + '/><path d="M82 30l-22 50" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/><path d="M60 80l-3 7 6-4z" fill="#e2e8f0"/>',
        headphones: '<path d="M28 72V58a32 32 0 0 1 64 0v14" ' + L + ' stroke-width="7"/><rect x="18" y="62" width="22" height="36" rx="9" ' + B + '/><rect x="80" y="62" width="22" height="36" rx="9" ' + B + '/><rect x="24" y="70" width="10" height="20" rx="5" ' + S + '/><rect x="86" y="70" width="10" height="20" rx="5" ' + S + '/>',
        earbuds: '<rect x="28" y="58" width="64" height="42" rx="20" ' + B + '/><path d="M28 74h64" stroke="#334155" stroke-width="2"/><circle cx="60" cy="88" r="2.5" fill="#22d3ee"/><path d="M44 28a10 10 0 1 1 0 20v14" ' + L + ' stroke-width="6"/><path d="M76 28a10 10 0 1 0 0 20v14" ' + L + ' stroke-width="6" stroke="#a855f7"/>',
        watch: '<rect x="45" y="10" width="30" height="26" rx="5" ' + B + '/><rect x="45" y="84" width="30" height="26" rx="5" ' + B + '/><rect x="36" y="32" width="48" height="56" rx="14" ' + B + '/><rect x="42" y="38" width="36" height="44" rx="9" ' + S + '/><rect x="84" y="50" width="5" height="12" rx="2" fill="#475569"/><path d="M50 62l6-8 6 12 6-8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
        speaker: '<rect x="26" y="22" width="68" height="78" rx="22" ' + B + '/><circle cx="60" cy="66" r="20" ' + S + '/><circle cx="60" cy="66" r="9" fill="#0b1220"/><circle cx="60" cy="38" r="5" fill="#334155"/>',
        gamepad: '<path d="M34 46h52c14 0 22 12 25 30 2 14-9 20-17 12L83 77H37L26 88c-8 8-19 2-17-12 3-18 11-30 25-30z" ' + B + '/><path d="M36 58v16M28 66h16" stroke="#22d3ee" stroke-width="5" stroke-linecap="round"/><circle cx="82" cy="60" r="4.5" fill="#a855f7"/><circle cx="92" cy="68" r="4.5" fill="#22d3ee"/><circle cx="72" cy="68" r="4.5" fill="#6366f1"/><circle cx="82" cy="76" r="4.5" fill="#f472b6"/>',
        charger: '<rect x="36" y="28" width="48" height="54" rx="10" ' + B + '/><path d="M50 18v12M70 18v12" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><rect x="46" y="42" width="28" height="6" rx="3" ' + S + '/><path d="M64 54l-8 10h8l-6 10" stroke="#22d3ee" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 82v10c0 10 24 6 24 18" ' + L + '/>'
    };
    function icon(name) {
        return '<svg viewBox="0 0 120 120" class="ico">' + (ICONS[name] || ICONS.phone) + '</svg>';
    }

    /* ---------- Ilustraciones del hero ---------- */
    document.querySelectorAll('[data-icon]').forEach(function (el) {
        el.innerHTML = icon(el.getAttribute('data-icon'));
    });

    /* ---------- Catálogo ---------- */
    var grid = document.querySelector('[data-products]');
    var filters = document.querySelector('[data-filters]');
    var search = document.querySelector('[data-search]');
    var sort = document.querySelector('[data-sort]');
    var count = document.querySelector('[data-count]');
    var empty = document.querySelector('[data-empty]');
    var state = { cat: 'all', q: '', sort: '' };

    function card(p) {
        var off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
        var msg = (cfg.messages.product || '') + p.name + ' (' + SC.money(p.price) + ')';
        return '<article class="product reveal">' +
            '<div class="product-media' + (p.photo ? ' has-photo' : '') + '">' + (p.photo ? '<img src="' + SC.esc(p.photo) + '" alt="' + SC.esc(p.name) + '" loading="lazy" width="640" height="480">' : icon(p.icon)) +
                (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') +
                (off ? '<span class="badge badge-hot">-' + off + '%</span>' : '') +
            '</div>' +
            '<div class="product-body">' +
                '<h3>' + esc(p.name) + '</h3>' +
                '<ul class="specs">' + (p.specs || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
                '<div class="product-foot">' +
                    '<div class="price"><strong>' + SC.money(p.price) + '</strong>' + (p.oldPrice ? '<s>' + SC.money(p.oldPrice) + '</s>' : '') + '</div>' +
                    '<a class="btn btn-mini" href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">Consultar</a>' +
                '</div>' +
            '</div>' +
        '</article>';
    }

    function render() {
        var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
        var q = norm(state.q);
        var items = (cfg.products || []).filter(function (p) {
            if (state.cat !== 'all' && p.category !== state.cat) return false;
            if (!q) return true;
            return norm(p.name + ' ' + (p.specs || []).join(' ')).indexOf(q) !== -1;
        });
        if (state.sort === 'asc') items.sort(function (a, b) { return a.price - b.price; });
        if (state.sort === 'desc') items.sort(function (a, b) { return b.price - a.price; });
        grid.innerHTML = items.map(card).join('');
        count.textContent = items.length + (items.length === 1 ? ' producto' : ' productos');
        empty.hidden = items.length > 0;
        SC.observeReveal(grid);
    }

    if (grid) {
        var cats = [{ id: 'all', name: 'Todo' }].concat(cfg.categories || []);
        filters.innerHTML = cats.map(function (c) {
            return '<button type="button" class="chip" aria-pressed="' + (c.id === 'all') + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
        }).join('');
        filters.addEventListener('click', function (e) {
            var b = e.target.closest('[data-cat]');
            if (!b) return;
            filters.querySelectorAll('.chip').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
            state.cat = b.getAttribute('data-cat');
            render();
        });
        var t;
        search.addEventListener('input', function () {
            clearTimeout(t);
            t = setTimeout(function () { state.q = search.value.trim(); render(); }, 150);
        });
        sort.addEventListener('change', function () { state.sort = sort.value; render(); });
        render();
    }

    /* ---------- Oferta del día ---------- */
    var d = cfg.deal;
    if (d) {
        var set = function (sel, v) { var el = document.querySelector(sel); if (el) el.textContent = v; };
        set('[data-deal-title]', d.title);
        set('[data-deal-desc]', d.description);
        set('[data-deal-price]', SC.money(d.price));
        set('[data-deal-old]', d.oldPrice ? SC.money(d.oldPrice) : '');
        set('[data-deal-save]', d.oldPrice ? 'Ahorras ' + SC.money(d.oldPrice - d.price) : '');
        var cta = document.querySelector('[data-deal-cta]');
        if (cta) { cta.href = SC.waUrl((cfg.messages.deal || '') + d.title + ' (' + SC.money(d.price) + ')'); cta.target = '_blank'; cta.rel = 'noopener noreferrer'; }
        var vis = document.querySelector('[data-deal-icons]');
        if (vis) vis.innerHTML = d.photo ? '<img class="deal-photo" src="' + SC.esc(d.photo) + '" alt="" loading="lazy" width="900" height="900">' : (d.icons || []).map(function (n, i) { return '<div class="deal-ico deal-ico-' + i + '">' + icon(n) + '</div>'; }).join('');

        // Cuenta regresiva hasta la medianoche (hora de Lima)
        var cd = { h: document.querySelector('[data-cd="h"]'), m: document.querySelector('[data-cd="m"]'), s: document.querySelector('[data-cd="s"]') };
        var pad = function (n) { return String(n).padStart(2, '0'); };
        var tick = function () {
            var now;
            try {
                var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Lima', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()).split(':');
                now = (+p[0] % 24) * 3600 + (+p[1]) * 60 + (+p[2]);
            } catch (e) { var x = new Date(); now = x.getHours() * 3600 + x.getMinutes() * 60 + x.getSeconds(); }
            var left = 86400 - now;
            if (cd.h) cd.h.textContent = pad(Math.floor(left / 3600));
            if (cd.m) cd.m.textContent = pad(Math.floor(left % 3600 / 60));
            if (cd.s) cd.s.textContent = pad(left % 60);
        };
        tick();
        setInterval(tick, 1000);
    }

    /* ---------- Servicio técnico ---------- */
    var rep = document.querySelector('[data-repairs]');
    if (rep) {
        rep.innerHTML = (cfg.repairs || []).map(function (r) {
            return '<li><div><strong>' + esc(r.name) + '</strong><small>' + esc(r.detail) + '</small></div><span class="mono">desde ' + SC.money(r.from) + '</span></li>';
        }).join('');
    }
    var tk = document.querySelector('[data-ticket]');
    if (tk) tk.textContent = String(Math.floor(1000 + Math.random() * 9000));
})();
