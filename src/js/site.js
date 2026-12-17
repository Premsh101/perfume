document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {

  // Header: solid on scroll
  const hdr = document.querySelector("[data-hdr]");
  const onScroll = () => hdr && hdr.classList.toggle("is-solid", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const burger = document.querySelector("[data-burger]");
  const nav = document.querySelector("[data-nav]");
  if (burger && nav) {
    nav.id = "nav";
    const setOpen = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    };
    burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    nav.querySelectorAll(".nav__subtoggle").forEach((btn) => btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      btn.nextElementSibling?.classList.toggle("is-open", open);
    }));
  }

  // Reveal on scroll (staggered within each parent)
  const items = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    const groups = new Map();
    items.forEach((el) => {
      const p = el.parentElement;
      const i = groups.get(p) || 0;
      groups.set(p, i + 1);
      el.style.setProperty("--d", `${Math.min(i, 6) * 0.08}s`);
      io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  // Enquiry form → WhatsApp or email, prefilled from ?oil= & ?form=
  const form = document.querySelector("[data-enquiry]");
  if (form) {
    const params = new URLSearchParams(location.search);
    const pre = params.get("oil");
    if (pre) form.querySelectorAll('input[name="oils"]').forEach((cb) => { if (cb.dataset.slug === pre) cb.checked = true; });
    const preForm = params.get("form");
    if (preForm) {
      const msg = form.elements.message;
      msg.value = `I'd like to request a sample of ${preForm}.`;
    }
    const err = form.querySelector("[data-err]");
    const brand = document.querySelector(".logo__name")?.textContent || "";
    const wa = document.querySelector(".wa-fab")?.getAttribute("href")?.match(/wa\.me\/(\d+)/)?.[1];
    const mail = document.querySelector('a[href^="mailto:"]')?.getAttribute("href")?.slice(7);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const via = e.submitter?.value || "email";
      const f = form.elements;
      const missing = [];
      [f.name, f.email].forEach((el) => {
        const bad = !el.value.trim() || (el.type === "email" && !el.checkValidity());
        el.setAttribute("aria-invalid", String(bad));
        if (bad) missing.push(el);
      });
      if (missing.length) {
        err.hidden = false;
        err.textContent = "Please add your name and a valid email address.";
        missing[0].focus();
        return;
      }
      err.hidden = true;
      const oils = [...form.querySelectorAll('input[name="oils"]:checked')].map((c) => c.value);
      const lines = [
        `Enquiry — ${f.purpose.value}`,
        "",
        `Name: ${f.name.value.trim()}`,
        f.company.value.trim() && `Company: ${f.company.value.trim()}`,
        `Email: ${f.email.value.trim()}`,
        f.phone.value.trim() && `Phone: ${f.phone.value.trim()}`,
        f.country.value.trim() && `Country: ${f.country.value.trim()}`,
        oils.length && `Oils: ${oils.join(", ")}`,
        f.form.value && `Form: ${f.form.value}`,
        f.qty.value.trim() && `Quantity: ${f.qty.value.trim()}`,
        f.message.value.trim() && `\n${f.message.value.trim()}`,
      ].filter(Boolean).join("\n");
      if (via === "whatsapp" && wa) {
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
      } else if (mail) {
        const subject = `${f.purpose.value}${oils.length ? ` — ${oils.join(", ")}` : ""} | ${brand}`;
        location.href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
      }
    });
  }

  // Scent: thin vapour ribbons and drifting motes rising from each open flacon.
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) document.querySelectorAll("[data-vapour]").forEach((cv) => {
    const ctx = cv.getContext("2d");
    const tint = cv.dataset.colour || "#ead9a6";
    const rgb = tint.replace("#", "").match(/../g).map((h) => parseInt(h, 16));
    const warm = (a) => `rgba(${Math.round((rgb[0] + 234 * 2) / 3)},${Math.round((rgb[1] + 217 * 2) / 3)},${Math.round((rgb[2] + 166 * 2) / 3)},${a})`;
    let w = 0, h = 0, raf = 0, visible = false;
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const ribbons = Array.from({ length: 5 }, (_, i) => ({ p1: Math.random() * 6.28, p2: Math.random() * 6.28, s1: 0.22 + Math.random() * 0.2, s2: 0.12 + Math.random() * 0.14, k1: 1.6 + Math.random(), k2: 3 + Math.random() * 1.5, amp: 0.1 + i * 0.035, a: 0.34 - i * 0.045 }));
    const motes = Array.from({ length: 16 }, () => ({ x: Math.random(), y: Math.random(), v: 0.012 + Math.random() * 0.02, r: 0.6 + Math.random() * 1.3, ph: Math.random() * 6.28 }));
    const draw = (ms) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const rb of ribbons) {
        const g = ctx.createLinearGradient(0, h, 0, 0);
        g.addColorStop(0, warm(0)); g.addColorStop(0.12, warm(rb.a)); g.addColorStop(0.6, warm(rb.a * 0.5)); g.addColorStop(1, warm(0));
        ctx.strokeStyle = g; ctx.lineWidth = 1.3; ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const u = i / 60, y = h - u * h;
          const spread = Math.pow(u, 1.35) * w * rb.amp;
          const x = w / 2 + spread * (Math.sin(u * rb.k1 * 3.1 - t * rb.s1 * 2 + rb.p1) * 1.5 + Math.sin(u * rb.k2 * 3.1 - t * rb.s2 * 3 + rb.p2) * 0.8);
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
      for (const m of motes) {
        const yy = (m.y - t * m.v) % 1, u = (yy + 1) % 1;
        const x = w / 2 + Math.sin(t * 0.4 + m.ph + u * 5) * w * 0.22 * (1 - u * 0.2);
        const a = Math.sin(u * Math.PI) * (0.35 + 0.3 * Math.sin(t * 1.7 + m.ph));
        ctx.fillStyle = warm(Math.max(a, 0)); ctx.beginPath(); ctx.arc(x, u * h, m.r, 0, 6.28); ctx.fill();
      }
      if (visible) raf = requestAnimationFrame(draw);
    };
    size();
    window.addEventListener("resize", size);
    new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) { size(); raf = requestAnimationFrame(draw); }
    }).observe(cv);
  });
  // ── Motion ──────────────────────────────────────────────────────────────
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 3D distillery: fetch three.js only when the section is close and WebGL works
  const d3 = document.querySelector("[data-d3]");
  if (d3 && !calm && "IntersectionObserver" in window) {
    const gl = (() => { try { const c = document.createElement("canvas"); return c.getContext("webgl2") || c.getContext("webgl"); } catch { return null; } })();
    if (gl) {
      const once = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        once.disconnect();
        import(d3.dataset.src).then((m) => {
          d3.classList.add("is-3d");
          try { m.mount(d3); } catch (err) { d3.classList.remove("is-3d"); console.warn(err); }
        }).catch(() => {});
      }, { rootMargin: "150% 0px" });
      once.observe(d3);
    }
  }

  if (!calm) {
    // Scroll progress bar
    const bar = document.createElement("div");
    bar.className = "progress"; bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    const par = [...document.querySelectorAll("[data-parallax]")].map((el) => ({ el, k: parseFloat(el.dataset.parallax) || 0.1 }));
    const bands = [...document.querySelectorAll("[data-band]")];
    const draws = [...document.querySelectorAll("[data-draw]")];
    const hero = document.querySelector(".hero");
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight, max = document.documentElement.scrollHeight - vh;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      par.forEach(({ el, k }) => {
        const r = (el.parentElement || el).getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        el.style.setProperty("--py", `${((r.top + r.height / 2 - vh / 2) * k).toFixed(1)}px`);
      });
      bands.forEach((b) => {
        const r = b.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        b.style.setProperty("--bx", `${((r.top - vh) * 0.35).toFixed(1)}px`);
      });
      draws.forEach((d) => {
        const r = d.getBoundingClientRect();
        d.style.setProperty("--draw", Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55))).toFixed(3));
      });
      if (hero) hero.style.setProperty("--hs", Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight)).toFixed(3));
    };
    const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();

    // Pointer tilt in 3D
    if (fine) document.querySelectorAll("[data-tilt]").forEach((el) => {
      const max = parseFloat(el.dataset.tilt) || 7;
      const host = el.closest(".hero__art, .oilcard, .ohero__bottle") || el;
      host.addEventListener("pointermove", (e) => {
        const r = host.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-y * max * 1.4).toFixed(2)}deg`);
        el.classList.add("is-tilting");
      });
      host.addEventListener("pointerleave", () => {
        el.classList.remove("is-tilting");
        el.style.setProperty("--ry", "0deg"); el.style.setProperty("--rx", "0deg");
      });
    });
  }
});
