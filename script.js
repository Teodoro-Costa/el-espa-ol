// ===== Language config from CONFIG =====
const L1 = (CONFIG.langPrimary || 'it');   // primary language key
const L2 = (CONFIG.langSecondary || 'en'); // secondary language key
let lang = L1;

// ===== Helper: get localized text =====
function t(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    return val[lang] || val[L1] || '';
}

// Helper: get text for a specific language
function tLang(val, l) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    return val[l] || '';
}

// ===== Render site from CONFIG =====
function renderSite() {
    const C = CONFIG;

    // Page title & meta
    document.title = `${C.name} — ${C.subtitle}`;
    document.querySelector('meta[name="description"]').content = t(C.description);
    document.documentElement.lang = lang;

    // Nav
    document.getElementById('nav-brand').textContent = C.name;

    // Update static nav labels
    const navLabels = {
        about: { [L1]: L1 === 'es' ? 'Nosotros' : 'Chi Siamo', [L2]: 'About' },
        menu:  { [L1]: 'Menu', [L2]: 'Menu' },
        dove:  { [L1]: L1 === 'es' ? 'Encuéntranos' : 'Dove Siamo', [L2]: 'Find Us' }
    };
    document.querySelectorAll('.nav-right a, .mobile-menu a').forEach(a => {
        const href = a.getAttribute('href');
        if (href === '#about') {
            a.setAttribute('data-' + L1, navLabels.about[L1]);
            a.setAttribute('data-' + L2, navLabels.about[L2]);
            a.textContent = navLabels.about[L1];
        } else if (href === '#menu') {
            a.setAttribute('data-' + L1, navLabels.menu[L1]);
            a.setAttribute('data-' + L2, navLabels.menu[L2]);
            a.textContent = navLabels.menu[L1];
        } else if (href === '#dove') {
            a.setAttribute('data-' + L1, navLabels.dove[L1]);
            a.setAttribute('data-' + L2, navLabels.dove[L2]);
            a.textContent = navLabels.dove[L1];
        }
    });

    // Update static section labels
    document.querySelectorAll('.label-sm').forEach(el => {
        const text = el.textContent.trim();
        if (text === 'La nostra storia' || text === 'Chi Siamo' || el.closest('.about')) {
            const labels = { [L1]: L1 === 'es' ? 'Nuestra historia' : 'La nostra storia', [L2]: 'Our story' };
            el.setAttribute('data-' + L1, labels[L1]);
            el.setAttribute('data-' + L2, labels[L2]);
            el.textContent = labels[L1];
        }
        if (text === 'Cosa mangiare' || el.closest('.menu-header')) {
            const labels = { [L1]: L1 === 'es' ? 'Qué comer' : 'Cosa mangiare', [L2]: 'What to eat' };
            el.setAttribute('data-' + L1, labels[L1]);
            el.setAttribute('data-' + L2, labels[L2]);
            el.textContent = labels[L1];
        }
        if (text === 'Vieni a trovarci' || el.closest('.dove-section')) {
            const labels = { [L1]: L1 === 'es' ? 'Ven a visitarnos' : 'Vieni a trovarci', [L2]: 'Come visit us' };
            el.setAttribute('data-' + L1, labels[L1]);
            el.setAttribute('data-' + L2, labels[L2]);
            el.textContent = labels[L1];
        }
    });

    // Update section headings
    document.querySelectorAll('.menu-header .heading-lg').forEach(el => {
        const labels = { [L1]: L1 === 'es' ? 'El Menú' : 'Il Menu', [L2]: 'The Menu' };
        el.setAttribute('data-' + L1, labels[L1]);
        el.setAttribute('data-' + L2, labels[L2]);
        el.textContent = labels[L1];
    });
    document.querySelectorAll('.dove-section .heading-lg').forEach(el => {
        const labels = { [L1]: L1 === 'es' ? 'Encuéntranos' : 'Dove Siamo', [L2]: 'Find Us' };
        el.setAttribute('data-' + L1, labels[L1]);
        el.setAttribute('data-' + L2, labels[L2]);
        el.textContent = labels[L1];
    });

    // CTA link
    const ctaLink = document.querySelector('.cta-link');
    if (ctaLink) {
        const labels = { [L1]: L1 === 'es' ? 'Ver el menú' : 'Vedi il menu', [L2]: 'See the menu' };
        ctaLink.setAttribute('data-' + L1, labels[L1] + ' ↓');
        ctaLink.setAttribute('data-' + L2, labels[L2] + ' ↓');
        ctaLink.innerHTML = labels[L1] + ' <span class="arrow">&darr;</span>';
    }

    // Lang toggle button text
    document.querySelectorAll('#lang-toggle, #lang-toggle-mobile').forEach(btn => {
        btn.textContent = L2.toUpperCase();
    });

    // Hero
    document.getElementById('hero-type').textContent = t(C.type);
    document.getElementById('hero-type').setAttribute('data-' + L1, tLang(C.type, L1));
    document.getElementById('hero-type').setAttribute('data-' + L2, tLang(C.type, L2));
    const locTag = document.getElementById('hero-location-tag');
    if (C.locationTag) {
        locTag.textContent = t(C.locationTag);
        locTag.setAttribute('data-' + L1, tLang(C.locationTag, L1));
        locTag.setAttribute('data-' + L2, tLang(C.locationTag, L2));
    }
    document.getElementById('hero-name').textContent = C.name;
    document.getElementById('hero-subtitle').textContent = C.subtitle;
    const heroDesc = document.getElementById('hero-desc');
    heroDesc.textContent = t(C.description);
    heroDesc.setAttribute('data-' + L1, tLang(C.description, L1));
    heroDesc.setAttribute('data-' + L2, tLang(C.description, L2));

    // Marquee
    const marqueeTrack = document.getElementById('marquee-track');
    const marqueeText = (typeof C.marquee === 'string' ? C.marquee : C.marquee.join(' · ')) + ' · \u00A0';
    marqueeTrack.innerHTML = `<span>${marqueeText}</span><span>${marqueeText}</span>`;

    // About
    document.getElementById('about-heading').innerHTML = t(C.aboutHeading);
    if (C.aboutHeading[L1]) {
        document.getElementById('about-heading').setAttribute('data-' + L1, C.aboutHeading[L1]);
        document.getElementById('about-heading').setAttribute('data-' + L2, C.aboutHeading[L2] || '');
    }

    const aboutTextEl = document.getElementById('about-text');
    aboutTextEl.innerHTML = C.aboutText.map(p =>
        `<p data-${L1}="${tLang(p, L1)}" data-${L2}="${tLang(p, L2)}">${t(p)}</p>`
    ).join('');

    // Stats
    const statsEl = document.getElementById('about-stats');
    statsEl.innerHTML = C.stats.map(s => {
        const labelP = typeof s.label === 'string' ? s.label : (s.label[L1] || s.label);
        const labelS = typeof s.label === 'string' ? s.label : (s.label[L2] || labelP);
        return `<div class="stat">
            <span class="stat-num">${s.value}</span>
            <span class="stat-label" data-${L1}="${labelP}" data-${L2}="${labelS}">${labelP}</span>
        </div>`;
    }).join('');

    // Reviews
    const reviewsEl = document.getElementById('reviews-scroll');
    reviewsEl.innerHTML = C.reviews.map(r =>
        `<blockquote class="review"><p>"${r.text}"</p><cite>${r.cite}</cite></blockquote>`
    ).join('');

    // Menu tabs
    const tabsEl = document.getElementById('menu-tabs');
    tabsEl.innerHTML = C.menu.map((cat, i) =>
        `<button class="menu-tab${i === 0 ? ' active' : ''}" data-cat="${cat.id}" data-${L1}="${tLang(cat.label, L1)}" data-${L2}="${tLang(cat.label, L2)}">${t(cat.label)}</button>`
    ).join('');

    // Menu panels
    const panelsEl = document.getElementById('menu-panels');
    panelsEl.innerHTML = C.menu.map((cat, i) => {
        const useColumns = cat.groups.length > 1;
        let noteHtml = '';
        if (cat.note) {
            noteHtml = `<p class="menu-panel-note handwritten" data-${L1}="${tLang(cat.note, L1)}" data-${L2}="${tLang(cat.note, L2)}">${t(cat.note)}</p>`;
        }

        let groupsHtml;
        if (useColumns) {
            const mid = Math.ceil(cat.groups.length / 2);
            const left = cat.groups.slice(0, mid);
            const right = cat.groups.slice(mid);
            groupsHtml = `<div class="menu-columns"><div>${renderGroups(left)}</div><div>${renderGroups(right)}</div></div>`;
        } else {
            groupsHtml = renderGroups(cat.groups);
        }

        return `<div class="menu-panel${i === 0 ? ' active' : ''}" id="panel-${cat.id}">${noteHtml}${groupsHtml}</div>`;
    }).join('');

    // Contact
    const doveInfo = document.getElementById('dove-info');
    const c = C.contact;
    let detailsHtml = `
        <address class="dove-address"><p>${c.address}</p></address>
    `;
    if (c.phone) {
        const phoneLabel = { [L1]: L1 === 'es' ? 'Teléfono' : 'Telefono', [L2]: 'Phone' };
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label" data-${L1}="${phoneLabel[L1]}" data-${L2}="${phoneLabel[L2]}">${phoneLabel[L1]}</span>
            <span><a href="tel:${c.phone.number}" style="color:inherit">${c.phone.display}</a></span>
        </div>`;
    }
    const hoursLabel = { [L1]: L1 === 'es' ? 'Horario' : 'Orario', [L2]: 'Hours' };
    detailsHtml += `<div class="dove-detail">
        <span class="dove-label" data-${L1}="${hoursLabel[L1]}" data-${L2}="${hoursLabel[L2]}">${hoursLabel[L1]}</span>
        <span data-${L1}="${tLang(c.hours, L1)}" data-${L2}="${tLang(c.hours, L2)}">${t(c.hours)}</span>
    </div>`;
    if (c.payments) {
        const payLabel = { [L1]: L1 === 'es' ? 'Pagos' : 'Pagamenti', [L2]: 'Payments' };
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label" data-${L1}="${payLabel[L1]}" data-${L2}="${payLabel[L2]}">${payLabel[L1]}</span>
            <span>${c.payments}</span>
        </div>`;
    }
    if (c.wifi) {
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label">Wi-Fi</span>
            <span data-${L1}="${tLang(c.wifi, L1)}" data-${L2}="${tLang(c.wifi, L2)}">${t(c.wifi)}</span>
        </div>`;
    }
    if (c.accessibility) {
        const accLabel = { [L1]: L1 === 'es' ? 'Accesibilidad' : 'Accessibilita', [L2]: 'Accessibility' };
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label" data-${L1}="${accLabel[L1]}" data-${L2}="${accLabel[L2]}">${accLabel[L1]}</span>
            <span data-${L1}="${tLang(c.accessibility, L1)}" data-${L2}="${tLang(c.accessibility, L2)}">${t(c.accessibility)}</span>
        </div>`;
    }
    if (c.links && c.links.length) {
        detailsHtml += `<div class="dove-links">${c.links.map(l =>
            `<a href="${l.url}" target="_blank" rel="noopener">${l.label} &nearr;</a>`
        ).join('')}</div>`;
    }
    const headingHtml = doveInfo.innerHTML;
    doveInfo.innerHTML = headingHtml + detailsHtml;

    // Map
    if (c.mapEmbed) {
        document.getElementById('dove-map').innerHTML = `<iframe src="${c.mapEmbed}" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe>`;
    }

    // Reserve buttons
    const reservePhone = C.contact && C.contact.phone ? `tel:${C.contact.phone.number}` : '#dove';
    const navReserve = document.getElementById('nav-reserve');
    const heroReserve = document.getElementById('hero-reserve');
    if (navReserve) {
        navReserve.href = reservePhone;
        navReserve.setAttribute('data-' + L1, L1 === 'es' ? 'Reservar' : 'Prenota');
        navReserve.setAttribute('data-' + L2, 'Reserve');
        navReserve.textContent = L1 === 'es' ? 'Reservar' : 'Prenota';
    }
    if (heroReserve) {
        heroReserve.href = reservePhone;
        heroReserve.setAttribute('data-' + L1, L1 === 'es' ? 'Reservar Mesa' : 'Prenota un Tavolo');
        heroReserve.setAttribute('data-' + L2, 'Reserve a Table');
        heroReserve.textContent = L1 === 'es' ? 'Reservar Mesa' : 'Prenota un Tavolo';
    }

    // Footer
    document.getElementById('footer-name').textContent = `${C.name} — ${C.subtitle}`;
    document.getElementById('footer-addr').textContent = c.addressShort || '';

    // Apply theme overrides
    if (C.theme) {
        const root = document.documentElement;
        for (const [key, val] of Object.entries(C.theme)) {
            root.style.setProperty(key, val);
        }
    }
}

