// ============================================
// PORTFOLIO INTERACTIVE FUNCTIONALITY
// ============================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

function initializePortfolio() {
    // Load personalized data
    loadPersonalData();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize smooth scrolling
    initSmoothScroll();
}

// ============================================
// DATA LOADING
// ============================================
function loadPersonalData() {
    if (typeof portfolioData === 'undefined') {
        console.warn('Portfolio data not loaded');
        return;
    }
    
    // Personal Info
    const { personal, about, experience, projects, skills, social } = portfolioData;
    
    // Update hero section
    document.getElementById('heroName').textContent = personal.name;
    document.getElementById('heroTitle').textContent = personal.title;
    document.getElementById('heroDescription').textContent = personal.description;

    // Update resume link  👈 ADD THESE 3 LINES
    if (personal.resumeUrl) {
        document.getElementById('resumeLink').href = personal.resumeUrl;
    }
    
    // Update about section
    document.getElementById('aboutPara1').textContent = about.paragraphs[0];
    document.getElementById('aboutPara2').textContent = about.paragraphs[1];
    document.getElementById('aboutPara3').textContent = about.paragraphs[2];
    document.getElementById('yearsExp').textContent = about.stats.experience;
    document.getElementById('projectsCount').textContent = about.stats.projects;
    document.getElementById('techCount').textContent = about.stats.technologies;
    
    // Update contact section
    document.getElementById('contactEmail').textContent = personal.email;
    document.getElementById('contactEmail').href = `mailto:${personal.email}`;
    document.getElementById('contactPhone').textContent = personal.phone;
    document.getElementById('contactLocation').textContent = personal.location;
    
    // Update footer
    document.getElementById('footerName').textContent = personal.name;
    
    // Load experience timeline
    loadExperience(experience);
    
    // Load projects
    loadProjects(projects);
    
    // Load skills
    loadSkills(skills);
    
    // Load social links
    loadSocialLinks(social);
}

// ============================================
// EXPERIENCE TIMELINE
// ============================================
function loadExperience(experience) {
    const timeline = document.getElementById('timeline');
    
    experience.forEach((exp, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.style.transitionDelay = `${index * 0.1}s`;
        
        item.innerHTML = `
            <div class="timeline-period">${exp.period}</div>
            <h3 class="timeline-title">${exp.title}</h3>
            <div class="timeline-company">${exp.company}</div>
            <p class="timeline-description">${exp.description}</p>
            <div class="timeline-tech">
                ${exp.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
        `;
        
        timeline.appendChild(item);
    });
}

// ============================================
// PROJECTS GRID
// ============================================
function loadProjects(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.transitionDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
                <div class="project-overlay">
                    <div class="project-overlay-text">${project.description}</div>
                </div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" target="_blank" class="project-link">GitHub →</a>
                    ${project.demo ? `<a href="${project.demo}" target="_blank" class="project-link">Live Demo →</a>` : ''}
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(card);
    });
}

// ============================================
// SKILLS SECTION
// ============================================
function loadSkills(skills) {
    const skillsContainer = document.getElementById('skillsContainer');
    
    Object.keys(skills).forEach((category, index) => {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'skill-category';
        categoryDiv.style.transitionDelay = `${index * 0.1}s`;
        
        categoryDiv.innerHTML = `
            <h3 class="skill-category-title">${category}</h3>
            <div class="skill-items">
                ${skills[category].map(skill => `<span class="skill-item">${skill}</span>`).join('')}
            </div>
        `;
        skillsContainer.appendChild(categoryDiv);
    });
}

// ============================================
// SOCIAL LINKS
// ============================================
function loadSocialLinks(social) {
    const socialLinksContainer = document.getElementById('socialLinks');
    
    const iconMap = {
        github: '🔗',
        linkedin: '💼',
        twitter: '🐦',
        globe: '🌐'
    };
    
    social.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.className = 'social-link';
        a.title = link.name;
        a.textContent = iconMap[link.icon] || '🔗';
        
        socialLinksContainer.appendChild(a);
    });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect on navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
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
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animatedElements = document.querySelectorAll(
        '.timeline-item, .project-card, .skill-category'
    );
    
    animatedElements.forEach(el => observer.observe(el));
}

// ============================================
// CONTACT FORM
// ============================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('button[type="submit"]');

    // Message UI (no HTML changes)
    const messageBox = document.createElement('div');
    messageBox.style.marginTop = '12px';
    messageBox.style.fontSize = '14px';
    messageBox.style.display = 'none';
    form.appendChild(messageBox);

    // Spinner
    const spinner = '⏳';

    // Init EmailJS
    emailjs.init("3RdZwXqnwS_1FNf8_");

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        // UI state
        messageBox.style.display = 'none';
        submitBtn.disabled = true;
        submitBtn.innerHTML = `${spinner} Sending...`;

        const name = document.getElementById('formName').value;
        const email = document.getElementById('formEmail').value;
        const subject = document.getElementById('formSubject').value;
        const message = document.getElementById('formMessage').value;

        emailjs.send("service_z7g64p4", "template_637fhwr", {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message
        })
        .then(() => {
            messageBox.style.display = 'block';
            messageBox.style.color = 'green';
            messageBox.textContent = '✅ Message sent successfully!';
            form.reset();

            // Auto-hide success message
            setTimeout(() => {
                messageBox.style.display = 'none';
            }, 5000);
        })
        .catch(() => {
            messageBox.style.display = 'block';
            messageBox.style.color = 'red';
            messageBox.textContent = '❌ Failed to send message. Please try again.';
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = 'Send Message';
        });
    });
}



// ============================================
// UTILITY FUNCTIONS
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}