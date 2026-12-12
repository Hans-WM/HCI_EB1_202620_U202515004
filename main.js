/* ==========================================================================
   Huerto Comunitario — Lógica de Navegación, Cultivos, Timeline y ChatBot IA
   ========================================================================== */

const SCREEN_TITLES = {
  cultivos: "Mis Cultivos",
  timeline: "Mi Timeline",
  chatbot: "ChatBot IA",
};

// Generador de ilustraciones SVG embebidas (evita imágenes rotas en GitHub Pages)
function createPlantSvg(type) {
  const drawings = {
    tomate: `
      <ellipse cx="100" cy="148" rx="44" ry="12" fill="#C6D4CA"/>
      <path d="M100 144 C100 112 98 86 100 62" stroke="#2E7D32" stroke-width="6" stroke-linecap="round" fill="none"/>
      <path d="M100 108 C76 102 68 84 62 76 C80 76 92 86 100 98" fill="#4CAF50"/>
      <path d="M100 96 C124 90 132 72 138 64 C120 64 108 74 100 86" fill="#2E7D32"/>
      <circle cx="80" cy="112" r="14" fill="#D94B3D"/>
      <circle cx="118" cy="100" r="16" fill="#E55A4C"/>
      <circle cx="96" cy="70" r="12" fill="#D94B3D"/>
      <circle cx="113" cy="94" r="3.5" fill="#FFFFFF" opacity="0.5"/>
    `,
    lechuga: `
      <ellipse cx="100" cy="148" rx="46" ry="12" fill="#C6D4CA"/>
      <circle cx="76" cy="112" r="28" fill="#5CA960"/>
      <circle cx="124" cy="112" r="28" fill="#4D9A52"/>
      <circle cx="100" cy="92" r="32" fill="#6EC072"/>
      <circle cx="100" cy="116" r="26" fill="#2E7D32"/>
      <path d="M84 114 Q100 96 116 114" stroke="#E4ECE6" stroke-width="3" fill="none" stroke-linecap="round"/>
    `,
    albahaca: `
      <ellipse cx="100" cy="148" rx="40" ry="11" fill="#C6D4CA"/>
      <path d="M100 144 V66" stroke="#2E7D32" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="78" cy="110" rx="22" ry="13" transform="rotate(-28 78 110)" fill="#3E8E41"/>
      <ellipse cx="122" cy="110" rx="22" ry="13" transform="rotate(28 122 110)" fill="#2E7D32"/>
      <ellipse cx="82" cy="80" rx="18" ry="11" transform="rotate(-22 82 80)" fill="#56AE59"/>
      <ellipse cx="118" cy="80" rx="18" ry="11" transform="rotate(22 118 80)" fill="#4CAF50"/>
      <ellipse cx="100" cy="58" rx="13" ry="18" fill="#2E7D32"/>
    `,
    zanahoria: `
      <ellipse cx="100" cy="148" rx="42" ry="11" fill="#C6D4CA"/>
      <path d="M84 82 L116 82 L103 144 C102 148 98 148 97 144 Z" fill="#E67E22"/>
      <path d="M90 98 H108 M93 114 H106 M96 128 H104" stroke="#C06312" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M100 82 C92 64 78 58 72 48" stroke="#2E7D32" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M100 82 C100 62 100 50 100 40" stroke="#4CAF50" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M100 82 C108 64 122 58 128 48" stroke="#2E7D32" stroke-width="5" stroke-linecap="round" fill="none"/>
    `,
    espinaca: `
      <ellipse cx="100" cy="148" rx="44" ry="11" fill="#C6D4CA"/>
      <path d="M100 142 C68 128 60 88 80 68 C94 82 98 112 100 142 Z" fill="#2E7D32"/>
      <path d="M100 142 C132 128 140 88 120 68 C106 82 102 112 100 142 Z" fill="#3B8D3F"/>
      <path d="M100 142 C82 106 84 66 100 46 C116 66 118 106 100 142 Z" fill="#4CA450"/>
    `,
    pimiento: `
      <ellipse cx="100" cy="148" rx="40" ry="11" fill="#C6D4CA"/>
      <path d="M100 64 C100 52 108 46 116 46" stroke="#2E7D32" stroke-width="6" stroke-linecap="round" fill="none"/>
      <rect x="70" y="66" width="28" height="72" rx="14" fill="#3C8D40"/>
      <rect x="102" y="66" width="28" height="72" rx="14" fill="#2E7D32"/>
      <rect x="84" y="64" width="32" height="76" rx="15" fill="#4CAF50"/>
      <path d="M92 78 V112" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
    `,
    fresas: `
      <ellipse cx="100" cy="148" rx="42" ry="11" fill="#C6D4CA"/>
      <path d="M100 138 C86 112 82 90 100 66" stroke="#2E7D32" stroke-width="5" fill="none"/>
      <path d="M74 96 C62 84 68 68 86 74 Z" fill="#4CAF50"/>
      <path d="M126 96 C138 84 132 68 114 74 Z" fill="#2E7D32"/>
      <path d="M84 96 C84 82 116 82 116 96 C116 116 105 136 100 136 C95 136 84 116 84 96 Z" fill="#D94B4B"/>
      <circle cx="95" cy="100" r="1.8" fill="#FFF3B0"/>
      <circle cx="105" cy="104" r="1.8" fill="#FFF3B0"/>
      <circle cx="99" cy="116" r="1.8" fill="#FFF3B0"/>
    `,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 170">${drawings[type] || drawings.albahaca}</svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Datos de cultivos (7 cultivos + 1 bloque ghost = 8 bloques en grid de 4 columnas)
const CROPS_DATA = [
  {
    id: "tomate",
    name: "Tomates Cherry",
    svgType: "tomate",
    cares: [
      "Regar cada 2 días al amanecer.",
      "Mantener al menos 6 horas de sol directo.",
      "Revisar hojas secas una vez por semana.",
    ],
  },
  {
    id: "lechuga",
    name: "Lechuga Crespa",
    svgType: "lechuga",
    cares: [
      "Regar suavemente cada mañana.",
      "Evitar encharcar la base de las hojas.",
      "Retirar maleza alrededor de la parcela.",
    ],
  },
  {
    id: "albahaca",
    name: "Albahaca Dulce",
    svgType: "albahaca",
    cares: [
      "Regar cuando la tierra superficial esté seca.",
      "Podar flores pequeñas para estimular hojas.",
      "Ubicar en zona soleada y protegida del viento.",
    ],
  },
  {
    id: "zanahoria",
    name: "Zanahorias",
    svgType: "zanahoria",
    cares: [
      "Mantener la tierra húmeda y suelta.",
      "Regar de forma constante sin excesos.",
      "Aflojar el sustrato cada 10 días.",
    ],
  },
  {
    id: "espinaca",
    name: "Espinaca Orgánica",
    svgType: "espinaca",
    cares: [
      "Regar 3 veces por semana.",
      "Preferir semisombra en horas de calor fuerte.",
      "Agregar compost ligero cada 15 días.",
    ],
  },
  {
    id: "pimiento",
    name: "Pimiento Verde",
    svgType: "pimiento",
    cares: [
      "Regar profundamente 2 a 3 veces por semana.",
      "Asegurar buena exposición solar.",
      "Revisar el envés de las hojas por insectos.",
    ],
  },
  {
    id: "fresas",
    name: "Fresas del Huerto",
    svgType: "fresas",
    cares: [
      "Regar en la base sin mojar los frutos.",
      "Colocar acolchado seco alrededor.",
      "Retirar hojas marchitas semanalmente.",
    ],
  },
];

// Datos del Timeline (orden cronológico; CSS row-reverse los muestra de DERECHA a IZQUIERDA)
const TIMELINE_EVENTS = [
  {
    id: "preparacion",
    label: "Preparaste la tierra",
    date: "14 Oct 2026",
    type: "endpoint-start",
    detail: "Limpieza inicial de la parcela, oxigenación del suelo y mezcla de compost comunitario.",
  },
  {
    id: "riego-1",
    label: "Regaste la tierra",
    date: "26 Oct 2026",
    type: "triangle",
    detail: "Primer riego profundo después de la siembra para activar la germinación.",
  },
  {
    id: "visita-1",
    label: "Visita #1",
    date: "11 Nov 2026",
    type: "triangle",
    detail: "Revisión presencial del huerto: aparición de primeros brotes saludables.",
  },
  {
    id: "riego-2",
    label: "Regaste la tierra",
    date: "28 Nov 2026",
    type: "triangle",
    detail: "Riego programado y retiro manual de hierbas alrededor de los cultivos.",
  },
  {
    id: "hoy",
    label: "Hoy",
    date: "12 Dic 2026",
    type: "today",
    detail: "Etapa activa de crecimiento. Mantén el riego regular y revisa cuidados en Mis Cultivos.",
  },
  {
    id: "visita-2",
    label: "Visita #2",
    date: "04 Ene 2027",
    type: "triangle",
    future: true,
    detail: "Visita comunitaria planificada para verificar maduración antes de cosechar.",
  },
  {
    id: "cosecha",
    label: "Cosecha",
    date: "24 Ene 2027",
    type: "endpoint-end",
    future: true,
    detail: "Fecha estimada a futuro para la recolección comunitaria de la temporada.",
  },
];

// Mensajes iniciales estilo WhatsApp
const INITIAL_MESSAGES = [
  {
    sender: "bot",
    text: "¡Hola! Soy tu Asistente IA del Huerto Comunitario. Puedo ayudarte con riego, cuidados rápidos o dudas sobre tu fecha de cosecha.",
    time: "08:20",
    explanation: "Mensaje inicial de transparencia: aclara el alcance orientativo del asistente.",
  },
  {
    sender: "user",
    text: "Hola, ¿cada cuánto conviene regar los tomates cherry esta semana?",
    time: "08:22",
  },
  {
    sender: "bot",
    text: "Te recomiendo regarlos cada 2 días temprano en la mañana, aplicando el agua directo a la base para no humedecer las hojas.",
    time: "08:22",
    explanation: "Sugerencia basada en los cuidados registrados para Tomates Cherry y la etapa actual (Hoy: 12 Dic 2026).",
  },
];

/* ==========================================================================
   NAVEGACIÓN ENTRE LAS 3 PANTALLAS (Sin recarga)
   ========================================================================== */
const navButtons = document.querySelectorAll(".nav-btn");
const screens = {
  cultivos: document.getElementById("screen-cultivos"),
  timeline: document.getElementById("screen-timeline"),
  chatbot: document.getElementById("screen-chatbot"),
};
const screenTitleEl = document.getElementById("screen-title");
const fabAiBtn = document.getElementById("fab-ai-btn");

function navigateTo(targetKey) {
  Object.entries(screens).forEach(([key, section]) => {
    const isCurrent = key === targetKey;
    section.hidden = !isCurrent;
    section.classList.toggle("is-active", isCurrent);
  });

  navButtons.forEach((btn) => {
    const isCurrent = btn.dataset.target === targetKey;
    btn.classList.toggle("is-active", isCurrent);
    if (isCurrent) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });

  const title = SCREEN_TITLES[targetKey] || "Huerto Comunitario";
  screenTitleEl.textContent = title;
  document.title = `Huerto Comunitario — ${title}`;
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.target));
});

