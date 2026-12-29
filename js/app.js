// =========================================================================
// SCENE SWITCHING, 3D PARALLAX & INTERACTIVE CONTROLS
// =========================================================================

// Hydrate brand name from config.js
document.getElementById("brandName").textContent = BRAND_CONFIG.name;

const sceneLayer = document.getElementById("sceneLayer");
const hotspotsLayer = document.getElementById("hotspotsLayer");
const infoDrawer = document.getElementById("infoDrawer");
const drawerTitle = document.getElementById("drawerTitle");
const drawerBody = document.getElementById("drawerBody");
const blueprintButton = document.getElementById("toggleXRayBtn");
let currentScene = "living";
let drawerTrigger = null;

function switchScene(sceneKey) {
  const scene = SCENES[sceneKey];
  if (!scene) return;
  currentScene = sceneKey;

  sceneLayer.style.backgroundImage = `url('${scene.image}')`;

  document.querySelectorAll(".scene-btn").forEach((btn) => {
    const isActive = btn.id === `btn-${sceneKey}`;
    btn.classList.toggle("bg-white/15", isActive);
    btn.classList.toggle("text-white", isActive);
    btn.classList.toggle("text-slate-300", !isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  renderHotspots(scene.hotspots);
  closeDrawer(false);
}

function renderHotspots(ids) {
  hotspotsLayer.innerHTML = "";
  ids.forEach((id) => {
    const data = HOTSPOTS_DATA[id];
    if (!data) return;

    const coords = data.coords[currentScene] || [50, 50];
    const [compactX, compactY] = data.compactCoords?.[currentScene] || coords;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = `pin-${id}`;
    btn.className = "hotspot";
    btn.style.setProperty("--pin-x", `${coords[0]}%`);
    btn.style.setProperty("--pin-y", `${coords[1]}%`);
    btn.style.setProperty("--compact-x", `${compactX}%`);
    btn.style.setProperty("--compact-y", `${compactY}%`);
    btn.innerHTML = `<span class="hotspot-dot" aria-hidden="true"></span><span class="hotspot-label">${data.label}</span>`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openHotspot(id, btn);
    });
    hotspotsLayer.appendChild(btn);
  });
}

function openHotspot(id, trigger) {
  const data = HOTSPOTS_DATA[id];
  if (!data) return;

  document.getElementById("hintBadge").style.opacity = "0";
  document.querySelectorAll(".hotspot").forEach((h) => h.classList.remove("active"));

  const pin = document.getElementById(`pin-${id}`);
  if (pin) pin.classList.add("active");

  document.getElementById("drawerTag").textContent = data.tag;
  drawerTitle.textContent = data.title;
  drawerBody.innerHTML = data.html;
  infoDrawer.inert = false;
  infoDrawer.classList.remove("closed");
  infoDrawer.scrollTop = 0;
  drawerBody.scrollTop = 0;
  drawerTrigger = trigger;
  drawerTitle.focus({ preventScroll: true });
}

function closeDrawer(restoreFocus = true) {
  infoDrawer.classList.add("closed");
  infoDrawer.inert = true;
  document.querySelectorAll(".hotspot").forEach((h) => h.classList.remove("active"));
  if (restoreFocus) drawerTrigger?.focus({ preventScroll: true });
  drawerTrigger = null;
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !infoDrawer.inert) closeDrawer();
});

const viewport = window.visualViewport;
if (viewport) {
  const updateDrawerViewport = () => {
    const keyboardInset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
    infoDrawer.style.setProperty("--keyboard-inset", `${viewport.scale === 1 ? keyboardInset : 0}px`);
    infoDrawer.style.setProperty("--viewport-top", `${viewport.scale === 1 ? viewport.offsetTop : 0}px`);
  };
  viewport.addEventListener("resize", updateDrawerViewport);
  viewport.addEventListener("scroll", updateDrawerViewport);
}

function submitQuote(e) {
  e.preventDefault();
  const msg = document.getElementById("miniFormMsg");
  msg.textContent = "Received! Our engineers will reach out within 24 hours.";
  msg.classList.remove("hidden");
  e.target.reset();
}

const mouseParallax = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
window.addEventListener("pointermove", (e) => {
  if (!mouseParallax.matches || e.pointerType !== "mouse") return;
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  sceneLayer.style.setProperty("--parallax-transform",
    `translate(${-x * 1.6}%, ${-y * 1.6}%) rotateY(${x * 1.4}deg) rotateX(${-y * 1.4}deg) scale(1.03)`);
});
mouseParallax.addEventListener("change", () => sceneLayer.style.removeProperty("--parallax-transform"));

// Blueprint / X-Ray Toggle
let isBlueprint = false;
blueprintButton.addEventListener("click", () => {
  isBlueprint = !isBlueprint;
  sceneLayer.classList.toggle("xray-mode", isBlueprint);
  document.getElementById("blueprintGrid").classList.toggle("active", isBlueprint);
  blueprintButton.setAttribute("aria-pressed", String(isBlueprint));
  document.getElementById("modeText").textContent = isBlueprint ? "Finished Space" : "Blueprint Mode";
  document.getElementById("modeDot").className = isBlueprint
    ? "w-2 h-2 rounded-full bg-blue-400"
    : "w-2 h-2 rounded-full bg-brass";
});

// Initialize default scene
switchScene("living");
