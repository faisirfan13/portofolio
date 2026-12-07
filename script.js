/* ====== DATA: ubah isi di sini ====== */
const CONFIG = { email: "email@anda.com" };

const skills = {
  Frontend: ["TypeScript", "React", "Next.js", "HTML & CSS", "Tailwind"],
  Backend: ["Node.js", "Express", "Go", "REST API", "PostgreSQL"],
  Tools: ["Git", "Docker", "Linux", "CI/CD", "Figma"]
};

const projects = [
  { title: "Dasbor Penjualan", cat: "Web App", desc: "Dasbor analitik real-time untuk memantau penjualan dan stok.", tech: ["React", "Node.js", "PostgreSQL"], demo: "#", code: "#" },
  { title: "API Pemesanan", cat: "Backend", desc: "REST API pemesanan dengan autentikasi JWT dan dokumentasi OpenAPI.", tech: ["Go", "PostgreSQL", "Docker"], demo: "#", code: "#" },
  { title: "Toko Online", cat: "Web App", desc: "E-commerce dengan keranjang, pembayaran, dan panel admin.", tech: ["Next.js", "TypeScript", "Stripe"], demo: "#", code: "#" },
  { title: "Blog Pribadi", cat: "Website", desc: "Blog statis cepat dengan MDX, mode gelap, dan pencarian.", tech: ["Next.js", "MDX"], demo: "#", code: "#" },
  { title: "CLI Deploy", cat: "Backend", desc: "Alat baris perintah untuk deploy aplikasi ke server dengan satu perintah.", tech: ["Go", "Bash"], demo: "", code: "#" }
];

const experience = [
  { date: "2024 – sekarang", role: "S1 Sistem Informasi, Universitas Pamulang", text: "Fokus pada rekayasa perangkat lunak dan basis data." }
];

/* ====== RENDER ====== */
const $ = (s, el = document) => el.querySelector(s);
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => k === "text" ? n.textContent = v : n.setAttribute(k, v));
  kids.flat().forEach(k => k && n.append(k));
  return n;
};
const tags = arr => el("ul", { class: "tags" }, arr.map(t => el("li", { text: t })));

$("#skillList").append(...Object.entries(skills).map(([g, list]) =>
  el("div", {}, el("h3", { text: g }), tags(list))));

$("#timeline").append(...experience.map(e =>
  el("li", {}, el("time", { text: e.date }), el("h3", { text: e.role }), el("p", { text: e.text }))));

const cats = ["Semua", ...new Set(projects.map(p => p.cat))];
let active = "Semua";
function renderProjects() {
  const grid = $("#projectGrid");
  grid.replaceChildren(...projects.filter(p => active === "Semua" || p.cat === active).map(p =>
    el("article", { class: "card" },
      el("h3", { text: p.title }), el("p", { text: p.desc }), tags(p.tech),
      el("div", { class: "row" },
        p.demo && el("a", { href: p.demo, target: "_blank", rel: "noopener", text: "Demo" }),
        p.code && el("a", { href: p.code, target: "_blank", rel: "noopener", text: "Kode" })))));
  [...$("#filters").children].forEach(b => b.setAttribute("aria-pressed", b.textContent === active));
}
$("#filters").append(...cats.map(c => {
  const b = el("button", { type: "button", text: c });
  b.onclick = () => { active = c; renderProjects(); };
  return b;
}));
renderProjects();

/* ====== TEMA ====== */
const root = document.documentElement;
const saved = (() => { try { return localStorage.getItem("theme"); } catch { return null; } })();
if (saved) root.dataset.theme = saved;
$("#themeBtn").onclick = () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
};

/* ====== NAV ====== */
const menuBtn = $("#menuBtn"), links = $("#links");
menuBtn.onclick = () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
};
links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });

const bar = $("#progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
}, { passive: true });

const navLinks = [...links.querySelectorAll("a")];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));

/* ====== ANGKA STATISTIK ====== */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const counter = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const n = e.target, to = +n.dataset.count; counter.unobserve(n);
  if (reduce) return void (n.textContent = to + "+");
  const t0 = performance.now();
  (function tick(t) {
    const p = Math.min((t - t0) / 1200, 1);
    n.textContent = Math.round(to * p) + (p === 1 ? "+" : "");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
}));
document.querySelectorAll("[data-count]").forEach(n => counter.observe(n));

/* ====== FORM (membuka aplikasi email) ====== */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = $("#formMsg");
  const name = f.name.value.trim(), email = f.email.value.trim(), text = f.message.value.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !text) {
    msg.className = "msg err"; msg.textContent = "Isi nama, email yang valid, dan pesan."; return;
  }
  const body = `${text}\n\nDari: ${name} (${email})`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Pesan dari " + name)}&body=${encodeURIComponent(body)}`;
  msg.className = "msg ok"; msg.textContent = "Membuka aplikasi email Anda...";
});

$("#year").textContent = new Date().getFullYear();
