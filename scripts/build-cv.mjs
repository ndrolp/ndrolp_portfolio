// Prints the built /cv/<lang>/ pages to PDF, in public/ (kept) and dist/ (this build).
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chromium = process.env.CHROMIUM ?? 'chromium';
mkdirSync('public/cv', { recursive: true });

for (const lang of ['es', 'en']) {
	const name = `Alejandro-Lozano-CV-${lang.toUpperCase()}.pdf`;
	const output = resolve('public/cv', name);
	execFileSync(chromium, [
		'--headless',
		'--disable-gpu',
		'--no-pdf-header-footer',
		'--virtual-time-budget=10000',
		`--print-to-pdf=${output}`,
		pathToFileURL(resolve(`dist/cv/${lang}/index.html`)).href,
	], { stdio: 'ignore' });
	copyFileSync(output, resolve('dist/cv', name));
	console.log(`public/cv/${name}`);
}
