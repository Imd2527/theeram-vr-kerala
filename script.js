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

  // Load the sharper six-stage image sprite in chunks, then swap the existing card backgrounds.
  const experienceImageParts = Array.from({ length: 17 }, (_, index) =>
    "assets/grid-sprite-parts/part-" + String(index + 1).padStart(2, "0") + ".txt"
  );
  Promise.all(experienceImageParts.map(async (path) => {
    const response = await fetch(path, { cache: "force-cache" });
    if (!response.ok) throw new Error("Image segment unavailable: " + path);
    return (await response.text()).trim();
  })).then((segments) => {
    const spriteBase64 = segments.join("");
    if (spriteBase64.length !== 65712) throw new Error("The replacement image grid is incomplete.");
    const spriteBackground = "url(\\\"data:image/webp;base64," + spriteBase64 + "\\\")";
    document.querySelectorAll(".step-visual").forEach((visual) => {
      visual.style.backgroundImage = spriteBackground;
    });
  }).catch((error) => {
    console.error("Could not load the updated THEERAM experience images; retaining the previous image grid.", error);
  });

  // A soft cursor glow on desktop only.
  const aura = document.querySelector(".pointer-aura");
  if (aura && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      aura.style.setProperty("--pointer-x", event.clientX + "px");
      aura.style.setProperty("--pointer-y", event.clientY + "px");
    }, { passive: true });
  }

})();
