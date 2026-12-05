// Configure o número oficial com DDI e DDD, somente números.
const WHATSAPP = "5521983570465";
const services = [
  {
    icon: "shield",
    title: "Recebeu uma mensagem suspeita?",
    description:
      "Ajudamos a identificar sinais de golpes em mensagens, links, boletos e perfis falsos. Nenhuma análise garante segurança absoluta.",
    message: "Quero ajuda com uma mensagem suspeita.",
  },
  {
    icon: "phone",
    title: "Seu celular está travando?",
    description:
      "Orientamos na limpeza de arquivos, organização de fotos, ajustes de volume, letras maiores e atualização de aplicativos.",
    message: "Meu celular está travando.",
  },
  {
    icon: "gov",
    title: "Dificuldade com o Gov.br?",
    description:
      "Aprenda a navegar pelos serviços públicos digitais, acessar sua conta e encontrar documentos sem compartilhar senhas.",
    message: "Preciso de ajuda com o Gov.br.",
  },
  {
    icon: "heart",
    title: "Precisa marcar um exame?",
    description:
      "Ajudamos a usar portais de saúde, agendar consultas e localizar receitas digitais. Dúvidas sobre medicamentos devem ser confirmadas com o médico ou farmacêutico.",
    message: "Preciso de ajuda com um serviço de saúde.",
  },
  {
    icon: "book",
    title: "Quer aprender sem pressa?",
    description:
      "Aulas individuais sobre WhatsApp, chamadas de vídeo, Instagram e outros aplicativos que fazem parte da sua rotina.",
    message: "Quero aprender a usar meu celular.",
  },
  {
    icon: "home",
    title: "Precisa resolver algo online?",
    description:
      "Aprenda a pedir transporte, acessar segunda via de contas e instalar aplicativos úteis com orientação passo a passo.",
    message: "Preciso resolver uma tarefa online.",
  },
];
const icons = {
  shield:
    '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  phone:
    '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  gov: '<path d="m3 9 9-6 9 6M4 10h16M6 10v9m6-9v9m6-9v9M3 21h18"/>',
  heart:
    '<path d="M20 5a5 5 0 0 0-8 1 5 5 0 0 0-8 6l8 9 8-9a5 5 0 0 0 0-7Z"/><path d="M7 12h3l2-3 2 5 2-2h2"/>',
  book: '<path d="M3 5h5a4 4 0 0 1 4 4v12a5 5 0 0 0-4-2H3ZM21 5h-5a4 4 0 0 0-4 4v12a5 5 0 0 1 4-2h5Z"/>',
  home: '<path d="m3 10 9-7 9 7v11H3Z"/><path d="M9 21v-7h6v7"/>',
};
const faqs = [
  {
    question: "Preciso instalar algum aplicativo?",
    answer:
      "Não. O atendimento começa pelo WhatsApp. Se necessário, explicamos como compartilhar a tela com segurança, interrompendo o compartilhamento antes de inserir dados privados.",
  },
  {
    question: "Funciona no Android e no iPhone?",
    answer: "Sim. Também orientamos no uso de tablets e computadores.",
  },
  {
    question: "Posso contratar para meus pais em outra cidade?",
    answer: "Sim. O atendimento é online, em todo o Brasil.",
  },
  {
    question: "Posso cancelar o plano mensal?",
    answer:
      "Sim. Não há fidelidade nem multa. Avise pelo WhatsApp antes da próxima cobrança.",
  },
  {
    question: "Vocês podem acessar minha conta bancária?",
    answer:
      "Não. Orientamos por voz ou vídeo, mas você mantém o controle de suas contas e senhas.",
  },
  {
    question: "O atendimento é feito por inteligência artificial?",
    answer:
      "A proposta do Neto Digital é oferecer atendimento humano, paciente e personalizado.",
  },
];

