export function getCallHTML() {
  return `<!DOCTYPE html>

<html class="h-full" lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Videoconsulta - MedConnect</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface-container-lowest": "#ffffff",
                        "on-error": "#ffffff",
                        "error-container": "#ffdad6",
                        "on-primary-fixed-variant": "#004a78",
                        "tertiary-fixed-dim": "#bfc8ce",
                        "on-secondary-fixed": "#00201c",
                        "surface-container-high": "#e6e8eb",
                        "surface-variant": "#e0e3e5",
                        "on-primary": "#ffffff",
                        "inverse-surface": "#2d3133",
                        "on-tertiary": "#ffffff",
                        "on-tertiary-fixed-variant": "#3f484e",
                        "on-primary-container": "#d9e9ff",
                        "background": "#f7fafc",
                        "surface-container-low": "#f1f4f6",
                        "on-background": "#181c1e",
                        "inverse-primary": "#9acbff",
                        "tertiary": "#485157",
                        "on-error-container": "#93000a",
                        "secondary-fixed-dim": "#6fd8c8",
                        "primary": "#005387",
                        "surface-tint": "#02629e",
                        "secondary-container": "#8cf5e4",
                        "surface-dim": "#d7dadd",
                        "inverse-on-surface": "#eef1f3",
                        "tertiary-fixed": "#dbe4eb",
                        "surface-container-highest": "#e0e3e5",
                        "tertiary-container": "#60696f",
                        "surface": "#f7fafc",
                        "primary-fixed-dim": "#9acbff",
                        "on-surface-variant": "#414750",
                        "on-surface": "#181c1e",
                        "on-tertiary-container": "#e0e9f0",
                        "primary-fixed": "#cfe5ff",
                        "outline-variant": "#c0c7d1",
                        "on-secondary": "#ffffff",
                        "primary-container": "#1b6ca8",
                        "on-secondary-fixed-variant": "#005048",
                        "surface-bright": "#f7fafc",
                        "secondary-fixed": "#8cf5e4",
                        "error": "#ba1a1a",
                        "on-primary-fixed": "#001d34",
                        "on-tertiary-fixed": "#141d22",
                        "surface-container": "#ebeef1",
                        "secondary": "#006a60",
                        "on-secondary-container": "#007166",
                        "outline": "#717881"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "stack-sm": "8px",
                        "margin-mobile": "20px",
                        "stack-lg": "32px",
                        "touch-target-min": "48px",
                        "stack-md": "16px",
                        "gutter": "16px"
                    },
                    "fontFamily": {
                        "headline-md": ["Atkinson Hyperlegible Next"],
                        "headline-lg": ["Atkinson Hyperlegible Next"],
                        "label-md": ["Atkinson Hyperlegible Next"],
                        "headline-lg-mobile": ["Atkinson Hyperlegible Next"],
                        "label-lg": ["Atkinson Hyperlegible Next"],
                        "body-lg": ["Atkinson Hyperlegible Next"],
                        "body-md": ["Atkinson Hyperlegible Next"],
                        "body-sm": ["Atkinson Hyperlegible Next"]
                    },
                    "fontSize": {
                        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
                        "headline-lg": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
                        "label-md": ["16px", { "lineHeight": "20px", "fontWeight": "600" }],
                        "headline-lg-mobile": ["28px", { "lineHeight": "36px", "fontWeight": "700" }],
                        "label-lg": ["18px", { "lineHeight": "24px", "fontWeight": "600" }],
                        "body-lg": ["20px", { "lineHeight": "30px", "fontWeight": "400" }],
                        "body-md": ["18px", { "lineHeight": "28px", "fontWeight": "400" }],
                        "body-sm": ["16px", { "lineHeight": "24px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body { font-family: 'Atkinson Hyperlegible Next', sans-serif; }
        /* Prevent body scrolling while in call */
        .video-active { overflow: hidden; }
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
    </style>
</head>
<body class="bg-background text-on-background h-full flex flex-col video-active">
<!-- TopAppBar Component -->
<header class="bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline flex items-center justify-between px-6 h-16 w-full shrink-0 z-10 shadow-sm relative">
<div class="flex items-center gap-4">
<!-- Brand Logo -->
<div class="font-headline-md text-headline-md text-primary dark:text-inverse-primary flex items-center gap-2">
<span class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">medical_services</span>
                MedConnect
            </div>
<div class="h-6 w-px bg-outline-variant mx-2 hidden sm:block"></div>
<div class="hidden sm:flex items-center gap-2 text-on-surface-variant">
<span class="material-symbols-outlined text-sm">lock</span>
<span class="font-body-sm text-body-sm">Conexión Segura</span>
</div>
</div>
<div class="flex items-center gap-4">
<!-- Time Elapsed -->
<div class="font-label-md text-label-md text-on-surface bg-surface-container-high px-3 py-1 rounded-full flex items-center gap-2">
<div class="w-2 h-2 rounded-full bg-error animate-pulse"></div>
                12:45
            </div>
<!-- Trailing Avatar -->
<div class="h-10 w-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-label-md text-label-md overflow-hidden ring-2 ring-surface-variant cursor-pointer hover:bg-surface-container-highest transition-colors">
<img alt="User Profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs7SYkN16wRjvfzmIBhNSTGMEASQSHSdoByMKppmWvCfsU7zIp-7_pTN3qvnvggmBVCTnfpzmpw4NjFABtYN4m1Vd_oLRNeNECRC7cwrDiWE3vSVA9GZRpoKSGEuJWnHo6_f2SACCD5vJCiA2FwybA4qfkSXypH8OUogKKOxftI3wJcuYA404Ccl9_YWII7NXQErA16awnRrUNfjYU2MF5ODhVnAPI9Rmb9Ff1PitzMAlpLCq-pzsqAIiPTAHhbELzv8V2CErX9L4"/>
</div>
</div>
</header>
<!-- Main Content Area: Split Layout -->
<main class="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
<!-- Video Canvas (Left/Main) -->
<section class="flex-1 bg-on-background relative flex flex-col overflow-hidden">
<!-- Remote Doctor Video (Immersive) -->
<div class="absolute inset-0 w-full h-full">
<img alt="Doctor" class="w-full h-full object-cover" data-alt="." src="medico-4.jpg"
<div class="absolute top-6 left-6 bg-surface/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm border border-outline-variant/30 flex items-center gap-3">
<span class="material-symbols-outlined text-primary">stethoscope</span>
<div>
<div class="font-label-md text-label-md text-on-surface">Dra. Elena Ramos</div>
<div class="font-body-sm text-body-sm text-on-surface-variant">Cardiología</div>
</div>
</div>
</div>
<!-- Self View (PIP) -->
<div class="absolute bottom-28 lg:bottom-6 right-6 w-48 aspect-video bg-surface-container-highest rounded-xl overflow-hidden shadow-lg border-2 border-surface-container-lowest z-20 transition-transform hover:scale-105 cursor-pointer">
<img alt="Tu cámara" class="w-full h-full object-cover" data-alt="A small picture-in-picture video feed showing a clear, well-lit view of a male patient in his late 30s sitting comfortably in a home environment. He looks attentive and relaxed. The lighting is warm and natural. The setting feels personal but tidy, contrasting slightly with the professional clinical background of the main video, emphasizing the remote nature of the consultation." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfMzBG9DprHJByr6mCwUm6RkXYIS8KJMbF6r9uN47GpPUQoMWcxZMWKYiBJtPbuqQegEobh_dx5j9GD24b43ZxBL3x4ue3REglmQV1oKE4DOrcQMh2WB4L7u7IvtXo8PiyAMaurIDxQSFFI8OpaGCYJYcGaJMawmTCdUbe9NEwWZZBQpMXaHFZahntfgh9J5XSyYSVNGrm1j3FndcN5wpVwnfOC0h3H7Ha3dkjf-XHQ8jlVcF6NUZs8UGcTv8hp3G0xTiZiOLaMG0"/>
<div class="absolute bottom-2 left-2 bg-inverse-surface/80 px-2 py-0.5 rounded font-body-sm text-body-sm text-on-tertiary text-xs">
                    Tú
                </div>
</div>
<!-- Floating Action Bar (Bottom Center) -->
<div class="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-surface/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-lg border border-outline-variant/50 z-20">
<!-- Mic Control -->
<button id="micBtn" class="flex flex-col items-center gap-1 group w-20">
<div id="micIconBg" class="w-12 h-12 rounded-full bg-surface-container-high group-hover:bg-surface-container-highest flex items-center justify-center transition-colors text-on-surface border border-outline-variant">
<span id="micIcon" class="material-symbols-outlined text-[24px]">mic</span>
</div>
<span id="micLabel" class="font-label-md text-[14px] text-on-surface-variant">Micrófono</span>
</button>
<!-- Camera Control -->
<button id="camBtn" class="flex flex-col items-center gap-1 group w-20">
<div id="camIconBg" class="w-12 h-12 rounded-full bg-surface-container-high group-hover:bg-surface-container-highest flex items-center justify-center transition-colors text-on-surface border border-outline-variant">
<span id="camIcon" class="material-symbols-outlined text-[24px]">videocam</span>
</div>
<span id="camLabel" class="font-label-md text-[14px] text-on-surface-variant">Cámara</span>
</button>
<!-- Chat Toggle (Mobile/Tablet focus, but kept here for structural alignment) -->
<button class="flex flex-col items-center gap-1 group w-20 lg:hidden" id="chatToggle">
<div class="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center transition-colors shadow-sm relative">
<span class="material-symbols-outlined text-[24px]">chat</span>
<span class="absolute top-0 right-0 w-3 h-3 bg-error rounded-full border-2 border-surface"></span>
</div>
<span class="font-label-md text-[14px] text-on-surface-variant">Chat</span>
</button>
<div class="w-px h-8 bg-outline-variant mx-2"></div>
<!-- End Call -->
<button id="endCallBtn" class="flex flex-col items-center gap-1 group">
<div class="w-14 h-14 rounded-full bg-error text-on-error hover:bg-[#93000a] flex items-center justify-center transition-colors shadow-md">
<span class="material-symbols-outlined text-[28px]">call_end</span>
</div>
<span class="font-label-md text-[14px] font-bold text-error">Finalizar</span>
</button>
</div>
</section>
<!-- Right Sidebar (Chat & Context) -->
<aside class="w-full lg:w-96 bg-surface border-l border-outline-variant flex flex-col h-full absolute lg:relative z-30 transition-transform duration-300 translate-x-full lg:translate-x-0 right-0" id="chatSidebar">
<!-- Sidebar Header -->
<div class="px-6 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-lowest shrink-0">
<h2 class="font-headline-md text-[20px] text-on-surface flex items-center gap-2">
<span class="material-symbols-outlined">chat</span>
                    Chat de la consulta
                </h2>
<button class="lg:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container text-on-surface-variant" id="closeChat">
<span class="material-symbols-outlined">close</span>
</button>
</div>
<!-- Context Banner (Optional - highlights empathetic design) -->
<div class="bg-primary-container/20 p-4 border-b border-outline-variant flex items-start gap-3 shrink-0">
<span class="material-symbols-outlined text-primary shrink-0 mt-0.5">info</span>
<p class="font-body-sm text-body-sm text-on-surface-variant">
                    Este chat es seguro y privado. Puede usarlo para compartir enlaces o aclarar términos médicos durante la llamada.
                </p>
</div>
<!-- Chat Messages Area -->
<div class="flex-1 overflow-y-auto p-6 flex flex-col gap-6 hide-scrollbar bg-surface-container-lowest">
<!-- Received Message -->
<div class="flex gap-3">
<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-label-md text-sm shrink-0">ER</div>
<div class="flex flex-col gap-1 max-w-[85%]">
<span class="font-label-md text-sm text-on-surface-variant">Dra. Elena Ramos • 12:30</span>
<div class="bg-surface-container-low text-on-surface p-3 rounded-2xl rounded-tl-sm font-body-md text-body-md shadow-sm border border-outline-variant/30">
                            Hola, ¿qué tal te has sentido con la nueva medicación esta semana?
                        </div>
</div>
</div>
<!-- Sent Message -->
<div class="flex gap-3 flex-row-reverse">
<div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant font-label-md text-sm shrink-0">TU</div>
<div class="flex flex-col gap-1 items-end max-w-[85%]">
<span class="font-label-md text-sm text-on-surface-variant">Tú • 12:32</span>
<div class="bg-primary-container text-on-primary-container p-3 rounded-2xl rounded-tr-sm font-body-md text-body-md shadow-sm">
                            Mucho mejor, los mareos por la mañana han desaparecido casi por completo.
                        </div>
</div>
</div>
<!-- Received Message with Attachment concept -->
<div class="flex gap-3">
<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-label-md text-sm shrink-0">ER</div>
<div class="flex flex-col gap-1 max-w-[85%]">
<span class="font-label-md text-sm text-on-surface-variant">Dra. Elena Ramos • 12:44</span>
<div class="bg-surface-container-low text-on-surface p-3 rounded-2xl rounded-tl-sm font-body-md text-body-md shadow-sm border border-outline-variant/30">
                            Me alegra escucharlo. Te voy a enviar por aquí el enlace al artículo sobre ejercicios de respiración que mencionamos.
                        </div>
<div class="bg-surface-container flex items-center gap-3 p-3 rounded-lg border border-outline-variant mt-1 cursor-pointer hover:bg-surface-container-high transition-colors">
<div class="bg-surface p-2 rounded text-primary border border-outline-variant/50">
<span class="material-symbols-outlined">description</span>
</div>
<div class="flex-1 min-w-0">
<p class="font-label-md text-sm text-on-surface truncate">Ejercicios_Respiracion_Guia.pdf</p>
<p class="font-body-sm text-xs text-on-surface-variant">PDF • 1.2 MB</p>
</div>
</div>
</div>
</div>
</div>
<!-- Chat Input Area -->
<div class="p-4 border-t border-outline-variant bg-surface-container-lowest shrink-0">
<div class="flex items-end gap-2 bg-surface-container-low rounded-xl p-2 border border-outline-variant focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all">
<button class="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors shrink-0 rounded-full hover:bg-surface-variant/50">
<span class="material-symbols-outlined">attach_file</span>
</button>
<textarea class="flex-1 bg-transparent border-none focus:ring-0 resize-none font-body-md text-body-md text-on-surface py-2 max-h-32 hide-scrollbar placeholder:text-outline" oninput="this.style.height = '';this.style.height = this.scrollHeight + 'px'" placeholder="Escribe un mensaje..." rows="1"></textarea>
<button class="w-10 h-10 flex items-center justify-center text-primary bg-primary-container/50 hover:bg-primary-container transition-colors shrink-0 rounded-full">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">send</span>
</button>
</div>
</div>
</aside>
</main>
</body></html>`;
}