function renderGroups(groups) {
    return groups.map((g, i) => {
        const titleP = g.title ? (typeof g.title === 'string' ? g.title : (g.title[L1] || '')) : '';
        const titleS = g.title ? (typeof g.title === 'string' ? g.title : (g.title[L2] || titleP)) : '';
        const titleHtml = g.title
            ? `<h3 class="menu-group-title" ${i > 0 ? 'style="margin-top:36px"' : ''} data-${L1}="${titleP}" data-${L2}="${titleS}">${titleP}</h3>`
            : '';
        const itemsHtml = `<div class="menu-list">${g.items.map(item =>
            `<div class="menu-row"><span class="dish">${item.name}</span><span class="dots"></span><span class="price">${item.price}</span></div>`
        ).join('')}</div>`;
        return titleHtml + itemsHtml;
    }).join('');
}

// ===== Init =====
renderSite();

// ===== Navbar scroll =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ===== Mobile menu =====
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// ===== Menu tabs =====
const indicator = document.querySelector('.menu-indicator');
const menuNav = document.querySelector('.menu-nav');

function moveIndicator(tab) {
    const navRect = menuNav.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    indicator.style.left = (tabRect.left - navRect.left + 16) + 'px';
    indicator.style.width = (tabRect.width - 32) + 'px';
}

