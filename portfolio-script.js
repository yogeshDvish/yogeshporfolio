// ============================================
// PORTFOLIO INTERACTIVE FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    initializePortfolio();
});

function initializePortfolio() {
    loadPersonalData();
    initNavigation();
    initScrollAnimations();
    initContactForm();
    initSmoothScroll();
    initCustomCursor();
    initParticles();
    // Typewriter starts after data is loaded (called inside loadPersonalData)
}

// ============================================
// SVG ICON MAP
// ============================================
const svgIcons = {
    github: '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>',
    linkedin: '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    twitter: '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    globe: '<svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>'
};

// ============================================
// DATA LOADING  (reads from portfolio-data.js)
// ============================================
function loadPersonalData() {
    if (typeof portfolioData === 'undefined') {
        console.error('portfolioData is not defined — make sure portfolio-data.js loads before portfolio-script.js');
        return;
    }

    const { personal, about, experience, projects, skills, social } = portfolioData;

    // ── Hero ──────────────────────────────────
    document.getElementById('heroName').textContent        = personal.name;
    document.getElementById('heroTitle').textContent       = personal.title;
    document.getElementById('heroDescription').textContent = personal.description;

    if (personal.resumeUrl) {
        const resumeBtn = document.getElementById('resumeLink');
        resumeBtn.href = personal.resumeUrl;
        resumeBtn.removeAttribute('download'); // open in new tab (Google Drive link)
    }

    // ── Hero stats bar ────────────────────────
    setInner('statExp',  about.stats.experience);
    setInner('statProj', about.stats.projects);
    setInner('statTech', about.stats.technologies);

    // ── About ─────────────────────────────────
    setInner('aboutPara1',     about.paragraphs[0] || '');
    setInner('aboutPara2',     about.paragraphs[1] || '');
    setInner('aboutPara3',     about.paragraphs[2] || '');
    setInner('yearsExp',       about.stats.experience);
    setInner('projectsCount',  about.stats.projects);
    setInner('techCount',      about.stats.technologies);

    // ── Contact ───────────────────────────────
    const emailEl = document.getElementById('contactEmail');
    emailEl.textContent = personal.email;
    emailEl.href        = 'mailto:' + personal.email;
    setInner('contactPhone',    personal.phone);
    setInner('contactLocation', personal.location);

    // ── Footer ────────────────────────────────
    setInner('footerName', personal.name);

    // ── Dynamic sections ─────────────────────
    loadExperience(experience);
    loadProjects(projects);
    loadSkills(skills);
    loadSocialLinks(social);
    loadHeroSocials(social);

    // ── Start typewriter after data is ready ─
    initTypewriter(personal.title);
}

function setInner(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

// ============================================
// EXPERIENCE TIMELINE
// ============================================
function loadExperience(experience) {
    const timeline = document.getElementById('timeline');
    experience.forEach((exp, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.style.transitionDelay = (index * 0.1) + 's';
        item.innerHTML =
            '<div class="timeline-period">' + exp.period + '</div>' +
            '<h3 class="timeline-title">' + exp.title + '</h3>' +
            '<div class="timeline-company">' + exp.company + '</div>' +
            '<p class="timeline-description">' + exp.description + '</p>' +
            '<div class="timeline-tech">' +
                exp.technologies.map(function(t){ return '<span class="tech-tag">' + t + '</span>'; }).join('') +
            '</div>';
        timeline.appendChild(item);
    });
}

// ============================================
// PROJECTS GRID
// ============================================
function loadProjects(projects) {
    const grid = document.getElementById('projectsGrid');
    projects.forEach(function(project, index) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.transitionDelay = (index * 0.1) + 's';
        const demoLink = project.demo
            ? '<a href="' + project.demo + '" target="_blank" class="project-link">Live Demo &#8594;</a>'
            : '';
        card.innerHTML =
            '<div class="project-image">' +
                '<img src="' + project.image + '" alt="' + project.title + '" loading="lazy">' +
                '<div class="project-overlay">' +
                    '<div class="project-overlay-text">' + project.description + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="project-content">' +
                '<h3 class="project-title">' + project.title + '</h3>' +
                '<div class="project-tech">' +
                    project.technologies.map(function(t){ return '<span class="tech-tag">' + t + '</span>'; }).join('') +
                '</div>' +
                '<div class="project-links">' +
                    '<a href="' + project.github + '" target="_blank" class="project-link">GitHub &#8594;</a>' +
                    demoLink +
                '</div>' +
            '</div>';
        grid.appendChild(card);
    });
}

