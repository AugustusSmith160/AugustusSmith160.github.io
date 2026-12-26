/*
  Gus Smith — Mechanical Engineering Portfolio
  Project 1 chart values below are sampled from the supplied table at 10 km/h intervals.
  Replace with the complete 0–100 km/h table when its full dataset is added.
*/
const site = {
  name: "Gus Smith",
  email: "smithgus0000as06@gmail.com",
  location: "Wilkes-Barre, Pennsylvania",
  linkedin: "",
  github: "",
  resume: "assets/resume.pdf"
};

const project1Data = {"wind":[0,10,20,30,40,50,60,70,80,90,100],"tAB":[264.1586,263.5602,262.2199,259.7966,256.404,252.0421,246.7108,240.4102,233.1403,224.9011,204.324],"tAC":[264.1586,264.7569,266.0972,268.5205,271.9131,276.2751,281.6063,287.9069,295.1768,303.416,323.9932],"angle":[0.0,0.324471,1.051181,2.36408,4.197668,6.542038,9.377061,12.66787,16.36108,20.38303,29.52355]};

const projects = [
  {
    number: "01",
    title: "Wind Load and Cable Tension Analysis",
    category: "Statics & Engineering Analysis",
    summary: "Evaluated how increasing wind speed affects the tensions in two support cables and the resulting angle of the supported structure.",
    description: "The supplied calculation table relates wind velocity to applied force, cable tensions T(AB) and T(AC), and angular displacement. The charts below show the sampled results from 0 to 100 km/h. The complete project report and the physical system being analyzed can be added when supplied.",
    image: "assets/project1-wind-analysis.svg",
    tools: ["Engineering Analysis", "Spreadsheet Calculations", "Data Visualization"],
    skills: ["Statics", "Force Analysis", "Data Interpretation"],
    github: "",
    report: "",
    featured: true
  }
];

const skillGroups = [
  { title: "CAD & Design", skills: ["SolidWorks", "AutoCAD"] },
  { title: "Programming & Analysis", skills: ["MATLAB", "C", "Spreadsheet Analysis"] },
  { title: "Engineering Fundamentals", skills: ["Statics", "Circuits and Devices", "Materials Science", "Differential Equations"] },
  { title: "Professional Skills", skills: ["Strategic Thinking", "Time Management", "Technical Problem Solving"] }
];

const experience = [
  {
    type: "Education",
    title: "Mechanical Engineering — Class of 2029",
    organization: "Wilkes University · Wilkes-Barre, PA",
    date: "Class of 2029",
    details: "3.9 GPA. Relevant coursework includes AutoCAD, Differential Equations, Circuits and Devices with Lab, Physics II with Lab, Statics, Professionalism and Ethics, Materials Science, and Scientific Programming."
  },
  {
    type: "Employment",
    title: "Employee",
    organization: "Center Point Ponds · Worcester, PA",
    date: "Jun 2025 – Aug 2026",
    details: "Operated the register, cleaned ponds and pumps, assisted fishing customers, helped lead fishing camps for children, and participated in customer pond maintenance, cleaning, and rebuilding jobs."
  },
  {
    type: "Employment",
    title: "Employee",
    organization: "Sweet Aloha · Royersford, PA",
    date: "Jun 2022 – Present",
    details: "Prepared açai bowls and smoothies, operated the register, and handled cleaning and closing duties."
  },
  {
    type: "Volunteering",
    title: "Volunteer",
    organization: "Fresh Food Family Market · Kingston, PA",
    date: "Sep 2025",
    details: "Packaged canned food and produce into bags for distribution to families in need."
  },
  {
    type: "Awards",
    title: "Academic Recognition",
    organization: "NCAA / Middle Atlantic District",
    date: "2026",
    details: "2026 NCAA Academic All-American and Middle Atlantic District All Academic recognition."
  }
];

