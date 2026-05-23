export function getAppointmentHTML() {
  return `<!DOCTYPE html>

<html class="light" lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Agendar Cita - MedConnect</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800&amp;display=swap" rel="stylesheet"/>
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
<header class="bg-surface docked full-width top-0 border-b border-outline-variant z-50 sticky">
<div class="flex items-center justify-between px-margin-mobile h-touch-target-min w-full max-w-7xl mx-auto">
<button aria-label="Volver" class="text-primary hover:bg-surface-container-low p-2 rounded-full flex items-center justify-center transition-colors">
<span class="material-symbols-outlined">arrow_back</span>
</button>
<div class="font-headline-md text-headline-md text-primary font-bold">
    MedConnect
</div>
<div class="w-10">
</div>
</div>
</header>
<main class="flex-1 flex w-full">
<!-- Left Side: Image (Visible on Desktop) -->
<div class="hidden lg:block lg:w-1/2 relative bg-surface-container">
<img alt="Agendar Cita Médica" class="absolute inset-0 w-full h-full object-cover" src="medicos-3.jpg"/>
<div class="absolute inset-0 bg-primary/10"></div>
</div>
<!-- Right Side: Scheduling Form Card -->
<div class="w-full lg:w-1/2 flex items-center justify-center p-margin-mobile sm:p-8 bg-background">
<div class="w-full max-w-md bg-surface-container-lowest rounded-xl border border-outline-variant p-8 shadow-sm">
<div class="mb-stack-lg text-center">
<h1 class="font-headline-lg text-headline-lg text-on-background mb-stack-sm">Agendar Cita</h1>
<p class="font-body-md text-body-md text-on-surface-variant">Selecciona el especialista, la fecha y el horario de tu preferencia.</p>
</div>
<form class="space-y-stack-md">
<!-- Doctor Selection -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-lg text-label-lg text-on-background" for="doctor">Médico Especialista</label>
<select class="w-full h-touch-target-min px-4 font-body-lg text-body-lg bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-4 focus:ring-primary-container focus:border-primary text-on-background transition-shadow" id="doctor" name="doctor">
    <option value="elena-ramos">Dra. Elena Ramos - Cardiología</option>
    <option value="carlos-mendoza">Dr. Carlos Mendoza - Medicina General</option>
</select>
</div>
<!-- Date Selection -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-lg text-label-lg text-on-background" for="date">Fecha de la Consulta</label>
<input class="w-full h-touch-target-min px-4 font-body-lg text-body-lg bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-4 focus:ring-primary-container focus:border-primary text-on-background transition-shadow transition-colors" id="date" name="date" type="date" required/>
<div class="field-error" id="dateError">
<span class="material-symbols-outlined">error</span>
<span>Elige una fecha para tu consulta.</span>
</div>
</div>
<!-- Time Selection (Interactive slots) -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-lg text-label-lg text-on-background">Horarios Disponibles</label>
<div class="grid grid-cols-3 gap-2" id="timeSlots">
    <button type="button" class="time-slot border border-outline-variant rounded-lg py-2 text-center font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors focus:ring-2 focus:ring-primary" data-time="09:00">09:00 AM</button>
    <button type="button" class="time-slot border border-outline-variant rounded-lg py-2 text-center font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors focus:ring-2 focus:ring-primary" data-time="11:30">11:30 AM</button>
    <button type="button" class="time-slot border border-outline-variant rounded-lg py-2 text-center font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors focus:ring-2 focus:ring-primary" data-time="14:00">02:00 PM</button>
    <button type="button" class="time-slot border border-outline-variant rounded-lg py-2 text-center font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors focus:ring-2 focus:ring-primary" data-time="15:30">03:30 PM</button>
    <button type="button" class="time-slot border border-outline-variant rounded-lg py-2 text-center font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-colors focus:ring-2 focus:ring-primary" data-time="16:30">04:30 PM</button>
</div>
<input type="hidden" id="selectedTime" name="time" value=""/>
<div class="field-error" id="timeError">
<span class="material-symbols-outlined">error</span>
<span>Selecciona un horario para tu consulta.</span>
</div>
</div>
<!-- Motivo de consulta -->
<div class="flex flex-col gap-stack-sm">
<label class="font-label-lg text-label-lg text-on-background" for="reason">Motivo de la consulta</label>
<textarea class="w-full px-4 py-2 font-body-lg text-body-lg bg-surface border border-outline-variant rounded-lg focus:outline-none focus:ring-4 focus:ring-primary-container focus:border-primary text-on-background placeholder:text-outline transition-shadow transition-colors" id="reason" name="reason" placeholder="Ej. Chequeo de rutina, dolores de cabeza frecuentes..." rows="3"></textarea>
<div class="field-error" id="reasonError">
<span class="material-symbols-outlined">error</span>
<span>Cuéntanos brevemente el motivo de tu consulta.</span>
</div>
</div>
<!-- Action Buttons -->
<div class="pt-stack-md flex flex-col gap-stack-md">
<button id="confirmAppointment" class="w-full h-[56px] bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg rounded-full flex items-center justify-center gap-2 transition-colors shadow-sm focus:outline-none focus:ring-4 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button">
    <span class="material-symbols-outlined">event_available</span>
    Agendar Cita
</button>
</div>
</form>
</div>
</div>
</main>
</body></html>`;
}

