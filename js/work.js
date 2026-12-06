const workGrid = document.querySelector("#work-grid");
const workFilters = document.querySelector(".work-filters");

if (workGrid && workFilters) {
  let projects = [];
  let currentIndex = 0;
  const modal = document.querySelector("#work-modal");
  const modalImage = modal?.querySelector(".modal-image");
  const modalCounter = modal?.querySelector(".modal-counter");
  const modalLabel = modal?.querySelector(".modal-label");
  const modalTitle = modal?.querySelector(".modal-title");
  const modalMeta = modal?.querySelector(".modal-meta");

  const showProject = (index) => {
    currentIndex = (index + projects.length) % projects.length;
    const project = projects[currentIndex];
    modalImage.src = project.image;
    modalImage.alt = project.title;
    modalCounter.textContent = `${String(currentIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
    modalLabel.textContent = project.title;
    modalTitle.textContent = project.description;
    modalMeta.textContent = `${project.category === "app" ? "App" : "Website"}  •  2026`;
  };

  const openProject = (index) => {
    showProject(index);
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeProject = () => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const renderProjects = (filter = "all") => {
    workGrid.replaceChildren();

    projects
      .filter((project) => filter === "all" || project.category === filter)
      .forEach((project) => {
        const tile = document.createElement("a");
        const image = document.createElement("div");

        tile.className = `work-tile ${project.className || ""}`;
        tile.dataset.projectIndex = projects.indexOf(project);
        tile.href = project.link;
        tile.setAttribute("aria-label", `${project.title} — ${project.description}`);
        image.className = "work-tile-image";
        image.style.backgroundImage = `url("${project.image}")`;
        tile.append(image);
        workGrid.append(tile);
      });

    workGrid.querySelectorAll(".work-tile").forEach((tile) => {
      const projectIndex = Number(tile.dataset.projectIndex);
      tile.addEventListener("click", (event) => {
        event.preventDefault();
        openProject(projectIndex);
      });
    });
  };

  fetch("data/projects.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Could not load projects (${response.status})`);
      return response.json();
    })
    .then((data) => {
      projects = data;
      renderProjects();
    })
    .catch((error) => {
      workGrid.innerHTML = `<p role="alert">Projects could not be loaded right now.</p>`;
      console.error(error);
    });

  workFilters.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      workFilters.querySelectorAll("button").forEach((item) => item.classList.toggle("is-active", item === button));
      renderProjects(button.dataset.filter);
    });
  });

  modal?.querySelector(".modal-back")?.addEventListener("click", closeProject);
  modal?.querySelector(".modal-close")?.addEventListener("click", closeProject);
  modal?.querySelector(".modal-arrow-prev")?.addEventListener("click", () => showProject(currentIndex - 1));
  modal?.querySelector(".modal-arrow-next")?.addEventListener("click", () => showProject(currentIndex + 1));
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeProject();
  });
  document.addEventListener("keydown", (event) => {
    if (modal?.hidden) return;
    if (event.key === "Escape") closeProject();
    if (event.key === "ArrowLeft") showProject(currentIndex - 1);
    if (event.key === "ArrowRight") showProject(currentIndex + 1);
  });
}
