# HCI_EB1_202620_U202515004

Prototipo web desarrollado para el curso **1ASI0784 - HCI for Design (UPC)**, enfocado en la gestión de cultivos dentro de un huerto comunitario aplicando principios de **Interacción Humano-Computadora (HCI)**, diseño visual **60-30-10**, accesibilidad e **Interacción Humano-IA**.

---

## 📋 Estructura del Proyecto

Todos los archivos se encuentran en la carpeta raíz con rutas relativas (`./styles.css` y `./main.js`) para garantizar compatibilidad inmediata con **GitHub Pages**:

```text
.
├── index.html   # Estructura semántica HTML5 de las 3 pantallas
├── styles.css   # Estilos, paleta 60-30-10 en :root y diseño responsive
├── main.js      # Navegación sin recarga, interacciones y simulación de ChatBot IA
└── README.md    # Documentación del proyecto
```

---

## 🎨 Sistema de Diseño (Regla 60-30-10)

La interfaz utiliza una paleta sobria y natural definida mediante variables CSS en `:root`:

| Proporción | Color | Código Hex | Uso principal |
| :--- | :--- | :--- | :--- |
| **60% Dominante** | Blanco | `#FFFFFF` | Fondo principal, tarjetas y burbujas del asistente |
| **30% Secundario** | Verde gris claro | `#E4ECE6` | Barra superior, encabezados, contenedores y paneles |
| **10% Acento** | Verde Planta | `#2E7D32` | Botones principales, navegación activa, hito **"Hoy"** y botón flotante IA |

---

## 🖥️ Pantallas y Funcionalidades

Todas las vistas comparten una **barra superior persistente** con el título dinámico de la pantalla actual, tres botones de navegación sin recarga y un botón de perfil.

### 1. Mis Cultivos (Vista Inicial)
* **Cuadrícula de 4 columnas** (adaptable a 2 columnas en tablet y 1 en móvil).
* Cada tarjeta de cultivo se divide en **3 secciones**: nombre de la planta, ilustración SVG integrada y barra inferior con los botones **Detalles** y **Ver cuidados**.
* **Ver cuidados** aplica revelación progresiva desplegando una lista breve de recomendaciones básicas (riego, luz y mantenimiento).
* Incluye un **bloque "ghost" (`+`)** en gris al final del listado para representar la acción de añadir un nuevo cultivo.
* **Botón flotante redondo con ícono de estrella IA** en la esquina inferior derecha que abre directamente la pantalla del **ChatBot IA**.

### 2. Mi Timeline
* Línea de tiempo única y centrada con lectura visual de **derecha a izquierda** (implementada con `flex-direction: row-reverse` manteniendo el orden cronológico semántico en el DOM).
* Inicia en **Preparaste la tierra** (derecha) y finaliza en **Cosecha** con fecha proyectada a futuro (izquierda).
* Incluye hitos intermedios en forma de triángulos (*Regaste la tierra*, *Visita #1*, *Visita #2*) y un marcador resaltado para **Hoy**.
* Al hacer clic en cualquier hito se muestra un panel inferior con el detalle de la fecha seleccionada.

### 3. ChatBot IA
* Interfaz de mensajería inspirada en **WhatsApp**, diferenciando visualmente los mensajes del usuario y los del asistente.
* Barra inferior con campo de texto, botón de **modo de voz** (con indicador visual y accesible de estado activo) y botón de envío.
* **Explicabilidad (Human-AI Interaction):** Las respuestas del asistente incluyen un enlace desplegable *"¿Por qué esta respuesta?"* para transparentar el criterio detrás de cada recomendación orientativa.

---

## 🧠 Principios de HCI Aplicados

* **Arquitectura de Información:** Navegación enfocada en 3 vistas, jerarquía visual clara y revelación progresiva en los cuidados de cada cultivo.
* **Usabilidad (Heurísticas de Nielsen):** Visibilidad del estado del sistema (pantalla activa, estado en línea del bot, banner de modo de voz) y lenguaje natural cercano al contexto de un huerto.
* **Diseño Inclusivo y Accesibilidad:** Etiquetas semánticas HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`), atributos ARIA (`aria-current`, `aria-expanded`, `aria-live`, `aria-pressed`), navegación por teclado con `:focus-visible` y diseño responsive.
* **Interacción Humano-IA:** Transparencia sobre el alcance orientativo del asistente y explicabilidad integrada en sus respuestas.

---

## 🚀 Cómo Ejecutar

### Ejecución local
1. Clona o descarga este repositorio.
2. Abre `index.html` directamente en tu navegador web (no requiere servidor ni dependencias externas).
