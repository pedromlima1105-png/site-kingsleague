/* ==========================================================================
   Bot de atendimento automático
   Responde as dúvidas mais comuns na hora e encaminha ao WhatsApp.
   Sem dependências externas, sem API — 100% estático.
   ========================================================================== */
(() => {
  "use strict";

  const WA = "5512992112124";

  /* ---------- base de conhecimento ---------- */
  const KB = [
    {
      keys: ["arquivo", "recebo", "download", "baixar", "entrega", "chega", "link"],
      answer:
        "Assim que o pagamento é confirmado, você recebe um <b>link para baixar o patch</b> e o passo a passo de instalação pelo WhatsApp. Se preferir, a gente instala com você.",
    },
    {
      keys: ["atualiz", "frequ", "semanal", "mensal", "versao", "versão", "novidade"],
      answer:
        "Com a competição rolando, o patch é atualizado <b>toda semana</b> — transferências, elencos, uniformes e novidades. Fora de temporada, as atualizações são mensais.",
    },
    {
      keys: ["ps4", "ps5", "playstation", "console", "console", "xbox"],
      answer:
        "Hoje o patch é <b>exclusivo para PC (Windows)</b>. Nos consoles (PS4 e PS5), o próprio sistema bloqueia a substituição desses arquivos, então não funciona como no PC.",
    },
    {
      keys: ["pc", "computador", "windows", "requisito", "roda", "funciona"],
      answer:
        "Funciona em <b>PC com Windows</b>. Você <b>não precisa ter o eFootball instalado</b> — a versão de PC já vem com o jogo incluído.",
    },
    {
      keys: ["preciso ter", "tenho o jogo", "comprar o jogo", "efootball", "pes"],
      answer:
        "Não precisa comprar nem instalar o eFootball. O patch de PC <b>já vem com o jogo incluído</b> — você só precisa de um Windows.",
    },
    {
      keys: ["preco", "preço", "valor", "quanto", "custa", "plano", "planos", "mensalidade"],
      answer:
        "<span class='bot-line'><b>Starter</b> — R$ 34,90/mês</span>" +
        "<span class='bot-line'><b>Pro</b> — R$ 59,90 a cada 6 meses <i>(mais popular)</i></span>" +
        "<span class='bot-line'><b>King</b> — R$ 84,90 vitalício</span>" +
        "<span class='bot-line'>Sem taxa oculta. Quer que eu te mande pro WhatsApp pra fechar?</span>",
    },
    {
      keys: ["starter", "basico", "básico", "barato"],
      answer:
        "O <b>Starter</b> custa R$ 34,90/mês e inclui a atualização da competição atual, acesso à comunidade base e suporte no WhatsApp.",
    },
    {
      keys: ["pro", "intermediario", "intermediário"],
      answer:
        "O <b>Pro</b> custa R$ 59,90 a cada 6 meses: todas as ligas, atualizações ilimitadas por 6 meses, suporte prioritário, conteúdos antecipados e canal exclusivo no Discord.",
    },
    {
      keys: ["king", "vitalicio", "vitalício", "vital"],
      answer:
        "O <b>King</b> custa R$ 84,90 uma vez, vitalício: instalação remota, acesso aos betas antes de todos, cargo especial no Discord, prioridade máxima e participação nas enquetes de conteúdo.",
    },
    {
      keys: ["trocar", "upgrade", "mudar de plano", "migrar", "desconto"],
      answer:
        "Pode fazer upgrade a qualquer momento, só chamando no WhatsApp. O valor já pago é <b>descontado proporcionalmente</b>. Sem contrato longo e sem multa.",
    },
    {
      keys: ["paga", "pagamento", "pagar", "pix", "cartao", "cartão", "boleto", "parcel"],
      answer:
        "O pagamento é combinado direto no WhatsApp e o pedido já vai montado pra lá. É só confirmar com a gente — a maioria paga por Pix.",
    },
    {
      keys: ["instal", "instalar", "como coloco", "tutorial", "passo"],
      answer:
        "A instalação é guiada: você recebe os arquivos e um passo a passo. No plano <b>King</b> a gente faz a <b>instalação remota</b> com você. Tem tutorial em vídeo no canal do YouTube também.",
    },
    {
      keys: ["uniforme", "camisa", "escudo", "face", "elenco", "time", "times"],
      answer:
        "O patch traz elencos, uniformes oficiais, escudos e faces realistas de <b>40+ times</b> da Kings League, com atualização de elenco a cada mudança na liga.",
    },
    {
      keys: ["liga", "ligas", "campeonato", "competi", "kings cup", "world cup"],
      answer:
        "São 5 competições cobertas: <b>Kings League Brazil</b>, <b>Kings Cup Brazil</b>, <b>Kings World Cup Clubs</b>, <b>Kings World Cup Nation</b> e os <b>Times de Fora</b>.",
    },
    {
      keys: ["youtube", "canal", "video", "vídeo", "trailer", "conteudo", "conteúdo"],
      answer:
        "O canal oficial é o <b>Patch Da Kings Oficial</b> — trailers, tutoriais e novidades de cada atualização. " +
        "<a href='https://www.youtube.com/@PatchKingsLeagueOficial' target='_blank' rel='noopener'>Abrir o canal no YouTube</a>",
    },
    {
      keys: ["discord", "comunidade", "grupo", "vip"],
      answer:
        "Tem Discord! Os planos <b>Pro</b> e <b>King</b> dão acesso a um canal exclusivo, com novidades antes de todo mundo e suporte prioritário.<br><a href='https://discord.gg/gYqTbXE49D' target='_blank' rel='noopener'>Entrar no servidor</a>",
    },
    {
      keys: ["suporte", "ajuda", "problema", "erro", "nao funciona", "não funciona", "bug"],
      answer:
        "Se algo der errado, o suporte é pelo WhatsApp — os planos Pro e King têm atendimento prioritário. Quer que eu abra a conversa?",
    },
    {
      keys: ["prazo", "demora", "quando", "tempo", "imediato"],
      answer:
        "O acesso é <b>imediato</b> após a confirmação do pagamento. Os arquivos e o tutorial chegam no seu WhatsApp na hora.",
    },
    {
      keys: ["reembolso", "devolucao", "devolução", "cancelar", "cancelamento"],
      answer:
        "Casos de reembolso e cancelamento a gente resolve direto no WhatsApp, olhando seu caso. Chama lá que eu já te passo com alguém do time.",
    },
  ];

  /* saudações e conversa fiada */
  const GREET = [
    "oi", "ola", "opa", "eai", "e ai", "bom dia", "boa tarde", "boa noite",
    "tudo bem", "tudo bom", "hey", "hello", "oi tudo bem", "boa",
  ];
  const THANKS = ["obrigado", "obrigada", "valeu", "vlw", "agradeco", "thanks", "brigado"];

  /* ---------- normaliza ---------- */
  const norm = (t) =>
    t
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  function smallTalk(text) {
    const q = norm(text);
    const w = q.split(" ").filter(Boolean);
    if (THANKS.some((t) => w.includes(norm(t)))) {
      return "Por nada! 👊 Se precisar de mais alguma coisa, é só chamar — ou fala direto com o time no WhatsApp.";
    }
    const words = q.split(" ").filter(Boolean);
    // só considera saudação se aparecer como palavra inteira (evita "violão" casar com "ola")
    const greeted = GREET.some((g) => {
      const gg = norm(g);
      if (gg.includes(" ")) return q === gg || q.startsWith(gg + " ");
      return words.includes(gg);
    });
    if (greeted && words.length <= 5) {
      return (
        "Oi! Tudo certo por aqui 👋 Sou o assistente do <b>Kings League Patch</b>.<br>" +
        "Me pergunta sobre <b>planos</b>, <b>instalação</b>, <b>compatibilidade</b> ou o que vem no patch."
      );
    }
    return null;
  }

  function findAnswer(text) {
    const q = norm(text);
    if (!q) return null;
    let best = null;
    let bestScore = 0;
    KB.forEach((item) => {
      let score = 0;
      item.keys.forEach((k) => {
        const kk = norm(k);
        if (q.includes(kk)) score += kk.length > 5 ? 3 : 2;
        else if (kk.length > 4 && q.includes(kk.slice(0, 4))) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    });
    return bestScore >= 2 ? best.answer : null;
  }

  /* ---------- elementos ---------- */
  const launcher = document.getElementById("botLauncher");
  const panel = document.getElementById("botPanel");
  const body = document.getElementById("botBody");
  const form = document.getElementById("botForm");
  const input = document.getElementById("botInput");
  const chips = document.getElementById("botChips");
  const closeBtn = document.getElementById("botClose");

  if (!launcher || !panel || !body) return;

  const waLink = (msg) =>
    `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

  const fallback =
    "Boa pergunta — essa eu não sei responder sozinho. " +
    `<a href="${waLink("Oi! Tenho uma dúvida sobre o Kings League Patch.")}" target="_blank" rel="noopener">Falar com o time no WhatsApp →</a>`;

  let opened = false;

  /* ---------- helpers ---------- */
  function scrollDown() {
    requestAnimationFrame(() => {
      body.scrollTop = body.scrollHeight;
    });
  }

  function addMsg(text, who) {
    const el = document.createElement("div");
    el.className = `bot-msg ${who}`;
    el.innerHTML = text;
    body.appendChild(el);
    scrollDown();
    return el;
  }

  function typing() {
    const el = document.createElement("div");
    el.className = "bot-msg in bot-typing";
    el.innerHTML = "<i></i><i></i><i></i>";
    body.appendChild(el);
    scrollDown();
    return el;
  }

  function reply(text, delay = 480) {
    const t = typing();
    setTimeout(() => {
      t.remove();
      addMsg(text, "in");
    }, delay);
  }

  /* ---------- conversa ---------- */
  function ask(text) {
    addMsg(text.replace(/</g, "&lt;"), "out");
    const answer = findAnswer(text) || smallTalk(text);
    reply(answer || fallback, answer ? 520 : 700);
  }

  function greet() {
    reply(
      "Fala! 👋 Sou o assistente do <b>Kings League Patch</b>.<br>" +
        "Posso te explicar planos, instalação, compatibilidade e o que vem no patch.",
      420
    );
    setTimeout(() => {
      reply(
        "Escolhe uma das perguntas abaixo ou escreve a sua 👇",
        900
      );
    }, 700);
  }

  /* ---------- abrir/fechar ---------- */
  function open() {
    panel.classList.add("is-open");
    launcher.classList.add("is-open");
    launcher.setAttribute("aria-expanded", "true");
    if (!opened) {
      opened = true;
      greet();
    }
    setTimeout(() => input && input.focus({ preventScroll: true }), 320);
  }

  function close() {
    panel.classList.remove("is-open");
    launcher.classList.remove("is-open");
    launcher.setAttribute("aria-expanded", "false");
  }

  launcher.addEventListener("click", () => {
    panel.classList.contains("is-open") ? close() : open();
  });
  closeBtn && closeBtn.addEventListener("click", close);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) close();
  });

  /* ---------- chips ---------- */
  if (chips) {
    chips.addEventListener("click", (e) => {
      const b = e.target.closest(".bot-chip");
      if (!b) return;
      ask(b.dataset.q || b.textContent);
    });
  }

  /* ---------- envio ---------- */
  form &&
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = (input.value || "").trim();
      if (!v) return;
      input.value = "";
      ask(v);
    });

  /* ---------- atalho: abrir já com uma pergunta ---------- */
  document.querySelectorAll("[data-bot-ask]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      open();
      setTimeout(() => ask(el.dataset.botAsk), 260);
    });
  });

  /* ---------- convite discreto depois de um tempo ---------- */
  let invited = false;
  const invite = () => {
    if (invited || opened) return;
    invited = true;
    launcher.classList.add("is-pulse");
    setTimeout(() => launcher.classList.remove("is-pulse"), 2600);
  };
  const onScroll = () => {
    if (window.scrollY > 900) invite();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  setTimeout(invite, 12000);
})();
