const menuButton = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector("[data-navigation]");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const modelContext = navigator.modelContext;

if (typeof modelContext?.registerTool === "function") {
  const toolRegistration = modelContext.registerTool({
    name: "get_thrayee_studio_information",
    description: "Get information about Thrayee Studio, its design services, contact details, and key website pages.",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          enum: ["studio", "services", "contact", "pages"],
          description: "The information to retrieve."
        }
      },
      additionalProperties: false
    },
    execute: async ({ topic = "studio" } = {}) => {
      const information = {
        studio: "Thrayee Studio is an architecture, interior design, and landscape design studio based in Hyderabad, India.",
        services: "Thrayee Studio offers architecture, interior design, and landscape design services for residential and commercial projects.",
        contact: "Phone: +91 96769 43498. Email: shruthi@thrayeestudio.com. Address: FCW2+VGC, Kalamandir Ln, Hmt Sathavahana Nagar, Kukatpally, Hyderabad, Telangana 500072.",
        pages: "About: https://thrayeestudio.com/about-thrayee-studio/. Services: https://thrayeestudio.com/services/. Architecture design: https://thrayeestudio.com/services/architecture-design-hyderabad/. Interior design: https://thrayeestudio.com/services/interior-design-hyderabad/. Landscape design: https://thrayeestudio.com/services/landscape-design-hyderabad/. Design and execution: https://thrayeestudio.com/services/design-and-execution/. Projects: https://thrayeestudio.com/projects/. Jubilee Hills penthouse: https://thrayeestudio.com/projects/jubilee-hills-penthouse/. Aparna Zenith 4BHK: https://thrayeestudio.com/projects/aparna-zenith/. Gulmohar Residency: https://thrayeestudio.com/projects/gulmohar-residency/. Portfolio: https://thrayeestudio.com/portfolio/. Contact: https://thrayeestudio.com/contact/."
      };

      return {
        content: [{ type: "text", text: information[topic] || information.studio }]
      };
    }
  });

  if (toolRegistration && typeof toolRegistration.catch === "function") {
    toolRegistration.catch((error) => console.error("Could not register the Thrayee Studio WebMCP tool.", error));
  }
}

const projectGrid = document.querySelector("[data-project-grid]");

