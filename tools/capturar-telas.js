/*
 * Recaptura as telas do sistema usadas no site (assets/img/produto/*.webp).
 *
 * 1. No repositório do app (okaiquemota/app.forlabs), suba o Vite apontando para um Supabase de mentira:
 *      VITE_SUPABASE_URL=https://demo.supabase.co VITE_SUPABASE_ANON_KEY=demo npx vite --port 5174
 * 2. Aqui, com o Playwright instalado:
 *      TZ=America/Sao_Paulo node tools/capturar-telas.js [http://localhost:5174]
 *
 * Os dados vêm de tools/mock-supabase.js; nada sai para a internet.
 */
const path = require('path');
const { chromium } = require('playwright');
const { handle, session, hoje } = require('./mock-supabase.js');

const APP = process.argv[2] || 'http://localhost:5174';
const OUT = path.join(__dirname, '..', 'assets', 'img', 'produto');
const fs = require('fs');

async function abrir(browser, celular) {
  const base = { reducedMotion: 'reduce', locale: 'pt-BR', timezoneId: 'America/Sao_Paulo' };
  const ctx = await browser.newContext(celular
    ? { ...base, viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }
    : { ...base, viewport: { width: 1440, height: 860 }, deviceScaleFactor: 1 });
  await ctx.route('https://demo.supabase.co/**', handle);
  await ctx.addInitScript((s) => { localStorage.setItem('manter_sessao', 'true'); localStorage.setItem('sb-demo-auth-token', JSON.stringify(s)); }, session);
  const p = await ctx.newPage();
  await p.clock.setFixedTime(hoje);
  await p.goto(APP + '/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(1200);
  return p;
}
const esperar = (p) => p.waitForLoadState('networkidle').then(() => p.waitForTimeout(900));
const visivel = (loc) => loc.locator('visible=true').first();
const menu = (p, nome) => visivel(p.getByRole('button', { name: nome, exact: true })).click().then(() => esperar(p));
const abrirItem = (p, texto) => visivel(p.getByText(texto)).click().then(() => esperar(p));

// Salva em WebP usando o próprio Chromium (sem dependências além do Playwright)
async function salvar(p, nome) {
  const png = (await p.screenshot()).toString('base64');
  const webp = await p.evaluate(async (src) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + src; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    c.getContext('2d').drawImage(img, 0, 0);
    return c.toDataURL('image/webp', 0.82).split(',')[1];
  }, png);
  fs.writeFileSync(path.join(OUT, nome + '.webp'), Buffer.from(webp, 'base64'));
  console.log('ok', nome);
}

(async () => {
  const browser = await chromium.launch({ args: ['--lang=pt-BR'] });

  const p = await abrir(browser, false);
  await salvar(p, 'dashboard');
  await menu(p, 'Testes');
  await p.locator('select').first().selectOption('RESINAS'); await esperar(p);
  await salvar(p, 'testes-resinas');
  await menu(p, 'Pigmentos');
  await abrirItem(p, 'Dióxido de Titânio R-902');
  await salvar(p, 'pigmentos-ficha');
  await p.keyboard.press('Escape'); await esperar(p);
  await menu(p, 'Relatórios');
  // O Chromium headless mostra datas no formato americano; no navegador de quem usa o app aparece dd/mm/aaaa
  await p.evaluate(() => { const v = ['01/11/2026', '28/11/2026']; document.querySelectorAll('input[type=date]').forEach((el, i) => { el.type = 'text'; el.value = v[i] || ''; }); });
  await salvar(p, 'relatorios');

  const m = await abrir(browser, true);
  await salvar(m, 'mobile-dashboard');
  await menu(m, 'Testes');
  await abrirItem(m, 'Resina Acrílica Estirenada');
  await salvar(m, 'mobile-ficha');

  await browser.close();
})();
