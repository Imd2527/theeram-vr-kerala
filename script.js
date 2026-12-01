(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal content as it enters the viewport.
  const revealTargets = document.querySelectorAll(
    ".section, .big-idea, .film, .closing, .step, .process-board"
  );
  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => {
      element.classList.add("will-reveal");
      revealObserver.observe(element);
    });
  } else {
    revealTargets.forEach((element) => element.classList.add("visible"));
  }

  // Small progress indicator and gentle image drift tied to scrolling.
  const progress = document.getElementById("scrollProgress");
  const parallaxTargets = document.querySelectorAll("[data-parallax]");
  let frame = 0;
  const updateScroll = () => {
    frame = 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    if (progress) progress.style.setProperty("--scroll-progress", (ratio * 100).toFixed(2) + "%");
    if (!reduceMotion) {
      parallaxTargets.forEach((element) => {
        const strength = Number(element.dataset.parallax || 0);
        const offset = (element.getBoundingClientRect().top + element.offsetHeight / 2 - window.innerHeight / 2) * strength * -0.16;
        element.style.setProperty("--parallax-offset", Math.max(-38, Math.min(38, offset)).toFixed(1) + "px");
      });
    }
  };
  const requestScrollUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(updateScroll);
  };
  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateScroll();

  // The in-headset "Start Journey" CTA activates the Move guidance below.
  const startJourney = document.getElementById("vrStartJourney");
  if (startJourney) {
    startJourney.addEventListener("click", () => {
      const moveTab = document.querySelector('.vr-control-tab[data-control="move"]');
      if (moveTab) moveTab.click();
      const detail = document.querySelector(".vr-control-detail");
      if (detail) detail.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });
  }

  // A soft cursor glow on desktop only.
  const aura = document.querySelector(".pointer-aura");
  if (aura && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      aura.style.setProperty("--pointer-x", event.clientX + "px");
      aura.style.setProperty("--pointer-y", event.clientY + "px");
    }, { passive: true });
  }

  // Interactive control selector mirrors the movement, gaze and hand cues in the headset UI.
  const controlCopy = {
    move: {
      kicker: "01 / MOVE",
      title: "Choose how you travel.",
      text: "Walk with the joystick or teleport to a point in the environment. Switch between modes whenever you like."
    },
    look: {
      kicker: "02 / LOOK",
      title: "Look around and take it in.",
      text: "Turn your head to explore the backwaters, houseboat details and cultural objects in your own time."
    },
    interact: {
      kicker: "03 / INTERACT",
      title: "Select a detail to discover its story.",
      text: "Point towards a highlighted object and select it to open a short, contextual information panel."
    }
  };
  const tabs = document.querySelectorAll(".vr-control-tab[data-control]");
  const kicker = document.getElementById("vrDetailKicker");
  const title = document.getElementById("vrDetailTitle");
  const text = document.getElementById("vrDetailText");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const content = controlCopy[tab.dataset.control];
      if (!content) return;
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (kicker) kicker.textContent = content.kicker;
      if (title) title.textContent = content.title;
      if (text) text.textContent = content.text;
    });
  });
})();