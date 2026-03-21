const portfolioData = {
    // Personal Information
    personal: {
        name: "Yogesh Vishwakarma",
        title: "Software Engineer",
        greeting: "Hi, I'm",
        description: "2+ years building enterprise web applications in the pharmaceutical domain — from REST APIs and backend logic to responsive frontends.",
        email: "yogesh.vishwakarma91@outlook.com",
        phone: "+91 9111 253 311",
        location: "Bengaluru, Karnataka",
        resumeUrl: "https://drive.google.com/file/d/1MwdxwGwLfZXnPd1IlRG8iQqk7t79w_5e/view?usp=sharing"
    },

    // About Section
    about: {
        paragraphs: [
            "I'm Yogesh Vishwakarma, a Software Engineer with 2+ years of professional experience building enterprise web applications in the pharmaceutical domain. I've contributed to regulatory systems including QMS reporting, benefit-risk assessment, and annual product quality review workflows — delivering end-to-end features in production environments.",
            "My core expertise spans ASP.NET Core, C#, Entity Framework, and SQL Server on the backend, paired with TypeScript, jQuery, Razor Views, and Kendo UI on the frontend. I've designed 20+ REST APIs, built 30+ SQL Server database objects, and developed reusable UI components adopted across entire applications to eliminate duplicate code and ensure consistent behaviour.",
            "Currently at Light Pharma Pvt. Ltd., I work on compliance-driven applications where reliability and maintainability are non-negotiable. I recently led a migration from .NET 6 to .NET 10 and integrated the Microsoft Teams scheduling API into a production workflow. I'm continuously exploring system design patterns, API optimization, and cloud-based solutions to build more scalable systems."
        ],
        stats: {
            experience: "2+",
            projects: "5+",
            technologies: "15+"
        }
    },

    // Experience Timeline
    experience: [
        {
            title: "Software Engineer",
            company: "Light Pharma Pvt. Ltd.",
            period: "Feb 2024 – Present",
            description: "Contributed to pharmaceutical compliance applications — implementing features for Dashboard, Benefit-Risk Assessment, and APQR modules. Designed 20+ REST APIs and 30+ SQL Server objects. Built reusable Kendo UI components adopted across all TypeScript files. Developed an Admin module with role-based access control, integrated Microsoft Teams scheduling API cutting meeting setup time by ~50%, and migrated the app from .NET 6 to .NET 10.",
            technologies: ["ASP.NET Core", "C#", "Entity Framework", "TypeScript", "jQuery", "Kendo UI", "MS SQL", "Razor Views", "Azure DevOps"]
        },
        {
            title: "Software Engineer Intern",
            company: "Light Pharma Pvt. Ltd.",
            period: "Nov 2023 – Feb 2024",
            description: "Built sample and practice applications to learn application architecture, API development, and database integration. Assisted in the Dashboard project by fixing UI bugs and supporting feature enhancements under senior developer guidance. Gained hands-on experience with Visual Studio, Azure, TFS, and SQL Server Management Studio.",
            technologies: ["ASP.NET", "C#", "MS SQL", "Kendo UI", "HTML", "CSS", "Git"]
        }
    ],

    // Projects
    projects: [
        {
            title: "Secure Info",
            description: "A React.js web app that encrypts sensitive text data and generates downloadable encrypted files. Uses the Web Crypto API for secure encryption and supports file upload for decryption and content retrieval.",
            image: "assets/Images/SecureInfoHomePage.png",
            technologies: ["React.js", "Node.js", "Web Crypto API", "Encryption"],
            github: "https://github.com/yogeshDvish/SecureInfo",
            demo: "https://secure-info.netlify.app"
        },
        {
            title: "Bubble Game",
            description: "A fast-paced browser game where players find and click the target number from a grid of bubbles before the timer runs out. Built with vanilla HTML, CSS, and JavaScript.",
            image: "assets/Images/Bubble-GameHomePage.png",
            technologies: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/yogeshDvish/Bubble-Game",
            demo: "https://yogeshdvish.github.io/Bubble-Game/"
        }
    ],

    // Skills organized by category
    skills: {
        "Programming":    ["C#", "TypeScript", "JavaScript", "SQL"],
        "Backend":        ["ASP.NET Core", "ASP.NET MVC", "Entity Framework", "REST APIs", "LINQ"],
        "Frontend":       ["jQuery", "Razor Views", "HTML5", "CSS3", "Kendo UI"],
        "Database":       ["MS SQL Server", "Stored Procedures", "Views", "Functions", "DDL/DML"],
        "Tools & DevOps": ["Visual Studio", "Azure DevOps", "TFS", "Git", "SSMS"]
    },

    // Social Media Links
    social: [
        {
            name: "GitHub",
            url: "https://github.com/yogeshDvish",
            icon: "github"
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/vishwakarmayogesh/",
            icon: "linkedin"
        },
        {
            name: "Portfolio",
            url: "https://techportfolioyogesh.netlify.app",
            icon: "globe"
        }
    ]
};