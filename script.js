/*
  EDIT THIS FILE TO PERSONALIZE THE PORTFOLIO.
  Replace sample text, links, images, skills, and experience with Gus's real information.
  Project images go in the assets/ folder. Example: "assets/robotic-arm.jpg"
*/

const site = {
  name: "Gus Smith",
  email: "gus.smith@email.com",
  location: "YOUR CITY, STATE",
  linkedin: "https://www.linkedin.com/in/YOUR-LINKEDIN/",
  github: "https://github.com/YOUR-GITHUB-USERNAME",
  resume: "assets/resume.pdf"
};

const projects = [
  {
    number: "01",
    title: "Mechanical Assembly Design",
    category: "CAD & Mechanical Design",
    summary: "A short one- or two-sentence summary of the design challenge and outcome.",
    description: "Replace this with the project story: the problem, design requirements, concepts considered, modeling and assembly process, design trade-offs, and final outcome. Include only work Gus actually completed.",
    image: "assets/project-placeholder.svg",
    tools: ["SolidWorks", "Engineering Drawings"],
    skills: ["3D CAD", "Assembly Design", "DFM"],
    github: "",
    report: "",
    featured: true
  },
  {
    number: "02",
    title: "Structural Analysis",
    category: "Simulation & Analysis",
    summary: "Describe the component or system analyzed and the question the simulation answered.",
    description: "Explain the loading conditions, assumptions, material properties, boundary conditions, analysis method, and what the results mean. Add verified numerical results only when available.",
    image: "assets/project-placeholder.svg",
    tools: ["ANSYS", "FEA"],
    skills: ["Stress Analysis", "Simulation", "Engineering Validation"],
    github: "",
    report: "",
    featured: true
  },
  {
    number: "03",
    title: "Prototype Development",
    category: "Manufacturing & Prototyping",
    summary: "Show a prototype Gus designed, manufactured, assembled, or tested.",
    description: "Describe the prototype's purpose, materials, manufacturing process, iterations, testing approach, challenges, and what Gus learned or improved.",
    image: "assets/project-placeholder.svg",
    tools: ["Fusion 360", "3D Printing"],
    skills: ["Prototyping", "Manufacturing", "Testing"],
    github: "",
    report: "",
    featured: false
  }
];

const skillGroups = [
  { title: "CAD & Design", skills: ["SolidWorks", "Fusion 360", "Creo", "AutoCAD"] },
  { title: "Simulation & Analysis", skills: ["ANSYS", "FEA", "CFD", "MATLAB"] },
  { title: "Manufacturing", skills: ["3D Printing", "CNC Machining", "GD&T", "DFM"] },
  { title: "Engineering Fundamentals", skills: ["Mechanics", "Thermodynamics", "Fluid Mechanics", "Heat Transfer"] }
];

const experience = [
  {
    type: "Education",
    title: "Mechanical Engineering Degree",
    organization: "UNIVERSITY NAME",
    date: "YEAR – YEAR",
    details: "Add degree, relevant coursework, academic projects, honors, or research. Remove anything that does not apply."
  },
  {
    type: "Experience",
    title: "JOB TITLE",
    organization: "COMPANY / ORGANIZATION",
    date: "MONTH YEAR – MONTH YEAR",
    details: "Describe Gus’s responsibilities, engineering contributions, tools used, and measurable outcomes where available."
  }
];

// Render project cards from the editable project list above.
const projectGrid = document.getElementById("projectGrid");
document.getElementById("projectCount").textContent =
  `${String(projects.length).padStart(2, "0")} PROJECTS`;

projects.forEach((project) => {
  const card = document.createElement("article");
  card.className = "project-card";
  const image = project.image || "assets/project-placeholder.svg";
  card.innerHTML = `
    <a class="project-image" href="#project-detail-${project.number}" aria-label="Read about ${project.title}">
      <img src="${image}" alt="${project.title} project">
      <span class="image-number">${project.number} / PROJECT</span>
      <span class="image-arrow">↗</span>
    </a>
    <div class="project-info">
      <div class="project-category">${project.category}</div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="tag-row">${project.tools.map(tool => `<span class="tag">${tool}</span>`).join("")}</div>
      <a class="text-link" href="#project-detail-${project.number}">View project →</a>
    </div>
    <div class="project-detail" id="project-detail-${project.number}">
      <div class="detail-top"><span>PROJECT ${project.number}</span><span>${project.category}</span></div>
      <h3>${project.title}</h3><p>${project.description}</p>
      <div class="detail-tags">${project.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div>
      <div class="detail-links">
        ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
        ${project.report ? `<a href="${project.report}" target="_blank" rel="noopener">Technical report ↗</a>` : ""}
      </div>
    </div>`;
  projectGrid.appendChild(card);
});

const skillsGrid = document.getElementById("skillsGrid");
skillGroups.forEach((group, i) => {
  const el = document.createElement("div");
  el.className = "skill-group";
  el.innerHTML = `<span class="skill-num">0${i + 1}</span><h3>${group.title}</h3>
    <div class="skill-list">${group.skills.map(skill => `<span>${skill}</span>`).join("")}</div>`;
  skillsGrid.appendChild(el);
});

const experienceList = document.getElementById("experienceList");
experience.forEach(item => {
  const el = document.createElement("article");
  el.className = "timeline-item";
  el.innerHTML = `<div class="timeline-icon">${item.type === "Education" ? "⌂" : "▣"}</div>
    <div class="timeline-main"><span class="timeline-type">${item.type}</span>
    <h3>${item.title}</h3><h4>${item.organization}</h4><p>${item.details}</p></div>
    <span class="timeline-date">${item.date}</span>`;
  experienceList.appendChild(el);
});

document.getElementById("contactLinks").innerHTML = `
  <a href="mailto:${site.email}"><span>✉ &nbsp; Email</span><b>↗</b></a>
  <a href="${site.linkedin}" target="_blank" rel="noopener"><span>in &nbsp; LinkedIn</span><b>↗</b></a>
  <a href="${site.github}" target="_blank" rel="noopener"><span>⌘ &nbsp; GitHub</span><b>↗</b></a>`;

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("nav").classList.remove("nav-open"));
});
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("nav-open");
});
document.getElementById("year").textContent = new Date().getFullYear();
