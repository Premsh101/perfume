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
        en.target.querySelectorAll(".radar").forEach((r) => r.classList.add("is-in"));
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
});
