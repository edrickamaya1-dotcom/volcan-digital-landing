/* =========================================================
   Volcán Digital — interacciones
   JavaScript puro (sin librerías), organizado en funciones.
   ========================================================= */

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/** Tema claro/oscuro con persistencia en localStorage */
function initTheme() {
  const btn = $('#themeToggle');
  const root = document.documentElement;
  if (!root.dataset.theme) {
    root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  btn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* modo privado */ }
  });
}

/** Menú hamburguesa para celulares */
function initMobileMenu() {
  const burger = $('#burger');
  const links = $('#navLinks');
  const close = () => {
    links.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  };
  burger.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', links).forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
}

/** Header con borde al hacer scroll y botón "volver arriba" */
function initScrollUI() {
  const header = $('#header');
  const toTop = $('#toTop');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 10);
    toTop.classList.toggle('is-visible', scrollY > 600);
  };
  addEventListener('scroll', onScroll, { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0 }));
  onScroll();
}

/** Contador animado de 0 al valor final */
function animateCounter(el) {
  const target = Number(el.dataset.target);
  const suffix = el.dataset.suffix || '+';
  const duration = 1500;
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/** Aparición de elementos al entrar en pantalla (IntersectionObserver) */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      $$('.counter', entry.target).forEach(animateCounter);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach((el) => observer.observe(el));
}

/** Filtro de proyectos por categoría */
function initProjectFilter() {
  const chips = $$('.chip');
  const projects = $$('.project');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    chips.forEach((c) => c.classList.toggle('is-active', c === chip));
    const filter = chip.dataset.filter;
    projects.forEach((p) => {
      p.classList.toggle('is-hidden', filter !== 'all' && p.dataset.category !== filter);
    });
  }));
}

/** Cambio de precios: pago único / mensual */
function initPricing() {
  const sw = $('#billingSwitch');
  const amounts = $$('[data-once]');
  sw.addEventListener('click', () => {
    const monthly = sw.getAttribute('aria-checked') !== 'true';
    sw.setAttribute('aria-checked', String(monthly));
    amounts.forEach((el) => {
      const value = monthly ? el.dataset.monthly : el.dataset.once;
      el.innerHTML = `$${value}${monthly ? '<small>/mes</small>' : ''}`;
    });
  });
  // "Elegir plan" preselecciona el plan en el formulario
  $$('[data-plan]').forEach((btn) => btn.addEventListener('click', () => {
    $('#plan').value = btn.dataset.plan;
  }));
}

/** Validación del formulario de contacto */
function initContactForm() {
  const form = $('#contactForm');
  const success = $('#formSuccess');
  const rules = {
    name: (v) => v.trim().length >= 3 || 'Escribe al menos 3 caracteres.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Escribe un correo válido.',
    message: (v) => v.trim().length >= 10 || 'Cuéntanos un poco más (mínimo 10 caracteres).',
  };
  const validate = (input) => {
    const rule = rules[input.name];
    if (!rule) return true;
    const result = rule(input.value);
    const field = input.closest('.field');
    field.classList.toggle('has-error', result !== true);
    $('.error', field).textContent = result === true ? '' : result;
    return result === true;
  };
  Object.keys(rules).forEach((name) => {
    form.elements[name].addEventListener('blur', (e) => validate(e.target));
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = Object.keys(rules).map((name) => validate(form.elements[name])).every(Boolean);
    if (!valid) return;
    form.reset();
    success.hidden = false;
    setTimeout(() => { success.hidden = true; }, 6000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  initTheme();
  initMobileMenu();
  initScrollUI();
  initReveal();
  initProjectFilter();
  initPricing();
  initContactForm();
});
