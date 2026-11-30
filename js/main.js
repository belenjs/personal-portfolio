import { experiences } from "./data.js";

const experienceContainer = document.getElementById("container-experience");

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

        card.appendChild(dates);
        card.appendChild(position);
        card.appendChild(company);
        card.appendChild(description);
        card.appendChild(taskTitle);
        card.appendChild(taskList);
        card.appendChild(achievementsTitle);
        card.appendChild(achievementsList);

        experienceContainer.appendChild(card);

        
    });
}

renderExperiences();