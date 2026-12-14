document.querySelector("#year").textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const flowElements = document.querySelectorAll(
  ".hero-layout, .feature, .section-image, .services-image, .service-card, .stat-card, .review-card, .map-placeholder"
);

let flowFrame = null;

function updateFlow() {
  flowFrame = null;
  if (reduceMotion.matches) {
    flowElements.forEach((element) => element.style.removeProperty("--flow-y"));
    return;
  }

  flowElements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    const viewportCenter = window.innerHeight / 2;
    const elementCenter = rect.top + rect.height / 2;
    const normalizedOffset = (elementCenter - viewportCenter) / window.innerHeight;
    const offset = Math.max(-8, Math.min(8, normalizedOffset * -8));
    element.style.setProperty("--flow-y", `${offset.toFixed(2)}px`);
  });
}

function requestFlowUpdate() {
  if (!flowFrame) flowFrame = window.requestAnimationFrame(updateFlow);
}

flowElements.forEach((element) => element.classList.add("flow-element"));
window.addEventListener("scroll", requestFlowUpdate, { passive: true });
window.addEventListener("resize", requestFlowUpdate);
reduceMotion.addEventListener("change", requestFlowUpdate);
updateFlow();

const statsSection = document.querySelector(".statistics");
const statValues = document.querySelectorAll(".stat-value");

if (statsSection && statValues.length && "IntersectionObserver" in window && !reduceMotion.matches) {
  const duration = 1500;
  const stagger = 150;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const counters = Array.from(statValues, (value, index) => ({
    live: value.querySelector(".stat-live"),
    target: Number(value.dataset.count),
    delay: index * stagger
  }));

  counters.forEach(({ live }) => { live.textContent = "0"; });

  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();

    function tick(now) {
      let running = false;
      counters.forEach(({ live, target, delay }) => {
        const progress = Math.min(Math.max((now - start - delay) / duration, 0), 1);
        live.textContent = Math.round(target * easeOutCubic(progress));
        if (progress < 1) running = true;
      });
      if (running) window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }, { threshold: 0.35 });

  observer.observe(statsSection);
}
