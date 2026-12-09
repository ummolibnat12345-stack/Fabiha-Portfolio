const projectData = [
  {
    category: "Smart Grid & IoT",
    title: "Electricity Anomaly Detection & Energy Monitoring System",
    summary:
      "An intelligent power monitoring solution built to continuously track electrical consumption and detect irregular load spikes or faults in real time.",
    problem:
      "Unexpected power surges, equipment inefficiencies, and undetected electrical faults often go unnoticed in conventional meters until damage or high energy loss occurs.",
    architecture:
      "Combines real-time electrical parameter sensing with threshold and pattern-based anomaly detection algorithms to flag unusual consumption behavior immediately.",
    highlights: [
      "Continuous monitoring of real-time power usage trends.",
      "Automated detection of abnormal spikes, drops, and irregular load patterns.",
      "Structured alert logic for preventive maintenance and energy efficiency."
    ],
    tags: ["Anomaly Detection", "Energy Monitoring", "C++", "Embedded Systems"]
  },
  {
    category: "Biomedical & Edge AI",
    title: "Non-Invasive Wearable Glucose Trend Tracker",
    summary:
      "A wearable health-monitoring system leveraging Near-Infrared (NIR) spectroscopy, adaptive filtering, and edge processing to estimate glucose trends without finger pricks.",
    problem:
      "Traditional blood glucose monitoring requires invasive finger-prick testing, which causes discomfort and limits continuous trend observation.",
    architecture:
      "Uses NIR optical sensing to capture tissue absorption variations, applies adaptive filtering to remove motion and ambient noise, and runs lightweight signal processing directly on the edge.",
    highlights: [
      "Non-invasive optical measurement workflow using NIR spectroscopy.",
      "Adaptive noise cancellation to stabilize wearable sensor readings.",
      "Low-latency edge processing for real-time trend tracking."
    ],
    tags: ["NIR Spectroscopy", "Adaptive Filtering", "Edge Processing", "Biomedical"]
  },
  {
    category: "Software Systems",
    title: "Hospital Management System",
    summary:
      "A comprehensive operational management system designed to organize patient records, appointments, doctor schedules, and clinical workflows.",
    problem:
      "Manual record-keeping in healthcare facilities slows down patient intake, increases scheduling errors, and complicates medical history retrieval.",
    architecture:
      "Modular record-management architecture built with structured data handling and clean user interfaces for fast registration, search, and administrative tracking.",
    highlights: [
      "Centralized patient registration and medical history lookup.",
      "Structured doctor appointment and department coordination.",
      "Clean, user-friendly interface built with C++, HTML, and JavaScript."
    ],
    tags: ["C++", "HTML5", "JavaScript", "System Design"]
  }
];

// Dynamic Year
document.getElementById("year").textContent = new Date().getFullYear();

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const root = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
root.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("portfolio-theme", next);
  themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Project Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Case Study Modal
const modal = document.getElementById("projectModal");
const closeModalBtn = document.getElementById("closeModal");

function openProjectModal(index) {
  const data = projectData[index];
  if (!data) return;

  document.getElementById("modalCategory").textContent = data.category;
  document.getElementById("modalTitle").textContent = data.title;
  document.getElementById("modalSummary").textContent = data.summary;
  document.getElementById("modalProblem").textContent = data.problem;
  document.getElementById("modalArchitecture").textContent = data.architecture;

  const highlightsList = document.getElementById("modalHighlights");
  highlightsList.innerHTML = data.highlights.map(item => `<li>${item}</li>`).join("");

  const tagsContainer = document.getElementById("modalTags");
  tagsContainer.innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

document.querySelectorAll(".open-modal-btn").forEach(btn => {
  btn.addEventListener("click", () => openProjectModal(Number(btn.dataset.project)));
});

closeModalBtn.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", e => {
  if (e.target === modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
});

// Copy Email
const copyEmailBtn = document.getElementById("copyEmailBtn");
const copyFeedback = document.getElementById("copyFeedback");

copyEmailBtn.addEventListener("click", async () => {
  const email = copyEmailBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyFeedback.textContent = `Copied: ${email} ✓`;
    setTimeout(() => {
      copyFeedback.textContent = email;
    }, 2500);
  } catch {
    copyFeedback.textContent = email;
  }
});

// Scroll Progress & Active Link Highlight
const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if (scrollTop >= top && scrollTop < top + height) {
      navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });
});

// Scroll Reveal Animation
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));