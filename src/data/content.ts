export type Lang = "en" | "fr";

export const socials = {
  github: "https://github.com/ADAM-AMAZIANE",
  linkedin: "https://www.linkedin.com/in/adam-amaziane-850521269",
  email: "adam.amaziane@emsi-edu.ma",
  location: "Tangier, Morocco",
};

export const NAV_IDS = ["about", "skills", "experience", "projects", "contact"] as const;

export const marqueeChips = [
  "Python", "Java 21", "TypeScript", "Spring Boot", "React", "Angular", "Ollama", "RAG",
  "pgvector", "AI Agents", "Tool Calling", "PostgreSQL", "Docker", "Kubernetes", "GitHub Actions",
  "Power BI", "Laravel", "MongoDB", "Neo4j", "Azure", "AWS", "Jenkins", "C++", "Flutter", "Micro-services",
];

export const fallbackRepos = [
  { name: "springcloud-atelier", description: "Microservices atelier with Spring Cloud, RabbitMQ, and Kafka", language: "Java" },
  { name: "MultiBranchPipeLine-AmazianeAdam", description: "Jenkins multi-branch CI/CD pipeline project", language: "Java" },
  { name: "rahiq-site", description: "cafe rahiq web site", language: "JavaScript" },
  { name: "ewan-site", description: "web project", language: "HTML" },
];

