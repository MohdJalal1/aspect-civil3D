// =========================================================================
// SCENE SWITCHING, 3D PARALLAX & INTERACTIVE CONTROLS
// =========================================================================

// Hydrate brand name from config.js
document.getElementById("brandName").textContent = BRAND_CONFIG.name;

const sceneLayer = document.getElementById("sceneLayer");
const hotspotsLayer = document.getElementById("hotspotsLayer");
let currentScene = "living";

function switchScene(sceneKey) {
  currentScene = sceneKey;
  const scene = SCENES[sceneKey];
  if (!scene) return;

  sceneLayer.style.backgroundImage = `url('${scene.image}')`;

  document.querySelectorAll(".scene-btn").forEach((btn) => {
    btn.classList.remove("bg-white/15", "text-white");
    btn.classList.add("text-slate-300");
  });

  const activeBtn = document.getElementById(`btn-${sceneKey}`);
  if (activeBtn) {
    activeBtn.classList.add("bg-white/15", "text-white");
    activeBtn.classList.remove("text-slate-300");
  }

  renderHotspots(scene.hotspots);
  closeDrawer();
}

function renderHotspots(ids) {
  hotspotsLayer.innerHTML = "";
  ids.forEach((id) => {
    const data = HOTSPOTS_DATA[id];
    if (!data) return;

    const coords = data.coords[currentScene] || [50, 50];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = `pin-${id}`;
    btn.className = "hotspot";
    btn.style.left = `${coords[0]}%`;
    btn.style.top = `${coords[1]}%`;
    btn.innerHTML = `<div class="hotspot-dot"></div><span class="hotspot-label">${data.label}</span>`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openHotspot(id);
    });
    hotspotsLayer.appendChild(btn);
  });
}

function openHotspot(id) {
  const data = HOTSPOTS_DATA[id];
  if (!data) return;

  document.getElementById("hintBadge").style.opacity = "0";
  document.querySelectorAll(".hotspot").forEach((h) => h.classList.remove("active"));

  const pin = document.getElementById(`pin-${id}`);
  if (pin) pin.classList.add("active");

  document.getElementById("drawerTag").textContent = data.tag;
  document.getElementById("drawerTitle").textContent = data.title;
  document.getElementById("drawerBody").innerHTML = data.html;
  document.getElementById("infoDrawer").classList.remove("closed");
}

function closeDrawer() {
  document.getElementById("infoDrawer").classList.add("closed");
  document.querySelectorAll(".hotspot").forEach((h) => h.classList.remove("active"));
}

function submitQuote(e) {
  e.preventDefault();
  const msg = document.getElementById("miniFormMsg");
  msg.textContent = "Received! Our engineers will reach out within 24 hours.";
  msg.classList.remove("hidden");
  e.target.reset();
}

// Smooth 3D Mouse Parallax
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 2;
  const y = (e.clientY / window.innerHeight - 0.5) * 2;
  sceneLayer.style.transform = `translate(${-x * 1.6}%, ${-y * 1.6}%) rotateY(${x * 1.4}deg) rotateX(${-y * 1.4}deg) scale(1.03)`;
});

// Blueprint / X-Ray Toggle
let isBlueprint = false;
document.getElementById("toggleXRayBtn").addEventListener("click", () => {
  isBlueprint = !isBlueprint;
  sceneLayer.classList.toggle("xray-mode", isBlueprint);
  document.getElementById("blueprintGrid").classList.toggle("active", isBlueprint);
  document.getElementById("modeText").textContent = isBlueprint ? "Finished Space" : "Blueprint Mode";
  document.getElementById("modeDot").className = isBlueprint
    ? "w-2 h-2 rounded-full bg-blue-400"
    : "w-2 h-2 rounded-full bg-brass";
});

// Initialize default scene
switchScene("living");