// ============================================
// SKILLS
// ============================================
function loadSkills(skills) {
    const container = document.getElementById('skillsContainer');
    Object.keys(skills).forEach(function(category, index) {
        const div = document.createElement('div');
        div.className = 'skill-category';
        div.style.transitionDelay = (index * 0.1) + 's';
        div.innerHTML =
            '<h3 class="skill-category-title">' + category + '</h3>' +
            '<div class="skill-items">' +
                skills[category].map(function(s){ return '<span class="skill-item">' + s + '</span>'; }).join('') +
            '</div>';
        container.appendChild(div);
    });
}

// ============================================
// SOCIAL LINKS  (contact section)
// ============================================
function loadSocialLinks(social) {
    const container = document.getElementById('socialLinks');
    social.forEach(function(link) {
        const a = document.createElement('a');
        a.href      = link.url;
        a.target    = '_blank';
        a.className = 'social-link';
        a.title     = link.name;
        a.innerHTML = svgIcons[link.icon] || svgIcons['globe'];
        container.appendChild(a);
    });
}

// ============================================
// HERO SOCIAL ICONS
// ============================================
function loadHeroSocials(social) {
    const container = document.getElementById('heroSocials');
    if (!container) return;
    // Only show github & linkedin in hero to keep it clean
    const priority = ['github', 'linkedin'];
    social
        .filter(function(l){ return priority.includes(l.icon); })
        .forEach(function(link) {
            const a = document.createElement('a');
            a.href      = link.url;
            a.target    = '_blank';
            a.className = 'hero-social-link';
            a.title     = link.name;
            a.innerHTML = svgIcons[link.icon] || svgIcons['globe'];
            container.appendChild(a);
        });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navbar    = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu   = document.getElementById('navMenu');
    const navLinks  = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            // Re-read href at click time — it may have been updated dynamically
            const href = this.getAttribute('href');
            // Only handle actual hash anchors; skip empty, full URLs, or non-hash values
            if (!href || href === '#' || !href.startsWith('#')) return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -80px 0px' });

    document.querySelectorAll('.timeline-item, .project-card, .skill-category')
        .forEach(function(el){ observer.observe(el); });
}

// ============================================
// CUSTOM CURSOR
// ============================================
function initCustomCursor() {
    const cursor   = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');
    if (!cursor || !follower) return;

    // On mobile / touch screens there's no mouse — bail out
    if (window.matchMedia('(hover: none)').matches) return;

    let mx = -200, my = -200;   // start off-screen
    let fx = -200, fy = -200;
    let rafId;

    // Move the dot immediately on mousemove (no lag)
    document.addEventListener('mousemove', function(e) {
        mx = e.clientX;
        my = e.clientY;
        cursor.style.left = mx + 'px';
        cursor.style.top  = my + 'px';
    });

    // Animate the ring with smooth lag
    function animateFollower() {
        fx += (mx - fx) * 0.12;
        fy += (my - fy) * 0.12;
        follower.style.left = fx + 'px';
        follower.style.top  = fy + 'px';
        rafId = requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Scale ring on interactive elements
    const hoverTargets = 'a, button, .btn, .nav-link, .project-link, .social-link, .hero-social-link';
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest(hoverTargets)) {
            follower.classList.add('hovered');
        }
    });
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest(hoverTargets)) {
            follower.classList.remove('hovered');
        }
    });

    // Hide when leaving window
    document.addEventListener('mouseleave', function() {
        cursor.style.opacity   = '0';
        follower.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function() {
        cursor.style.opacity   = '1';
        follower.style.opacity = '1';
    });
}