// Botón redondo con estrella IA en Mis Cultivos -> abre ChatBot IA
fabAiBtn.addEventListener("click", () => navigateTo("chatbot"));

/* ==========================================================================
   PANTALLA 1: RENDER DE CULTIVOS + BLOQUE GHOST
   ========================================================================== */
function renderCrops() {
  const grid = document.getElementById("crops-grid");
  grid.innerHTML = "";

  CROPS_DATA.forEach((crop) => {
    const card = document.createElement("article");
    card.className = "crop-card";

    const carePanelId = `care-panel-${crop.id}`;
    const careItemsHtml = crop.cares.map((item) => `<li>${item}</li>`).join("");

    card.innerHTML = `
      <div class="crop-card-header">
        <h2 class="crop-name">${crop.name}</h2>
      </div>
      <div class="crop-card-media">
        <img src="${createPlantSvg(crop.svgType)}" alt="Ilustración de ${crop.name}" />
      </div>
      <div class="crop-card-actions">
        <button type="button" class="btn btn-secondary">Detalles</button>
        <button
          type="button"
          class="btn btn-primary toggle-care-btn"
          aria-expanded="false"
          aria-controls="${carePanelId}"
        >
          Ver cuidados
        </button>
      </div>
      <div id="${carePanelId}" class="care-panel" hidden>
        <p class="care-panel-title">Cuidados básicos</p>
        <ul class="care-list">${careItemsHtml}</ul>
      </div>
    `;

    // Solo "Ver cuidados" despliega la lista breve; "Detalles" no realiza acción
    const toggleBtn = card.querySelector(".toggle-care-btn");
    const carePanel = card.querySelector(`#${carePanelId}`);

    toggleBtn.addEventListener("click", () => {
      const willOpen = carePanel.hidden;
      carePanel.hidden = !willOpen;
      toggleBtn.setAttribute("aria-expanded", String(willOpen));
      toggleBtn.textContent = willOpen ? "Ocultar" : "Ver cuidados";
    });

    grid.appendChild(card);
  });

  // Último bloque "ghost" en gris con símbolo (+) — sin acción
  const ghostBlock = document.createElement("div");
  ghostBlock.className = "crop-card-ghost";
  ghostBlock.setAttribute("aria-label", "Añadir nuevo cultivo");
  ghostBlock.innerHTML = `
    <span class="ghost-plus" aria-hidden="true">+</span>
    <span class="ghost-label">Añadir cultivo</span>
  `;
  grid.appendChild(ghostBlock);
}

