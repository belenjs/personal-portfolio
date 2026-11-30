import { experiences } from "./data.js";
import { skills } from "./data.js";

const experienceContainer = document.getElementById("container-experience");
const skillsContainer = document.getElementById("container-skills");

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
        technologiesTitle.classList.add("experience-subttile");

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

renderExperiences();
renderSkills();