// ============================================
// PARTICLE CANVAS
// ============================================
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H;

    const pts = [];
    const COUNT = 70;

    function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < COUNT; i++) {
        pts.push({
            x:  Math.random() * window.innerWidth,
            y:  Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            r:  Math.random() * 1.3 + 0.4
        });
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);

        // Update + draw dots
        for (const p of pts) {
            p.x += p.vx;  p.y += p.vy;
            if (p.x < 0)  p.x = W;
            if (p.x > W)  p.x = 0;
            if (p.y < 0)  p.y = H;
            if (p.y > H)  p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,255,255,0.2)';
            ctx.fill();
        }

        // Draw connecting lines
        for (let i = 0; i < pts.length; i++) {
            for (let j = i + 1; j < pts.length; j++) {
                const dx = pts[i].x - pts[j].x;
                const dy = pts[i].y - pts[j].y;
                const d  = Math.sqrt(dx * dx + dy * dy);
                if (d < 130) {
                    ctx.beginPath();
                    ctx.moveTo(pts[i].x, pts[i].y);
                    ctx.lineTo(pts[j].x, pts[j].y);
                    ctx.strokeStyle = 'rgba(37,99,235,' + (0.13 * (1 - d / 130)).toFixed(3) + ')';
                    ctx.lineWidth   = 0.5;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(draw);
    }
    draw();
}

// ============================================
// TYPEWRITER
// ============================================
function initTypewriter(primaryTitle) {
    const el = document.getElementById('heroTitle');
    if (!el) return;

    const roles = [
        primaryTitle || 'Software Engineer',
        'Full Stack Developer',
        'UI/UX Enthusiast',
        'Problem Solver'
    ];

    let ri = 0;
    let ci = roles[0].length;   // start fully typed (data already set)
    let deleting = false;

    // Wait 2 seconds on the first role before starting loop
    setTimeout(tick, 2200);

    function tick() {
        const current = roles[ri];

        if (!deleting) {
            ci++;
            el.textContent = current.slice(0, ci);
            if (ci === current.length) {
                deleting = true;
                setTimeout(tick, 2200);
            } else {
                setTimeout(tick, 72);
            }
        } else {
            ci--;
            el.textContent = current.slice(0, ci);
            if (ci === 0) {
                deleting = false;
                ri = (ri + 1) % roles.length;
                setTimeout(tick, 350);
            } else {
                setTimeout(tick, 36);
            }
        }
    }
}

// ============================================
// CONTACT FORM  (EmailJS)
// ============================================
function initContactForm() {
    const form      = document.getElementById('contactForm');
    const submitBtn = form.querySelector('button[type="submit"]');

    const messageBox = document.createElement('div');
    messageBox.style.cssText = 'margin-top:12px;font-size:14px;display:none;font-family:var(--font-mono);';
    form.appendChild(messageBox);

    emailjs.init('3RdZwXqnwS_1FNf8_');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        messageBox.style.display = 'none';
        submitBtn.disabled       = true;
        submitBtn.textContent    = 'Sending...';

        emailjs.send('service_z7g64p4', 'template_637fhwr', {
            from_name:  document.getElementById('formName').value,
            from_email: document.getElementById('formEmail').value,
            subject:    document.getElementById('formSubject').value,
            message:    document.getElementById('formMessage').value
        })
        .then(function() {
            messageBox.style.display = 'block';
            messageBox.style.color   = '#22c55e';
            messageBox.textContent   = '✓ Message sent successfully!';
            form.reset();
            setTimeout(function(){ messageBox.style.display = 'none'; }, 5000);
        })
        .catch(function() {
            messageBox.style.display = 'block';
            messageBox.style.color   = '#ef4444';
            messageBox.textContent   = '✕ Failed to send. Please try again.';
        })
        .finally(function() {
            submitBtn.disabled    = false;
            submitBtn.textContent = 'Send Message';
        });
    });
}

// ============================================
// UTILITY
// ============================================
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(function(){ func(...args); }, wait);
    };
}