export function getRegisterHTML() {
  return `<!DOCTYPE html>

<html class="light" lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Crear Cuenta - MedConnect</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-primary-fixed-variant": "#004a78",
                        "outline-variant": "#c0c7d1",
                        "inverse-primary": "#9acbff",
                        "on-tertiary-container": "#e0e9f0",
                        "surface-dim": "#d7dadd",
                        "tertiary-fixed": "#dbe4eb",
                        "on-secondary-container": "#007166",
                        "surface-tint": "#02629e",
                        "surface-container-highest": "#e0e3e5",
                        "secondary-container": "#8cf5e4",
                        "on-surface-variant": "#414750",
                        "tertiary": "#485157",
                        "on-primary-container": "#d9e9ff",
                        "surface": "#f7fafc",
                        "surface-container-high": "#e6e8eb",
                        "primary": "#005387",
                        "on-background": "#181c1e",
                        "surface-variant": "#e0e3e5",
                        "outline": "#717881",
                        "on-tertiary-fixed": "#141d22",
                        "error": "#ba1a1a",
                        "primary-fixed-dim": "#9acbff",
                        "on-secondary-fixed": "#00201c",
                        "error-container": "#ffdad6",
                        "surface-container-lowest": "#ffffff",
                        "on-primary-fixed": "#001d34",
                        "on-tertiary": "#ffffff",
                        "background": "#f7fafc",
                        "primary-container": "#1b6ca8",
                        "on-error-container": "#93000a",
                        "secondary-fixed": "#8cf5e4",
                        "on-secondary-fixed-variant": "#005048",
                        "tertiary-container": "#60696f",
                        "tertiary-fixed-dim": "#bfc8ce",
                        "surface-container": "#ebeef1",
                        "on-error": "#ffffff",
                        "surface-container-low": "#f1f4f6",
                        "secondary": "#006a60",
                        "inverse-on-surface": "#eef1f3",
                        "on-tertiary-fixed-variant": "#3f484e",
                        "primary-fixed": "#cfe5ff",
                        "on-primary": "#ffffff",
                        "surface-bright": "#f7fafc",
                        "on-secondary": "#ffffff",
                        "secondary-fixed-dim": "#6fd8c8",
                        "on-surface": "#181c1e",
                        "inverse-surface": "#2d3133"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "touch-target-min": "48px",
                        "margin-mobile": "20px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "stack-lg": "32px"
                    },
                    "fontFamily": {
                        "body-lg": ["Atkinson Hyperlegible Next"],
                        "label-md": ["Atkinson Hyperlegible Next"],
                        "headline-md": ["Atkinson Hyperlegible Next"],
                        "headline-lg-mobile": ["Atkinson Hyperlegible Next"],
                        "headline-lg": ["Atkinson Hyperlegible Next"],
                        "body-sm": ["Atkinson Hyperlegible Next"],
                        "label-lg": ["Atkinson Hyperlegible Next"],
                        "body-md": ["Atkinson Hyperlegible Next"]
                    },
                    "fontSize": {
                        "body-lg": ["20px", { "lineHeight": "30px", "fontWeight": "400" }],
                        "label-md": ["16px", { "lineHeight": "20px", "fontWeight": "600" }],
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "700" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "body-sm": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-lg": ["18px", { "lineHeight": "24px", "fontWeight": "600" }],
                        "body-md": ["18px", { "lineHeight": "28px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        body {
            font-family: 'Atkinson Hyperlegible Next', sans-serif;
        }
        .field-error {
            display: none;
            align-items: center;
            gap: 4px;
            font-size: 14px;
            line-height: 20px;
            color: #ba1a1a;
            margin-top: 4px;
            animation: fadeSlideIn 0.25s ease-out;
        }
        .field-error.visible { display: flex; }
        .field-error .material-symbols-outlined { font-size: 16px; }
        .input-error { border-color: #ba1a1a !important; }
        .input-error:focus { ring-color: #ffdad6 !important; }
        .input-success { border-color: #006a60 !important; }
        @keyframes fadeSlideIn {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-4px); }
            40%, 80% { transform: translateX(4px); }
        }
        .shake { animation: shake 0.4s ease-in-out; }
    </style>
</head>
<body class="bg-background text-on-background min-h-screen flex flex-col">
<!-- TopAppBar -->
<header class="bg-surface docked full-width top-0 border-b border-outline-variant z-50 sticky">
<div class="flex items-center  px-margin-mobile h-touch-target-min w-full ">
<span class="material-symbols-outlined text-primary text-3xl" data-weight="fill" style="font-variation-settings: 'FILL' 1;">medical_services</span>
<div class="font-headline-md text-headline-md text-primary font-bold pl-2"> MedConnect </div>
<button aria-label="Volver" class="text-primary hover:bg-surface-container-low p-2 rounded-full flex items-center transition-colors ml-auto">
<span class="material-symbols-outlined">arrow_back</span>
</button>
</div>
</header>
<!-- Main Content: Split Screen Desktop Layout -->
<main class="flex-1 flex w-full">
<!-- Left Side: Image (Visible on Desktop) -->
<div class="hidden lg:block lg:w-1/2 relative bg-surface-container">
<img alt="medico dosh" class="absolute inset-0 w-full h-full object-cover" data-alt="Un médico sonríe cálidamente a la cámara, irradiando confianza y empatía. Viste una bata médica pulcra y moderna sobre una camisa azul claro, con un estetoscopio colgado elegantemente al cuello. La iluminación es suave y profesional, destacando un ambiente de clínica contemporánea. El fondo es sutil, permitiendo que el médico sea el foco central de atención." src="medicos-2.jpg"
<div class="absolute inset-0 bg-primary/10"></div>
</div>
<!-- Right Side: Registration Form Card -->
<div class="w-full lg:w-1/2 flex items-center justify-center p-margin-mobile sm:p-8 bg-background">
<div class="w-full max-w-md bg-surface-container-lowest rounded-xl border border-outline-variant p-8 shadow-sm">
<div class="mb-stack-lg text-center">
<h1 class="font-headline-lg text-headline-lg text-on-background mb-stack-sm">Crear Cuenta</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Por favor, ingresa tus datos para registrarte.</p>
</div>
<form class="space-y-stack-md">
<!-- Nombre Completo -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-lg text-label-lg text-on-background" for="fullName">Nombre completo</label>
<input class="w-full h-touch-target-min px-4 font-body-lg text-body-lg bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-4 focus:ring-primary-container focus:border-primary text-on-background placeholder:text-outline transition-shadow transition-colors" id="fullName" name="fullName" placeholder="Ej. Ana Martínez" type="text" autocomplete="name"/>
<div class="field-error" id="fullNameError">
<span class="material-symbols-outlined">error</span>
<span>Escribe tu nombre y apellido para que podamos identificarte.</span>
</div>
</div>
<!-- Correo electrónico -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-lg text-label-lg text-on-background" for="email">Correo electrónico</label>
<input class="w-full h-touch-target-min px-4 font-body-lg text-body-lg bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-4 focus:ring-primary-container focus:border-primary text-on-background placeholder:text-outline transition-shadow transition-colors" id="email" name="email" placeholder="Ej. ana@ejemplo.com" type="email" autocomplete="email"/>
<div class="field-error" id="emailError">
<span class="material-symbols-outlined">error</span>
<span>Ingresa un correo válido, como ana@ejemplo.com</span>
</div>
</div>
<!-- Teléfono móvil -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-lg text-label-lg text-on-background" for="phone">Teléfono móvil</label>
<input class="w-full h-touch-target-min px-4 font-body-lg text-body-lg bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-4 focus:ring-primary-container focus:border-primary text-on-background placeholder:text-outline transition-shadow transition-colors" id="phone" name="phone" placeholder="Ej. 555 123 4567" type="tel" autocomplete="tel"/>
<div class="field-error" id="phoneError">
<span class="material-symbols-outlined">error</span>
<span>Ingresa un número de teléfono de al menos 7 dígitos.</span>
</div>
</div>
<!-- Action Buttons -->
<div class="pt-stack-md flex flex-col gap-stack-md">
<button class="w-full h-[56px] bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg rounded-full flex items-center justify-center gap-2 transition-colors shadow-sm focus:outline-none focus:ring-4 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button">
<span class="material-symbols-outlined" data-icon="person_add">person_add</span>
                            Crear Cuenta
                        </button>
<div class="text-center mt-stack-sm">
<a class="font-label-md text-label-md text-primary hover:text-primary-container hover:underline transition-colors focus:outline-none focus:ring-2 focus:ring-primary rounded px-2 py-1 inline-block" href="#">
                                ¿Ya tienes cuenta? Inicia sesión
                            </a>
</div>
</div>
</form>
</div>
</main>
</body></html>`;
}

