export function getHistoryHTML() {
  return `<!DOCTYPE html>

<html lang="es"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Historial Médico - MedConnect</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:ital,wght@0,400;0,600;0,700;1,400&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "primary-fixed-dim": "#9acbff",
                        "on-secondary-fixed": "#00201c",
                        "error-container": "#ffdad6",
                        "surface-container-lowest": "#ffffff",
                        "on-primary-fixed": "#001d34",
                        "on-tertiary": "#ffffff",
                        "background": "#f7fafc",
                        "primary-container": "#1b6ca8",
                        "surface": "#f7fafc",
                        "surface-container-high": "#e6e8eb",
                        "primary": "#005387",
                        "on-background": "#181c1e",
                        "surface-variant": "#e0e3e5",
                        "outline": "#717881",
                        "on-tertiary-fixed": "#141d22",
                        "error": "#ba1a1a",
                        "tertiary-fixed": "#dbe4eb",
                        "on-secondary-container": "#007166",
                        "surface-tint": "#02629e",
                        "surface-container-highest": "#e0e3e5",
                        "secondary-container": "#8cf5e4",
                        "on-surface-variant": "#414750",
                        "tertiary": "#485157",
                        "on-primary-container": "#d9e9ff",
                        "on-primary-fixed-variant": "#004a78",
                        "outline-variant": "#c0c7d1",
                        "inverse-primary": "#9acbff",
                        "on-tertiary-container": "#e0e9f0",
                        "surface-dim": "#d7dadd",
                        "on-secondary": "#ffffff",
                        "secondary-fixed-dim": "#6fd8c8",
                        "on-surface": "#181c1e",
                        "inverse-surface": "#2d3133",
                        "on-error": "#ffffff",
                        "surface-container-low": "#f1f4f6",
                        "secondary": "#006a60",
                        "inverse-on-surface": "#eef1f3",
                        "on-tertiary-fixed-variant": "#3f484e",
                        "primary-fixed": "#cfe5ff",
                        "on-primary": "#ffffff",
                        "surface-bright": "#f7fafc",
                        "tertiary-fixed-dim": "#bfc8ce",
                        "surface-container": "#ebeef1",
                        "on-error-container": "#93000a",
                        "secondary-fixed": "#8cf5e4",
                        "on-secondary-fixed-variant": "#005048",
                        "tertiary-container": "#60696f"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "gutter": "16px",
                        "stack-sm": "8px",
                        "stack-md": "16px",
                        "stack-lg": "32px",
                        "touch-target-min": "48px",
                        "margin-mobile": "20px"
                    },
                    "fontFamily": {
                        "body-lg": ["Atkinson Hyperlegible Next"],
                        "label-md": ["Atkinson Hyperlegible Next"],
                        "headline-md": ["Atkinson Hyperlegible Next"],
                        "headline-lg-mobile": ["Atkinson Hyperlegible Next"],
                        "headline-lg": ["Atkinson Hyperlegible Next"],
                        "body-sm": ["Atkinson Hyperlegible Next"],
                        "body-md": ["Atkinson Hyperlegible Next"],
                        "label-lg": ["Atkinson Hyperlegible Next"]
                    },
                    "fontSize": {
                        "body-lg": ["20px", {"lineHeight": "30px", "fontWeight": "400"}],
                        "label-md": ["16px", {"lineHeight": "20px", "fontWeight": "600"}],
                        "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
                        "headline-lg-mobile": ["28px", {"lineHeight": "36px", "fontWeight": "700"}],
                        "headline-lg": ["32px", {"lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
                        "body-sm": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
                        "body-md": ["18px", {"lineHeight": "28px", "fontWeight": "400"}],
                        "label-lg": ["18px", {"lineHeight": "24px", "fontWeight": "600"}]
                    }
                }
            }
        }
    </script>
<style>
        body { font-family: 'Atkinson Hyperlegible Next', sans-serif; }
    </style>
</head>
<body class="bg-background text-on-background min-h-screen flex flex-col">
<!-- TopAppBar -->
<header class="bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline flex items-center justify-between px-margin-mobile h-touch-target-min w-full  top-0 z-50">
<div class="flex items-center gap-4">
<span id="historyBackBtn" class="material-symbols-outlined text-primary dark:text-inverse-primary cursor-pointer hover:bg-surface-container-low dark:hover:bg-surface-container-highest rounded-full p-2" style="font-variation-settings: 'FILL' 0;">arrow_back</span>
<span class="material-symbols-outlined text-primary text-3xl" data-weight="fill" style="font-variation-settings: 'FILL' 1;">medical_services</span>
<h1 class="font-headline-md text-headline-md text-primary dark:text-inverse-primary">MedConnect</h1>
</div>
<nav class="hidden md:flex gap-8">
<a id="navHome" class="text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-highest px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined">home</span>
                Inicio
            </a>
<a id="navAppointments" class="text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-highest px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined">calendar_today</span>
                Agendar Cita
            </a>
<a class="text-primary dark:text-inverse-primary font-bold bg-surface-container-low px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">history</span>
                Historia Médica
            </a>
<a class="text-on-surface-variant dark:text-surface-variant hover:bg-surface-container-low dark:hover:bg-surface-container-highest px-4 py-2 rounded-lg font-label-md text-label-md flex items-center gap-2" href="#">
<span class="material-symbols-outlined">videocam</span>
                Videollamadas
            </a>
</nav>
<div class="flex items-center gap-2">
<span class="font-label-md text-label-md text-on-surface hidden sm:block pr-3">Hola, Juan!</span>
<div class="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center overflow-hidden">
<img alt="User Avatar" class="w-full h-full object-cover" src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"/>
</div>
</div>
</header>
<main class="flex-1 w-full max-w-7xl mx-auto px-margin-mobile py-stack-lg flex flex-col gap-stack-lg">
<div class="flex items-center justify-between">
<h2 class="font-headline-lg text-headline-lg text-on-background">Historial Médico</h2>
<button class="bg-primary text-on-primary font-label-md text-label-md px-6 h-[56px] rounded-lg flex items-center gap-2 hover:bg-surface-tint transition-colors shadow-sm">
<span class="material-symbols-outlined">download</span>
                Descargar Historial Completo
            </button>
</div>
<div class="grid grid-cols-1 lg:grid-cols-3 gap-stack-lg">
<!-- Left Column: Consultas Anteriores -->
<section class="lg:col-span-2 flex flex-col gap-stack-md">
<h3 class="font-headline-md text-headline-md text-on-background border-b border-outline-variant pb-2">Consultas Anteriores</h3>
<div class="grid grid-cols-1 gap-stack-md">
<!-- Consultation Card 1 -->
<div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-stack-sm hover:bg-surface-container-low transition-colors">
<div class="flex justify-between items-start">
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center overflow-hidden">
<img alt="Dr. Elena Rojas" class="w-full h-full object-cover" src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"/>
</div>
<div>
<h4 class="font-label-lg text-label-lg text-on-background">Dra. Elena Rojas</h4>
<p class="font-body-sm text-body-sm text-on-surface-variant">Cardiología</p>
</div>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">12 Oct 2023</span>
</div>
<p class="font-body-md text-body-md text-on-background mt-2">Revisión anual. Presión arterial ligeramente elevada. Se recomendó dieta baja en sodio y ejercicio moderado.</p>
<div class="mt-2 flex justify-end">
<button class="border-2 border-secondary text-secondary font-label-md text-label-md px-4 h-[48px] rounded-lg flex items-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-colors">
<span class="material-symbols-outlined">visibility</span>
                                Ver Detalles
                            </button>
</div>
</div>
<!-- Consultation Card 2 -->
<div class="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col gap-stack-sm hover:bg-surface-container-low transition-colors">
<div class="flex justify-between items-start">
<div class="flex items-center gap-4">
<div class="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center overflow-hidden">
<img alt="Dr. Carlos Mendoza" class="w-full h-full object-cover" src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"/>
</div>
<div>
<h4 class="font-label-lg text-label-lg text-on-background">Dr. Carlos Mendoza</h4>
<p class="font-body-sm text-body-sm text-on-surface-variant">Medicina General</p>
</div>
</div>
<span class="font-body-sm text-body-sm text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">05 Sep 2023</span>
</div>
<p class="font-body-md text-body-md text-on-background mt-2">Consulta por síntomas de resfriado común. Se prescribió descanso e hidratación abundante. No se detectaron complicaciones.</p>
<div class="mt-2 flex justify-end">
<button class="border-2 border-secondary text-secondary font-label-md text-label-md px-4 h-[48px] rounded-lg flex items-center gap-2 hover:bg-secondary-container hover:text-on-secondary-container transition-colors">
<span class="material-symbols-outlined">visibility</span>
                                Ver Detalles
                            </button>
</div>
</div>
</div>
</section>
<!-- Right Column: Documentos Clínicos -->
<aside class="flex flex-col gap-stack-md">
<h3 class="font-headline-md text-headline-md text-on-background border-b border-outline-variant pb-2">Documentos Clínicos</h3>
<!-- Upload Zone -->
<div class="border-2 border-dashed border-primary bg-primary-fixed-dim/20 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-primary-fixed-dim/30 transition-colors h-[200px]">
<span class="material-symbols-outlined text-primary text-4xl mb-4">cloud_upload</span>
<p class="font-label-lg text-label-lg text-primary">Toque o arrastre aquí</p>
<p class="font-body-sm text-body-sm text-on-surface-variant mt-2">Formatos soportados: PDF, JPG, PNG (Max. 10MB)</p>
</div>
<!-- Document List -->
<div class="flex flex-col gap-4 mt-4">
<h4 class="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Archivos Recientes</h4>
<!-- Uploading Item -->
<div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex flex-col gap-2">
<div class="flex items-center justify-between">
<div class="flex items-center gap-3 overflow-hidden">
<span class="material-symbols-outlined text-primary">description</span>
<span class="font-body-md text-body-md text-on-background truncate">Analisis_Sangre_Oct23.pdf</span>
</div>
<span class="font-label-md text-label-md text-primary">65%</span>
</div>
<div class="w-full bg-surface-container-high rounded-full h-2">
<div class="bg-primary h-2 rounded-full" style="width: 65%"></div>
</div>
</div>
<!-- Completed Item 1 -->
<div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer">
<div class="flex items-center gap-3 overflow-hidden">
<span class="material-symbols-outlined text-secondary">image</span>
<span class="font-body-md text-body-md text-on-background truncate">Radiografia_Torax.jpg</span>
</div>
<button class="text-on-surface-variant hover:text-primary">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
<!-- Completed Item 2 -->
<div class="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer">
<div class="flex items-center gap-3 overflow-hidden">
<span class="material-symbols-outlined text-primary">description</span>
<span class="font-body-md text-body-md text-on-background truncate">Receta_Cardiologia.pdf</span>
</div>
<button class="text-on-surface-variant hover:text-primary">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
</div>
</aside>
</div>
</main>
</body></html>`;
}

export function initHistory(navigateTo) {
  const backBtn = document.getElementById('historyBackBtn');
  const navHome = document.getElementById('navHome');
  const navAppointments = document.getElementById('navAppointments');

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      navigateTo('call');
    });
  }

  if (navHome) {
    navHome.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('home');
    });
  }

  if (navAppointments) {
    navAppointments.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('appointment');
    });
  }
}