/* ==========================================================================
   PANTALLA 2: RENDER DE TIMELINE (Derecha a Izquierda)
   ========================================================================== */
function renderTimeline() {
  const list = document.getElementById("timeline-list");
  const detailTitle = document.getElementById("timeline-detail-title");
  const detailDesc = document.getElementById("timeline-detail-desc");
  list.innerHTML = "";

  TIMELINE_EVENTS.forEach((event) => {
    const li = document.createElement("li");
    li.className = "timeline-item";
    if (event.type === "today") li.classList.add("is-today");
    if (event.future) li.classList.add("is-future");

    const markerClass =
      event.type === "endpoint-start" || event.type === "endpoint-end"
        ? "marker-endpoint"
        : "marker-triangle";

    li.innerHTML = `
      <button type="button" class="timeline-node-btn" aria-label="${event.label} — ${event.date}">
        <span class="timeline-date">${event.date}</span>
        <span class="${markerClass}" aria-hidden="true"></span>
        <span class="timeline-event-label">${event.label}</span>
      </button>
    `;

    li.querySelector(".timeline-node-btn").addEventListener("click", () => {
      detailTitle.textContent = `${event.label} (${event.date})`;
      detailDesc.textContent = event.detail;
    });

    list.appendChild(li);
  });
}

/* ==========================================================================
   PANTALLA 3: CHATBOT IA ESTILO WHATSAPP
   ========================================================================== */