function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    const panels = document.querySelectorAll('.menu-panel');

    moveIndicator(document.querySelector('.menu-tab.active'));
    window.addEventListener('resize', () => {
        const active = document.querySelector('.menu-tab.active');
        if (active) moveIndicator(active);
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('panel-' + tab.dataset.cat).classList.add('active');
            moveIndicator(tab);
            staggerRows(document.getElementById('panel-' + tab.dataset.cat));
        });
    });

    staggerRows(document.querySelector('.menu-panel.active'));
}

function staggerRows(panel) {
    if (!panel) return;
    panel.querySelectorAll('.menu-row').forEach((row, i) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(8px)';
        row.style.transition = `opacity 0.4s ${i * 0.025}s ease, transform 0.4s ${i * 0.025}s ease`;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
            });
        });
    });
}

initMenuTabs();

// ===== Language toggle =====
function switchLang() {
    lang = lang === L1 ? L2 : L1;
    document.documentElement.lang = lang;
    document.querySelectorAll(`[data-${L1}][data-${L2}]`).forEach(el => {
        if (el.tagName === 'H2' || el.tagName === 'H1') {
            el.innerHTML = el.getAttribute('data-' + lang);
        } else {
            el.textContent = el.getAttribute('data-' + lang);
        }
    });
    // Restore CTA arrow
    const ctaLink = document.querySelector('.cta-link');
    if (ctaLink && !ctaLink.querySelector('.arrow')) {
        ctaLink.innerHTML = ctaLink.textContent.replace(' ↓', '') + ' <span class="arrow">&darr;</span>';
    }
    document.querySelectorAll('#lang-toggle, #lang-toggle-mobile, #lang-toggle-nav').forEach(btn => {
        btn.textContent = lang === L1 ? L2.toUpperCase() : L1.toUpperCase();
    });
}

document.getElementById('lang-toggle').addEventListener('click', switchLang);
document.getElementById('lang-toggle-mobile').addEventListener('click', switchLang);
document.getElementById('lang-toggle-nav').addEventListener('click', switchLang);

// ===== Smooth scroll =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.about-left, .about-right, .dove-info, .dove-map, .menu-header');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.7s ${i * 0.1}s cubic-bezier(0.22,1,0.36,1), transform 0.7s ${i * 0.1}s cubic-bezier(0.22,1,0.36,1)`;
    revealObserver.observe(el);
});
