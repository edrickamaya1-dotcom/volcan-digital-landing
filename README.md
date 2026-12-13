# 🌋 Volcán Digital — Landing page

Landing page responsiva para **Volcán Digital**, una agencia de desarrollo web **ficticia** de El Salvador.
Hecha con **HTML5, CSS3 y JavaScript puro** (sin frameworks), para demostrar bases sólidas de frontend.

> *Responsive landing page for a fictional web agency, built with vanilla HTML, CSS and JavaScript.*

🔗 **Demo en vivo:** _próximamente (Vercel)_

---

## ✨ Funcionalidades

| Funcionalidad | Cómo está hecha |
|---|---|
| 🌗 Tema claro / oscuro | Variables CSS + `localStorage` para recordar la preferencia |
| 📱 Diseño responsivo | CSS Grid, Flexbox y `clamp()`; menú hamburguesa en celulares |
| 🎞️ Animaciones al hacer scroll | `IntersectionObserver` (respeta `prefers-reduced-motion`) |
| 🔢 Contadores animados | `requestAnimationFrame` con función de suavizado |
| 🗂️ Filtro de proyectos | Botones por categoría con atributos `data-*` |
| 💲 Precios único / mensual | Interruptor accesible (`role="switch"`) |
| ✅ Formulario con validación | Validación en JavaScript con mensajes de error en vivo |
| ♿ Accesibilidad | HTML semántico, `aria-*`, enlace "saltar al contenido", foco visible |

## 🛠️ Tecnologías

- **HTML5** semántico
- **CSS3**: variables (custom properties), Grid, Flexbox, `color-mix()`, media queries
- **JavaScript (ES6+)**: módulos por función, eventos y APIs del navegador
- **Git y GitHub** para el control de versiones
- **Vercel** para el despliegue

## 📁 Estructura

```
volcan-digital-landing/
├── index.html        # Estructura y contenido de la página
├── css/
│   └── styles.css    # Estilos, temas y diseño responsivo
├── js/
│   └── main.js       # Interacciones (tema, menú, filtros, formulario...)
└── assets/
    └── favicon.svg   # Logo
```

## 🚀 Cómo ejecutarlo

No necesita instalar nada:

1. Clona el repositorio:
   ```bash
   git clone https://github.com/edrickamaya1-dotcom/volcan-digital-landing.git
   ```
2. Abre `index.html` en tu navegador.
   También puedes usar la extensión **Live Server** de VS Code.

## 📚 Lo que aprendí

- Organizar el CSS con variables para cambiar el tema completo con una sola línea.
- Usar `IntersectionObserver` en lugar de escuchar el scroll, que es más eficiente.
- Validar formularios de forma accesible, anunciando los errores con `aria-live`.

## 📄 Licencia

[MIT](LICENSE). Volcán Digital es una empresa ficticia; los proyectos y precios son de ejemplo.

---

Hecho por **Edrick Amaya** · [GitHub](https://github.com/edrickamaya1-dotcom) · [LinkedIn](https://linkedin.com/in/edrick-xavier-amaya-iraheta-5758aa3a1)
