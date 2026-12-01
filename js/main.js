import { experiences, skills, projects } from "./data.js";


const experienceContainer = document.getElementById("container-experience");
const skillsContainer = document.getElementById("container-skills");
const projectsContainer = document.getElementById("container-projects");

// Función para renderizar las tarjetas de experiencia personal
function renderExperiences() {
    experiences.forEach((experience) => {
        const card = document.createElement("article");
        card.classList.add("experience-card");

        const position = document.createElement("h4");
        position.textContent = experience.position;
        

        const company = document.createElement("p");
        company.textContent = experience.company;
        company.classList.add("experience-company");

        const description = document.createElement("p");
        description.textContent = experience.description;
        description.classList.add("experience-description");

        const dates = document.createElement("p");
        dates.textContent = `${experience.startDate} - ${experience.endDate ?? "Actualidad"}`;
        dates.classList.add("experience-dates");

        const taskTitle = document.createElement("h5");
        taskTitle.textContent = "Funciones realizadas";
        taskTitle.classList.add("experience-subtitle");

        const taskList = document.createElement("ul");
        taskList.classList.add("experience-tasks");
        experience.task.forEach((task) => {
            const li = document.createElement("li");
            li.textContent = task;

            taskList.appendChild(li);
        })

        const achievementsTitle = document.createElement("h5");
        achievementsTitle.textContent = "Logros";
        achievementsTitle.classList.add("experience-subtitle");

        const achievementsList = document.createElement("ul");
        achievementsList.classList.add("experience-achievements")
        experience.achievements.forEach((achievements) => {
            const li = document.createElement("li");
            li.textContent = achievements;

            achievementsList.appendChild(li);   
        })

        const technologiesTitle = document.createElement("h5");
        technologiesTitle.textContent = "Tecnologías y herramientas" ;
        technologiesTitle.classList.add("experience-subtitle");

        const technologiesContainer = document.createElement("div");
        technologiesContainer.classList.add("experience-technologies");
        experience.technologies.forEach((technology) => {
            const span = document.createElement("span");
            span.classList.add("tech-chip");
            span.textContent = technology;

            technologiesContainer.appendChild(span);
        })

        card.append(
            dates,
            position,
            company,
            description,
            taskTitle,
            taskList,
            achievementsTitle,
            achievementsList,
            technologiesTitle,
            technologiesContainer
        );

        experienceContainer.appendChild(card);       
    });
}


// Función para renderizar la sección de habilidades para el stack tecnológico
function renderSkills() {
    skills.forEach((skill) => {
        const card = document.createElement("article");
        card.classList.add("skill-card");

        const header = document.createElement("div");
        header.classList.add("skill-header");

        
    
        const icon = document.createElement("img");
        icon.src = skill.icon;
        icon.alt = "";

        const number = document.createElement("span");
        number.classList.add("skill-number");
        number.textContent = `// ${String(skill.id).padStart(2, "0")}`;

        header.append(icon, number);

        const category = document.createElement("h4");
        category.textContent = skill.category;

        const description = document.createElement("p");
        description.classList.add("skill-description");
        description.textContent = skill.description;

        const technologies = document.createElement("div");
        technologies.classList.add("skill-technologies");

        skill.technologies.forEach((technology) => {
            const chip = document.createElement("span");
            chip.classList.add("tech-chip");
            chip.textContent = technology;

            technologies.appendChild(chip);
        });

        card.append(
            header, 
            category,
            description,
            technologies
        );
        skillsContainer.appendChild(card);

    });
}


// Función para renderizar los projectos realizados
function renderProjects() {
    projects.forEach((project) => {
        const card = document.createElement("article");
        card.classList.add("project-card");

        const visual = document.createElement("div");
        visual.classList.add("project-visual");

        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.imageAlt;
        image.loading = "lazy";

        visual.appendChild(image);

        const info = document.createElement("div");
        info.classList.add("project-info");

        const number = document.createElement("span");
        number.classList.add("project-number");
        number.textContent = `// PROJECT_${String(project.id).padStart(2, "0")}`;

        const title = document.createElement("h4");
        title.textContent = project.title;

        const subtitle = document.createElement("p");
        subtitle.classList.add("project-subtitle");
        subtitle.textContent = project.subtitle;

        const description = document.createElement("p");
        description.classList.add("project-description");
        description.textContent = project.description;

        const technologies = document.createElement("p");
        technologies.classList.add("project-technologies");
        technologies.textContent = project.technologies.join(" / ");

        const links = document.createElement("div");
        links.classList.add("project-links");

        if (project.demoUrl) {
            const demoLink = document.createElement("a");
            demoLink.classList.add("button-primary");
            demoLink.href = project.demoUrl;
            demoLink.textContent = "Ver proyecto";
            demoLink.target = "_blank";
            demoLink.rel = "noopener noreferrer";

            links.appendChild(demoLink);
        }

        if (project.githubUrl) {
            const githubLink = document.createElement("a");
            githubLink.classList.add("button-secondary");
            githubLink.href = project.githubUrl;
            githubLink.textContent = "GitHub";
            githubLink.target = "_blank";
            githubLink.rel = "noopener noreferrer";

            links.appendChild(githubLink);
        }

        info.append(
            number,
            title,
            subtitle,
            description,
            technologies,
            links
        );

        card.append(visual, info);
        projectsContainer.appendChild(card);
    });
}


// Función para las animaciones de la sección de proyectos
function initProjectAnimations() {
    const projectCards = document.querySelectorAll(".project-card");

    if (!IntersectionObserver in window) {
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);
            }
        })
    }, {
        threshold: 0.2
    });

    projectCards.forEach((card) => {
        card.classList.add("reveal");
        observer.observe(card);
    });
}


// Función para seleccionar los elementos del DOM

function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const menuIcon = menuToggle.querySelector("img");
    const navLinks = mainNav.querySelectorAll("a");

    function setMenuState(isOpen) {
        mainNav.classList.toggle("is-open", isOpen);

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Cerrar menú" : "Abrir menú"
        );

        menuIcon.src = isOpen
            ? "assets/icons/x.svg"
            : "assets/icons/menu.svg";
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.contains("is-open");

        setMenuState(!isOpen);
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            mainNav.classList.contains("is-open")
        ) {
            setMenuState(false);
            menuToggle.focus();
        }
    });

    const mobileBreakpoint = window.matchMedia("(max-width: 768px)");

    mobileBreakpoint.addEventListener("change", (event) => {
        if (!event.matches) {
            setMenuState(false);
        }
    });
}

renderExperiences();
renderSkills();
renderProjects();

initProjectAnimations();

initMobileMenu();