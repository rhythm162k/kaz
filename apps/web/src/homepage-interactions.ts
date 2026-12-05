export function initializeHomepage() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileLayout = window.matchMedia("(max-width: 760px)");
  const backToTop = document.querySelector<HTMLAnchorElement>(".back-to-top")!;

  function syncBackToTop() {
    backToTop.hidden = window.scrollY < window.innerHeight;
  }

  window.addEventListener("scroll", syncBackToTop, { passive: true });
  window.addEventListener("resize", syncBackToTop);
  window.addEventListener("pageshow", syncBackToTop);
  syncBackToTop();

  for (const list of document.querySelectorAll<HTMLElement>("[data-mobile-limit]")) {
    const extraItems = [...list.children].slice(Number(list.dataset.mobileLimit));
    const button = document.createElement("button");
    button.className = "inline-link show-more";
    button.type = "button";
    button.setAttribute("aria-controls", list.id);
    list.after(button);
    let expanded = false;

    function syncList() {
      button.hidden = !mobileLayout.matches;
      button.textContent = expanded ? list.dataset.lessLabel ?? "Show less" : list.dataset.moreLabel ?? "See more";
      button.setAttribute("aria-expanded", String(expanded));
      for (const item of extraItems) {
        if (item instanceof HTMLElement) item.hidden = mobileLayout.matches && !expanded;
      }
    }

    button.addEventListener("click", () => {
      expanded = !expanded;
      syncList();
      if (!expanded) button.scrollIntoView({ block: "nearest", behavior: "instant" });
    });
    mobileLayout.addEventListener("change", () => {
      if (extraItems.some((item) => item.contains(document.activeElement))) expanded = true;
      syncList();
    });
    syncList();
  }

  function countUp(element: HTMLElement) {
    const finalText = element.dataset.count;
    const parts = finalText?.match(/^(\D*)([\d,]+)(.*)$/);
    if (!finalText || !parts) return;
    const [, prefix, digits, suffix] = parts;
    const total = Number(digits.replaceAll(",", ""));
    const stableText = document.createElement("span");
    stableText.className = "sr-only";
    stableText.textContent = finalText;
    const display = document.createElement("span");
    display.setAttribute("aria-hidden", "true");
    element.classList.add("is-counting");
    element.replaceChildren(stableText, display);
    const formatter = new Intl.NumberFormat("en", { useGrouping: digits.includes(",") });
    const start = performance.now();

    function frame(now: number) {
      const progress = reducedMotion.matches ? 1 : Math.min((now - start) / 1200, 1);
      const value = Math.floor(total * (1 - (1 - progress) ** 2));
      display.textContent = prefix + formatter.format(value) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }

    frame(start);
  }

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const revealInset = Math.min(160, Math.round(window.innerHeight * 0.2));
    const entrances = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        entrances.unobserve(target);
        if (target.hasAttribute("data-count")) {
          if (!reducedMotion.matches) countUp(target as HTMLElement);
        } else {
          target.classList.add("revealed");
        }
      }
    }, { rootMargin: `0px 0px -${revealInset}px 0px` });

    for (const element of document.querySelectorAll("[data-reveal]")) {
      // Leave anything already in view alone, including on restored scroll positions.
      if (element.getClientRects().length && element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add("reveal-ready");
      entrances.observe(element);
      element.addEventListener("focusin", () => {
        entrances.unobserve(element);
        element.classList.remove("reveal-ready");
      }, { once: true });
    }
    document.querySelectorAll(".metric-value [data-count]").forEach((element) => entrances.observe(element));
  }

  if ("IntersectionObserver" in window) {
    const visibleVideos = new Set<HTMLVideoElement>();

    function syncVideo(video: HTMLVideoElement) {
      if (reducedMotion.matches || !visibleVideos.has(video)) {
        video.pause();
        return;
      }
      if (!video.src && video.dataset.src) video.src = video.dataset.src;
      video.play().catch(() => {});
    }

    const visibility = new IntersectionObserver((entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (!(target instanceof HTMLVideoElement)) continue;
        if (intersectionRatio >= 0.25) visibleVideos.add(target);
        else visibleVideos.delete(target);
        syncVideo(target);
      }
    }, { threshold: 0.25 });

    document.querySelectorAll("[data-reel] video").forEach((video) => visibility.observe(video));
    reducedMotion.addEventListener("change", () => visibleVideos.forEach(syncVideo));
  }

  const menu = document.querySelector<HTMLElement>(".navigation")!;
  const drawer = document.querySelector<HTMLDialogElement>("#mobile-menu")!;
  const navToggle = document.querySelector<HTMLButtonElement>(".header-inner > .nav-toggle")!;
  const drawerPanel = drawer.querySelector<HTMLElement>(".drawer-panel")!;
  const navSlot = document.querySelector<HTMLElement>(".nav-slot")!;
  const headerContact = document.querySelector<HTMLAnchorElement>(".header-contact")!;

  function setDrawerToggle(open: boolean) {
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function closeDrawer() {
    if (drawer.classList.contains("is-closing")) return;
    drawer.classList.add("is-closing");
    setDrawerToggle(false);
    const exitAnimations = drawerPanel.getAnimations().map((animation) => animation.finished);
    Promise.allSettled(exitAnimations).then(() => {
      if (drawer.classList.contains("is-closing")) drawer.close();
    });
  }

  function syncDrawer() {
    navToggle.hidden = !mobileLayout.matches;
    navSlot.hidden = mobileLayout.matches;
    if (mobileLayout.matches) {
      drawer.querySelector(".drawer-contact")?.before(menu);
    } else {
      drawer.close();
      drawer.classList.remove("is-closing");
      setDrawerToggle(false);
      headerContact.after(navToggle);
      navSlot.append(menu);
    }
  }

  if (typeof drawer.showModal === "function") {
    navToggle.addEventListener("click", () => {
      if (drawer.open) {
        closeDrawer();
        return;
      }
      const togglePosition = navToggle.getBoundingClientRect();
      drawer.style.setProperty("--toggle-top", `${Math.max(0, togglePosition.top)}px`);
      drawer.style.setProperty("--toggle-right", `${window.innerWidth - togglePosition.right}px`);
      drawer.prepend(navToggle);
      drawer.showModal();
      navToggle.focus();
      // Establish the parallel bars before transitioning the same button into an X.
      navToggle.getBoundingClientRect();
      setDrawerToggle(true);
    });
    drawer.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeDrawer();
    });
    drawer.addEventListener("click", (event) => {
      if (event.target === drawer) closeDrawer();
    });
    drawer.addEventListener("close", () => {
      drawer.classList.remove("is-closing");
      setDrawerToggle(false);
      headerContact.after(navToggle);
      if (!navToggle.hidden) navToggle.focus();
    });
    mobileLayout.addEventListener("change", syncDrawer);
    syncDrawer();
  }

  document.addEventListener("click", (event) => {
    const open = menu.querySelector<HTMLDetailsElement>("details[open]");
    if (open && event.target instanceof Node && !open.contains(event.target)) open.open = false;
  });
  menu.addEventListener("keydown", (event) => {
    const open = menu.querySelector<HTMLDetailsElement>("details[open]");
    if (event.key === "Escape" && open) {
      event.preventDefault();
      open.open = false;
      open.querySelector("summary")?.focus();
    }
  });

  const dialog = document.querySelector<HTMLDialogElement>("#estimate-dialog")!;
  if (typeof dialog.showModal === "function") {
    for (const trigger of document.querySelectorAll<HTMLAnchorElement>("[data-estimate-trigger]")) {
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        dialog.showModal();
      });
    }
    dialog.querySelector("[data-close-dialog]")?.addEventListener("click", () => dialog.close());
  }
}
