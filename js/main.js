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
