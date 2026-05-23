import './style.css'
import { getRegisterHTML, initRegister } from '../views/register.js'
import { getAppointmentHTML, initAppointment } from '../views/appointment.js'
import { getCallHTML, initCall } from '../views/call.js'
import { getHistoryHTML, initHistory } from '../views/history.js'

// Home Screen Template
export function getHomeHTML() {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Bienvenido a MedConnect</title>
</head>
<body class="bg-surface text-on-surface font-body-md min-h-screen flex flex-col">
<!-- Header -->
<header class="bg-surface flex items-center justify-between px-6 md:px-12 h-20 w-full">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-3xl" data-weight="fill" style="font-variation-settings: 'FILL' 1;">medical_services</span>
<span class="font-headline-md text-headline-md text-primary tracking-tight">MedConnect</span>
</div>
</header>
<!-- Main -->
<main class="flex-grow flex items-center justify-center px-6 md:px-12 py-12">
<div class="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-stack-lg items-center">
<!-- Illustration Column -->
<div class="order-2 lg:order-1 flex justify-center">
<div class="relative w-full max-w-lg aspect-square bg-surface-container-low rounded-full overflow-hidden flex items-center justify-center">
<img alt="foto de medicos" class="w-full h-full object-cover mix-blend-multiply opacity-90" src="/medicos.jpg"/>
</div>
</div>
<!-- Text -->
<div class="order-1 lg:order-2 flex flex-col items-start space-y-stack-md lg:pl-12">
<h1 class="font-headline-lg text-headline-lg text-on-surface">Bienvenido a MedConnect</h1>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
    MedConnect es una plataforma que te brinda acceso rápido y ordenado a tus servicios de salud, todo en un solo lugar.
</p>
<div class="pt-stack-md w-full max-w-sm">
<button id="startBtn" class="w-full h-14 bg-primary text-on-primary font-label-lg text-label-lg rounded-lg flex items-center justify-center gap-2 hover:bg-primary-container transition-colors duration-200 shadow-sm">
<span>Comenzar</span>
<span class="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
</div>
</div>
</div>
</main>
</body></html>`;
}

// Home Screen Initializer
export function initHome(navigateTo) {
  const startBtn = document.getElementById('startBtn');
  if (startBtn) {
    startBtn.addEventListener('click', () => {
      navigateTo('register');
    });
  }
}

// Route Registry
const routes = {
  home: { html: getHomeHTML, init: initHome },
  register: { html: getRegisterHTML, init: initRegister },
  appointment: { html: getAppointmentHTML, init: initAppointment },
  call: { html: getCallHTML, init: initCall },
  history: { html: getHistoryHTML, init: initHistory }
};

// Central Navigation Router
export function navigateTo(screen) {
  const route = routes[screen];
  if (!route) {
    console.error(`Route "${screen}" not found.`);
    return;
  }

  // Inject View HTML
  const appContainer = document.querySelector('#app');
  appContainer.innerHTML = route.html();

  // Run View Logic & Bind Events
  route.init(navigateTo);

  // Scroll to Top
  window.scrollTo(0, 0);

  // Sync route status / metadata or body classes if needed
  if (screen === 'call') {
    document.body.classList.add('video-active');
  } else {
    document.body.classList.remove('video-active');
  }
}

// Boot Application
document.addEventListener('DOMContentLoaded', () => {
  navigateTo('home');
});
