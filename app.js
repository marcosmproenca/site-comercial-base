(function () {
  "use strict";

  var config = window.SITE_CONFIG;
  if (!config || typeof config !== "object") {
    return;
  }

  function createEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (typeof text === "string") {
      node.textContent = text;
    }
    return node;
  }

  function bindText(key, value) {
    if (typeof value !== "string") {
      return;
    }
    var nodes = document.querySelectorAll('[data-bind="' + key + '"]');
    nodes.forEach(function (node) {
      node.textContent = value;
    });
  }

  function buildWhatsAppUrl(number, message) {
    var digits = String(number || "").replace(/\D/g, "");
    if (!digits) {
      return "";
    }
    var url = "https://wa.me/" + digits;
    if (message) {
      url += "?text=" + encodeURIComponent(message);
    }
    return url;
  }

  function applyLink(id, href) {
    var link = document.getElementById(id);
    if (!link) {
      return;
    }
    if (href) {
      link.href = href;
      if (href.indexOf("https://") === 0) {
        link.target = "_blank";
      }
    } else {
      link.hidden = true;
    }
  }

  function setStatus(statusEl, state, message) {
    statusEl.dataset.state = state;
    statusEl.textContent = message;
    statusEl.hidden = false;
  }

  var SERVICE_ICON_PATHS = [
    ["M13.2 2.5L5.5 13h5.4l-1.1 8.5L18.5 11h-5.4l.1-8.5Z"],
    [
      "M9.2 18h5.6",
      "M10 21h4",
      "M12 3a6 6 0 0 0-3.8 10.7c.7.6 1.2 1.4 1.3 2.3h5c.1-.9.6-1.7 1.3-2.3A6 6 0 0 0 12 3Z"
    ],
    [
      "M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.8 1.8 0 1 0 2.6 2.6l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.6-2.6 2.3-2.3Z"
    ],
    [
      "M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Z",
      "M8 6H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-2",
      "m9 13.8 2 2 4-4.2"
    ]
  ];

  function createServiceIcon(index) {
    var svgNS = "http://www.w3.org/2000/svg";
    var wrap = createEl("div", "service-icon");
    wrap.setAttribute("aria-hidden", "true");

    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "22");
    svg.setAttribute("height", "22");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    var paths = SERVICE_ICON_PATHS[index % SERVICE_ICON_PATHS.length];
    paths.forEach(function (d) {
      var path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    wrap.appendChild(svg);
    return wrap;
  }

  function renderServices(services) {
    var container = document.getElementById("services-grid");
    if (!container || !Array.isArray(services)) {
      return;
    }
    container.textContent = "";
    services.forEach(function (item, index) {
      var card = createEl("article", "service-card");
      var body = createEl("div");
      body.appendChild(createServiceIcon(index));
      body.appendChild(createEl("h3", "", item.title || ""));
      body.appendChild(createEl("p", "service-card-desc", item.description || ""));
      card.appendChild(body);
      if (item.meta) {
        card.appendChild(createEl("p", "service-meta", item.meta));
      }
      container.appendChild(card);
    });
  }

  function renderAbout(about) {
    if (!about || typeof about !== "object") {
      return;
    }
    bindText("aboutTitle", about.title || "Sobre o atendimento");
    var container = document.getElementById("about-paragraphs");
    if (!container || !Array.isArray(about.paragraphs)) {
      return;
    }
    container.textContent = "";
    about.paragraphs.forEach(function (text) {
      container.appendChild(createEl("p", "", text));
    });
  }

  function renderFaq(items) {
    var container = document.getElementById("faq-list");
    if (!container || !Array.isArray(items)) {
      return;
    }
    container.textContent = "";
    items.forEach(function (item) {
      var details = createEl("details", "faq-item");
      var summary = createEl("summary");
      summary.appendChild(createEl("span", "faq-question", item.question || ""));
      var icon = createEl("span", "faq-icon");
      icon.setAttribute("aria-hidden", "true");
      summary.appendChild(icon);
      var answer = createEl("p", "faq-answer", item.answer || "");
      details.appendChild(summary);
      details.appendChild(answer);
      container.appendChild(details);
    });
  }

  function hydratePage() {
    if (config.businessName) {
      document.title = config.tagline
        ? config.businessName + " — " + config.tagline.replace(/\.$/, "")
        : config.businessName;
    }

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && config.description) {
      metaDesc.setAttribute("content", config.description);
    }

    bindText("businessName", config.businessName);
    bindText("tagline", config.tagline);
    bindText("description", config.description);
    bindText("city", config.city);
    bindText("serviceArea", config.serviceArea);
    bindText("hours", config.hours);
    bindText("whatsappDisplay", config.whatsappDisplay);

    var waUrl = buildWhatsAppUrl(config.whatsappNumber, config.whatsappMessage);
    applyLink("header-whatsapp", waUrl);
    applyLink("hero-whatsapp", waUrl);
    applyLink("contact-whatsapp", waUrl);

    var mailHref = config.email ? "mailto:" + config.email : "";
    ["about-email", "contact-email"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) {
        return;
      }
      if (mailHref) {
        el.href = mailHref;
        el.textContent = config.email;
      } else {
        el.textContent = "";
      }
    });

    renderServices(config.services);
    renderAbout(config.about);
    renderFaq(config.faq);

    var footerNote = document.getElementById("footer-note");
    if (footerNote) {
      if (config.footerNote) {
        footerNote.textContent = config.footerNote;
      } else {
        footerNote.hidden = true;
      }
    }

    var footerYear = document.getElementById("footer-year");
    if (footerYear) {
      footerYear.textContent = "© " + new Date().getFullYear() + " " + (config.businessName || "");
    }
  }

  function isValidContact(value) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailPattern.test(value)) {
      return true;
    }
    var digits = value.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    var submitButton = document.getElementById("submit-button");
    var statusEl = document.getElementById("form-status");
    var noteEl = document.getElementById("form-note");

    if (!form || !submitButton || !statusEl) {
      return;
    }

    var webhookUrl = typeof config.webhookUrl === "string" ? config.webhookUrl.trim() : "";
    var timeoutMs =
      typeof config.requestTimeoutMs === "number" && config.requestTimeoutMs > 0
        ? config.requestTimeoutMs
        : 10000;

    if (noteEl) {
      noteEl.textContent = webhookUrl
        ? "Os dados enviados serão usados apenas para responder à sua solicitação."
        : "Modo demonstração ativo: webhookUrl está vazio em config.js, então nenhum dado é enviado.";
    }

    var nameInput = form.elements.name;
    var contactInput = form.elements.contact;
    var messageInput = form.elements.message;
    var honeypotInput = form.elements.website;

    [nameInput, contactInput, messageInput].forEach(function (field) {
      if (!field) {
        return;
      }
      field.addEventListener("input", function () {
        field.removeAttribute("aria-invalid");
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // Ignora silenciosamente submissões que preencheram o campo oculto.
      if (honeypotInput && honeypotInput.value.trim() !== "") {
        form.reset();
        setStatus(statusEl, "success", "Mensagem registrada.");
        return;
      }

      var name = nameInput ? nameInput.value.trim() : "";
      var contact = contactInput ? contactInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";

      if (name.length < 2) {
        nameInput.setAttribute("aria-invalid", "true");
        nameInput.focus();
        setStatus(statusEl, "error", "Informe seu nome para continuar.");
        return;
      }

      if (!isValidContact(contact)) {
        contactInput.setAttribute("aria-invalid", "true");
        contactInput.focus();
        setStatus(statusEl, "error", "Informe um telefone válido (com DDD) ou um e-mail.");
        return;
      }

      if (message.length < 10) {
        messageInput.setAttribute("aria-invalid", "true");
        messageInput.focus();
        setStatus(
          statusEl,
          "error",
          "Descreva sua solicitação com pelo menos 10 caracteres."
        );
        return;
      }

      var payload = {
        name: name,
        contact: contact,
        message: message,
        business: config.businessName || "",
        sourceUrl: window.location.href,
        submittedAt: new Date().toISOString()
      };

      if (!webhookUrl) {
        form.reset();
        setStatus(
          statusEl,
          "info",
          "Modo demonstração: o formulário foi validado, mas nenhum dado foi enviado porque webhookUrl está vazio em config.js."
        );
        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = "Enviando...";
      setStatus(statusEl, "info", "Enviando sua mensagem...");

      var controller = new AbortController();
      var timer = window.setTimeout(function () {
        controller.abort();
      }, timeoutMs);

      fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error("HTTP " + response.status);
          }
          form.reset();
          setStatus(
            statusEl,
            "success",
            "Mensagem enviada. Retornaremos pelo contato informado assim que possível."
          );
        })
        .catch(function (error) {
          if (error && error.name === "AbortError") {
            setStatus(
              statusEl,
              "error",
              "O envio demorou mais que o esperado. Tente novamente ou chame no WhatsApp."
            );
            return;
          }
          setStatus(
            statusEl,
            "error",
            "Não foi possível enviar a mensagem agora. Verifique sua conexão ou use o WhatsApp ou e-mail."
          );
        })
        .finally(function () {
          window.clearTimeout(timer);
          submitButton.disabled = false;
          submitButton.textContent = "Enviar mensagem";
        });
    });
  }

  hydratePage();
  initForm();
})();
