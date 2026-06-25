<div align="center">

<img src="https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&h=400&q=80" alt="Tempo Pro Cosmic Focus Banner" width="100%" referrerPolicy="no-referrer" style="border-radius: 16px; margin-bottom: 24px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);" />

# ⏱️ Tempo Pro

### Ecosistema Profesional de Productividad, Enfoque y Meditación Inmersiva
*Diseñado bajo una estética minimalista "Cosmic Slate", libre de distracciones y maximizando el rendimiento cognitivo.*

---

[![Next.js 15](https://img.shields.io/badge/Next.js-15.0-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0-20232a?style=for-the-badge&logo=react&logoColor=61dafb)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Active-bc0aff?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)

</div>

---

## 📖 Introducción y Filosofía

**Tempo Pro** no es una simple aplicación de gestión de tiempo; es un **ecosistema cognitivo integral** diseñado para profesionales y creadores que buscan maximizar su estado de flujo (*flow state*). Inspirado en la combinación del método Pomodoro y técnicas de respiración controlada tibetana (Pranayama), el sistema sumerge al usuario en una interfaz espacial oscura ("Cosmic Slate") que respeta la fatiga ocular, erradica el desorden visual y automatiza el seguimiento de metas.

El núcleo del software se rige por la **honestidad arquitectónica**: cada elemento visual en la pantalla cumple una función directa, sin adornos ruidosos, indicadores innecesarios de red o falsos logs de consola. Todo está optimizado para un uso fluido, reactivo y de alta gama.

---

## 🛠️ Tecnologías y Lenguajes Utilizados

El ecosistema está construido utilizando tecnologías modernas que garantizan máxima velocidad de carga, interactividad a 60fps, aislamiento acústico y portabilidad completa de datos.

<div align="center" style="margin: 32px 0;">
  <table style="border: none; border-collapse: collapse; width: 100%;">
    <tr style="border: none; background: transparent;">
      <td align="center" style="border: none; padding: 16px; width: 33.3%;">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" alt="TypeScript logo" width="60" referrerPolicy="no-referrer" />
        <h4 style="margin-top: 8px; color: #fff;">TypeScript</h4>
        <p style="font-size: 11px; color: #94a3b8;">Tipado estricto, interfaces seguras de datos y un motor de estado determinista y robusto.</p>
      </td>
      <td align="center" style="border: none; padding: 16px; width: 33.3%;">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" alt="Next.js logo" width="60" style="filter: invert(1);" referrerPolicy="no-referrer" />
        <h4 style="margin-top: 8px; color: #fff;">Next.js 15+ & React 19</h4>
        <p style="font-size: 11px; color: #94a3b8;">Arquitectura moderna App Router, Server Components nativos para SEO y rutas de API backend eficientes.</p>
      </td>
      <td align="center" style="border: none; padding: 16px; width: 33.3%;">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/tailwindcss/tailwindcss-original.svg" alt="Tailwind CSS logo" width="60" referrerPolicy="no-referrer" />
        <h4 style="margin-top: 8px; color: #fff;">Tailwind CSS v4</h4>
        <p style="font-size: 11px; color: #94a3b8;">Estilos basados en utilidades con variables CSS dinámicas de alto contraste, adaptándose a cualquier dispositivo.</p>
      </td>
    </tr>
    <tr style="border: none; background: transparent;">
      <td align="center" style="border: none; padding: 16px; width: 33.3%;">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/framermotion/framermotion-original.svg" alt="Framer Motion logo" width="60" style="filter: brightness(1.2);" referrerPolicy="no-referrer" />
        <h4 style="margin-top: 8px; color: #fff;">Framer Motion</h4>
        <p style="font-size: 11px; color: #94a3b8;">Animaciones físicas fluidas, transiciones de pantalla e interpolaciones dinámicas para guías visuales.</p>
      </td>
      <td align="center" style="border: none; padding: 16px; width: 33.3%;">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5 Web Audio logo" width="60" referrerPolicy="no-referrer" />
        <h4 style="margin-top: 8px; color: #fff;">Web Audio API</h4>
        <p style="font-size: 11px; color: #94a3b8;">Síntesis en tiempo real de ruido marrón, simulación de lluvia y pulsos binaurales de ondas alfa de 40 Hz.</p>
      </td>
      <td align="center" style="border: none; padding: 16px; width: 33.3%;">
        <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JS logo" width="60" referrerPolicy="no-referrer" />
        <h4 style="margin-top: 8px; color: #fff;">Web Speech API</h4>
        <p style="font-size: 11px; color: #94a3b8;">Síntesis de voz nativa del navegador para notificaciones de texto a voz personalizadas sin retardos de red.</p>
      </td>
    </tr>
  </table>
</div>

---

## ⚙️ Arquitectura del Proyecto y Backend

El proyecto aprovecha un enfoque **Full-Stack integrado** usando el framework Next.js. El servidor asume las tareas de mayor consumo y exportación de reportes protegidos, mientras que el cliente asume la interactividad instantánea de audio y renderizado.

### Estructura de Directorios Clave

```
├── app/
│   ├── api/
│   │   ├── push/                # Enrutadores para Service Workers y notificaciones
│   │   │   ├── vapid/
│   │   │   ├── schedule/
│   │   │   └── cancel/
│   │   └── reports/             # Generadores de reportes en el lado del servidor
│   │       ├── csv/             # Exportación rápida de histórico a formato plano
│   │       └── pdf/             # Compilación dinámica en PDF para reportes de productividad
│   ├── globals.css              # Declaraciones e importaciones globales de Tailwind v4
│   ├── layout.tsx               # Estructura del Layout Raíz e inyección de Fuentes del Sistema
│   └── page.tsx                 # Panel central, contiene toda la composición interactiva y lógica
├── lib/
│   ├── types.ts                 # Declaración estricta de interfaces (User, Session, Block, Tasks)
│   └── state.ts                 # Estructura inicial y serializadores locales
```

---

## 🌟 Funcionalidades Avanzadas e Inmersión

A diferencia de un temporizador convencional, Tempo Pro integra herramientas de bio-retroalimentación y análisis profundo de datos:

### 1. 🧘 Modo Zen Inmersivo y Pantalla Completa
Un entorno diseñado para maximizar el enfoque absoluto. Al activarse, oculta todo el panel administrativo y despliega un lienzo intergaláctico fluido controlado por temporizadores circulares interactivos, ondas estelares de respiración coordinada, y acceso directo a los efectos ambientales para mantener la mente enfocada en una única tarea.

### 2. 🌊 Oscilador de Audio y Guía de Respiración Visual
El sistema incorpora un **sintetizador de audio nativo** que permite reproducir:
-   **Ruido Marrón (*Brown Noise*):** El espectro de frecuencia ideal para enmascarar el ruido de la oficina y calmar la mente.
-   **Simulación de Lluvia:** Patrones acústicos relajantes generados por osciladores sinusoidales de baja frecuencia.
-   **Pulsos Binaurales (Ondas Alfa):** Genera frecuencias ligeramente desviadas en el canal izquierdo y derecho para inducir ondas cerebrales alfa asociadas a la concentración profunda.

El centro de la aplicación incluye un widget de respiración guiada visual mediante un círculo oscilante físico sincronizado con los intervalos de respiración, retención e inhalación.

### 3. 📊 Analíticas en Tiempo Real e Historial con Filtros Avanzados
-   **Racha de Productividad (Streak):** Calcula dinámicamente cuántos días consecutivos has completado bloques de enfoque reales, motivándote a mantener el ritmo.
-   **Categoría Favorita:** Identifica automáticamente a qué dedicas la mayor cantidad de minutos basándose en tu historial real de sesiones (e.g., Programación, Estudio, Diseño o Escritura).
-   **Filtros de Búsqueda Avanzados:** Puedes realizar búsquedas por texto libre en tus notas e historial reciente, además de segmentar las sesiones por su categoría específica de manera instantánea.
-   **Registro Manual de Sesiones:** ¿Completaste un bloque de lectura o programación fuera del computador? Puedes registrarlo manualmente seleccionando la duración, categoría y anotando notas descriptivas del bloque.

### 4. 🗄️ Persistencia de Datos e Integraciones de Terceros
Todo el historial de actividades, perfiles y tareas se almacenan de forma local encriptada y sincronizada de manera óptima utilizando `localStorage` en el navegador. También incluye integraciones simuladas pero estructuradas para enviar notas de enfoque a bases de datos de **Notion** o tarjetas de **Trello** integradas dentro de la misma interfaz.

---

## 🚀 Guía de Instalación y Ejecución Local

Para ejecutar el entorno de desarrollo de **Tempo Pro** en tu computador, sigue los siguientes pasos:

### Prerrequisitos
-   **Node.js 18.0 o superior**
-   **npm** o **yarn**

### Paso 1: Clonar el proyecto e instalar dependencias
```bash
# Instala las dependencias declaradas en el package.json
npm install
```

### Paso 2: Configurar variables de entorno (Opcional)
Crea un archivo `.env` en la raíz copiando el archivo `.env.example`:
```bash
cp .env.example .env
```

### Paso 3: Lanzar el servidor de desarrollo
```bash
npm run dev
```
El servidor se iniciará en `http://localhost:3000`.

### Paso 4: Construir para Producción
Para compilar la aplicación optimizada para despliegues en servidores en la nube como Google Cloud Run:
```bash
npm run build
npm run start
```

---

<div align="center">
  <p style="font-size: 12px; color: #4b5563; font-family: monospace;">
    Tempo Pro — Diseñado con excelencia técnica y precisión minimalista para creadores. 🚀
  </p>
</div>
