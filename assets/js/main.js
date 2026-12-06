/* Kings League Patch — landing page interactions */
(() => {
  "use strict";

  const WHATSAPP = "5512992112124";

  /* ---------- header stuck ---------- */
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  navToggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  });
  nav?.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- reveal on scroll ---------- */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    items.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
      io.observe(el);
    });
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- plano escolhido -> etapa de opcoes ---------- */
  const REMOTE = { name: "Instalação Remota", price: 26.9 };

  /* Valor do plano em reais, lido do proprio botao: "Pro — R$ 59,90/6 meses" -> 59.90 */
  const planValue = (label) => {
    const m = label.match(/R\$\s*([\d.]+),(\d{2})/);
    if (!m) return null;
    return Number(m[1].replace(/\./g, "") + "." + m[2]);
  };

  const brl = (n) =>
    n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const opts = document.getElementById("opts");
  const optsPlan = document.getElementById("optsPlan");
  const optRemote = document.getElementById("optRemote");
  const optRemoteRow = document.getElementById("optRemoteRow");
  const optRemotePrice = document.getElementById("optRemotePrice");
  const optsTotal = document.getElementById("optsTotal");
  const optsGo = document.getElementById("optsGo");
  const optsClose = document.getElementById("optsClose");

  let current = null;   // { plan, value, remoteIncluded }

  const updateTotal = () => {
    if (!current) return;
    const base = current.value ?? 0;
    // no King a instalacao ja vem inclusa: nao soma de novo
    const add = !current.remoteIncluded && optRemote.checked ? REMOTE.price : 0;
    optsTotal.textContent = current.value == null
      ? "—"                                     // plano sem valor identificavel
      : `R$ ${brl(base + add)}`;
  };

  const openOpts = (plan, remoteIncluded) => {
    current = { plan, value: planValue(plan), remoteIncluded };

    optsPlan.textContent = plan;
    optRemoteRow.classList.toggle("is-free", remoteIncluded);
    optRemote.disabled = !!remoteIncluded;
    optRemote.checked = !!remoteIncluded;
    optRemotePrice.textContent = remoteIncluded ? "incluso no King" : `+ R$ ${brl(REMOTE.price)}`;
    updateTotal();

    opts.hidden = false;
    document.body.classList.add("opts-open");
    requestAnimationFrame(() => opts.classList.add("is-in"));
    optsGo.focus({ preventScroll: true });
  };

  const closeOpts = () => {
    opts.classList.remove("is-in");
    document.body.classList.remove("opts-open");
    setTimeout(() => {
      opts.hidden = true;
      current = null;
    }, 220);
  };

  document.querySelectorAll("[data-plan]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      openOpts(a.dataset.plan, a.dataset.remoteIncluded === "true");
    });
  });

  optRemote?.addEventListener("change", updateTotal);
  optsClose?.addEventListener("click", closeOpts);
  opts?.addEventListener("click", (e) => { if (e.target === opts) closeOpts(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !opts.hidden) closeOpts();
  });

  /* ---------- continuar no WhatsApp com o pedido montado ---------- */
  optsGo?.addEventListener("click", () => {
    if (!current) return;
    const linhas = [`Plano: ${current.plan}`];

    if (current.remoteIncluded) {
      linhas.push(`Instalação Remota: inclusa`);
    } else if (optRemote.checked) {
      linhas.push(`Instalação Remota: sim (+ R$ ${brl(REMOTE.price)})`);
    } else {
      linhas.push(`Instalação Remota: não`);
    }

    if (current.value != null) {
      const add = !current.remoteIncluded && optRemote.checked ? REMOTE.price : 0;
      linhas.push(`Total: R$ ${brl(current.value + add)}`);
    }

    const msg =
      `Oi! Quero assinar o Kings League Patch.\n\n` +
      linhas.join("\n") +
      `\n\nVi o site e quero saber como faço o pagamento e recebo os arquivos.`;

    window.open(
      `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener"
    );
    closeOpts();
  });

  /* ---------- ano no rodapé (mantém 2025 no texto atual) ---------- */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
})();