const chatMessagesEl = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const voiceBtn = document.getElementById("voice-btn");
const voiceBanner = document.getElementById("voice-banner");

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
}

function appendMessage({ sender, text, time, explanation }) {
  const row = document.createElement("div");
  row.className = `message-row ${sender === "user" ? "is-user" : "is-bot"}`;

  const explainId = `explain-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const explainMarkup =
    sender === "bot" && explanation
      ? `
        <button type="button" class="explain-toggle" aria-expanded="false" aria-controls="${explainId}">
          ¿Por qué esta respuesta?
        </button>
      `
      : "";

  row.innerHTML = `
    <div class="message-bubble">
      <p>${text}</p>
      <div class="message-meta">
        ${explainMarkup}
        <span>${time}</span>
      </div>
      ${
        sender === "bot" && explanation
          ? `<div id="${explainId}" class="explain-box" hidden>${explanation}</div>`
          : ""
      }
    </div>
  `;

  if (sender === "bot" && explanation) {
    const btn = row.querySelector(".explain-toggle");
    const box = row.querySelector(`#${explainId}`);
    btn.addEventListener("click", () => {
      const open = box.hidden;
      box.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });
  }

  chatMessagesEl.appendChild(row);
  chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
}

function generateAiReply(userText) {
  const q = userText.toLowerCase();

  if (q.includes("regar") || q.includes("agua") || q.includes("riego")) {
    return {
      text: "Para mantener tus cultivos saludables, riega temprano en la mañana y verifica con el dedo que los primeros 2 cm de tierra estén secos antes de volver a regar.",
      explanation: "Respuesta generada a partir de buenas prácticas de riego para huerto comunitario.",
    };
  }
  if (q.includes("cosecha") || q.includes("cuando") || q.includes("timeline")) {
    return {
      text: "Según tu timeline actual, la cosecha proyectada está programada para el 24 Ene 2027, luego de tu Visita #2 del 04 Ene 2027.",
      explanation: "Información extraída directamente del cronograma cargado en la pantalla Mi Timeline.",
    };
  }
  if (q.includes("plaga") || q.includes("hoja") || q.includes("insecto")) {
    return {
      text: "Revisa el envés de las hojas afectadas y retira las hojas muy dañadas. Si notas pulgones, puedes aplicar agua con unas gotas de jabón potásico al atardecer.",
      explanation: "Recomendación preventiva orientativa; valida siempre el estado real de tu parcela.",
    };
  }

  return {
    text: "Entendido. Puedes revisar los cuidados rápidos de cada planta en 'Mis Cultivos' o preguntarme específicamente por riego, plagas o fechas de tu cosecha.",
    explanation: "Respuesta orientativa general al no detectarse un cultivo o problema específico en el mensaje.",
  };
}

function initChat() {
  chatMessagesEl.innerHTML = "";
  INITIAL_MESSAGES.forEach(appendMessage);
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;

  appendMessage({
    sender: "user",
    text,
    time: getCurrentTime(),
  });

  chatInput.value = "";

  // Respuesta simulada breve para dar retroalimentación natural
  setTimeout(() => {
    const reply = generateAiReply(text);
    appendMessage({
      sender: "bot",
      text: reply.text,
      time: getCurrentTime(),
      explanation: reply.explanation,
    });
  }, 450);
});

// Toggle visual accesible para modo de voz
voiceBtn.addEventListener("click", () => {
  const isActive = voiceBtn.classList.toggle("is-listening");
  voiceBtn.setAttribute("aria-pressed", String(isActive));
  voiceBanner.hidden = !isActive;
});

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
renderCrops();
renderTimeline();
initChat();
navigateTo("cultivos");