const projectGrid = document.getElementById("projectGrid");
document.getElementById("projectCount").textContent = `${String(projects.length).padStart(2, "0")} PROJECT${projects.length === 1 ? "" : "S"}`;

projects.forEach((project) => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML = `
    <a class="project-image" href="#project-detail-${project.number}" aria-label="Read about ${project.title}">
      <img src="${project.image}" alt="Wind analysis project illustration">
      <span class="image-number">${project.number} / PROJECT</span><span class="image-arrow">↗</span>
    </a>
    <div class="project-info">
      <div class="project-category">${project.category}</div><h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="tag-row">${project.tools.map(tool => `<span class="tag">${tool}</span>`).join("")}</div>
      <a class="text-link" href="#project-detail-${project.number}">Explore interactive results ↓</a>
    </div>
    <div class="project-detail" id="project-detail-${project.number}">
      <div class="detail-top"><span>PROJECT ${project.number}</span><span>${project.category}</span></div>
      <h3>${project.title}</h3><p>${project.description}</p>
      <div class="detail-tags">${project.skills.map(skill => `<span class="tag">${skill}</span>`).join("")}</div>
      <section class="chart-panel" aria-label="Interactive wind analysis charts">
        <div class="chart-heading"><div><span class="chart-kicker">DATA VISUALIZATION / 01</span><h4>Cable tension vs. wind speed</h4><p>Use the legend to show or hide a cable. Hover over a point for its exact sampled value.</p></div>
          <button class="chart-reset" type="button" data-reset="tensionChart">Reset zoom</button></div>
        <div class="chart-canvas-wrap"><canvas id="tensionChart" role="img" aria-label="Line chart of cable tensions T AB and T AC against wind speed in kilometres per hour"></canvas></div>
        <div class="chart-heading second-chart-heading"><div><span class="chart-kicker">DATA VISUALIZATION / 02</span><h4>Angle vs. wind speed</h4><p>Hover over a point to inspect the angle at each sampled wind speed.</p></div>
          <button class="chart-reset" type="button" data-reset="angleChart">Reset zoom</button></div>
        <div class="chart-canvas-wrap"><canvas id="angleChart" role="img" aria-label="Line chart of angle in degrees against wind speed in kilometres per hour"></canvas></div>
        <div class="chart-tools"><span>INTERACTIVE: HOVER · LEGEND TOGGLE · DRAG TO ZOOM · SHIFT/CTRL + DRAG TO PAN</span><button type="button" id="downloadChartData">Download chart data (CSV) ↓</button></div>
        <p class="chart-disclaimer">Data note: this interactive version currently plots the 11 values sampled at 10 km/h intervals from the supplied 101-row table. It does not invent intermediate measurements. The complete table can replace these samples for full-resolution plots.</p>
      </section>
    </div>`;
  projectGrid.appendChild(card);
});

const skillsGrid = document.getElementById("skillsGrid");
skillGroups.forEach((group, i) => {
  const el = document.createElement("div");
  el.className = "skill-group";
  el.innerHTML = `<span class="skill-num">0${i + 1}</span><h3>${group.title}</h3><div class="skill-list">${group.skills.map(skill => `<span>${skill}</span>`).join("")}</div>`;
  skillsGrid.appendChild(el);
});

const experienceList = document.getElementById("experienceList");
experience.forEach(item => {
  const el = document.createElement("article");
  el.className = "timeline-item";
  el.innerHTML = `<div class="timeline-icon">${item.type === "Education" ? "⌂" : "▣"}</div>
    <div class="timeline-main"><span class="timeline-type">${item.type}</span><h3>${item.title}</h3><h4>${item.organization}</h4><p>${item.details}</p></div>
    <span class="timeline-date">${item.date}</span>`;
  experienceList.appendChild(el);
});

