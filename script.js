
/* =========================================
   JAYASREE NARAHARI - PORTFOLIO JAVASCRIPT
========================================= */


/* 1. RENDER PROJECT CARDS */

const projectsContainer = document.getElementById("projectsContainer");

function displayProjects() {
    if (!projectsContainer || typeof projects === "undefined") {
        return;
    }

    projectsContainer.innerHTML = "";

    projects.forEach((project) => {
        const projectCard = document.createElement("div");
        projectCard.className = "project-card";

        const technologyTags = project.technologies
            .map((technology) => `<span class="project-tech">${technology}</span>`)
            .join("");

        let projectLinks = "";

        if (project.github) {
            projectLinks += `
                <a href="${project.github}" target="_blank" rel="noopener noreferrer">
                    <i class="fa-brands fa-github"></i> GitHub
                </a>
            `;
        }

        if (project.demo) {
            projectLinks += `
                <a href="${project.demo}" target="_blank" rel="noopener noreferrer">
                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo
                </a>
            `;
        }

        projectCard.innerHTML = `
            <div class="project-top">
                <div class="project-icon">
                    <i class="fa-solid ${project.icon}"></i>
                </div>
                <div class="project-links">
                    ${projectLinks}
                </div>
            </div>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-technologies">
                ${technologyTags}
            </div>
        `;

        projectsContainer.appendChild(projectCard);
    });
}


/* 2. MOBILE NAVIGATION MENU */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("show");

        const isOpen = navMenu.classList.contains("show");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* 3. AUTOMATIC FOOTER YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* 4. INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", () => {
    displayProjects();
});
