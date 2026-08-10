/* ============================================================
   LOADING SCREEN
   ============================================================ */
window.addEventListener('load', () => {
    setTimeout(() => document.getElementById('loadingScreen').classList.add('hidden'), 900);
});

/* ============================================================
   NAVBAR — scroll + active section
   ============================================================ */
const navbar   = document.getElementById('navbar');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    // scrolled class
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    // scroll-to-top visibility
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 400);

    // active nav link
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
});

document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ============================================================
   HAMBURGER MENU
   ============================================================ */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('open');
    });
});

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
});

/* ============================================================
   SCROLL REVEAL (IntersectionObserver)
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-delay').forEach(el => revealObserver.observe(el));

/* ============================================================
   ANIMATED COUNTERS
   ============================================================ */
function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (!target) return;
    let start = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
        start += step;
        if (start >= target) { el.textContent = target; clearInterval(timer); }
        else el.textContent = start;
    }, 35);
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-target]').forEach(animateCounter);
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.stats-grid').forEach(grid => counterObserver.observe(grid));

/* ============================================================
   SKILL BARS ANIMATION
   ============================================================ */
const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-fill').forEach(fill => fill.classList.add('animated'));
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-categories').forEach(el => barObserver.observe(el));

/* ============================================================
   TYPING EFFECT (Hero)
   ============================================================ */
const typedEl  = document.getElementById('typedText');
const phrases  = [
    'AI-Powered Apps.',
    'Web Experiences.',
    'Smart Solutions.',
    'Python Scripts.',
    'The Future.',
];
let pIdx = 0, cIdx = 0, deleting = false;

function type() {
    const phrase = phrases[pIdx];
    if (!deleting) {
        typedEl.textContent = phrase.slice(0, ++cIdx);
        if (cIdx === phrase.length) { deleting = true; setTimeout(type, 2000); return; }
    } else {
        typedEl.textContent = phrase.slice(0, --cIdx);
        if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
    }
    setTimeout(type, deleting ? 60 : 100);
}
setTimeout(type, 1200);

/* ============================================================
   THEME PICKER
   ============================================================ */
const tpToggle = document.getElementById('tpToggle');
const tpDots   = document.getElementById('tpDots');

tpToggle.addEventListener('click', () => tpDots.classList.toggle('open'));

let currentTheme = localStorage.getItem('pTheme') || 'midnight';
document.body.className = 'theme-' + currentTheme;

document.querySelectorAll('.tp-dot').forEach(dot => {
    dot.classList.toggle('active', dot.dataset.theme === currentTheme);
    dot.addEventListener('click', () => {
        currentTheme = dot.dataset.theme;
        document.body.className = 'theme-' + currentTheme;
        localStorage.setItem('pTheme', currentTheme);
        document.querySelectorAll('.tp-dot').forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        tpDots.classList.remove('open');
    });
});

// Close picker when clicking outside
document.addEventListener('click', e => {
    if (!e.target.closest('#themePicker')) tpDots.classList.remove('open');
});

/* ============================================================
   CERTIFICATE MODAL
   ============================================================ */
