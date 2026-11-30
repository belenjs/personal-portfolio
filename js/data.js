export const experiences = [
    {
        id: 1,
        position: "Desarrolladora web en prácticas",
        company: "Rocket Nova | Grupo Novayira",
        startDate: "Noviembre 2026",
        endDate: null,
        description: "Participación en un entorno profesional de desarrollo web, colaborando en el mantenimiento de una plataforma digital y aplicando buenas prácticas de desarrollo de software.",
        task: [
            "Configuración del entorno de desarrollo local.",
            "Análisis de la arquitectura de una aplicación web monolítica.",
            "Seguimiento de flujos de comunicación entre frontend, backend y base de datos.",
            "Análisis de rutas, controladores, servicios y mecanismos de autenticación.",
            "Control de versiones y gestión de pull requests.",
            "Ejecución y análisis de pruebas automatizadas end-to-end.",
            "Revisión y mejora de documentación técnica."
        ],
        achievements: [
            "Puesta en marcha del entorno de desarrollo local.",
            "Comprensión de flujos funcionales completos de una aplicación web.",
            "Resolución de una tarea de mantenimiento documental siguiendo el flujo de trabajo de la empresa."
        ],
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Node.js",
            "Express",
            "Supabase",
            "Git",
            "GitHub",
            "Playwright",
            "Biome",
            "Prettier"
        ]
    }
]

export const skills = [
    {
        id: 1,
        category: "Frontend",
        icon: "assets/icons/code-xml.svg",
        description: "Diseño, interactividad y experiencia de usuario.",
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Figma",
            "Sass"
        ]
    },

    {
        id: 2,
        category: "Backend",
        icon: "assets/icons/braces.svg",
        description: "Lógica y desarrollo del lado del servidor.",
        technologies: [
            "Java",
            "PHP",
            "Node.js",
            "Express"
        ]
    },

    {
        id: 3,
        category: "Bases de datos",
        icon: "assets/icons/database.svg",
        description: "Modelado y gestión de información.",
        technologies: [
            "SQL",
            "PostgreSQL",
            "phpMyAdmin",
            "MariaDB",
            "Supabase"
        ]
    },

      {
        id: 4,
        category: "Herramientas y calidad",
        icon: "assets/icons/square-terminal.svg",
        description: "Construir, colaborar y mejorar.",
        technologies: [
            "Git",
            "GitHub",
            "Docker",
            "Playwright",
            "Biome",
            "Prettier",
            "Kanban",
            "Linux",
            "Visual Studio Code",
            "IntelliJ IDEA"
        ]
    }
];

export const projects = [
    {
        id: 1,
        title: "SoroFest",
        subtitle: "Web de un festival de música",
        description: "Diseño y desarrollo de una web multipágina para un festival de música ficticio. El proyecto incluye cartel de artistas, horarios, información del evento y venta de entradas simulada, cuidando la identidad visual y la organización del contenido.",
        image: "assets/images/sorofest.webp",
        imageAlt: "Captura de la página principal de SoroFest",
        technologies: [
            "HTML5",
            "CSS3",
            "Java"
        ],
        demoUrl: "https://belenjs.github.io/sorofest-intermodular-daw/web/index.html",
        githubUrl: "https://github.com/belenjs/sorofest-intermodular-daw"
    },
    {
        id: 2,
        title: "Jinx Portfolio",
        subtitle: "Portfolio temático",
        description: "Diseño y desarrollo de un portfolio ficticio inspirado en Jinx, personaje del universo de Arcane. Un proyecto centrado en la creatividad, la identidad visual, las composiciones CSS y la adaptación a diferentes tamaños de pantalla.",
        image: "assets/images/jinx-portfolio.webp",
        imageAlt: "Captura del portfolio temático de Jinx",
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript"
        ],
        demoUrl: "https://belenjs.github.io/portfolio-ficticio/",
        githubUrl: "https://github.com/belenjs/portfolio-ficticio"
    }
];