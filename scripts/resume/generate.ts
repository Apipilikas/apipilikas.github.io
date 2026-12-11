import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { chromium, Browser } from 'playwright';
import { Language } from '../../src/contexts';
import { Resume } from './Resume';

const isPreviewMode = process.argv.includes("--preview");

async function generateResumes() {
    console.log("> Generating Resumes ...")

    const outPath = path.resolve('public/resumes');
    fs.mkdirSync(outPath, { recursive: true });

    const browser = await chromium.launch();

    for (const language of Language.getLanguages()) {
        const finalPath = path.join(outPath, `Evangelos_Pipilikas_CV_${language.id}.pdf`);
        await generateResume(browser, language, finalPath);
    }

  await browser.close();
}

async function generateResume(browser: Browser, language: Language, finalPath: string) {
    const html =
      '<!DOCTYPE html>' +
      renderToStaticMarkup(React.createElement(Resume, { language: language }));

    if (isPreviewMode) {
        console.log(`> Generating preview file (${language.id}) ...`)
        const previewPath = path.resolve("public/resumes");
        fs.mkdirSync(previewPath, { recursive: true });
        fs.writeFileSync(path.join(previewPath, `preview_${language.id}.html`), html);

        return Promise.resolve();
    } else {
        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: 'networkidle' });
        await page.evaluateHandle('document.fonts.ready');
    
        await page.pdf({
            path: finalPath,
            format: 'A4',
            printBackground: true,
        });
    
        console.log(`> Exported resume to ${finalPath}`);
        return page.close();
    }
}

generateResumes();