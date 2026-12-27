export type Lang = 'es' | 'en';

export const homePath = (lang: Lang) => (lang === 'es' ? '/' : '/en/');
export const cvPath = (lang: Lang) => `/cv/Alejandro-Lozano-CV-${lang.toUpperCase()}.pdf`;

export const home = {
	es: {
		description: 'Portfolio de Alejandro Lozano, desarrollador Full Stack en Ourense: APIs, aplicaciones web y móviles.',
		navLabel: 'Navegación principal',
		nav: { projects: 'Proyectos', experience: 'Experiencia', stack: 'Stack', contact: 'Contacto' },
		switchLabel: 'View in English',
		availability: 'Disponible para nuevos retos',
		title: 'Construyo productos digitales',
		titleEmphasis: 'que funcionan.',
		intro: 'Soy Alejandro, desarrollador Full Stack en Ourense. Trabajo de extremo a extremo: APIs, bases de datos, interfaces web y aplicaciones móviles.',
		cta: 'Ver proyectos',
		cv: 'Descargar CV',
		status: 'build correcto',
		projects: { label: '01 / Proyectos', title: 'Ideas llevadas a', emphasis: 'la práctica.' },
		experience: { label: '02 / Experiencia', title: 'Dónde he', emphasis: 'trabajado.' },
		stack: { label: '03 / Stack', title: 'Herramientas para', emphasis: 'dar forma', suffix: 'a las ideas.', languages: 'Idiomas' },
		contact: { label: '04 / Contacto', title: '¿Tienes algo en', emphasis: 'mente?' },
		source: 'Código fuente',
		top: 'Volver arriba ↑',
	},
	en: {
		description: 'Portfolio of Alejandro Lozano, a Full Stack Developer in Ourense, Spain: APIs, web applications, and mobile apps.',
		navLabel: 'Main navigation',
		nav: { projects: 'Projects', experience: 'Experience', stack: 'Stack', contact: 'Contact' },
		switchLabel: 'Ver en español',
		availability: 'Available for new opportunities',
		title: 'I build digital products',
		titleEmphasis: 'that work.',
		intro: 'I am Alejandro, a Full Stack Developer based in Ourense, Spain. I work end to end: APIs, databases, web interfaces, and mobile apps.',
		cta: 'View projects',
		cv: 'Download CV',
		status: 'build successful',
		projects: { label: '01 / Projects', title: 'Ideas put into', emphasis: 'practice.' },
		experience: { label: '02 / Experience', title: 'Where I have', emphasis: 'worked.' },
		stack: { label: '03 / Stack', title: 'Tools to', emphasis: 'shape', suffix: 'ideas.', languages: 'Languages' },
		contact: { label: '04 / Contact', title: 'Have something in', emphasis: 'mind?' },
		source: 'Source code',
		top: 'Back to top ↑',
	},
} as const;
