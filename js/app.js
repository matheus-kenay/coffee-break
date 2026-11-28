/* ==========================================================================
   Cofe Break — Script Principal (Leve, Sem Dependências, Acessível)
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.COFE_BREAK_DATA;
  const FALLBACK_IMG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <rect width="800" height="600" fill="#E9D5BC"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
              font-family="Georgia,serif" font-size="34" fill="#5C4433">
          Cofe Break
        </text>
      </svg>`
    );

  // --------------------------------------------------------------------------
  // 1. Tema Claro / Escuro (preferência lembrada + prefers-color-scheme)
  // --------------------------------------------------------------------------
  const themeBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const THEME_KEY = "cofebreak_theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      const isDark = theme === "dark";
      themeBtn.setAttribute("aria-pressed", String(isDark));
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Ativar modo claro" : "Ativar modo escuro"
      );
      themeBtn.innerHTML = isDark
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>`;
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  const preferredDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (preferredDark ? "dark" : "light"));

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  // --------------------------------------------------------------------------
  // 2. Menu Mobile Acessível
  // --------------------------------------------------------------------------
  const menuOpenBtn = document.getElementById("menu-open");
  const menuCloseBtn = document.getElementById("menu-close");
  const drawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = drawer?.querySelector(".mobile-drawer__backdrop");

  function setDrawer(open) {
    if (!drawer || !menuOpenBtn) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuOpenBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      menuCloseBtn?.focus();
    } else {
      menuOpenBtn.focus();
    }
  }

  menuOpenBtn?.addEventListener("click", () => setDrawer(true));
  menuCloseBtn?.addEventListener("click", () => setDrawer(false));
  drawerBackdrop?.addEventListener("click", () => setDrawer(false));
  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (drawer?.classList.contains("is-open")) setDrawer(false);
      if (lightbox?.classList.contains("is-open")) closeLightbox();
    }
  });

  // --------------------------------------------------------------------------
  // 3. Scrollspy eficiente via IntersectionObserver
  // --------------------------------------------------------------------------
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop a[href^="#"]'));
  const observedSections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => {
              if (a.getAttribute("href") === id) {
                a.setAttribute("aria-current", "location");
              } else {
                a.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    observedSections.forEach((sec) => spy.observe(sec));
  }

  // --------------------------------------------------------------------------
  // 4. Cardápio com Abas Acessíveis (teclado + renderização otimizada)
  // --------------------------------------------------------------------------
  const tabList = document.getElementById("menu-tabs");
  const menuPanel = document.getElementById("menu-panel");
  let activeCategory = DATA.categories[0].id;

  function renderMenu(categoryId) {
    activeCategory = categoryId;
    const items = DATA.menu[categoryId] || [];

    tabList.querySelectorAll('[role="tab"]').forEach((btn) => {
      const isActive = btn.dataset.cat === categoryId;
      btn.setAttribute("aria-selected", String(isActive));
      btn.tabIndex = isActive ? 0 : -1;
    });

    menuPanel.setAttribute("aria-labelledby", `tab-${categoryId}`);
    menuPanel.innerHTML = items
      .map(
        (item) => `
      <article class="menu-card">
        <div class="menu-card__media">
          <img
            class="menu-card__img"
            src="${item.img}"
            alt="${item.alt}"
            width="800"
            height="600"
            loading="lazy"
            decoding="async"
          />
          <span class="menu-card__tag">${item.tag}</span>
        </div>
        <div class="menu-card__body">
          <div class="menu-card__top">
            <h3 class="menu-card__title">${item.name}</h3>
            <span class="menu-card__price">${item.price}</span>
          </div>
          <p class="menu-card__desc">${item.desc}</p>
          <button type="button" class="menu-card__details-btn" data-cat="${categoryId}" data-name="${item.name}">
            <span>Ver ingredientes e preparo</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>`
      )
      .join("");

    menuPanel.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        img.src = FALLBACK_IMG;
      }, { once: true });
    });
  }

  if (tabList && menuPanel) {
    tabList.innerHTML = DATA.categories
      .map(
        (cat, idx) => `
      <button
        type="button"
        role="tab"
        class="tab-btn"
        id="tab-${cat.id}"
        data-cat="${cat.id}"
        aria-selected="${idx === 0}"
        aria-controls="menu-panel"
        tabindex="${idx === 0 ? 0 : -1}"
      >${cat.label}</button>`
      )
      .join("");

    const tabButtons = Array.from(tabList.querySelectorAll('[role="tab"]'));
    tabButtons.forEach((btn, index) => {
      btn.addEventListener("click", () => renderMenu(btn.dataset.cat));
      btn.addEventListener("keydown", (e) => {
        let nextIndex = null;
        if (e.key === "ArrowRight") nextIndex = (index + 1) % tabButtons.length;
        if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
        if (e.key === "Home") nextIndex = 0;
        if (e.key === "End") nextIndex = tabButtons.length - 1;
        if (nextIndex !== null) {
          e.preventDefault();
          tabButtons[nextIndex].focus();
          renderMenu(tabButtons[nextIndex].dataset.cat);
        }
      });
    });

    renderMenu(activeCategory);
  }

  // --------------------------------------------------------------------------
  // 5. Galeria + Lightbox Acessível
  // --------------------------------------------------------------------------
  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let lightboxIndex = 0;
  let lastFocusedEl = null;

  function updateLightbox(index) {
    lightboxIndex = (index + DATA.gallery.length) % DATA.gallery.length;
    const item = DATA.gallery[lightboxIndex];
    lightboxImg.src = item.img;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index, triggerEl) {
    lastFocusedEl = triggerEl;
    updateLightbox(index);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastFocusedEl?.focus();
  }

  if (galleryGrid) {
    galleryGrid.innerHTML = DATA.gallery
      .map(
        (item, idx) => `
      <button type="button" class="gallery-item" data-index="${idx}" aria-label="Ampliar foto: ${item.caption}">
        <img src="${item.img}" alt="${item.alt}" width="800" height="600" loading="lazy" decoding="async" />
        <span class="gallery-item__caption">${item.caption}</span>
      </button>`
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index), btn));
      btn.querySelector("img")?.addEventListener("error", (e) => {
        e.currentTarget.src = FALLBACK_IMG;
      }, { once: true });
    });
  }

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => updateLightbox(lightboxIndex - 1));
  lightboxNext?.addEventListener("click", () => updateLightbox(lightboxIndex + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "ArrowLeft") updateLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") updateLightbox(lightboxIndex + 1);
  });

  // --------------------------------------------------------------------------
  // 6. Depoimentos
  // --------------------------------------------------------------------------
  const testimonialsGrid = document.getElementById("testimonials-grid");
  if (testimonialsGrid) {
    testimonialsGrid.innerHTML = DATA.testimonials
      .map(
        (t) => `
      <article class="testimonial-card">
        <div>
          <div class="testimonial-card__stars" aria-label="Avaliação 5 de 5 estrelas">★★★★★</div>
          <p class="testimonial-card__quote">“${t.quote}”</p>
        </div>
        <div class="testimonial-card__author">
          <span class="testimonial-card__avatar" aria-hidden="true">${t.initials}</span>
          <div>
            <span class="testimonial-card__name">${t.name}</span>
            <span class="testimonial-card__role">${t.role}</span>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // --------------------------------------------------------------------------
  // 7. Clube Cofe Break — Login / Cadastro Otimizado (apenas frontend)
  // --------------------------------------------------------------------------
  const USERS_KEY = "cofebreak_users_v1";
  const SESSION_KEY = "cofebreak_session_v1";

  const authView = document.getElementById("auth-view");
  const memberView = document.getElementById("member-view");
  const authTabLogin = document.getElementById("auth-tab-login");
  const authTabRegister = document.getElementById("auth-tab-register");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const authStatus = document.getElementById("auth-status");
  const headerClubBtn = document.getElementById("header-club-btn");

  const memberNameEl = document.getElementById("member-name");
  const memberEmailEl = document.getElementById("member-email");
  const stampsGrid = document.getElementById("stamps-grid");
  const stampsCounter = document.getElementById("stamps-counter");
  const addStampBtn = document.getElementById("add-stamp-btn");
  const logoutBtn = document.getElementById("logout-btn");

  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      return [];
    }
  };
  const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const getSession = () => {
    try {
      return JSON.parse(
        localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY) || "null"
      );
    } catch {
      return null;
    }
  };

  function setStatus(message, type) {
    if (!authStatus) return;
    authStatus.textContent = message;
    authStatus.className = `form-status is-visible form-status--${type}`;
  }

  function clearStatus() {
    if (!authStatus) return;
    authStatus.className = "form-status";
    authStatus.textContent = "";
  }

  function switchAuthMode(mode) {
    const isLogin = mode === "login";
    authTabLogin?.setAttribute("aria-selected", String(isLogin));
    authTabRegister?.setAttribute("aria-selected", String(!isLogin));
    if (loginForm) loginForm.hidden = !isLogin;
    if (registerForm) registerForm.hidden = isLogin;
    clearStatus();
  }

  authTabLogin?.addEventListener("click", () => switchAuthMode("login"));
  authTabRegister?.addEventListener("click", () => switchAuthMode("register"));

  // Mostrar/ocultar senha
  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Ocultar" : "Mostrar";
      btn.setAttribute("aria-pressed", String(show));
    });
  });

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) input.setAttribute("aria-invalid", String(Boolean(message)));
    if (err) err.textContent = message || "";
  }

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  function renderMember(user) {
    if (!authView || !memberView) return;
    authView.hidden = true;
    memberView.hidden = false;
    memberNameEl.textContent = `Olá, ${user.name}!`;
    memberEmailEl.textContent = user.email;
    if (headerClubBtn) headerClubBtn.textContent = `Olá, ${user.name.split(" ")[0]}`;

    const stamps = Math.min(10, Math.max(0, user.stamps || 0));
    stampsCounter.textContent =
      stamps >= 10
        ? "Parabéns! Você completou 10 selos e ganhou 1 café especial grátis."
        : `${stamps} de 10 selos acumulados — faltam ${10 - stamps} para seu café grátis.`;

    stampsGrid.innerHTML = Array.from({ length: 10 }, (_, i) => {
      const filled = i < stamps;
      return `<div class="stamp ${filled ? "is-filled" : ""}" aria-label="Selo ${i + 1}: ${
        filled ? "preenchido" : "vazio"
      }">${filled ? "☕" : i + 1}</div>`;
    }).join("");
  }

  function renderLoggedOut() {
    if (!authView || !memberView) return;
    authView.hidden = false;
    memberView.hidden = true;
    if (headerClubBtn) headerClubBtn.textContent = "Clube / Entrar";
  }

  // Cadastro
  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearStatus();

    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const password = document.getElementById("reg-password").value;

    let valid = true;
    if (name.length < 2) {
      setFieldError("reg-name", "reg-name-err", "Informe seu nome completo.");
      valid = false;
    } else setFieldError("reg-name", "reg-name-err", "");

    if (!isValidEmail(email)) {
      setFieldError("reg-email", "reg-email-err", "Digite um e-mail válido.");
      valid = false;
    } else setFieldError("reg-email", "reg-email-err", "");

    if (password.length < 6) {
      setFieldError("reg-password", "reg-password-err", "A senha precisa ter pelo menos 6 caracteres.");
      valid = false;
    } else setFieldError("reg-password", "reg-password-err", "");

    if (!valid) return;

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      setStatus("Já existe uma conta cadastrada com este e-mail. Tente entrar.", "error");
      return;
    }

    const newUser = { name, email, password, stamps: 1 }; // 1 selo de boas-vindas
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    registerForm.reset();
    renderMember(newUser);
  });

  // Login
  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearStatus();

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const remember = document.getElementById("login-remember").checked;

    let valid = true;
    if (!isValidEmail(email)) {
      setFieldError("login-email", "login-email-err", "Digite um e-mail válido.");
      valid = false;
    } else setFieldError("login-email", "login-email-err", "");

    if (!password) {
      setFieldError("login-password", "login-password-err", "Digite sua senha.");
      valid = false;
    } else setFieldError("login-password", "login-password-err", "");

    if (!valid) return;

    const user = getUsers().find((u) => u.email === email && u.password === password);
    if (!user) {
      setStatus("E-mail ou senha não encontrados. Crie sua conta na aba 'Criar conta'.", "error");
      return;
    }

    const storage = remember ? localStorage : sessionStorage;
    storage.setItem(SESSION_KEY, JSON.stringify(user));
    loginForm.reset();
    renderMember(user);
  });

  // Acumular selo no cartão fidelidade (simulação frontend)
  addStampBtn?.addEventListener("click", () => {
    const session = getSession();
    if (!session) return;
    const users = getUsers();
    const nextStamps = session.stamps >= 10 ? 1 : (session.stamps || 0) + 1;
    session.stamps = nextStamps;

    const idx = users.findIndex((u) => u.email === session.email);
    if (idx >= 0) {
      users[idx].stamps = nextStamps;
      saveUsers(users);
    }
    if (localStorage.getItem(SESSION_KEY)) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
    renderMember(session);
  });

  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    renderLoggedOut();
    switchAuthMode("login");
    setStatus("Você saiu da sua conta com segurança.", "success");
  });

  const existingSession = getSession();
  if (existingSession) {
    renderMember(existingSession);
  }
// --------------------------------------------------------------------------
  // 8. Animação Interativa do Hero (Parallax 3D + Partículas de Aroma + Brilho)
  // --------------------------------------------------------------------------
  const heroSection = document.getElementById("inicio");
  const heroImg = heroSection?.querySelector(".hero__img");
  const heroCanvas = document.getElementById("hero-canvas");
  const heroGlow = document.getElementById("hero-glow");
  if (heroSection && heroImg && heroCanvas) {
    const ctx = heroCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let isHeroVisible = true;
    let time = 0;

    // Posição suave do mouse (interpolação para não dar "trancos")
    const mouse = { targetX: 0, targetY: 0, currentX: 0, currentY: 0, px: -999, py: -999 };

    // Partículas douradas + vapor suave
    const PARTICLE_COUNT = 38;
    const particles = [];

    function resizeCanvas() {
      const rect = heroSection.getBoundingClientRect();
      width = heroCanvas.width = rect.width;
      height = heroCanvas.height = rect.height;
    }

    function createParticle(randomY = false) {
      const isSteam = Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : height + Math.random() * 60,
        radius: isSteam ? 28 + Math.random() * 45 : 1.2 + Math.random() * 2.8,
        speedY: isSteam ? 0.25 + Math.random() * 0.35 : 0.3 + Math.random() * 0.65,
        drift: (Math.random() - 0.5) * 0.4,
        alpha: isSteam ? 0.035 + Math.random() * 0.04 : 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        isSteam
      };
    }

    resizeCanvas();
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push(createParticle(true));
    }

    window.addEventListener("resize", resizeCanvas);

    // Acompanha o mouse sobre o Hero
    heroSection.addEventListener("pointermove", (e) => {
      const rect = heroSection.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;

      mouse.targetX = (relX - 0.5) * 2; // -1 a 1
      mouse.targetY = (relY - 0.5) * 2;
      mouse.px = e.clientX - rect.left;
      mouse.py = e.clientY - rect.top;

      if (heroGlow) {
        heroGlow.style.setProperty("--mx", `${mouse.px}px`);
        heroGlow.style.setProperty("--my", `${mouse.py}px`);
      }
    });

    heroSection.addEventListener("pointerleave", () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
      mouse.px = -999;
      mouse.py = -999;
    });

    // Pausa a animação quando o usuário rolar para fora do Hero (economiza bateria/CPU)
    if ("IntersectionObserver" in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(heroSection);
    }

    function animateHero() {
      if (isHeroVisible) {
        time += 0.012;

        // Suaviza o movimento da foto com o mouse
        mouse.currentX += (mouse.targetX - mouse.currentX) * 0.05;
        mouse.currentY += (mouse.targetY - mouse.currentY) * 0.05;

        // Efeito Parallax na rolagem + Zoom lento contínuo (Ken Burns)
        const scrollY = Math.min(window.scrollY, height);
        const parallaxY = scrollY * 0.22;
        const breatheScale = 1.09 + Math.sin(time * 0.6) * 0.025;
        const moveX = -mouse.currentX * 16;
        const moveY = -mouse.currentY * 12 + parallaxY;

        heroImg.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${breatheScale})`;

        // Desenha as partículas e vapor no Canvas
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.y -= p.speedY;
          p.x += Math.sin(time + p.phase) * 0.35 + p.drift;

          // Leve reação das partículas douradas ao cursor
          if (!p.isSteam && mouse.px > 0) {
            const dx = p.x - mouse.px;
            const dy = p.y - mouse.py;
            const dist = Math.hypot(dx, dy);
            if (dist < 110 && dist > 0) {
              const force = (110 - dist) / 110;
              p.x += (dx / dist) * force * 1.4;
              p.y += (dy / dist) * force * 1.4;
            }
          }

          if (p.y < -p.radius * 2) {
            particles[i] = createParticle(false);
            continue;
          }

          if (p.isSteam) {
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
            grad.addColorStop(0, `rgba(255, 244, 228, ${p.alpha})`);
            grad.addColorStop(1, "rgba(255, 244, 228, 0)");
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(time * 2.5 + p.phase));
            ctx.fillStyle = `rgba(244, 198, 128, ${twinkle})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      requestAnimationFrame(animateHero);
    }

    animateHero();
  }
// --------------------------------------------------------------------------
  // 9. Modal de Detalhes do Produto (Ingredientes, Alérgenos e Preparo)
  // --------------------------------------------------------------------------
  const productModal = document.getElementById("product-modal");
  const pmClose = document.getElementById("pm-close");
  const pmBackdrop = productModal?.querySelector(".product-modal__backdrop");

  function openProductModal(item) {
    if (!productModal || !item) return;
    const imgEl = document.getElementById("pm-img");
    imgEl.src = item.img;
    imgEl.alt = item.alt;
    imgEl.onerror = () => { imgEl.src = FALLBACK_IMG; };

    document.getElementById("pm-tag").textContent = item.tag;
    document.getElementById("pm-title").textContent = item.name;
    document.getElementById("pm-price").textContent = item.price;
    document.getElementById("pm-desc").textContent = item.desc;

    const d = item.details || {};
    document.getElementById("pm-portion").textContent = d.portion || "Porção individual.";
    document.getElementById("pm-ingredients").textContent = d.ingredients || "Ingredientes frescos selecionados.";
    document.getElementById("pm-allergens").textContent = d.allergens || "Consulte nossa equipe sobre alérgenos.";
    document.getElementById("pm-prep").textContent = d.prep || "Preparado na hora.";

    productModal.classList.add("is-open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    pmClose?.focus();
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove("is-open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  menuPanel?.addEventListener("click", (e) => {
    const btn = e.target.closest(".menu-card__details-btn");
    if (!btn) return;
    const list = DATA.menu[btn.dataset.cat] || [];
    const item = list.find((i) => i.name === btn.dataset.name);
    openProductModal(item);
  });

  pmClose?.addEventListener("click", closeProductModal);
  pmBackdrop?.addEventListener("click", closeProductModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && productModal?.classList.contains("is-open")) {
      closeProductModal();
    }
  });

  // --------------------------------------------------------------------------
  // 10. Recuperação de Senha ("Esqueci minha senha")
  // --------------------------------------------------------------------------
  const forgotPassBtn = document.getElementById("forgot-pass-btn");
  const backToLoginBtn = document.getElementById("back-to-login-btn");
  const recoverForm = document.getElementById("recover-form");

  function showRecoverForm() {
    if (loginForm) loginForm.hidden = true;
    if (registerForm) registerForm.hidden = true;
    if (recoverForm) recoverForm.hidden = false;
    authTabLogin?.setAttribute("aria-selected", "false");
    authTabRegister?.setAttribute("aria-selected", "false");
    clearStatus();
  }

  forgotPassBtn?.addEventListener("click", showRecoverForm);
  backToLoginBtn?.addEventListener("click", () => {
    if (recoverForm) recoverForm.hidden = true;
    switchAuthMode("login");
  });

  // Garante que clicar nas abas "Entrar" ou "Criar conta" esconde a recuperação
  authTabLogin?.addEventListener("click", () => { if (recoverForm) recoverForm.hidden = true; });
  authTabRegister?.addEventListener("click", () => { if (recoverForm) recoverForm.hidden = true; });

  recoverForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearStatus();

    const email = document.getElementById("rec-email").value.trim().toLowerCase();
    const newPass = document.getElementById("rec-password").value;
    const confirmPass = document.getElementById("rec-password-confirm").value;

    let valid = true;
    if (!isValidEmail(email)) {
      setFieldError("rec-email", "rec-email-err", "Digite um e-mail válido.");
      valid = false;
    } else setFieldError("rec-email", "rec-email-err", "");

    if (newPass.length < 6) {
      setFieldError("rec-password", "rec-password-err", "A nova senha precisa ter pelo menos 6 caracteres.");
      valid = false;
    } else setFieldError("rec-password", "rec-password-err", "");

    if (confirmPass !== newPass) {
      setFieldError("rec-password-confirm", "rec-password-confirm-err", "As senhas não coincidem.");
      valid = false;
    } else setFieldError("rec-password-confirm", "rec-password-confirm-err", "");

    if (!valid) return;

    const users = getUsers();
    const idx = users.findIndex((u) => u.email === email);

    if (idx === -1) {
      setStatus("Erro: não encontramos nenhuma conta cadastrada com este e-mail.", "error");
      return;
    }

    users[idx].password = newPass;
    saveUsers(users);
    recoverForm.reset();
    recoverForm.hidden = true;
    switchAuthMode("login");
    setStatus("Senha redefinida com sucesso! Agora você já pode entrar com a nova senha.", "success");
  });

  // --------------------------------------------------------------------------
  // 11. Menu de Acessibilidade (Leitor de Voz + Alterações Globais)
  // --------------------------------------------------------------------------
  const a11yFab = document.getElementById("a11y-fab");
  const a11yPanel = document.getElementById("a11y-panel");
  const a11yClose = document.getElementById("a11y-close");
  const a11yReset = document.getElementById("a11y-reset");
  const a11yTtsTip = document.getElementById("a11y-tts-tip");
  const A11Y_KEY = "cofebreak_a11y_v1";

  let a11yState = {
    fontScale: 100,
    contrast: false,
    links: false,
    spacing: false,
    dyslexia: false,
    grayscale: false,
    noMotion: false,
    cursor: false
  };

  let ttsActive = false;

  function speakText(text) {
    if (!("speechSynthesis" in window)) {
      alert("Seu navegador não suporta leitura em voz alta.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "pt-BR";
    utter.rate = 1;
    window.speechSynthesis.speak(utter);
  }

  function applyA11y() {
    root.style.fontSize = `${a11yState.fontScale}%`;
    root.classList.toggle("a11y-contrast", a11yState.contrast);
    root.classList.toggle("a11y-links", a11yState.links);
    root.classList.toggle("a11y-spacing", a11yState.spacing);
    root.classList.toggle("a11y-dyslexia", a11yState.dyslexia);
    root.classList.toggle("a11y-grayscale", a11yState.grayscale);
    root.classList.toggle("a11y-no-motion", a11yState.noMotion);
    root.classList.toggle("a11y-cursor", a11yState.cursor);

    a11yPanel?.querySelectorAll(".a11y-opt").forEach((btn) => {
      const key = btn.dataset.a11y;
      if (key === "tts") btn.classList.toggle("is-active", ttsActive);
      else if (key === "font-up") btn.classList.toggle("is-active", a11yState.fontScale > 100);
      else if (key === "font-down") btn.classList.toggle("is-active", a11yState.fontScale < 100);
      else if (key === "no-motion") btn.classList.toggle("is-active", a11yState.noMotion);
      else if (key in a11yState) btn.classList.toggle("is-active", Boolean(a11yState[key]));
    });

    try {
      localStorage.setItem(A11Y_KEY, JSON.stringify(a11yState));
    } catch {}
  }

  try {
    const saved = JSON.parse(localStorage.getItem(A11Y_KEY) || "null");
    if (saved) a11yState = { ...a11yState, ...saved };
  } catch {}
  applyA11y();

  function setA11yPanel(open) {
    if (!a11yPanel || !a11yFab) return;
    a11yPanel.classList.toggle("is-open", open);
    a11yPanel.setAttribute("aria-hidden", String(!open));
    a11yFab.setAttribute("aria-expanded", String(open));
  }

  a11yFab?.addEventListener("click", () => {
    setA11yPanel(!a11yPanel.classList.contains("is-open"));
  });
  a11yClose?.addEventListener("click", () => setA11yPanel(false));

  a11yPanel?.addEventListener("click", (e) => {
    const btn = e.target.closest(".a11y-opt");
    if (!btn) return;
    const action = btn.dataset.a11y;

    if (action === "tts") {
      ttsActive = !ttsActive;
      if (a11yTtsTip) a11yTtsTip.hidden = !ttsActive;
      if (ttsActive) {
        speakText("Leitura em voz alta ativada. Clique em qualquer texto da página para ouvir.");
      } else {
        window.speechSynthesis?.cancel();
      }
    } else if (action === "font-up") {
      a11yState.fontScale = Math.min(130, a11yState.fontScale + 10);
    } else if (action === "font-down") {
      a11yState.fontScale = Math.max(85, a11yState.fontScale - 10);
    } else if (action === "no-motion") {
      a11yState.noMotion = !a11yState.noMotion;
    } else if (action in a11yState) {
      a11yState[action] = !a11yState[action];
    }

    applyA11y();
  });

  // Quando o modo leitura estiver ativo, clicar em qualquer texto lê em voz alta
  document.addEventListener("click", (e) => {
    if (!ttsActive) return;
    if (e.target.closest("#a11y-panel") || e.target.closest("#a11y-fab")) return;
    const text = (e.target.innerText || e.target.getAttribute("aria-label") || "").trim();
    if (text) speakText(text);
  });

  a11yReset?.addEventListener("click", () => {
    a11yState = {
      fontScale: 100,
      contrast: false,
      links: false,
      spacing: false,
      dyslexia: false,
      grayscale: false,
      noMotion: false,
      cursor: false
    };
    ttsActive = false;
    if (a11yTtsTip) a11yTtsTip.hidden = true;
    window.speechSynthesis?.cancel();
    applyA11y();
  });
})();
