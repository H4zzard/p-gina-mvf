(function () {
  "use strict";

  const DATE_LOCALE = "pt-BR";
  const DATE_TIME_ZONE = "America/Recife";
  const dateElement = document.querySelector("#availability-date");
  const yearElement = document.querySelector("#copyright-year");

  const dateFormatter = new Intl.DateTimeFormat(DATE_LOCALE, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: DATE_TIME_ZONE,
  });

  const yearFormatter = new Intl.DateTimeFormat(DATE_LOCALE, {
    year: "numeric",
    timeZone: DATE_TIME_ZONE,
  });

  function getDateParts(date) {
    return dateFormatter.formatToParts(date).reduce(function (parts, part) {
      if (part.type !== "literal") {
        parts[part.type] = part.value;
      }

      return parts;
    }, {});
  }

  function updateDynamicContent() {
    const now = new Date();
    const parts = getDateParts(now);

    if (dateElement) {
      dateElement.textContent = dateFormatter.format(now);
      dateElement.dateTime = parts.year + "-" + parts.month + "-" + parts.day;
    }

    if (yearElement) {
      yearElement.textContent = yearFormatter.format(now);
    }
  }

  updateDynamicContent();

  // Atualiza também quando a aba volta ao primeiro plano e durante a troca do dia.
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) {
      updateDynamicContent();
    }
  });

  window.setInterval(updateDynamicContent, 30 * 1000);
})();

/* Novas seções: FAQ (acordeão exclusivo) e animação de entrada. */
(function () {
  "use strict";

  // FAQ: <details> nativo funciona sem JS; aqui só garantimos uma pergunta aberta por vez
  // (fallback para navegadores sem suporte ao atributo "name" em <details>).
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) {
        return;
      }

      faqItems.forEach(function (other) {
        if (other !== item && other.open) {
          other.open = false;
        }
      });
    });
  });

  // Animação de entrada: o conteúdo só fica oculto se o JS e o IntersectionObserver estiverem ativos.
  const revealTargets = document.querySelectorAll("[data-reveal]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!revealTargets.length || reduceMotion || !("IntersectionObserver" in window)) {
    return;
  }

  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );

  revealTargets.forEach(function (target) {
    observer.observe(target);
  });
})();
