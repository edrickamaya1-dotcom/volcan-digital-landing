# Volcán Digital

Landing page para una agencia de desarrollo web. La empresa no existe: la inventé para practicar
maquetación y JavaScript sin frameworks, con algo más parecido a un encargo real que una página de ejemplo.

![Captura de la página](docs/screenshot.jpg)

Demo: _pendiente_

## Qué tiene

- Diseño responsive con CSS Grid y Flexbox, y menú lateral en el celular.
- Tema claro y oscuro. Usa la preferencia del sistema y recuerda la elección en `localStorage`.
- Filtro de proyectos por categoría.
- Precios con interruptor entre pago único y mensual. El botón "Elegir plan" llena el formulario.
- Formulario de contacto con validación propia, sin `alert()`. Los errores se anuncian con `aria-live`.
- Animaciones al hacer scroll con `IntersectionObserver`, que se desactivan con `prefers-reduced-motion`.

## Stack

HTML, CSS y JavaScript. Sin dependencias ni paso de build.

## Correr en local

```bash
git clone https://github.com/edrickamaya1-dotcom/volcan-digital-landing.git
cd volcan-digital-landing
```

Abre `index.html` en el navegador o usa Live Server en VS Code.

## Estructura

```
index.html      contenido
css/styles.css  estilos y temas
js/main.js      interacciones, separadas en funciones init*()
assets/         logo
```

## Notas

- Los colores están en variables CSS. Para el tema oscuro solo se reemplazan esas variables bajo `[data-theme="dark"]`.
- El tema se aplica con un script pequeño en el `<head>`, antes de que se pinte la página, para que la página no parpadee en blanco al abrirla en modo oscuro.
- El formulario no envía nada. Conectarlo a un servicio como Formspree sería el siguiente paso.

## Licencia

MIT