function renderServices() {
  const serviceCards = services.map(
    ({ icon, title, description, message }) => `
      <article class="service reveal">
        <span class="symbol">
          <svg viewBox="0 0 24 24" aria-hidden="true">${icons[icon]}</svg>
        </span>
        <h3>${title}</h3>
        <p>${description}</p>
        <a href="#contato" data-contact="Olá! ${message}">Quero ajuda →</a>
      </article>
    `,
  );

  document.querySelector("#services").innerHTML = serviceCards.join("");
}

function renderFaqs() {
  const faqItems = faqs.map(
    ({ question, answer }) => `
      <details class="reveal">
        <summary>${question}</summary>
        <p>${answer}</p>
      </details>
    `,
  );

  document.querySelector("#faq").innerHTML = faqItems.join("");
}

function setupMobileNavigation() {
  const menu = document.querySelector(".menu");
  const links = document.querySelector(".links");

  function closeMenu() {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }

  menu.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(isOpen));
  });
  links.addEventListener("click", closeMenu);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function setupTextSizeControl() {
  const levels = [100, 125, 150, 175, 200];
  const decreaseButton = document.querySelector("#font-decrease");
  const increaseButton = document.querySelector("#font-increase");
  const sizeValue = document.querySelector("#font-size-value");
  let currentLevel = 100;

  function setFontSize(level, save = false) {
    currentLevel = levels.includes(level) ? level : 100;
    document.documentElement.classList.remove(
      ...levels.map((item) => `text-scale-${item}`),
    );
    document.documentElement.classList.add(`text-scale-${currentLevel}`);
    sizeValue.textContent = `${currentLevel}%`;
    decreaseButton.disabled = currentLevel === levels[0];
    increaseButton.disabled = currentLevel === levels[levels.length - 1];

    if (save) {
      try {
        localStorage.setItem("neto-font-scale", String(currentLevel));
      } catch {}
    }
  }

  try {
    const savedLevel = Number(localStorage.getItem("neto-font-scale"));
    const legacyLevel = localStorage.getItem("neto-font") === "large" ? 125 : 100;
    setFontSize(levels.includes(savedLevel) ? savedLevel : legacyLevel);
  } catch {
    setFontSize(100);
  }

  decreaseButton.addEventListener("click", () => {
    const index = levels.indexOf(currentLevel);
    setFontSize(levels[Math.max(0, index - 1)], true);
  });
  increaseButton.addEventListener("click", () => {
    const index = levels.indexOf(currentLevel);
    setFontSize(levels[Math.min(levels.length - 1, index + 1)], true);
  });
}

function setupContactLinks() {
  const contactLinks = document.querySelectorAll("[data-contact]");

  if (!/^\d{12,15}$/.test(WHATSAPP)) {
    contactLinks.forEach((link) => {
      link.addEventListener("click", () => {
        document.querySelector("#contact-status").textContent =
          "O número oficial de WhatsApp ainda não foi configurado nesta versão.";
      });
    });
    return;
  }

  contactLinks.forEach((link) => {
    link.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(link.dataset.contact)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function setupRevealAnimations() {
  if (
    !("IntersectionObserver" in window) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
  });
}

function setupFloatingContactVisibility() {
  const floatingContact = document.querySelector(".floating-contact");
  const sections = [
    document.querySelector(".hero"),
    document.querySelector("#contato"),
    document.querySelector("footer"),
  ];

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(() => {
    const overlapsContactActions = sections.some((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top < window.innerHeight && bounds.bottom > 0;
    });

    floatingContact.classList.toggle("is-hidden", overlapsContactActions);
  });

  sections.forEach((section) => observer.observe(section));
}

function setCurrentYear() {
  document.querySelector("#year").textContent = new Date().getFullYear();
}

renderServices();
renderFaqs();
setupMobileNavigation();
setupTextSizeControl();
setupContactLinks();
setupRevealAnimations();
setupFloatingContactVisibility();
setCurrentYear();
