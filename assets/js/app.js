/* =========================================================
   app.js — monta a página a partir do DATA e cuida das interações.
   Normalmente você não precisa mexer aqui: edite data.js.
   ========================================================= */

(function () {
  "use strict";

  const $  = (sel) => document.querySelector(sel);
  const el = (tag, cls) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    return n;
  };

  /* ---------------------------------------------------------
     PERFIL
     --------------------------------------------------------- */
  function renderProfile() {
    const p = DATA.profile;

    document.title = p.name + " — Links";

    $("#pName").textContent     = p.name;
    $("#pHandle").textContent   = p.handle;
    $("#pLocation").textContent = p.location;
    $("#pJoined").textContent   = p.joined;

    // Avatar: imagem com fallback pras iniciais.
    const box = $("#avatar");
    if (p.avatar) {
      const img = new Image();
      img.src = p.avatar;
      img.alt = p.name;
      img.decoding = "async";
      img.onerror = () => { box.innerHTML = ""; box.appendChild(initials(p)); };
      box.appendChild(img);
    } else {
      box.appendChild(initials(p));
    }

    // Bio
    const ul = $("#pBio");
    (p.bio || []).forEach((line) => {
      const li = el("li");
      if (line.emoji) {
        const e = el("span", "emoji");
        e.textContent = line.emoji;
        li.appendChild(e);
      }
      li.appendChild(document.createTextNode(line.text));
      ul.appendChild(li);
    });
  }

  function initials(p) {
    const s = el("span", "initials");
    s.textContent = p.initials || p.name.slice(0, 2).toUpperCase();
    return s;
  }

  /* ---------------------------------------------------------
     STATS
     --------------------------------------------------------- */
  function renderStats() {
    const wrap = $("#stats");
    const list = DATA.stats || [];

    if (!list.length) { wrap.remove(); return; }

    list.forEach((s) => {
      const a = el("a", "stat");
      a.href = s.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", s.label || s.icon);

      const badge = el("span", "stat__badge " + (s.theme || "t-github"));
      badge.innerHTML = icon(s.icon);

      const val = el("span", "stat__value");
      val.textContent = s.value;

      a.append(badge, val);
      wrap.appendChild(a);
    });
  }

  /* ---------------------------------------------------------
     LINKS (grid bento)
     --------------------------------------------------------- */
  function renderLinks() {
    const wrap = $("#links");

    (DATA.links || []).forEach((l, index) => {
      if (index === 1) {
        const divider = el("div", "link-divider");
        divider.innerHTML = "<span>Projetos</span>";
        wrap.appendChild(divider);
      }

      const a = el("a", "link " + (l.theme || "t-github"));
      a.href = l.href || "#";
      a.dataset.span = String(l.span || 6);

      const isCopy = l.action === "copy";
      if (!isCopy && l.href && !l.href.startsWith("#") && !l.href.startsWith("mailto:")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      const ico = el("span", "link__icon");
      ico.innerHTML = icon(l.icon);

      const title = el("span", "link__title");
      title.textContent = l.title;

      const sub = el("span", "link__sub");
      sub.textContent = l.sub || "";

      a.insertAdjacentHTML("beforeend", isCopy ? ICONS.copy : ICONS.external);
      a.append(ico, title, sub);

      if (l.badge) {
        const b = el("span", "link__badge");
        b.textContent = l.badge;
        a.appendChild(b);
      }

      if (isCopy) {
        a.addEventListener("click", (ev) => {
          ev.preventDefault();
          copyText(l.copy || l.sub, l.title);
        });
      }

      wrap.appendChild(a);
    });
  }

  function copyText(text, label) {
    const done = () => toast("✓ " + (label || "Copiado") + " copiado!");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallback(text, done));
    } else {
      fallback(text, done);
    }
  }

  // file:// e http:// não têm clipboard API — este caminho cobre isso.
  function fallback(text, done) {
    const ta = el("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0;pointer-events:none;";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { toast("Não consegui copiar :("); }
    ta.remove();
  }

  /* ---------------------------------------------------------
     GALERIA — pilha de cartas
     Portada da galeria do Template Pousada. A carta da frente fica
     no centro e as vizinhas abrem em leque, menores e mais baixas.
     Arrastar pro lado troca a da frente; tocar numa lateral traz ela
     pra frente; tocar na da frente abre a capa em tela cheia. Passa
     sozinha a cada 7s enquanto está na tela.
     O JS só decide qual carta é a da frente e escreve os transforms;
     quem anima é o transition do CSS.
     --------------------------------------------------------- */
  const GALLERY_DIR = "assets/img/galeria/";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function renderGallery() {
    const list = DATA.gallery || [];
    // abaixo de 3 cartas não existe leque
    if (list.length < 3) { $("#gallery").remove(); return false; }

    const wrap = $("#stackList");
    list.forEach((g) => {
      const item = el("div", "stack__item");
      item.dataset.name = g.name;

      const card = el("button", "stack__card");
      card.type = "button";

      const img = new Image(800, 800);
      img.src = GALLERY_DIR + g.img + "-800.jpg";
      img.srcset = GALLERY_DIR + g.img + "-480.jpg 480w, " + GALLERY_DIR + g.img + "-800.jpg 800w";
      img.sizes = "(max-width: 430px) 58vw, 250px";
      img.alt = g.alt || g.name;
      img.decoding = "async";
      img.loading = "lazy";

      card.appendChild(img);
      item.appendChild(card);

      /* setinha do canto: abre a página do projeto. Vem do href da própria
         carta ou, sem ele, do card de link com o mesmo título. Fica fora do
         <button> da carta porque link dentro de botão não é HTML válido. */
      const project = (DATA.links || []).find((l) => l.title === g.name);
      const href = g.href || (project && project.href);
      if (href && href !== "#") {
        const open = el("a", "stack__open");
        open.href = href;
        open.target = "_blank";
        open.rel = "noopener noreferrer";
        open.setAttribute("aria-label", "Abrir " + g.name);
        open.innerHTML = ICONS.external;
        item.appendChild(open);
      }

      wrap.appendChild(item);
    });
    return true;
  }

  /* Tabela do leque, a mesma do template. d é a distância até a carta
     da frente, dando a volta no baralho. x em % da largura da carta,
     y em % da altura. Sem giro: a profundidade vem da escala e do
     degrau, não da inclinação. De |d| = 3 em diante a carta some. */
  function cardPose(i, front, total) {
    let d = i - front;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;

    if (d === 0)  return { x: 0,   y: 0, scale: 1,  opacity: 1, z: 5 };
    if (d === 1)  return { x: 25,  y: 1, scale: .9, opacity: 1, z: 4 };
    if (d === -1) return { x: -25, y: 1, scale: .9, opacity: 1, z: 4 };
    if (d === 2)  return { x: 45,  y: 5, scale: .8, opacity: 1, z: 3 };
    if (d === -2) return { x: -45, y: 5, scale: .8, opacity: 1, z: 3 };

    const side = d > 0 ? 1 : -1;
    return { x: 55 * side, y: 5, scale: .6, opacity: 0, z: 2 };
  }

  /* Quanto o leque pode abrir sem passar da tela. A carta de fora
     (|d| = 2) é a mais larga das visíveis; se ela sairia da tela, este
     fator encolhe só o deslocamento — escala fica de pé, senão o
     baralho perde a forma. Teto 1: onde cabe, é exatamente a tabela. */
  function fanFactor(stack, cardWidth) {
    if (!cardWidth) return 1;
    const out = cardPose(2, 0, 5);
    const box = stack.getBoundingClientRect();
    const center = box.left + box.width / 2;
    const room = Math.min(center, window.innerWidth - center) - 8;   // 8px de respiro
    const slack = room / cardWidth - out.scale / 2;
    return Math.max(.15, Math.min(1, slack / (out.x / 100)));
  }

  function initStack() {
    const stack = $("#stack");
    const items = Array.from(stack.querySelectorAll(".stack__item"));
    const total = items.length;
    const dots = $("#stackDots");
    const announce = $("#stackAnnounce");
    let front = 0;

    /* medido na montagem e a cada resize: a carta acompanha a largura
       da tela (clamp no CSS), então mudou a tela, muda a conta */
    let fan = 1;
    const measureFan = () => {
      const next = fanFactor(stack, items[0].offsetWidth);
      if (Math.abs(next - fan) < .005) return false;
      fan = next;
      return true;
    };

    /* ---- desenho ---- */
    const draw = (drag = 0) => {
      items.forEach((item, i) => {
        const p = cardPose(i, front, total);
        item.style.transform =
          `translate(calc(${p.x * fan}% + ${drag}px), ${p.y}%) scale(${p.scale})`;
        item.style.opacity = String(p.opacity);
        item.style.zIndex = String(p.z);
        item.dataset.state = i === front ? "front" : "side";
        // carta invisível sai da leitura e da tabulação
        item.setAttribute("aria-hidden", p.opacity === 0 ? "true" : "false");
        item.querySelector(".stack__card").tabIndex = p.opacity === 0 ? -1 : 0;
        // a setinha só existe pra carta da frente, inclusive no Tab
        const open = item.querySelector(".stack__open");
        if (open) open.tabIndex = i === front ? 0 : -1;
      });

      Array.from(dots.children).forEach((b, i) =>
        b.setAttribute("aria-selected", String(i === front)));
      announce.textContent = `${front + 1} de ${total}: ${items[front].dataset.name}`;
    };

    const goTo = (i) => {
      front = ((i % total) + total) % total;
      draw();
    };

    /* ---- arraste ----
       A captura do ponteiro só entra depois do primeiro movimento de
       verdade. Capturar já no pointerdown quebrava todo clique dentro
       da pilha: o pointerup ia pra .stack e o clique caía nela, não na
       seta ou na carta onde o dedo desceu. */
    let dragging = false;
    let startX = 0;
    let moved = 0;
    // distância do último gesto, lida só pelo clique que vem logo depois
    let lastGesture = 0;
    let pointerId = null;

    const threshold = () => Math.max(40, stack.getBoundingClientRect().width * .1);

    stack.addEventListener("pointerdown", (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      dragging = true;
      startX = e.clientX;
      moved = 0;
      pointerId = e.pointerId;
      pause();
    });

    stack.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      moved = e.clientX - startX;

      // abaixo de 6px ainda pode ser um toque: não captura nem mexe no leque
      if (!stack.classList.contains("is-dragging")) {
        if (Math.abs(moved) < 6) return;
        stack.classList.add("is-dragging");
        try { stack.setPointerCapture(pointerId); } catch (err) { pointerId = null; }
      }

      // resistência: o leque acompanha o dedo pela metade, pro gesto ter peso
      draw(moved * .5);
    });

    const release = () => {
      if (!dragging) return;
      dragging = false;
      stack.classList.remove("is-dragging");
      if (pointerId !== null && stack.hasPointerCapture(pointerId)) {
        stack.releasePointerCapture(pointerId);
      }
      pointerId = null;
      lastGesture = Math.abs(moved);
      if (Math.abs(moved) > threshold()) goTo(front + (moved < 0 ? 1 : -1));
      else draw();
      moved = 0;
      resume();
    };

    stack.addEventListener("pointerup", release);
    stack.addEventListener("pointercancel", release);

    /* ---- cartas ---- */
    const photos = items.map((item) => {
      const img = item.querySelector("img");
      return { src: img.getAttribute("src"), alt: img.alt };
    });

    items.forEach((item, i) => {
      const card = item.querySelector(".stack__card");
      card.addEventListener("click", (e) => {
        // se o dedo andou, o gesto foi arraste e não clique
        if (lastGesture > 6) { lastGesture = 0; e.preventDefault(); return; }
        if (i !== front) {
          goTo(i);
        } else if (lightbox) {
          pause();
          lightbox.open(photos, i);
          return;
        }
        resume();
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); goTo(front + 1); resume(); }
        if (e.key === "ArrowLeft")  { e.preventDefault(); goTo(front - 1); resume(); }
      });
    });

    /* mesma regra da carta: se o dedo andou, foi arraste, e a página do
       projeto não abre — senão todo arraste que terminasse em cima da
       setinha abriria uma aba nova */
    stack.querySelectorAll(".stack__open").forEach((open) => {
      open.addEventListener("click", (e) => {
        if (lastGesture > 6) { lastGesture = 0; e.preventDefault(); }
      });
    });

    /* ---- setas ---- */
    stack.querySelector("[data-stack-prev]").addEventListener("click", () => { goTo(front - 1); resume(); });
    stack.querySelector("[data-stack-next]").addEventListener("click", () => { goTo(front + 1); resume(); });

    /* ---- pontos ---- */
    items.forEach((item, i) => {
      const b = el("button", "stack__dot");
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", `${item.dataset.name} (${i + 1} de ${total})`);
      b.addEventListener("click", () => { goTo(i); resume(); });
      dots.appendChild(b);
    });

    /* ---- passa sozinha ---- */
    let timer = null;
    let onScreen = false;

    function pause() { if (timer) { clearInterval(timer); timer = null; } }
    function resume() {
      pause();
      if (!onScreen || reduceMotion.matches || document.hidden) return;
      timer = setInterval(() => goTo(front + 1), 7000);
    }

    ["mouseenter", "focusin"].forEach((ev) => stack.addEventListener(ev, pause));
    ["mouseleave", "focusout"].forEach((ev) => stack.addEventListener(ev, resume));

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        onScreen = entries[0].isIntersecting;
        if (onScreen) resume(); else pause();
      }, { threshold: .25 }).observe(stack);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pause(); else resume();
    });
    reduceMotion.addEventListener("change", resume);
    window.addEventListener("resize", () => { if (measureFan()) draw(); }, { passive: true });

    measureFan();
    draw();
  }

  /* ---------------------------------------------------------
     CAPA EM TELA CHEIA
     Recebe a lista de fotos ({ src, alt }) e por qual começar.
     Setas do teclado e arraste pro lado trocam a capa; tocar no
     fundo escuro fecha.
     --------------------------------------------------------- */
  const lightbox = (() => {
    const dialog = $("#lightbox");
    if (!dialog || typeof dialog.showModal !== "function") return null;

    const img = $("#lightboxImg");
    const caption = $("#lightboxCaption");
    const count = $("#lightboxCount");
    const stage = $("#lightboxStage");
    const arrows = dialog.querySelectorAll("[data-lightbox-prev], [data-lightbox-next]");
    let photos = [];
    let current = 0;

    const show = (i) => {
      current = ((i % photos.length) + photos.length) % photos.length;
      const p = photos[current];
      if (img.getAttribute("src") !== p.src) {
        img.classList.add("is-loading");
        img.src = p.src;
      }
      img.alt = p.alt || "";
      caption.textContent = p.alt || "";
      count.textContent = photos.length > 1 ? `${current + 1} de ${photos.length}` : "";
      arrows.forEach((a) => { a.hidden = photos.length < 2; });
    };

    img.addEventListener("load",  () => img.classList.remove("is-loading"));
    img.addEventListener("error", () => img.classList.remove("is-loading"));

    /* a página volta a rolar no mesmo instante em que a janela fecha; o
       "close" do navegador chega depois, numa tarefa própria */
    const unlock = () => document.documentElement.classList.remove("lightbox-open");
    const close = () => { unlock(); dialog.close(); };

    dialog.querySelector("[data-lightbox-close]").addEventListener("click", close);
    dialog.querySelector("[data-lightbox-prev]").addEventListener("click", () => show(current - 1));
    dialog.querySelector("[data-lightbox-next]").addEventListener("click", () => show(current + 1));

    dialog.addEventListener("keydown", (e) => {
      if (photos.length < 2) return;
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
      if (e.key === "ArrowLeft")  { e.preventDefault(); show(current - 1); }
    });

    /* arraste horizontal troca a capa. O clique que o navegador dispara
       logo depois é ignorado, senão soltar o dedo no fundo fecharia. */
    let startX = null;
    let swiped = false;
    stage.addEventListener("pointerdown", (e) => { startX = e.clientX; swiped = false; });
    stage.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      swiped = Math.abs(dx) > 10;
      if (Math.abs(dx) > 50 && photos.length > 1) show(current + (dx < 0 ? 1 : -1));
    });

    dialog.addEventListener("click", (e) => {
      if (swiped) { swiped = false; return; }
      if (e.target === dialog || e.target === stage) close();
    });

    // Esc: o "cancel" chega na hora, o "close" logo depois
    dialog.addEventListener("cancel", unlock);
    dialog.addEventListener("close", unlock);

    return {
      open(list, start = 0) {
        if (!list.length) return;
        photos = list;
        show(start);
        document.documentElement.classList.add("lightbox-open");
        dialog.showModal();
      }
    };
  })();

  /* ---------------------------------------------------------
     TEMA
     --------------------------------------------------------- */
  function initTheme() {
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="theme-color"]');
    const toggle = $("#themeToggle");

    const apply = (t) => {
      root.setAttribute("data-theme", t);
      localStorage.setItem("theme", t);
      if (meta) meta.setAttribute("content", t === "light" ? "#EEF1F6" : "#0B1220");
      if (toggle) toggle.checked = t === "light";
    };

    toggle.addEventListener("change", () => {
      apply(toggle.checked ? "light" : "dark");
    });

    apply(root.getAttribute("data-theme") || "dark");
  }

  /* ---------------------------------------------------------
     ENTRADA (fade-in ao rolar) + TOAST
     --------------------------------------------------------- */
  function initReveal() {
    const items = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      items.forEach((n) => n.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    items.forEach((n, i) => {
      n.style.transitionDelay = (i * 70) + "ms";
      io.observe(n);
    });
  }

  /* ---------------------------------------------------------
     SETA DE SCROLL
     Aparece só quando há conteúdo abaixo da dobra, e some no
     primeiro scroll. A altura é reavaliada no load e no resize
     porque o avatar entra depois e muda o tamanho da página.
     --------------------------------------------------------- */
  function initScrollHint() {
    const hint = $("#scrollHint");
    let dismissed = false;

    const hasMore = () =>
      document.documentElement.scrollHeight - window.innerHeight > 60;

    const update = () => {
      if (dismissed) return;
      hint.classList.toggle("is-gone", !hasMore());
    };

    hint.addEventListener("click", () => {
      window.scrollBy({ top: Math.round(window.innerHeight * 0.75), behavior: "smooth" });
    });

    window.addEventListener("scroll", () => {
      if (dismissed || window.scrollY <= 40) return;
      dismissed = true;
      hint.classList.add("is-gone");
    }, { passive: true });

    window.addEventListener("resize", update);
    window.addEventListener("load", update);
    update();
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
  }

  /* ---------------------------------------------------------
     BOOT
     --------------------------------------------------------- */
  renderProfile();
  renderStats();
  renderLinks();
  if (renderGallery()) initStack();
  initTheme();
  initReveal();
  initScrollHint();
  $("#footerText").textContent = DATA.footer || "";
})();
