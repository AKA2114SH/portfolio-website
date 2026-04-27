// ===== Smooth Animation (Fade-in on scroll) =====
const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

cards.forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(50px)";
  observer.observe(card);
});


// ===== Dynamic Projects Section =====
const projects = [
  {
    name: "Data API Platform",
    desc: "FastAPI + PostgreSQL high-performance API"
  },
  {
    name: "Microservices System",
    desc: "Node.js + FastAPI integration"
  },
  {
    name: "Full Stack App",
    desc: "React + Node + MongoDB CRUD app"
  }
];

const container = document.getElementById("project-list");

projects.forEach(p => {
  const div = document.createElement("div");
  div.classList.add("card"); // optional styling reuse
  div.innerHTML = `<h3>${p.name}</h3><p>${p.desc}</p>`;
  container.appendChild(div);
});