export function initAppointment(navigateTo) {
  // Set default date to tomorrow
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.value = tomorrow.toISOString().split('T')[0];
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }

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

  function validateDate() {
    const val = dateInput?.value || '';
    if (!val) { showError(dateInput, 'dateError'); return false; }
    const selected = new Date(val);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (selected <= today) { showError(dateInput, 'dateError'); return false; }
    hideError(dateInput, 'dateError');
    markSuccess(dateInput);
    return true;
  }

  function validateTime() {
    const selectedTimeInput = document.getElementById('selectedTime');
    const val = selectedTimeInput?.value || '';
    const slotsContainer = document.getElementById('timeSlots');
    if (!val) {
      const errEl = document.getElementById('timeError');
      if (errEl) errEl.classList.add('visible');
      if (slotsContainer) { slotsContainer.classList.add('shake'); slotsContainer.addEventListener('animationend', () => slotsContainer.classList.remove('shake'), { once: true }); }
      return false;
    }
    const errEl = document.getElementById('timeError');
    if (errEl) errEl.classList.remove('visible');
    return true;
  }

  function validateReason() {
    const reason = document.getElementById('reason');
    const val = reason?.value.trim() || '';
    if (val.length < 5) { showError(reason, 'reasonError'); return false; }
    hideError(reason, 'reasonError');
    markSuccess(reason);
    return true;
  }

  // --- Real-time feedback ---
  if (dateInput) {
    dateInput.addEventListener('change', validateDate);
    dateInput.addEventListener('input', () => hideError(dateInput, 'dateError'));
  }

  const reasonInput = document.getElementById('reason');
  if (reasonInput) {
    reasonInput.addEventListener('blur', validateReason);
    reasonInput.addEventListener('input', () => hideError(reasonInput, 'reasonError'));
  }

  // Handle time slots clicking
  const timeSlots = document.querySelectorAll('.time-slot');
  const selectedTimeInput = document.getElementById('selectedTime');

  // Select first slot by default
  if (timeSlots.length > 0) {
    const firstSlot = timeSlots[0];
    firstSlot.classList.remove('border-outline-variant');
    firstSlot.classList.add('bg-primary', 'text-on-primary', 'border-primary');
    if (selectedTimeInput) selectedTimeInput.value = firstSlot.getAttribute('data-time');
  }

  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      // Remove active classes from all slots
      timeSlots.forEach(s => {
        s.classList.remove('bg-primary', 'text-on-primary', 'border-primary');
        s.classList.add('border-outline-variant');
      });
      // Add active class to current slot
      slot.classList.remove('border-outline-variant');
      slot.classList.add('bg-primary', 'text-on-primary', 'border-primary');
      // Set input value
      if (selectedTimeInput) {
        selectedTimeInput.value = slot.getAttribute('data-time');
      }
      // Clear time error on selection
      const errEl = document.getElementById('timeError');
      if (errEl) errEl.classList.remove('visible');
    });
  });

  // Handle confirmation click
  const confirmBtn = document.getElementById('confirmAppointment');
  if (confirmBtn) {
    confirmBtn.addEventListener('click', (e) => {
      e.preventDefault();

      const dateOk = validateDate();
      const timeOk = validateTime();
      const reasonOk = validateReason();

      if (dateOk && timeOk && reasonOk) {
        navigateTo('call');
      } else {
        // Focus the first invalid field
        if (!dateOk) dateInput?.focus();
        else if (!reasonOk) document.getElementById('reason')?.focus();
      }
    });
  }

  // Handle back click
  const backBtn = document.querySelector('header button[aria-label="Volver"]');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      navigateTo('register');
    });
  }
}