document.getElementById("contactLinks").innerHTML = `
  <a href="mailto:${site.email}"><span>✉ &nbsp; Email</span><b>↗</b></a>
  ${site.linkedin ? `<a href="${site.linkedin}" target="_blank" rel="noopener"><span>in &nbsp; LinkedIn</span><b>↗</b></a>` : ""}
  ${site.github ? `<a href="${site.github}" target="_blank" rel="noopener"><span>⌘ &nbsp; GitHub</span><b>↗</b></a>` : ""}`;

document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("nav").classList.remove("nav-open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("menuToggle").addEventListener("click", () => {
  const nav = document.getElementById("nav");
  nav.classList.toggle("nav-open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", nav.classList.contains("nav-open") ? "true" : "false");
});
document.getElementById("year").textContent = new Date().getFullYear();

function chartOptions(yTitle, yMin = undefined) {
  return {
    responsive: true, maintainAspectRatio: false,
    interaction: { mode: "nearest", intersect: false },
    plugins: {
      legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8, padding: 18 } },
      tooltip: { callbacks: {
        title: items => `Wind speed: ${items[0].parsed.x} km/h`,
        label: item => `${item.dataset.label}: ${item.parsed.y.toFixed(4)} ${yTitle === "Angle (degrees)" ? "°" : "N"}`
      }},
      zoom: { zoom: { wheel: { enabled: true }, pinch: { enabled: true }, drag: { enabled: true }, mode: "xy" },
               pan: { enabled: true, mode: "xy", modifierKey: "shift" } }
    },
    scales: {
      x: { type: "linear", title: { display: true, text: "Wind speed (km/h)" }, min: 0, max: 100,
            ticks: { stepSize: 10 }, grid: { color: "rgba(120,145,170,.18)" } },
      y: { title: { display: true, text: yTitle }, ...(yMin !== undefined ? { min: yMin } : {}),
            grid: { color: "rgba(120,145,170,.18)" } }
    }
  };
}

if (window.Chart) {
  const points = values => project1Data.wind.map((x, i) => ({ x, y: values[i] }));
  const tensionChart = new Chart(document.getElementById("tensionChart"), {
    type: "line",
    data: { datasets: [
      { label: "T(AB)", data: points(project1Data.tAB), borderColor: "#347db5", backgroundColor: "#347db5", pointRadius: 3, pointHoverRadius: 7, borderWidth: 2.5, tension: 0 },
      { label: "T(AC)", data: points(project1Data.tAC), borderColor: "#e09a36", backgroundColor: "#e09a36", pointRadius: 3, pointHoverRadius: 7, borderWidth: 2.5, tension: 0 }
    ]},
    options: chartOptions("Tension (N)")
  });
  const angleChart = new Chart(document.getElementById("angleChart"), {
    type: "line",
    data: { datasets: [
      { label: "Angle", data: points(project1Data.angle), borderColor: "#2d9b80", backgroundColor: "#2d9b80", pointRadius: 3, pointHoverRadius: 7, borderWidth: 2.5, tension: 0, fill: false }
    ]},
    options: chartOptions("Angle (degrees)", 0)
  });
  document.querySelectorAll("[data-reset]").forEach(button => button.addEventListener("click", () => {
    const chart = button.dataset.reset === "tensionChart" ? tensionChart : angleChart;
    chart.resetZoom();
  }));
  document.getElementById("downloadChartData").addEventListener("click", () => {
    const rows = [["Wind Velocity (km/h)", "T(AB) (N)", "T(AC) (N)", "Angle (degrees)"]];
    project1Data.wind.forEach((v, i) => rows.push([v, project1Data.tAB[i], project1Data.tAC[i], project1Data.angle[i]]));
    const csv = rows.map(row => row.join(",")).join("\\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "project1-wind-analysis-sampled-data.csv"; a.click();
    URL.revokeObjectURL(url);
  });
} else {
  document.querySelectorAll(".chart-canvas-wrap").forEach(el => el.innerHTML = "<p>Charts require an internet connection to load the Chart.js library.</p>");
}