export const dict = {
  en: {
    nav: {
      about: "About", skills: "Skills", experience: "Journey",
      projects: "Projects", contact: "Contact", hire: "Hire me",
    },
    hero: {
      badge: "Open to PFE internship - AI Engineer",
      greeting: "// Hello world, I am",
      nameA: "ADAM",
      nameB: "AMAZIANE",
      roles: ["AI Engineer", "Full-Stack Developer", "LLM & RAG Builder", "Problem Solver"],
      subtitle:
        "5th-year State Software Engineering student at EMSI Tangier. I design AI-augmented products - local LLM agents, RAG pipelines - and the full-stack platforms around them.",
      cta1: "View projects",
      cta2: "In-browser CV",
      scroll: "scroll to explore",
    },
    about: {
      title: "About me",
      p1: "I am Adam, a fifth-year State Software Engineering student (MIAGE) at EMSI Tangier, focused on applied AI. My obsession: taking LLMs out of the demo zone and shipping them as reliable products - agents with tool calling, retrieval-augmented answers with citations, and guardrails that survive real users.",
      p2: "That lens shapes everything I build: FlowPilot AI, an AI-augmented project management platform; production dashboards with Python, SQL and Power BI at TI Fluid Systems; e-commerce and club-management platforms with React and Laravel. I care about clean architecture, tested code (JUnit 5, Mockito) and CI/CD pipelines that deploy themselves.",
      factsTitle: "quick facts",
      facts: [
        { label: "Location", value: "Tangier, Morocco" },
        { label: "Degree", value: "State Engineer - MIAGE, EMSI (2024-present)" },
        { label: "Languages", value: "Arabic (native) - English - French" },
        { label: "Focus", value: "AI Engineering - LLM agents - RAG" },
      ],
      stats: [
        { value: 3, suffix: "", label: "Internships" },
        { value: 4, suffix: "", label: "Flagship projects" },
        { value: 16, suffix: "", label: "Public repos" },
        { value: 25, suffix: "+", label: "Technologies" },
      ],
    },
    skills: {
      title: "Skills & stack",
      note: "Self-assessed levels, animated on scroll. Hover the cards.",
      categories: [
        {
          title: "AI & Data",
          items: [
            { name: "LLM / Ollama", level: 85 },
            { name: "AI Agents (tool calling)", level: 85 },
            { name: "RAG + embeddings + pgvector", level: 82 },
            { name: "Power BI", level: 80 },
            { name: "Deep Learning", level: 72 },
            { name: "Data Mining & Big Data", level: 70 },
          ],
        },
        {
          title: "Languages",
          items: [
            { name: "Python", level: 88 },
            { name: "Java", level: 88 },
            { name: "JavaScript / TypeScript", level: 85 },
            { name: "SQL", level: 85 },
            { name: "C++", level: 75 },
            { name: "PHP", level: 72 },
          ],
        },
        {
          title: "Web & Mobile",
          items: [
            { name: "Spring Boot", level: 85 },
            { name: "React / Angular", level: 84 },
            { name: "Laravel", level: 80 },
            { name: "Tailwind / WordPress", level: 78 },
            { name: ".NET", level: 75 },
            { name: "Flutter", level: 68 },
          ],
        },
        {
          title: "DevOps & Databases",
          items: [
            { name: "PostgreSQL (+pgvector)", level: 82 },
            { name: "Oracle / SQL Server / MySQL / Mongo", level: 78 },
            { name: "GitHub Actions / Jenkins", level: 76 },
            { name: "Docker / Kubernetes", level: 75 },
            { name: "Azure / AWS", level: 68 },
            { name: "Neo4j", level: 65 },
          ],
        },
      ],
    },
    experience: {
      title: "The journey",
      eduTitle: "Education",
      entries: [
        {
          period: "06/2026 - 08/2026",
          role: "Engineering Intern - Production Dashboard",
          org: "TI Fluid Systems, Tangier",
          bullets: [
            "Contributed to a strategic project awaited by the whole plant: a production monitoring dashboard.",
            "Tracked inputs, outputs and scrap per production line, inside a team of expert developers.",
          ],
          tech: ["Python", "SQL", "Power BI"],
        },
        {
          period: "06/2025 - 08/2025",
          role: "Engineering Intern - E-commerce",
          org: "Noussamevent, Tangier",
          bullets: [
            "Developed and shipped the Noussamevent online store.",
            "Handled domain and hosting with Namecheap.",
          ],
          tech: ["WordPress", "Namecheap"],
        },
        {
          period: "05/2024 - 07/2024",
          role: "Engineering Intern - Process Automation",
          org: "LEAR Corporation, Tangier",
          bullets: [
            "Automated administrative workflows with VBA macros to improve team efficiency.",
            "Streamlined daily reporting tasks for operations.",
          ],
          tech: ["VBA", "Microsoft Excel"],
        },
      ],
      education: [
        {
          period: "2024 - present",
          degree: "State Engineer in MIAGE",
          school: "EMSI - Ecole Marocaine des Sciences de l'Ingenierie, Tangier",
          note: "Applied computing for management: AI, data, information systems governance.",
        },
        {
          period: "2022 - 2024",
          degree: "Technicien specialise in Digital Development",
          school: "ISMONTIC, Tangier",
          note: "Two intensive years of hands-on software development.",
        },
        {
          period: "2021 - 2022",
          degree: "Baccalaureate in Physical Sciences",
          school: "Lycee Bir Anzarane, Tangier",
          note: "Science track with a taste for maths and physics.",
        },
      ],
    },
    projects: {
      title: "Featured projects",
      note: "Scroll to travel through the track. The first one is the flagship.",
      liveTitle: "Live from GitHub",
      liveNote: "Fetched in real time from the GitHub API - latest pushed repos.",
      items: [
        {
          id: "flowpilot",
          title: "FlowPilot AI",
          subtitle: "AI-augmented project management platform",
          period: "10/2026 - 12/2026",
          team: "PFA - team of 3",
          desc: "An AI analyst that answers in natural language, detects delivery risks and recommends actions - with cited sources. A tool-calling agent runs on a local LLM (Ollama) with read-only, permission-scoped backend tools and a bounded call loop. A RAG Knowledge Hub (pgvector) serves answers with citations, prompt-injection guardrails and auto-generated weekly reports.",
          tech: ["Java 21", "Spring Boot", "Angular", "TypeScript", "PostgreSQL + pgvector", "Ollama", "Docker", "GitHub Actions", "JUnit 5"],
          badges: ["AI AGENT", "RAG", "TOOL CALLING"],
          featured: true,
        },
        {
          id: "smarter",
          title: "SMARTER (R)",
          subtitle: "Synchronous quiz platform",
          period: "01/2025 - 02/2025",
          team: "",
          desc: "Real-time quiz battles: synchronized questions, live scoring and user management, built with React and Laravel and synchronized through Firebase.",
          tech: ["React", "Laravel", "Firebase"],
          badges: [],
          featured: false,
        },
        {
          id: "emsi-clubs",
          title: "EMSI Clubs",
          subtitle: "Student clubs management",
          period: "05/2025 - 06/2025",
          team: "",
          desc: "Centralized platform for student clubs: role management, interview scheduling and dashboards for every club.",
          tech: ["React", "Laravel", "MySQL"],
          badges: [],
          featured: false,
        },
        {
          id: "prod-dashboard",
          title: "Production Dashboard",
          subtitle: "Industrial analytics - TI Fluid Systems",
          period: "06/2026 - 08/2026",
          team: "",
          desc: "Plant-wide production tracking: entries, outputs and scrap per line, powered by Python and SQL with Power BI on top.",
          tech: ["Python", "SQL", "Power BI"],
          badges: ["DATA"],
          featured: false,
        },
      ],
      moreCard: {
        title: "More on GitHub",
        desc: "16 public repos: Spring Cloud microservices, Jenkins pipelines, web apps and more.",
        cta: "Open profile",
      },
    },
    contact: {
      title1: "Let's build something",
      title2: "intelligent.",
      subtitle:
        "Looking for an AI engineer intern who ships agents, RAG pipelines and clean full-stack code? My inbox is open.",
      emailCta: "Say hello",
      availability: "Open to PFE internships - AI Engineer - Tangier / Remote",
      hint: "or press ` and type hire",
    },
    footer: {
      rights: "Designed & built by Adam Amaziane",
      stack: "Next.js 14 - TypeScript - Three.js - GSAP - Lenis",
      hint1: "try the Konami code",
      hint2: "` opens a terminal",
    },
    cv: {
      back: "Back to portfolio",
      print: "Print / save as PDF",
      tip: "Tip: in the print dialog, choose 'Save as PDF' as the destination.",
      sections: {
        profile: "Profile",
        experience: "Professional experience",
        projects: "Projects",
        education: "Education",
        skills: "Technical skills",
        languages: "Languages & interests",
      },
      profile:
        "Future engineer in applied computing for management, passionate about AI and emerging technologies, with experience in full-stack development and an AI-powered project (LLM, AI agents, RAG). Looking for a PFE internship - AI Engineer to design concrete intelligent solutions.",
      languages: "Arabic: native - English: fluent - French: fluent",
      interests: "Interests: emerging technologies, video games, sport, music, reading, travel, volunteering.",
    },
  },
  fr: {
    nav: {
      about: "A propos", skills: "Competences", experience: "Parcours",
      projects: "Projets", contact: "Contact", hire: "Me recruter",
    },
    hero: {
      badge: "Recherche stage PFE - AI Engineer",
      greeting: "// Bonjour le monde, je suis",
      nameA: "ADAM",
      nameB: "AMAZIANE",
      roles: ["Ingenieur AI", "Developpeur Full-Stack", "Builder LLM & RAG", "Resolveur de problemes"],
      subtitle:
        "Etudiant ingenieur d'Etat en 5e annee a EMSI Tanger. Je concois des produits augmentes par l'IA - agents LLM locaux, pipelines RAG - et les plateformes full-stack qui les entourent.",
      cta1: "Voir les projets",
      cta2: "CV dans le navigateur",
      scroll: "defiler pour explorer",
    },
    about: {
      title: "A propos de moi",
      p1: "Je suis Adam, etudiant ingenieur d'Etat en 5e annee (MIAGE) a EMSI Tanger, oriente IA appliquee. Mon obsession : sortir les LLM de la zone de demo et en faire des produits fiables - agents avec tool calling, reponses RAG avec citations, et garde-fous qui resistent aux vrais utilisateurs.",
      p2: "Cette lunette guide tout ce que je construis : FlowPilot AI, plateforme de gestion de projet augmentee par l'IA ; tableaux de bord de production avec Python, SQL et Power BI chez TI Fluid Systems ; plateformes e-commerce et de gestion de clubs avec React et Laravel. Je tiens a l'architecture propre, au code teste (JUnit 5, Mockito) et aux pipelines CI/CD qui deployent tout seuls.",
      factsTitle: "en bref",
      facts: [
        { label: "Localisation", value: "Tanger, Maroc" },
        { label: "Diplome", value: "Ingenieur d'Etat - MIAGE, EMSI (2024-present)" },
        { label: "Langues", value: "Arabe (maternelle) - Anglais - Francais" },
        { label: "Focus", value: "Ingenierie IA - Agents LLM - RAG" },
      ],
      stats: [
        { value: 3, suffix: "", label: "Stages" },
        { value: 4, suffix: "", label: "Projets phares" },
        { value: 16, suffix: "", label: "Depots publics" },
        { value: 25, suffix: "+", label: "Technologies" },
      ],
    },
    skills: {
      title: "Competences & stack",
      note: "Niveaux auto-evalues, animes au scroll. Survolez les cartes.",
      categories: [
        {
          title: "IA & Data",
          items: [
            { name: "LLM / Ollama", level: 85 },
            { name: "Agents IA (tool calling)", level: 85 },
            { name: "RAG + embeddings + pgvector", level: 82 },
            { name: "Power BI", level: 80 },
            { name: "Deep Learning", level: 72 },
            { name: "Data Mining & Big Data", level: 70 },
          ],
        },
        {
          title: "Langages",
          items: [
            { name: "Python", level: 88 },
            { name: "Java", level: 88 },
            { name: "JavaScript / TypeScript", level: 85 },
            { name: "SQL", level: 85 },
            { name: "C++", level: 75 },
            { name: "PHP", level: 72 },
          ],
        },
        {
          title: "Web & Mobile",
          items: [
            { name: "Spring Boot", level: 85 },
            { name: "React / Angular", level: 84 },
            { name: "Laravel", level: 80 },
            { name: "Tailwind / WordPress", level: 78 },
            { name: ".NET", level: 75 },
            { name: "Flutter", level: 68 },
          ],
        },
        {
          title: "DevOps & Bases de donnees",
          items: [
            { name: "PostgreSQL (+pgvector)", level: 82 },
            { name: "Oracle / SQL Server / MySQL / Mongo", level: 78 },
            { name: "GitHub Actions / Jenkins", level: 76 },
            { name: "Docker / Kubernetes", level: 75 },
            { name: "Azure / AWS", level: 68 },
            { name: "Neo4j", level: 65 },
          ],
        },
      ],
    },
    experience: {
      title: "Le parcours",
      eduTitle: "Formation",
      entries: [
        {
          period: "06/2026 - 08/2026",
          role: "Stagiaire - Tableau de bord de production",
          org: "TI Fluid Systems, Tanger",
          bullets: [
            "Participation a un projet strategique attendu par toute l'entreprise : un tableau de bord de suivi de la production.",
            "Suivi des entrees, sorties et rebut par ligne de production, au sein d'une equipe de developpeurs experts.",
          ],
          tech: ["Python", "SQL", "Power BI"],
        },
        {
          period: "06/2025 - 08/2025",
          role: "Stagiaire - Boutique e-commerce",
          org: "Noussamevent, Tanger",
          bullets: [
            "Developpement et mise en ligne de la boutique e-commerce Noussamevent.",
            "Gestion du nom de domaine et de l'hebergement avec Namecheap.",
          ],
          tech: ["WordPress", "Namecheap"],
        },
        {
          period: "05/2024 - 07/2024",
          role: "Stagiaire - Automatisation",
          org: "LEAR Corporation, Tanger",
          bullets: [
            "Automatisation de processus administratifs avec des macros VBA pour ameliorer l'efficacite de l'equipe.",
            "Optimisation des taches de reporting quotidien.",
          ],
          tech: ["VBA", "Microsoft Excel"],
        },
      ],
      education: [
        {
          period: "2024 - present",
          degree: "Ingenieur d'Etat en MIAGE",
          school: "EMSI - Ecole Marocaine des Sciences de l'Ingenierie, Tanger",
          note: "Informatique appliquee a la gestion : IA, data, gouvernance des SI.",
        },
        {
          period: "2022 - 2024",
          degree: "Technicien specialise en developpement digital",
          school: "ISMONTIC, Tanger",
          note: "Deux annees intensives de developpement informatique.",
        },
        {
          period: "2021 - 2022",
          degree: "Baccalaureat Sciences Physiques",
          school: "Lycee Bir Anzarane, Tanger",
          note: "Filiere scientifique, gout prononce pour les maths et la physique.",
        },
      ],
    },
    projects: {
      title: "Projets phares",
      note: "Faites defiler la piste. Le premier est le vaisseau amiral.",
      liveTitle: "En direct de GitHub",
      liveNote: "Recupere en temps reel depuis l'API GitHub - derniers depots pousses.",
      items: [
        {
          id: "flowpilot",
          title: "FlowPilot AI",
          subtitle: "Plateforme de gestion de projet augmentee par l'IA",
          period: "10/2026 - 12/2026",
          team: "PFA - equipe de 3",
          desc: "Un analyste IA qui repond en langage naturel, detecte les risques de livraison et recommande des actions - sources citees. Un agent par appel d'outils (tool calling) tourne sur un LLM local (Ollama) avec des outils backend en lecture seule soumis aux droits de l'utilisateur et une boucle d'appels bornee. Un Knowledge Hub RAG (pgvector) sert des reponses avec citations, garde-fous contre l'injection de prompt et rapports hebdomadaires generes automatiquement.",
          tech: ["Java 21", "Spring Boot", "Angular", "TypeScript", "PostgreSQL + pgvector", "Ollama", "Docker", "GitHub Actions", "JUnit 5"],
          badges: ["AGENT IA", "RAG", "TOOL CALLING"],
          featured: true,
        },
        {
          id: "smarter",
          title: "SMARTER (R)",
          subtitle: "Plateforme de quiz synchrone",
          period: "01/2025 - 02/2025",
          team: "",
          desc: "Quiz en temps reel : questions synchronisees, scores en direct et gestion des utilisateurs, avec React et Laravel synchronises via Firebase.",
          tech: ["React", "Laravel", "Firebase"],
          badges: [],
          featured: false,
        },
        {
          id: "emsi-clubs",
          title: "EMSI Clubs",
          subtitle: "Gestion des clubs etudiants",
          period: "05/2025 - 06/2025",
          team: "",
          desc: "Plateforme centralisee pour les clubs etudiants : gestion des roles, planification d'entretiens et tableaux de bord.",
          tech: ["React", "Laravel", "MySQL"],
          badges: [],
          featured: false,
        },
        {
          id: "prod-dashboard",
          title: "Tableau de bord production",
          subtitle: "Analytique industrielle - TI Fluid Systems",
          period: "06/2026 - 08/2026",
          team: "",
          desc: "Suivi de la production a l'echelle de l'usine : entrees, sorties et rebut par ligne, propulses par Python et SQL avec Power BI par-dessus.",
          tech: ["Python", "SQL", "Power BI"],
          badges: ["DATA"],
          featured: false,
        },
      ],
      moreCard: {
        title: "Plus sur GitHub",
        desc: "16 depots publics : microservices Spring Cloud, pipelines Jenkins, apps web et plus.",
        cta: "Ouvrir le profil",
      },
    },
    contact: {
      title1: "Construisons quelque chose",
      title2: "d'intelligent.",
      subtitle:
        "Vous cherchez un stagiaire ingenieur IA qui livre des agents, des pipelines RAG et du code full-stack propre ? Ma boite mail est ouverte.",
      emailCta: "Dites bonjour",
      availability: "Ouvert aux stages PFE - AI Engineer - Tanger / Remote",
      hint: "ou appuyez sur ` et tapez hire",
    },
    footer: {
      rights: "Concu & developpe par Adam Amaziane",
      stack: "Next.js 14 - TypeScript - Three.js - GSAP - Lenis",
      hint1: "essayez le code Konami",
      hint2: "` ouvre un terminal",
    },
    cv: {
      back: "Retour au portfolio",
      print: "Imprimer / enregistrer en PDF",
      tip: "Astuce : dans la fenetre d'impression, choisissez 'Enregistrer en PDF' comme destination.",
      sections: {
        profile: "Profil",
        experience: "Experience professionnelle",
        projects: "Projets",
        education: "Formation",
        skills: "Competences techniques",
        languages: "Langues & centres d'interet",
      },
      profile:
        "Futur ingenieur en informatique appliquee a la gestion, passionne par l'IA et les technologies emergentes, avec une experience en developpement full stack et sur un projet AI-powered (LLM, AI agents, RAG). Recherche un stage PFE - AI Engineer pour concevoir des solutions intelligentes concretes.",
      languages: "Arabe : langue maternelle - Anglais : courant - Francais : courant",
      interests: "Centres d'interet : technologies emergentes, jeux video, sport, musique, lecture, voyages, volontariat.",
    },
  },
};

export type Dict = (typeof dict)["en"];
