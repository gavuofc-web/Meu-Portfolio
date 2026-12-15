/* Renderiza o conteúdo de content.js e controla as animações.
   Todo texto entra via textContent (seguro, sem HTML injetado). */
(function () {
  "use strict";
  const C = window.CONTENT;
  if (!C) { console.error("content.js não foi carregado."); return; }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- Textos simples ---------- */
  document.querySelectorAll("[data-bind]").forEach((n) => {
    const v = C[n.dataset.bind];
    if (typeof v === "string") n.textContent = v;
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Título do hero (palavra por palavra) ---------- */
  const title = $("#heroTitle");
  title.setAttribute("aria-label", C.headline.join(" "));
  let wi = 0;
  C.headline.forEach((line) => {
    const l = el("span", "line");
    l.setAttribute("aria-hidden", "true");
    line.split(" ").forEach((w, i, arr) => {
      const s = el("span", "word", w + (i < arr.length - 1 ? "\u00A0" : ""));
      s.style.setProperty("--i", wi++);
      l.appendChild(s);
    });
    title.appendChild(l);
  });

  /* ---------- Sobre ---------- */
  const about = $("#aboutText");
  C.about.forEach((t, i) => {
    const p = el("p", "reveal", t);
    p.style.setProperty("--d", i * 0.1 + "s");
    about.appendChild(p);
  });
  const chips = $("#interests");
  C.interests.forEach((t) => chips.appendChild(el("li", null, t)));

  /* ---------- Linha do tempo ---------- */
  const tl = $("#timeline");
  C.timeline.forEach((it) => {
    const li = el("li", "t-item reveal" + (it.future ? " future" : ""));
    li.appendChild(el("span", "t-when", it.when));
    li.appendChild(el("h3", null, it.title));
    li.appendChild(el("p", null, it.text));
    tl.appendChild(li);
  });

  /* ---------- Projetos ---------- */
  const pj = $("#projects");
  C.projects.forEach((p, i) => {
    const card = el("article", "card reveal");
    card.style.setProperty("--d", i * 0.12 + "s");
    card.appendChild(el("span", "card-status", p.status));
    card.appendChild(el("h3", null, p.title));
    card.appendChild(el("p", null, p.text));
    const tags = el("ul", "tags");
    p.tags.forEach((t) => tags.appendChild(el("li", null, t)));
    card.appendChild(tags);
    if (p.link) {
      const a = el("a", "card-link", "Ver projeto");
      a.href = p.link; a.target = "_blank"; a.rel = "noopener noreferrer";
      card.appendChild(a);
    }
    pj.appendChild(card);
  });

  /* ---------- Habilidades ---------- */
  const sk = $("#skills");
  C.skills.forEach((s) => {
    const level = Math.max(0, Math.min(100, Number(s.level) || 0));
    const row = el("div", "skill reveal");
    const head = el("div", "skill-head");
    head.appendChild(el("strong", null, s.name));
    head.appendChild(el("span", null, s.note));
    const bar = el("div", "bar");
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-label", s.name);
    bar.setAttribute("aria-valuenow", level);
    bar.setAttribute("aria-valuemin", 0);
    bar.setAttribute("aria-valuemax", 100);
    const fill = el("div", "bar-fill");
    fill.style.setProperty("--level", level + "%");
    bar.appendChild(fill);
    row.append(head, bar);
    sk.appendChild(row);
  });

  /* ---------- Devlog ---------- */
  const posts = $("#posts");
  C.devlog.forEach((p) => {
    const a = el("article", "post reveal");
    a.appendChild(el("time", null, p.date));
    a.appendChild(el("h3", null, p.title));
    a.appendChild(el("p", null, p.text));
    posts.appendChild(a);
  });

  /* ---------- Contato ---------- */
  $("#contactText").textContent = C.contact.text;
  const cl = $("#contactLinks");
  C.contact.links.forEach((l) => {
    // Contato sem link (ex.: usuário do Discord): mostra o nome e copia ao clicar
    if (l.handle) {
      const b = el("button", "btn btn-ghost handle", l.label + ": " + l.handle);
      b.type = "button";
      b.title = "Clique para copiar";
      b.addEventListener("click", async () => {
        const original = b.textContent;
        try {
          await navigator.clipboard.writeText(l.handle);
          b.textContent = "Copiado! ✓";
        } catch (_) {
          b.textContent = "Copie: " + l.handle;
        }
        setTimeout(() => { b.textContent = original; }, 1800);
      });
      cl.appendChild(b);
      return;
    }
    if (!l.href || l.href === "#") return; // esconde links ainda não preenchidos
    const a = el("a", "btn btn-ghost", l.label);
    a.href = l.href;
    if (/^https?:/i.test(l.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    cl.appendChild(a);
  });
  if (!cl.children.length) cl.appendChild(el("p", "muted", "Adicione seus links em content.js para eles aparecerem aqui."));

  /* ---------- Revelar ao rolar ---------- */
  const revealables = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    revealables.forEach((n) => n.classList.add("in"));
    document.querySelectorAll(".skill").forEach((n) => n.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        if (e.target.classList.contains("skill")) e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    revealables.forEach((n) => io.observe(n));
  }

  /* ---------- Scroll: progresso, nav, linha do tempo ---------- */
  const bar = $(".progress");
  const nav = $("#nav");
  const fillEl = $("#timelineFill");
  const items = [...document.querySelectorAll(".t-item")];
  const navLinks = [...document.querySelectorAll(".nav nav a[href^='#']")];
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  let ticking = false;

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
    nav.classList.toggle("scrolled", scrollY > 20);

    // linha do tempo cresce conforme você rola
    const r = tl.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * 0.6 - r.top) / r.height));
    if (!reduce) fillEl.style.transform = "scaleY(" + p + ")";
    items.forEach((it) => {
      it.classList.toggle("reached", it.getBoundingClientRect().top < innerHeight * 0.6);
    });

    // item de menu ativo
    let current = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id; });
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Efeitos só para mouse (sem redução de movimento) ---------- */
  if (fine && !reduce) {
    const glow = $(".cursor-glow");
    let gx = 0, gy = 0, raf = null;
    addEventListener("pointermove", (e) => {
      gx = e.clientX; gy = e.clientY; glow.classList.add("on");
      if (!raf) raf = requestAnimationFrame(() => { glow.style.transform = "translate(" + gx + "px," + gy + "px)"; raf = null; });
    }, { passive: true });
    document.addEventListener("mouseleave", () => glow.classList.remove("on"));

    // brilho e leve inclinação nos cards
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const b = card.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
        card.style.setProperty("--mx", x * 100 + "%");
        card.style.setProperty("--my", y * 100 + "%");
        card.style.transform = "perspective(900px) rotateX(" + (0.5 - y) * 6 + "deg) rotateY(" + (x - 0.5) * 6 + "deg) translateY(-4px)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }
})();