function openCert(icon, title, issuer, date, desc) {
    document.getElementById('modalIcon').textContent   = icon;
    document.getElementById('modalTitle').textContent  = title;
    document.getElementById('modalIssuer').textContent = issuer;
    document.getElementById('modalDate').textContent   = date;
    document.getElementById('modalDesc').textContent   = desc;
    document.getElementById('certModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeCertModal() {
    document.getElementById('certModal').classList.remove('show');
    document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeCertModal);
document.getElementById('certModal').addEventListener('click', e => {
    if (e.target === document.getElementById('certModal')) closeCertModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCertModal(); });

/* ============================================================
   GITHUB PROJECTS
   ============================================================ */
const LANG_EMOJI = { Python:'🐍', JavaScript:'⚡', HTML:'🌐', CSS:'🎨', Java:'☕', TypeScript:'💙', 'C++':'⚙️', 'C#':'💜' };

async function loadProjects() {
    const grid = document.getElementById('projectsGrid');
    try {
        const res   = await fetch('https://api.github.com/users/ZaryaabKhaan/repos?sort=updated&per_page=20');
        const repos = await res.json();
        if (!Array.isArray(repos) || repos.length === 0) {
            grid.innerHTML = `<div class="projects-loading"><p>No repositories found.</p></div>`;
            return;
        }
        // update counter
        const counter = document.querySelector('[data-target="10"]');
        if (counter) counter.dataset.target = repos.length;

        const filtered = repos.filter(r => r.name !== 'ZaryaabKhaan' && !r.fork).slice(0, 12);
        if (!filtered.length) {
            grid.innerHTML = `<div class="projects-loading"><p>No public repositories found.</p></div>`;
            return;
        }

        grid.innerHTML = filtered.map((repo, i) => {
            const lang    = repo.language || 'Code';
            const emoji   = LANG_EMOJI[lang] || '📁';
            const desc    = repo.description || 'A project built with passion and code.';
            const tags    = (repo.topics || []).slice(0, 3).map(t => `<span class="tech-tag">${t}</span>`).join('');
            const stars   = repo.stargazers_count > 0 ? `<span class="tech-tag">⭐ ${repo.stargazers_count}</span>` : '';
            return `
            <div class="project-card reveal" style="transition-delay:${i * 60}ms">
                <div class="pc-header">
                    <span class="pc-emoji">${emoji}</span>
                    <div class="pc-links">
                        <a href="${repo.html_url}" target="_blank" class="pc-link" aria-label="GitHub repo" title="View on GitHub">
                            <i class="fab fa-github"></i>
                        </a>
                        ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" class="pc-link" aria-label="Live demo" title="Live Demo"><i class="fas fa-external-link-alt"></i></a>` : ''}
                    </div>
                </div>
                <div class="pc-body">
                    <h3>${repo.name.replace(/-/g, ' ')}</h3>
                    <p>${desc}</p>
                </div>
                <div class="pc-footer">
                    <span class="tech-tag">${lang}</span>
                    ${tags}${stars}
                </div>
            </div>`;
        }).join('');

        document.querySelectorAll('.project-card.reveal').forEach(el => revealObserver.observe(el));

    } catch {
        grid.innerHTML = `<div class="projects-loading"><p>⚠️ Could not load projects. <a href="https://github.com/ZaryaabKhaan" target="_blank" style="color:var(--c1)">View on GitHub →</a></p></div>`;
    }
}
loadProjects();

/* ============================================================
   CONTACT FORM — mailto fallback
   ============================================================ */
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const data    = new FormData(this);
    const name    = data.get('name')    || '';
    const email   = data.get('email')   || '';
    const subject = data.get('subject') || 'Portfolio Contact';
    const message = data.get('message') || '';
    const btn     = this.querySelector('.form-btn');
    const note    = document.getElementById('formNote');

    btn.innerHTML  = '<i class="fas fa-spinner fa-spin"></i> Sending…';
    btn.disabled   = true;

    // open mailto
    const mailto = `mailto:zk5683976@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;

    setTimeout(() => {
        btn.innerHTML  = '<i class="fas fa-check"></i> Email Client Opened!';
        btn.style.background = '#00b894';
        note.style.color = '#00b894';
        note.textContent = 'Your email client should have opened. You can also reach me on WhatsApp!';
        setTimeout(() => {
            btn.innerHTML  = '<i class="fas fa-paper-plane"></i> Send Message';
            btn.style.background = '';
            btn.disabled   = false;
            note.textContent = '';
            this.reset();
        }, 4000);
    }, 1200);
});

/* ============================================================
   RESUME DOWNLOAD
   ============================================================ */
function downloadResume() {
    const content = `MUHAMMAD ZARYAB KHAN
AI Programmer & Web Developer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTACT
Email   : zk5683976@gmail.com
Phone   : +92 346 9629308
GitHub  : github.com/ZaryaabKhaan
LinkedIn: linkedin.com/in/muhammad-zaryab-khan-khattar

SUMMARY
Aspiring AI Programmer and Web Developer with a passion for
building intelligent systems and digital experiences.

SKILLS
• Python (Advanced — 85%)
• HTML & CSS (Advanced — 90%)
• JavaScript (Intermediate — 75%)
• Java (Intermediate — 70%)
• SQL (Intermediate — 65%)
• Git & GitHub (Proficient — 80%)
• AI / Machine Learning (Learning — 60%)
• UI/UX Design (Intermediate — 60%)

CERTIFICATES
• AI Fundamentals     — Google AI    (2026)
• Python Programming  — Coursera     (2026)
• Web Development     — FreeCodeCamp (2026)
• Data Science        — IBM          (2026)
• Cloud Computing     — AWS          (2026)
• Cybersecurity Basics — Cisco       (2026)

PROJECTS
• Smart Calculator, Note Pad App, Password Generator
• Transport Management System, Digital Clock
• Portfolio Website (12 themes, GitHub integration)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated: ${new Date().toLocaleDateString()}`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = 'Muhammad_Zaryab_Khan_Resume.txt';
    a.click();
    URL.revokeObjectURL(url);
}

/* ============================================================
   CONSOLE BRANDING
   ============================================================ */
console.log('%c👋 Muhammad Zaryab Khan', 'font-size:18px;font-weight:bold;color:#667eea');
console.log('%cAI Programmer | Web Developer', 'color:#764ba2');
console.log('%c📧 zk5683976@gmail.com  |  📱 +92 346 9629308', 'color:#aaa');