if (projectGrid) {
  const base = "../assets/images/projects";
  const numbered = (category, folder, count, extension = "jpg", missing = []) =>
    Array.from({ length: count }, (_, index) => index + 1)
      .filter((number) => !missing.includes(number))
      .map((number) => `${base}/${category}/${folder}/${number}.${extension}`);

  const projects = [
    {
      title: "Ashish — Jubilee Hills Pent House",
      slug: "jubilee-hills-penthouse",
      category: "interior",
      type: "Pent house interior",
      images: numbered("Interior", "Ashish Jubilee Hills Pent House", 10, "jpeg")
    },
    {
      title: "Aparna Zenith — 4BHK Flat",
      slug: "aparna-zenith-4bhk",
      category: "interior",
      type: "Apartment interior",
      images: numbered("Interior", "Aparna Zenith 4BHK Flat", 21, "jpg", [9])
    },
    {
      title: "Aparna Zenith — 3BHK Flat",
      category: "interior",
      type: "Apartment interior",
      images: numbered("Interior", "Aparna Zenith 3BHK Flat", 14, "jpg")
    },
    {
      title: "Kompally — 3BH Flat",
      category: "interior",
      type: "Apartment interior",
      images: numbered("Interior", "Kompally 3BH Flat", 19, "jpg")
    },
    {
      title: "Lansum Etania — 3BHK Flat",
      category: "interior",
      type: "Apartment interior",
      images: numbered("Interior", "Lansum Etania 3BHK Flat", 18, "jpg")
    },
    {
      title: "Sri Divya Akhil Swapna — CK Meadows 3BHK",
      category: "interior",
      type: "Apartment interior",
      images: numbered("Interior", "Sri Divya Akhil Swapna CK Meadows-3BHK", 11, "JPG")
    },
    {
      title: "Jayram Residence",
      category: "interior",
      type: "Residential interior",
      images: numbered("Interior", "Jayram Residence", 9, "jpg")
    },
    {
      title: "Anantha Residency",
      category: "interior",
      type: "Residential interior",
      images: numbered("Interior", "Anantha Residency", 5, "png")
    },
    {
      title: "Reddy Residency",
      category: "interior",
      type: "Residential interior",
      images: [
        `${base}/Interior/Reddy Residency/1.png`,
        `${base}/Interior/Reddy Residency/2.png`,
        `${base}/Interior/Reddy Residency/3.jpg`,
        `${base}/Interior/Reddy Residency/4.png`
      ]
    },
    {
      title: "Vasavi Residency",
      category: "interior",
      type: "Residential interior",
      images: numbered("Interior", "Vasavi Residency", 6, "png")
    },
    {
      title: "Sharada School",
      category: "interior",
      type: "Educational interior",
      images: numbered("Interior", "Sharada School", 6, "png")
    },
    {
      title: "The Modular Company",
      category: "interior",
      type: "Commercial interior",
      images: numbered("Interior", "The Modular Company", 5, "png")
    },
    {
      title: "GMR — Gulmohar Residency",
      slug: "gulmohar-residency",
      category: "landscape",
      type: "Residential landscape",
      images: [
        `${base}/LandScape/GMR – Gulmohar Residency/0150b4a9-6d4f-4265-9343-c723bd045c6f.png`,
        `${base}/LandScape/GMR – Gulmohar Residency/267d790e-fe74-4241-b73f-da6c12daf15b.png`,
        `${base}/LandScape/GMR – Gulmohar Residency/67500170-b323-480b-87a9-37664904e0c6.png`,
        `${base}/LandScape/GMR – Gulmohar Residency/c3315bb6-fe95-41de-a676-5adf43fabbe6.png`,
        `${base}/LandScape/GMR – Gulmohar Residency/f2d6f736-c526-409d-baeb-d7e8bc958f23.png`
      ]
    },
    {
      title: "HKR Residence",
      category: "landscape",
      type: "Residential landscape",
      images: [
        `${base}/LandScape/HKR Residence/Lush Modern Villa with Hanging Vines.png`,
        `${base}/LandScape/HKR Residence/Modern Courtyard Entrance with Lush Landscaping.png`,
        `${base}/LandScape/HKR Residence/Modern Courtyard Garden with Blossoming Tree.png`,
        `${base}/LandScape/HKR Residence/Modern Tropical Garden Entrance.png`,
        `${base}/LandScape/HKR Residence/Photorealistic Modern Garden Courtyard.png`,
        `${base}/LandScape/HKR Residence/Tropical Modern Courtyard Passage.png`
      ]
    },
    {
      title: "MTK Residency",
      category: "landscape",
      type: "Residential landscape",
      images: [
        `${base}/LandScape/MTK Residency/8933bbe7-dead-4a64-8789-0c6c2796770c.png`,
        `${base}/LandScape/MTK Residency/78736a1c-c88b-44ee-9ee8-dc34616a3164.png`,
        `${base}/LandScape/MTK Residency/b680fcb2-70d1-418a-a257-8856ca7ec7fd.png`,
        `${base}/LandScape/MTK Residency/d2f2b026-0a72-49d6-8841-0f47fd25d3f4.png`,
        `${base}/LandScape/MTK Residency/fb2ac9a3-9139-4630-95a1-de41a66867c1.png`,
        `${base}/LandScape/MTK Residency/fc85a51d-d478-4c30-ac3d-982b1cf1dd80.png`
      ]
    },
    {
      title: "Mr. Pandari Residence",
      category: "landscape",
      type: "Residential landscape",
      images: [
        `${base}/LandScape/Mr.Pandari Residence/0819139b-252e-4713-af5a-dca493e9aed1.png`,
        `${base}/LandScape/Mr.Pandari Residence/a0dd97ae-9054-4082-9862-189d3a86b35d.png`,
        `${base}/LandScape/Mr.Pandari Residence/b991bc7a-8f4f-4166-89b0-3f20c362f2b0.png`,
        `${base}/LandScape/Mr.Pandari Residence/b3853fec-3e80-4907-990b-4f74aa4d8071.png`,
        `${base}/LandScape/Mr.Pandari Residence/bb0c7ed2-4a74-4a09-86c4-547b831eef0c.png`,
        `${base}/LandScape/Mr.Pandari Residence/d372db51-0121-4bd9-981d-4a6c15aa4e68.png`
      ]
    },
    {
      title: "Mr. RK — Ranch Farmhouse",
      category: "landscape",
      type: "Farmhouse landscape",
      images: [
        `${base}/LandScape/Mr.RK Ranch Farmhouse/Blossoming Garden Pathway Stroll.png`,
        `${base}/LandScape/Mr.RK Ranch Farmhouse/Lush Courtyard Garden Path.png`,
        `${base}/LandScape/Mr.RK Ranch Farmhouse/Modern House Garden with Waterfall and Luxury Cars.png`,
        `${base}/LandScape/Mr.RK Ranch Farmhouse/Shaded Tropical Garden Walkway Romance.png`,
        `${base}/LandScape/Mr.RK Ranch Farmhouse/Tranquil Curved Garden Path.png`
      ]
    },
    {
      title: "Mr. Reddy",
      category: "landscape",
      type: "Residential landscape",
      images: [
        `${base}/LandScape/Mr.Reddy/0db718e307dc186f378c5d35ad6bda96.jpg`,
        `${base}/LandScape/Mr.Reddy/01eab4ffa82a56df0a1c742edf2a73ee.jpg`,
        `${base}/LandScape/Mr.Reddy/7d7c1c568030368861548ca22aafb0b7.jpg`,
        `${base}/LandScape/Mr.Reddy/12a304e8d88586271ee60149d59258a2.jpg`,
        `${base}/LandScape/Mr.Reddy/090b07b65caf0a2c871fc73b0940af0c.jpg`,
        `${base}/LandScape/Mr.Reddy/176fee6d5141b517f958f587dc1fa62f.jpg`
      ]
    },
    {
      title: "Ranch FH — Anchor Ravi",
      category: "landscape",
      type: "Ranch landscape",
      images: [
        `${base}/LandScape/Ranch FH (Anchor Ravi)/0d7b16eb-724f-4c26-b280-6556761fff59.png`,
        `${base}/LandScape/Ranch FH (Anchor Ravi)/4fa437de-7e97-42ac-8448-32f4144f6c5b.png`,
        `${base}/LandScape/Ranch FH (Anchor Ravi)/7da167d3-f230-45d8-a981-d5a74688b6ed.png`,
        `${base}/LandScape/Ranch FH (Anchor Ravi)/9f11089b-d686-4540-8403-a203ace3ef7c.png`,
        `${base}/LandScape/Ranch FH (Anchor Ravi)/a88fc7f9-60a5-4384-8f44-9fa27bb94909.png`,
        `${base}/LandScape/Ranch FH (Anchor Ravi)/d4330c23-5562-4915-8993-8d872217a4cb.png`
      ]
    },
    {
      title: "STMT Gated Community",
      category: "landscape",
      type: "Community landscape",
      images: [
        `${base}/LandScape/STMT gated community/8e281616-123a-4857-b406-a2ec0f70a5a1.png`,
        `${base}/LandScape/STMT gated community/4549bead-8594-468f-ad7c-e4ae109c7481.png`,
        `${base}/LandScape/STMT gated community/9684d1d2-96f5-47b1-a612-c9d7d0b9483d.png`,
        `${base}/LandScape/STMT gated community/AdobeExpressPhotos_062a81e340574ce8916b2381a4866794_CopyEdited.png`,
        `${base}/LandScape/STMT gated community/db6bcdc3-87f0-4d1e-8c80-881a76ad49e9.png`,
        `${base}/LandScape/STMT gated community/ef375654-7535-462a-b8d1-2aa4913cc692.png`
      ]
    }
  ];

  const dialog = document.querySelector("[data-project-dialog]");
  const dialogContent = document.querySelector("[data-project-dialog-content]");
  const dialogClose = document.querySelector("[data-project-dialog-close]");
  const emptyMessage = document.querySelector("[data-project-empty]");

  const encodePath = (path) => encodeURI(path).replace(/#/g, "%23");

  const openProject = (project) => {
    if (!dialog || !dialogContent) return;
    const categoryLabel = project.category === "interior" ? "Interior Design" : "Landscape";
    dialogContent.innerHTML = `
      <article class="project-detail">
        <div class="project-detail__main">
          <img src="${encodePath(project.images[0])}" alt="${project.title}, ${categoryLabel} project" decoding="async">
        </div>
        <div class="project-detail__copy">
          <p class="eyebrow">${categoryLabel}</p>
          <h2 id="project-dialog-title">${project.title}</h2>
          <p class="project-number">${project.type}</p>
          <p>Portfolio images shown for this entry. The current listing does not document project status, brief, or service scope.</p>
        </div>
        <div class="project-detail__gallery">
          ${project.images.slice(1).map((image, index) => `<img src="${encodePath(image)}" alt="${project.title}, view ${index + 2}" loading="lazy" decoding="async">`).join("")}
        </div>
      </article>
    `;
    dialog.showModal();
  };

  const renderProjects = (filter) => {
    const visible = filter === "all" ? projects : projects.filter((project) => project.category === filter);
    projectGrid.innerHTML = visible.map((project, index) => {
      const categoryLabel = project.category === "interior" ? "Interior" : "Landscape";
      const cardLink = project.slug
        ? `<a class="project-card__button" href="./${project.slug}/" aria-label="View ${project.title} project details">`
        : `<button class="project-card__button" type="button" data-project-index="${projects.indexOf(project)}" aria-label="Open ${project.title}">`;
      const cardClose = project.slug ? "</a>" : "</button>";
      return `
        <figure class="project-card">
          ${cardLink}
            <img src="${encodePath(project.images[0])}" alt="${project.title}, ${categoryLabel} project" loading="${index < 6 ? "eager" : "lazy"}" decoding="async">
          ${cardClose}
          <figcaption>
            <span class="project-number">${String(projects.indexOf(project) + 1).padStart(2, "0")} — ${categoryLabel}</span>
            <h3>${project.title}</h3>
            <p>${project.type}</p>
          </figcaption>
        </figure>
      `;
    }).join("");

    projectGrid.hidden = visible.length === 0;
    if (emptyMessage) emptyMessage.hidden = visible.length !== 0;

    projectGrid.querySelectorAll("[data-project-index]").forEach((button) => {
      button.addEventListener("click", () => openProject(projects[Number(button.dataset.projectIndex)]));
    });
  };

  document.querySelectorAll("[data-project-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-project-filter]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      renderProjects(button.dataset.projectFilter);
    });
  });

  dialogClose?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  renderProjects("all");
}