export function initRegister(navigateTo) {
  const form = document.querySelector('form');
  const submitBtn = form?.querySelector('button[type="button"]') || form?.querySelector('button');
  const backBtn = document.querySelector('header button[aria-label="Volver"]');
  const loginLink = document.querySelector('a[href="#"]');

  const fullName = document.getElementById('fullName');
  const email = document.getElementById('email');
  const phone = document.getElementById('phone');

  // --- Validation helpers ---
  function showError(input, errorId) {
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.classList.add('visible');
    if (input) {
      input.classList.add('input-error');
      input.classList.remove('input-success');
      input.classList.add('shake');
      input.addEventListener('animationend', () => input.classList.remove('shake'), { once: true });
    }
  }

  function hideError(input, errorId) {
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.classList.remove('visible');
    if (input) {
      input.classList.remove('input-error');
    }
  }

  function markSuccess(input) {
    input.classList.remove('input-error');
    input.classList.add('input-success');
  }

  function validateName() {
    const val = fullName?.value.trim() || '';
    if (val.length < 3) { showError(fullName, 'fullNameError'); return false; }
    hideError(fullName, 'fullNameError');
    markSuccess(fullName);
    return true;
  }

  function validateEmail() {
    const val = email?.value.trim() || '';
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!re.test(val)) { showError(email, 'emailError'); return false; }
    hideError(email, 'emailError');
    markSuccess(email);
    return true;
  }

  function validatePhone() {
    const val = (phone?.value || '').replace(/\D/g, '');
    if (val.length < 7) { showError(phone, 'phoneError'); return false; }
    hideError(phone, 'phoneError');
    markSuccess(phone);
    return true;
  }

  // --- Real-time feedback on blur ---
  if (fullName) fullName.addEventListener('blur', validateName);
  if (email) email.addEventListener('blur', validateEmail);
  if (phone) phone.addEventListener('blur', validatePhone);

  // --- Clear error while typing ---
  if (fullName) fullName.addEventListener('input', () => hideError(fullName, 'fullNameError'));
  if (email) email.addEventListener('input', () => hideError(email, 'emailError'));
  if (phone) phone.addEventListener('input', () => hideError(phone, 'phoneError'));

  // --- Submit ---
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const nameOk = validateName();
      const emailOk = validateEmail();
      const phoneOk = validatePhone();

      if (nameOk && emailOk && phoneOk) {
        navigateTo('appointment');
      } else {
        // Focus the first invalid field
        if (!nameOk) fullName?.focus();
        else if (!emailOk) email?.focus();
        else if (!phoneOk) phone?.focus();
      }
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      navigateTo('home');
    });
  }

  if (loginLink) {
    loginLink.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('home');
    });
  }
}