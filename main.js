/* ══════════════════════════════════════════
   le petit magasin — main.js
   ══════════════════════════════════════════ */

/* ─── Custom Cursor ─── */
(function initCursor() {
    if (window.innerWidth <= 768) return;
    const cur = document.getElementById('cursor');
    const dot = document.getElementById('cursorDot');
    if (!cur || !dot) return;

    document.addEventListener('mousemove', e => {
        dot.style.transform = `translate(${e.clientX - 2.5}px, ${e.clientY - 2.5}px)`;
        cur.style.transform  = `translate(${e.clientX - 11}px, ${e.clientY - 11}px)`;
    });

    document.querySelectorAll('a, button, .cat-card, .gallery-item').forEach(el => {
        el.addEventListener('mouseenter', () => cur.classList.add('expand'));
        el.addEventListener('mouseleave', () => cur.classList.remove('expand'));
    });
})();

/* ─── Navbar shrink on scroll ─── */
(function initNav() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 80);
    }, { passive: true });
})();

/* ─── Mobile menu ─── */
function toggleMenu() {
    const burger = document.getElementById('burger');
    const menu   = document.getElementById('mobileMenu');
    if (!burger || !menu) return;
    burger.classList.toggle('open');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
}

function closeMobileMenu() {
    document.getElementById('burger')?.classList.remove('open');
    const menu = document.getElementById('mobileMenu');
    if (menu) menu.classList.remove('open');
    document.body.style.overflow = '';
}

/* ─── Scroll reveal ─── */
(function initReveal() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ─── Animated counters ─── */
(function initCounters() {
    function animateNum(el, target) {
        let start = null;
        const duration = 1800;
        const step = ts => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.floor(ease * target);
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target;
        };
        requestAnimationFrame(step);
    }

    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting && !e.target.dataset.counted) {
                e.target.dataset.counted = '1';
                animateNum(e.target, parseInt(e.target.dataset.target));
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-target]').forEach(el => obs.observe(el));
})();

/* ─── Catalogue filter ─── */
(function initFilter() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const f = btn.dataset.filter;
            document.querySelectorAll('.cat-card').forEach(card => {
                const cat = card.dataset.category || '';
                const show = f === 'all' || cat.split(' ').some(c => c === f);
                card.style.display = show ? 'block' : 'none';
                if (show) {
                    card.classList.remove('visible');
                    setTimeout(() => card.classList.add('visible'), 50);
                }
            });
        });
    });
})();

/* ─── 3D tilt — showcase visual ─── */
(function initShowcaseTilt() {
    if (window.innerWidth <= 768) return;
    const sv = document.getElementById('showcaseVisual');
    if (!sv) return;

    sv.addEventListener('mousemove', e => {
        const r = sv.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width  - 0.5) * 12;
        const y = ((e.clientY - r.top)  / r.height - 0.5) * -12;
        sv.style.transition = '';
        sv.style.transform  = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
    });

    sv.addEventListener('mouseleave', () => {
        sv.style.transition = 'transform 0.6s ease';
        sv.style.transform  = 'perspective(1000px) rotateX(0) rotateY(0)';
        setTimeout(() => sv.style.transition = '', 600);
    });
})();

/* ─── 3D tilt — catalogue cards ─── */
(function initCardTilt() {
    if (window.innerWidth <= 768) return;
    document.querySelectorAll('.cat-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width  - 0.5) * 10;
            const y = ((e.clientY - r.top)  / r.height - 0.5) * -10;
            card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-12px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
})();

/* ─── Devis form ─── */
function submitDevis(e) {
    e.preventDefault();
    const btn  = e.target.querySelector('button[type=submit]');
    const form = document.getElementById('devisForm');
    const success = document.getElementById('formSuccess');
    btn.textContent = 'Envoi en cours…';
    btn.disabled = true;

    setTimeout(() => {
        form.style.opacity = '0';
        form.style.transition = 'opacity 0.3s';
        setTimeout(() => {
            form.style.display = 'none';
            if (success) success.style.display = 'block';
        }, 300);
    }, 1200);
}

/* ─── Toast suggestions ─── */
(function initToasts() {
    const toasts = [
        { icon: '🛋️', title: 'Mobilier iconique',    text: 'Le canapé Togo de Ligne Roset vous attend en showroom. Venez le toucher !' },
        { icon: '💡', title: 'Lumière parfaite',     text: 'Nos lampes Flos et Artemide sont allumées en magasin. Voyez leur rendu réel.' },
        { icon: '🪑', title: 'Asseyez-vous !',       text: 'Toutes nos chaises design sont à essayer directement en magasin à Nevers.' },
        { icon: '✨', title: 'Conseil gratuit',       text: 'Décrivez votre projet et recevez nos recommandations personnalisées sous 24h.' },
        { icon: '🖼️', title: 'Nouveauté showroom',   text: 'De nouvelles pièces Vitra viennent d\'arriver. Venez découvrir la collection !' },
    ];
    let idx = 0;

    function show() {
        const t = toasts[idx % toasts.length];
        idx++;
        const toast = document.getElementById('toast');
        if (!toast) return;
        document.getElementById('toastIcon').textContent  = t.icon;
        document.getElementById('toastTitle').textContent = t.title;
        document.getElementById('toastText').textContent  = t.text;
        toast.classList.add('show');
        setTimeout(closeToast, 7000);
    }

    setTimeout(show, 6000);
    setInterval(() => { closeToast(); setTimeout(show, 600); }, 25000);
})();

function closeToast() {
    document.getElementById('toast')?.classList.remove('show');
}

/* ─── Smooth scroll ─── */
(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    });
})();