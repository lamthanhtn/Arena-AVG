(() => {
  "use strict";

  /* ==================== 1. HERO BANNER SLIDER ==================== */
  const heroSlides = document.querySelectorAll("#heroSlider .hero__slide");
  const heroCaption = document.querySelector(".chamfer-frame--hero .chamfer-frame__caption span");
  let heroIdx = 0;
  if (heroSlides.length > 1) {
    setInterval(() => {
      heroSlides[heroIdx].classList.remove("is-active");
      heroIdx = (heroIdx + 1) % heroSlides.length;
      heroSlides[heroIdx].classList.add("is-active");
      if (heroCaption) {
        heroCaption.textContent = `Hình ảnh: ${heroSlides[heroIdx].alt}`;
      }
    }, 4500);
  }

  /* ==================== 2. SMOOTH SCROLL ==================== */
  document.querySelectorAll(".js-scroll-to").forEach((el) => {
    el.addEventListener("click", (e) => {
      const targetId = el.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  /* ==================== 3. CURRICULUM TABS DATA ==================== */
  const curriculumData = [
    {
      num: "001",
      eyebrow: "HỌC KỲ 1",
      title: "Tiền sản xuất Hoạt hình và Games (Pre-Production for Animation & Games)",
      image: "./assets/images/curriculum/sem-1.webp",
      subjects: [
        { en: "Basic Shapes & Sketching Techniques", vi: "Hình họa cơ bản & Kỹ thuật phác thảo" },
        { en: "Lights, Color & Perspectives", vi: "Ánh sáng, màu sắc và phối cảnh" },
        { en: "Magic with Images", vi: "Xử lý hình ảnh" },
        { en: "Concept Design, Development & Storytelling Techniques", vi: "Xây dựng concept, cách kể chuyện" },
        { en: "Editing Digital Video", vi: "Chỉnh sửa video kỹ thuật số" },
        { en: "Digital Soundtrack", vi: "Xử lý nhạc kỹ thuật số" },
        { en: "Storyboarding and Animatics", vi: "Xây dựng kịch bản phân cảnh và hoạt hình" },
        { en: "Creating Motion Graphics", vi: "Tạo đồ họa chuyển động" },
        { en: "Creative & Motion Design Portfolio", vi: "Đồ án học kỳ" },
      ],
      tools: [
        { code: "Ps", name: "Adobe Photoshop CC", bg: "#001E36", color: "#31A8FF" },
        { code: "Pr", name: "Adobe Premiere CC", bg: "#00005B", color: "#9999FF" },
        { code: "Au", name: "Adobe Audition CC", bg: "#00005B", color: "#9999FF" },
        { code: "Ae", name: "Adobe After Effects CC", bg: "#00005B", color: "#9999FF" },
      ],
    },
    {
      num: "002",
      eyebrow: "HỌC KỲ 2",
      title: "Thiết kế tạo hình 3D cho Game, VFX và hoạt hình (3D Art and Design for Animation, Games & VFX)",
      image: "./assets/images/curriculum/sem-2.webp",
      subjects: [
        { en: "Fundamentals of VFX and 3D Basics", vi: "Nguyên tắc cơ bản về VFX và 3D" },
        { en: "Anatomy Drawing", vi: "Vẽ giải phẫu" },
        { en: "Character Design & Development", vi: "Thiết kế và phát triển phác thảo nhân vật" },
        { en: "Modeling 3D Objects with Maya", vi: "Tạo mô hình 3D bằng phần mềm Maya" },
        { en: "Character Sculpting with Zbrush", vi: "Điêu khắc nhân vật bằng phần mềm Zbrush" },
        { en: "Texturing 3D Objects with Maya", vi: "Thiết kế chất liệu 3D bằng phần mềm Maya" },
        { en: "3D Texturing Painting", vi: "Vẽ vật liệu 3D" },
        { en: "Lighting and Rendering 3D Objects with Maya", vi: "Sử dụng ánh sáng và kết xuất nhân vật 3D bằng Maya" },
      ],
      tools: [
        { code: "Ps", name: "Adobe Photoshop CC", bg: "#001E36", color: "#31A8FF" },
        { code: "M", name: "Autodesk Maya", bg: "#0B3A42", color: "#37D4CF" },
        { code: "ZB", name: "Maxon Zbrush", bg: "#1E1E1E", color: "#FFFFFF" },
        { code: "Pt", name: "Substance 3D Painter", bg: "#163014", color: "#94E24B" },
      ],
    },
    {
      num: "003",
      eyebrow: "HỌC KỲ 3",
      title: "Diễn hoạt 3D trong Hoạt hình, Game và VFX (Advanced 3D for Animation, Games & VFX with Electives & Generative AI)",
      image: "./assets/images/curriculum/sem-3.webp",
      subjects: [
        { en: "Rigging 3D Objects with Maya", vi: "Gắn xương nhân vật 3D bằng phần mềm Maya" },
        { en: "Principles of Animation", vi: "Nguyên tắc trong hoạt hình" },
        { en: "Character Animation with Maya", vi: "Diễn hoạt nhân vật hoạt hình bằng Maya" },
        { en: "Paint Fx and Dynamics using Maya", vi: "Vẽ Fx và Dynamics bằng phần mềm Maya" },
        { en: "Photogrammetry", vi: "Mô phỏng mô hình 3D bằng hình ảnh" },
        { en: "Generative AI & Use Cases", vi: "Sáng tạo với AI tạo sinh" },
        { en: "3D Design Portfolio", vi: "Thiết kế mô hình 3D" },
        { en: "3D Animation Portfolio", vi: "Đồ án học kỳ" },
      ],
      tools: [
        { code: "M", name: "Autodesk Maya", bg: "#0B3A42", color: "#37D4CF" },
        { code: "Ds", name: "Substance 3D Designer", bg: "#163014", color: "#94E24B" },
        { code: "Pt", name: "Substance 3D Painter", bg: "#163014", color: "#94E24B" },
        { code: "Sa", name: "Substance 3D Sampler", bg: "#163014", color: "#94E24B" },
        { code: "AI", name: "Gen AI Tool Implementation", bg: "#0F3D34", color: "#10A37F" },
      ],
    },
    {
      num: "004A",
      eyebrow: "HỌC KỲ 4A (Lựa chọn)",
      title: "3D thời gian thực và Thiết kế đồ họa Game (Real Time 3D & Game Art)",
      image: "./assets/images/curriculum/sem-4.webp",
      subjects: [
        { en: "Visual Design for Games", vi: "Thiết kế trò chơi" },
        { en: "UI Design for Games", vi: "Thiết kế giao diện trò chơi" },
        { en: "Games Production Process", vi: "Quy trình sản xuất trò chơi" },
        { en: "Introduction to Unity Game Engine", vi: "Giới thiệu về Unity Engine" },
        { en: "Level Designing", vi: "Thiết kế môi trường trò chơi" },
        { en: "Getting Started with Unreal", vi: "Làm quen với Unreal" },
        { en: "Working with Unreal Engine", vi: "Sử dụng Unreal Engine" },
        { en: "Asset Integration & Level Designing", vi: "Tích hợp chất liệu và thiết kế cấp độ" },
        { en: "Understanding Blueprints", vi: "Đọc hiểu bản thiết kế" },
        { en: "Preparing & Publishing Unreal Project", vi: "Chuẩn bị và xuất bản dự án Unreal (Đồ án học kỳ)" },
      ],
      tools: [
        { code: "U", name: "Unity Engine", bg: "#1C1C1C", color: "#FFFFFF" },
        { code: "UE", name: "Unreal Engine", bg: "#0D0D0D", color: "#FFFFFF" },
      ],
    },
    {
      num: "004B",
      eyebrow: "HỌC KỲ 4B (Lựa chọn)",
      title: "Kỹ xảo trong Hoạt hình, Phim và Game (Visual Effects for Animation, Films & Game)",
      image: "./assets/images/curriculum/sem-5.webp",
      subjects: [
        { en: "Post-Production", vi: "Quy trình làm hậu kỳ" },
        { en: "Pre-Visualization & VFX Video Shoot", vi: "Chuẩn bị tiền kỳ và VFX video" },
        { en: "Introduction to Nuke", vi: "Giới thiệu về phần mềm Nuke" },
        { en: "Rotoscopy using Silhouette", vi: "Chuyển động với phần mềm Silhouette" },
        { en: "Matchmoving and Camera Tracking", vi: "Theo dõi chuyển động của Camera" },
        { en: "Wire Removal", vi: "Xóa dây, móc" },
        { en: "Colour Correction", vi: "Căn chỉnh màu" },
        { en: "Chroma Removal Techniques", vi: "Kỹ thuật loại bỏ sắc tố" },
        { en: "2D & 3D Tracking", vi: "Giả lập 2D & 3D" },
        { en: "Matte Painting", vi: "Vẽ môi trường, bối cảnh" },
        { en: "Visual Fx with Houdini", vi: "Kỹ xảo hình ảnh với Houdini" },
        { en: "Digital Portfolio Development", vi: "Đồ án học kỳ" },
      ],
      tools: [
        { code: "M", name: "Autodesk Maya", bg: "#0B3A42", color: "#37D4CF" },
        { code: "Pr", name: "Adobe Premiere CC", bg: "#00005B", color: "#9999FF" },
        { code: "Nk", name: "Nuke Foundry", bg: "#2B2600", color: "#F7B500" },
        { code: "3DE", name: "3D Equalizer", bg: "#1B1B1B", color: "#E2E2E2" },
        { code: "Ho", name: "SideFx Houdini", bg: "#3B1800", color: "#FF4713" },
      ],
    },
  ];

  const tabBtns = document.querySelectorAll("#curriculumTabs .tab-btn");
  const panelEl = document.getElementById("curriculumPanel");
  const semPrevBtn = document.getElementById("semPrevBtn");
  const semNextBtn = document.getElementById("semNextBtn");
  let activeSem = 0;

  function renderSemester(index) {
    activeSem = (index + curriculumData.length) % curriculumData.length;
    const sem = curriculumData[activeSem];

    tabBtns.forEach((btn, i) => {
      const isActive = i === activeSem;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    const subjectsHtml = sem.subjects
      .map(
        (s, idx) => `
        <li class="subject-row">
          <span class="subject-row__num">${String(idx + 1).padStart(2, "0")}</span>
          <span class="subject-row__en">${s.en}</span>
          <span class="subject-row__vi">${s.vi}</span>
        </li>`
      )
      .join("");

    const toolsHtml = sem.tools
      .map(
        (t) => `
        <div class="tool-badge">
          <span class="tool-badge__icon" style="background:${t.bg};color:${t.color}">${t.code}</span>
          <span class="tool-badge__name">${t.name}</span>
        </div>`
      )
      .join("");

    panelEl.innerHTML = `
      <div class="curriculum-grid">
        <div>
          <h3 class="curriculum-block-label">MÔN HỌC</h3>
          <ul class="subjects-list">${subjectsHtml}</ul>
          <h3 class="curriculum-block-label">PHẦN MỀM / CÔNG CỤ</h3>
          <div class="tools-grid">${toolsHtml}</div>
        </div>
        <div class="curriculum-side">
          <div class="curriculum-side__num">${sem.num}</div>
          <div class="curriculum-side__img">
            <img src="${sem.image}" alt="${sem.eyebrow}" />
          </div>
          <p class="curriculum-side__eyebrow">${sem.eyebrow} ▸▸▸</p>
          <h4 class="curriculum-side__title">${sem.title}</h4>
        </div>
      </div>
    `;
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderSemester(Number(btn.dataset.sem));
    });
  });

  if (semPrevBtn && semNextBtn) {
    semPrevBtn.addEventListener("click", () => renderSemester(activeSem - 1));
    semNextBtn.addEventListener("click", () => renderSemester(activeSem + 1));
  }

  renderSemester(0);

  /* ==================== 4. STUDENT PROJECTS CAROUSEL ==================== */
  const projectsData = [
    { sem: "SEMESTER I", title: "RIFT APART CONCEPT", author: "3D Game Design", img: "./assets/images/projects/project-1.webp" },
    { sem: "SEMESTER II", title: "ALITA CYBERPUNK", author: "3D Character Art", img: "./assets/images/projects/project-2.webp" },
    { sem: "SEMESTER III", title: "AVENGERS ASSEMBLE", author: "VFX & Compositing", img: "./assets/images/projects/project-3.webp" },
    { sem: "SEMESTER III", title: "DRASA", author: "3D Game Design", img: "./assets/images/projects/project-4.webp" },
    { sem: "SEMESTER III", title: "HINAGARA JURO GUMO", author: "3D Game Design", img: "./assets/images/projects/project-5.webp" },
    { sem: "SEMESTER III", title: "SHELBIE IRON ARMOR", author: "3D Game Design", img: "./assets/images/projects/project-6.webp" },
    { sem: "SEMESTER IV", title: "GARFIELD 3D", author: "3D Animation", img: "./assets/images/projects/project-7.webp" },
    { sem: "SEMESTER IV", title: "STARLIGHT KIDS", author: "3D Animation", img: "./assets/images/projects/project-8.webp" },
    { sem: "SEMESTER IV", title: "LIGHTYEAR MISSION", author: "Real-Time 3D", img: "./assets/images/projects/project-9.webp" },
  ];

  const trackEl = document.getElementById("showcaseTrack");
  const dotsEl = document.getElementById("showcaseDots");
  const projPrevBtn = document.getElementById("projPrevBtn");
  const projNextBtn = document.getElementById("projNextBtn");
  let activeProj = 4; // Center on HINAGARA JURO GUMO initially

  function renderCarousel() {
    const total = projectsData.length;
    const visibleOffsets = [-2, -1, 0, 1, 2];

    trackEl.innerHTML = visibleOffsets
      .map((offset) => {
        const idx = (activeProj + offset + total) % total;
        const item = projectsData[idx];
        let cls = "project-slide";
        if (offset === 0) cls += " is-center";
        else if (Math.abs(offset) === 1) cls += " is-near";

        return `
          <article class="${cls}" data-index="${idx}">
            <div class="project-slide__sem">${item.sem}</div>
            <div class="project-slide__img">
              <img src="${item.img}" alt="${item.title}" />
            </div>
            <h3 class="project-slide__title">${item.title}</h3>
            <p class="project-slide__author">${item.author}</p>
          </article>
        `;
      })
      .join("");

    trackEl.querySelectorAll(".project-slide").forEach((card) => {
      card.addEventListener("click", () => {
        activeProj = Number(card.dataset.index);
        renderCarousel();
      });
    });

    dotsEl.innerHTML = projectsData
      .map(
        (_, idx) => `
        <button type="button" class="showcase__dot ${idx === activeProj ? "is-active" : ""}" aria-label="Slide ${idx + 1}" data-dot="${idx}"></button>`
      )
      .join("");

    dotsEl.querySelectorAll(".showcase__dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        activeProj = Number(dot.dataset.dot);
        renderCarousel();
      });
    });
  }

  if (projPrevBtn && projNextBtn) {
    projPrevBtn.addEventListener("click", () => {
      activeProj = (activeProj - 1 + projectsData.length) % projectsData.length;
      renderCarousel();
    });
    projNextBtn.addEventListener("click", () => {
      activeProj = (activeProj + 1) % projectsData.length;
      renderCarousel();
    });
  }

  // Touch swipe support for mobile carousel
  let touchStartX = 0;
  if (trackEl) {
    trackEl.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    trackEl.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        activeProj = diff > 0
          ? (activeProj - 1 + projectsData.length) % projectsData.length
          : (activeProj + 1) % projectsData.length;
        renderCarousel();
      }
    }, { passive: true });
  }

  renderCarousel();

  /* ==================== 5. CONSULTATION FORM VALIDATION ==================== */
  const consultForm = document.getElementById("consultForm");
  const feedbackEl = document.getElementById("formFeedback");

  if (consultForm) {
    consultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      feedbackEl.className = "form-feedback";
      feedbackEl.textContent = "";

      const fullName = document.getElementById("fullName").value.trim();
      const phone = document.getElementById("phone").value.trim().replace(/\s+/g, "");
      const email = document.getElementById("email").value.trim();
      const campus = document.getElementById("campus").value;

      if (fullName.length < 2) {
        feedbackEl.classList.add("is-error");
        feedbackEl.textContent = "Vui lòng nhập họ và tên đầy đủ.";
        return;
      }

      if (!/^(0|\+84)?[35789]\d{8}$/.test(phone)) {
        feedbackEl.classList.add("is-error");
        feedbackEl.textContent = "Số điện thoại chưa đúng định dạng (VD: 0912345678).";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedbackEl.classList.add("is-error");
        feedbackEl.textContent = "Vui lòng nhập địa chỉ email hợp lệ.";
        return;
      }

      if (!campus) {
        feedbackEl.classList.add("is-error");
        feedbackEl.textContent = "Vui lòng chọn địa điểm nhận tư vấn.";
        return;
      }

      feedbackEl.classList.add("is-success");
      feedbackEl.textContent = `Cảm ơn ${fullName}! Arena Multimedia đã ghi nhận lịch tư vấn tại cơ sở ${campus}.`;
      consultForm.reset();
    });
  }

  /* ==================== 6. SCROLL REVEAL ==================== */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
