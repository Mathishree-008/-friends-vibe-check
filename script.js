const $ = (id) => document.getElementById(id);
const floaties = $("floaties");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && floaties) {
  const symbols = ["💚","✨","🫧","⭐","😂","🍀","💛","✦","🌟"];
  for (let i = 0; i < 34; i++) {
    const item = document.createElement("span");
    item.className = "floaty";
    item.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    item.style.setProperty("--x", Math.random() * 100 + "%");
    item.style.setProperty("--s", (12 + Math.random() * 20) + "px");
    item.style.setProperty("--d", (7 + Math.random() * 12) + "s");
    item.style.setProperty("--delay", (-Math.random() * 18) + "s");
    floaties.appendChild(item);
  }
}

const cursorGlow = $("cursorGlow");
window.addEventListener("pointermove", (event) => {
  if (cursorGlow && event.pointerType === "mouse") {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
  }
}, { passive: true });

function enterSite() {
  $("welcomeScreen")?.classList.add("leaving");
  document.body.classList.add("entered");
  setTimeout(() => { const screen = $("welcomeScreen"); if (screen) screen.style.display = "none"; }, 750);
}
$("enterBtn")?.addEventListener("click", enterSite);
$("skipWelcome")?.addEventListener("click", enterSite);

document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = $(button.dataset.open);
    target?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    target?.classList.add("panel-highlight");
    setTimeout(() => target?.classList.remove("panel-highlight"), 900);
  });
});

function showToast(message) {
  const toast = $("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

$("checkVibe")?.addEventListener("click", () => {
  const first = $("nameOne").value.trim();
  const second = $("nameTwo").value.trim();
  const output = $("vibeResult");
  if (!first || !second) {
    output.textContent = "Two names venum, bestie! 😛";
    return;
  }
  let seed = [...(first + second).toLowerCase()].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const score = 65 + (seed % 36);
  const lines = score > 92 ? "LEGENDARY DUO. The universe is not ready. 💚" : score > 82 ? "Partner-in-crime energy detected! 😂" : score > 72 ? "Cute chaos with a little extra drama. ✨" : "Certified silly besties. Keep the madness alive! 😜";
  output.textContent = first + " + " + second + " = " + score + "% — " + lines;
});

$("quizOptions")?.querySelectorAll("button").forEach((button) => {
  button.addEventListener("click", () => {
    $("quizOptions").querySelectorAll("button").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    const messages = {
      me: "Self-awareness level: questionable. We respect the confidence. 😇",
      friend: "Your bestie has been nominated for Chief Trouble Officer. 😈",
      both: "A disaster duo! Please keep snacks and adult supervision nearby. 😂"
    };
    $("quizResult").textContent = messages[button.dataset.answer];
  });
});

const roasts = [
  "You have two brain cells and both are fighting for Wi-Fi. 😂",
  "Your talent is turning a 2-minute story into a 2-hour podcast. 🎤",
  "If overthinking was an Olympic sport, you'd need a bigger trophy shelf. 🏆",
  "You're the reason the group chat needs a mute button. 😭",
  "Your loading screen has a loading screen. 🌀",
  "You're not late. You're just operating in a different time zone. ⏰",
  "A walking plot twist with absolutely no warning. 😜"
];
$("roastBtn")?.addEventListener("click", () => {
  $("roastResult").textContent = roasts[Math.floor(Math.random() * roasts.length)];
});

const memoryKey = "friends-vibe-check-memories-v1";
function getMemories() {
  try { return JSON.parse(localStorage.getItem(memoryKey) || "[]"); }
  catch { return []; }
}
function saveMemories(items) {
  try { localStorage.setItem(memoryKey, JSON.stringify(items)); }
  catch { showToast("Browser storage is full. Try removing an old memory."); }
}
function renderMemories() {
  const list = $("memoryList");
  const memories = getMemories();
  if (!memories.length) {
    list.innerHTML = '<div class="empty-memory"><span>🫧</span><h3>Your memory wall is waiting!</h3><p>Add your first legendary moment.</p></div>';
    return;
  }
  list.innerHTML = "";
  memories.forEach((memory) => {
    const card = document.createElement("article");
    card.className = "memory-item";
    const pin = document.createElement("span"); pin.className = "memory-pin"; pin.textContent = "📌";
    const remove = document.createElement("button"); remove.className = "delete-memory"; remove.textContent = "✕"; remove.setAttribute("aria-label", "Delete memory");
    remove.addEventListener("click", () => {
      saveMemories(getMemories().filter((item) => item.id !== memory.id));
      renderMemories(); showToast("Memory removed.");
    });
    const title = document.createElement("h4"); title.textContent = memory.title;
    const body = document.createElement("p"); body.textContent = memory.body;
    card.append(pin, remove, title, body);
    list.appendChild(card);
  });
}
$("addMemory")?.addEventListener("click", () => {
  const title = $("memoryTitle").value.trim();
  const body = $("memoryText").value.trim();
  if (!title || !body) { showToast("Add a title and a little story first!"); return; }
  const memories = getMemories();
  memories.unshift({ id: Date.now().toString(), title, body });
  saveMemories(memories.slice(0, 30));
  $("memoryTitle").value = ""; $("memoryText").value = "";
  renderMemories(); showToast("A new legendary memory is pinned! 💚");
});
renderMemories();

const surprises = [
  "You make ordinary days feel like the funniest episode ever. Never change. 💚",
  "Reminder: you are someone's favourite notification. ✨",
  "Even your weirdest jokes deserve a standing ovation. 😂",
  "The world is lucky to have your particular brand of chaos. 🌟",
  "Bestie status: permanently saved. No expiry date. 🔒",
  "You bring the sparkle, the silliness and the unforgettable stories. 💛"
];
$("surpriseBtn")?.addEventListener("click", () => {
  $("surpriseMessage").textContent = surprises[Math.floor(Math.random() * surprises.length)];
});

let soundEnabled = false;
$("soundToggle")?.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  $("soundToggle").innerHTML = soundEnabled ? "🔕 <span>Sound off</span>" : "🔔 <span>Sound</span>";
  showToast(soundEnabled ? "Sound effects are ready for future updates! 🔔" : "Quiet mode on. 🤫");
});

document.querySelectorAll(".feature-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.transform = "translateY(-8px) rotateX(" + (-y * 5) + "deg) rotateY(" + (x * 5) + "deg)";
  });
  card.addEventListener("pointerleave", () => { card.style.transform = ""; });
});
