// npm run pdf                    pick a resume from a list
// npm run pdf piano              make the resume that best matches "piano"
// npm run pdf all                make every resume
// Options (after the name):
//   --out <folder>               where to save (default: ./pdf)
//   --name <file name>           file name, for a single resume (default: YuFu_<Resume>.pdf)
//
// It builds the app, opens each resume in headless Chrome and prints it to PDF.
// The list of resumes is read from the page's menu, so new resumes show up here
// as soon as they're added to src/resumes.js.

import { execSync } from 'child_process';
import fs from 'fs';
import http from 'http';
import os from 'os';
import path from 'path';
import readline from 'readline';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// What gets hidden or flattened so only the white page is printed.
const PRINT_CSS = `
  @page { size: A4; margin: 0; }
  html, body { margin: 0; background: white; }
  #pdfButton, .resume-menu { display: none !important; }
  .main { background: white; }
  .page { margin: 0 !important; }
  .page-width-controller { vertical-align: top; } /* else the space under this inline-block spills onto a 2nd page */
  .page-content-container { border: none !important; }
`;

function parseArgs(argv) {
  const args = { query: null, out: path.join(ROOT, 'pdf'), name: null };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out') args.out = path.resolve(argv[++i]);
    else if (argv[i] === '--name') args.name = argv[++i];
    else args.query = argv[i];
  }
  return args;
}

function build() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'resume-build-'));
  console.log('Building the app...');
  execSync('npx react-scripts build', {
    cwd: ROOT,
    stdio: 'ignore',
    env: { ...process.env, BUILD_PATH: dir, GENERATE_SOURCEMAP: 'false' },
  });
  return dir;
}

// Serves the build. Any address that isn't a file gets index.html,
// so localhost/pianoteacher works like it does with npm start.
function serve(dir) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
                  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
                  '.json': 'application/json', '.ico': 'image/x-icon' };
  const server = http.createServer((req, res) => {
    let file = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
    if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      file = path.join(dir, 'index.html');
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

const simplify = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');

// True if every letter of the query appears in order, e.g. "ptch" in "pianoteacher".
const inOrder = (query, text) => {
  let i = 0;
  for (const c of text) if (c === query[i]) i++;
  return i === query.length;
};

function match(resumes, query) {
  const q = simplify(query);
  const keys = r => [simplify(r.path), simplify(r.label)];
  const tests = [
    r => keys(r).some(k => k === q),
    r => keys(r).some(k => k.startsWith(q)),
    r => keys(r).some(k => k.includes(q)),
    r => keys(r).some(k => inOrder(q, k)),
  ];
  for (const test of tests) {
    const found = resumes.filter(test);
    if (found.length) return found;
  }
  return [];
}

function ask(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise(resolve => rl.question(question, answer => { rl.close(); resolve(answer.trim()); }));
}

async function pick(resumes, query) {
  if (!query) {
    console.log('\nWhich resume?');
    resumes.forEach((r, i) => console.log(`  ${i + 1}. ${r.label}`));
    console.log(`  a. All`);
    query = await ask('> ');
    const n = Number(query);
    if (Number.isInteger(n) && n >= 1 && n <= resumes.length) return [resumes[n - 1]];
  }
  if (['a', 'all'].includes(query.toLowerCase())) return resumes;

  const found = match(resumes, query);
  if (found.length === 1) return found;
  const list = resumes.map(r => r.path).join(', ');
  if (!found.length) throw new Error(`No resume matches "${query}". Resumes: ${list}`);
  throw new Error(`"${query}" matches more than one: ${found.map(r => r.path).join(', ')}`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const dir = build();
  const server = await serve(dir);
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await puppeteer.launch();

  try {
    const page = await browser.newPage();
    await page.goto(base, { waitUntil: 'networkidle0' });
    const resumes = await page.$$eval('.resume-menu a', links =>
      links.map(a => ({ path: a.getAttribute('href').replace(/^\//, ''), label: a.textContent.trim() })));

    const chosen = await pick(resumes, args.query);
    if (args.name && chosen.length > 1) throw new Error('--name only works with one resume.');

    fs.mkdirSync(args.out, { recursive: true });
    for (const r of chosen) {
      let file = args.name || `YuFu_${r.label.replace(/\s+/g, '')}.pdf`;
      if (!file.toLowerCase().endsWith('.pdf')) file += '.pdf';
      const target = path.join(args.out, file);

      await page.goto(`${base}/${r.path}`, { waitUntil: 'networkidle0' });
      await page.addStyleTag({ content: PRINT_CSS });
      await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true });
      console.log(`Saved ${target}`);
    }
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