export function initCall(navigateTo) {
  const chatToggleBtn = document.getElementById('chatToggle');
  const closeChatBtn = document.getElementById('closeChat');
  const chatSidebar = document.getElementById('chatSidebar');

  if (chatToggleBtn && closeChatBtn && chatSidebar) {
    chatToggleBtn.addEventListener('click', () => {
      chatSidebar.classList.remove('translate-x-full');
    });

    closeChatBtn.addEventListener('click', () => {
      chatSidebar.classList.add('translate-x-full');
    });
  }

  // Mic Toggle
  const micBtn = document.getElementById('micBtn');
  let micActive = true;
  if (micBtn) {
    micBtn.addEventListener('click', () => {
      micActive = !micActive;
      const icon = document.getElementById('micIcon');
      const bg = document.getElementById('micIconBg');
      const label = document.getElementById('micLabel');
      if (micActive) {
        icon.textContent = 'mic';
        bg.className = 'w-12 h-12 rounded-full bg-surface-container-high group-hover:bg-surface-container-highest flex items-center justify-center transition-colors text-on-surface border border-outline-variant';
        label.textContent = 'Micrófono';
      } else {
        icon.textContent = 'mic_off';
        bg.className = 'w-12 h-12 rounded-full bg-error-container flex items-center justify-center transition-colors text-error border border-error';
        label.textContent = 'Silenciado';
      }
    });
  }

  // Camera Toggle
  const camBtn = document.getElementById('camBtn');
  let camActive = true;
  if (camBtn) {
    camBtn.addEventListener('click', () => {
      camActive = !camActive;
      const icon = document.getElementById('camIcon');
      const bg = document.getElementById('camIconBg');
      const label = document.getElementById('camLabel');
      if (camActive) {
        icon.textContent = 'videocam';
        bg.className = 'w-12 h-12 rounded-full bg-surface-container-high group-hover:bg-surface-container-highest flex items-center justify-center transition-colors text-on-surface border border-outline-variant';
        label.textContent = 'Cámara';
      } else {
        icon.textContent = 'videocam_off';
        bg.className = 'w-12 h-12 rounded-full bg-error-container flex items-center justify-center transition-colors text-error border border-error';
        label.textContent = 'Apagada';
      }
    });
  }

  // End Call Navigation
  const endCallBtn = document.getElementById('endCallBtn');
  if (endCallBtn) {
    endCallBtn.addEventListener('click', () => {
      navigateTo('history');
    });
  }
}

