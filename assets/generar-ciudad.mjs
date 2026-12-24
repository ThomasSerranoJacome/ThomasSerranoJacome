import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const recentDays = 30;
const day = 86_400_000;
const format = new Intl.NumberFormat('es-CO');
const xml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
})[char]);

const palettes = {
  dia: {
    sky: '#f5f0ff', horizon: '#d9f7ef', text: '#21183d', accent: '#5b32a2', muted: '#4a4161',
    grid: '#756198', ridge: '#b9a4d4', sun: '#ffd7a9', tower: '#a48cdd', side: '#7868b4', roof: '#d5c6ff',
    window: '#5d4b8c', light: '#087c68', litRoof: '#91ead8', ground: '#e6e0f5',
  },
  noche: {
    sky: '#12122b', horizon: '#153440', text: '#fcf4ff', accent: '#cdbbff', muted: '#bdc9df',
    grid: '#8497b8', ridge: '#665c9b', sun: '#e1ccff', tower: '#4e4489', side: '#312e60', roof: '#8275c2',
    window: '#7772a7', light: '#8df4da', litRoof: '#a991ff', ground: '#1c223f',
  },
};

async function getGitHub(path, allowEmpty = false) {
  const url = new URL(path, 'https://api.github.com');
  if (url.origin !== 'https://api.github.com') throw new Error('Origen de GitHub inesperado');
  const headers = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
  if (allowEmpty && response.status === 409) return { data: [], links: {} };
  if (!response.ok) throw new Error(`GitHub respondió ${response.status} para ${url.pathname}`);
  const links = Object.fromEntries([...response.headers.get('link')?.matchAll(/<([^>]+)>; rel="([^"]+)"/g) ?? []]
    .map(([, link, relation]) => [relation, link]));
  return { data: await response.json(), links };
}

async function countCommits(repo) {
  const base = `/repos/${encodeURIComponent(repo.owner.login)}/${encodeURIComponent(repo.name)}/commits`;
  const first = await getGitHub(`${base}?per_page=1`, true);
  if (first.links.last) return Number(new URL(first.links.last).searchParams.get('page'));
  if (!first.links.next) return first.data.length;

  let total = 0;
  let path = `${base}?per_page=100`;
  while (path) {
    const page = await getGitHub(path, true);
    total += page.data.length;
    path = page.links.next;
  }
  return total;
}

async function collectRepositories(owner) {
  const repos = [];
  let path = `/users/${encodeURIComponent(owner)}/repos?type=owner&per_page=100`;
  while (path) {
    const page = await getGitHub(path);
    repos.push(...page.data.filter((repo) => !repo.private && !repo.fork && repo.name.toLowerCase() !== owner.toLowerCase()));
    path = page.links.next;
  }
  if (repos.length === 0) throw new Error('No se encontraron repositorios públicos de proyectos');

  const metrics = [];
  for (let offset = 0; offset < repos.length; offset += 6) {
    metrics.push(...await Promise.all(repos.slice(offset, offset + 6).map(async (repo) => ({
      name: repo.name,
      commits: await countCommits(repo),
      pushedAt: repo.pushed_at,
    }))));
  }
  return metrics;
}

function layout(repos, now) {
  const columns = Math.ceil(Math.sqrt(repos.length * 4));
  const rows = Math.ceil(repos.length / columns);
  const highest = Math.max(1, ...repos.map(({ commits }) => commits));
  const spacing = 480 / (columns + 0.6);
  const width = Math.min(33, spacing * 0.67);
  const depth = width * 0.36;
  const slope = depth * 0.53;
  const rowSpacing = Math.min(35, 96 / rows);
  const rowShift = Math.min(17, 54 / rows);
  const sorted = [...repos].sort((a, b) => b.commits - a.commits || a.name.localeCompare(b.name));

  return sorted.map((repo, index) => {
    const row = Math.floor(index / columns);
    const col = index % columns;
    const x = 444 + col * spacing + row * rowShift;
    const y = 353 - (rows - 1 - row) * rowSpacing;
    const height = 13 + 146 * Math.log1p(repo.commits) / Math.log1p(highest);
    return { ...repo, x, y, width, depth, slope, height, row, col,
      active: repo.commits > 0 && Date.parse(repo.pushedAt) >= now - recentDays * day };
  });
}

function building(tower, palette, index) {
  const { x, y, width, depth, slope, height, active } = tower;
  const top = y - height;
  const end = x + width;
  const windows = [];
  const windowWidth = width * 0.17;
  for (let floor = 9; floor < height - 5; floor += 12) {
    for (const position of [0.19, 0.57]) {
      windows.push(`<rect x="${x + width * position}" y="${top + floor}" width="${windowWidth}" height="4" rx="1"/>`);
    }
  }
  return `<g><title>${xml(tower.name)} · ${tower.commits} commits${active ? ' · actividad reciente' : ''}</title>
    <path d="M${x} ${top}h${width}v${height}h${-width}Z" fill="${palette.tower}"/>
    <path d="M${end} ${top}l${depth} ${-slope}v${height}l${-depth} ${slope}Z" fill="${palette.side}"/>
    <path d="M${x} ${top}l${depth} ${-slope}h${width}l${-depth} ${slope}Z" fill="${active ? palette.litRoof : palette.roof}"/>
    <g ${active ? `class="windows" style="animation-delay:${(index % 7) * -0.59}s"` : ''} fill="${active ? palette.light : palette.window}">${windows.join('')}</g>
  </g>`;
}

export function renderCity(repos, now, scene) {
  const p = palettes[scene];
  const towers = layout(repos, now);
  const active = towers.filter((tower) => tower.active).length;
  const total = repos.reduce((sum, repo) => sum + repo.commits, 0);
  const sky = scene === 'noche'
    ? '<circle cx="878" cy="118" r="66" fill="#e4d1ff" opacity=".84"/><path d="M925 68a66 66 0 0 1-87 99 66 66 0 0 0 87-99Z" fill="#9c8dc9" opacity=".58"/>'
    : `<circle cx="878" cy="118" r="66" fill="${p.sun}"/><circle cx="878" cy="118" r="80" fill="none" stroke="${p.sun}" stroke-width="2"/>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="415" viewBox="0 0 1040 415" role="img" aria-labelledby="titulo descripcion">
  <title id="titulo">Thomas Serrano Jácome · Ciudad de código</title>
  <desc id="descripcion">${repos.length} edificios para ${repos.length} repositorios públicos. La altura refleja los commits de la rama predeterminada, y ${active} edificios tienen actividad en los últimos ${recentDays} días.</desc>
  <defs>
    <clipPath id="border"><rect width="1040" height="415" rx="24"/></clipPath>
    <linearGradient id="sky" x1="0" x2="1" y2="1"><stop stop-color="${p.sky}"/><stop offset="1" stop-color="${p.horizon}"/></linearGradient>
    <pattern id="lines" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="${p.grid}" stroke-opacity=".14"/></pattern>
    <style>
      text { font-family: system-ui, 'Segoe UI', sans-serif; }
      .mono { font-family: Consolas, monospace; }
      .windows { animation: brillar 5s ease-in-out infinite; }
      .satellite { animation: orbitar 11s linear infinite; }
      @keyframes brillar { 0%,100% { opacity:.64 } 49% { opacity:1 } }
      @keyframes orbitar { 0%, 12% { transform:translate(0,0);opacity:0 } 19% { opacity:1 } 78% { opacity:1 } 96%,100% { transform:translate(237px,-31px);opacity:0 } }
      @media (prefers-reduced-motion: reduce) { .windows,.satellite { animation:none; } .satellite { display:none; } }
    </style>
  </defs>
  <g clip-path="url(#border)">
    <rect width="1040" height="415" fill="url(#sky)"/>
    <path d="M418 0H1040V415H373Z" fill="url(#lines)"/>
    ${sky}
    <path d="M408 272l103-52 53 20 97-79 75 28 36-21 75 67 71-11 122 57v108H408Z" fill="${p.ridge}" opacity=".22"/>
    <path d="M419 336l525-54 96 57-565 52Z" fill="${p.ground}" stroke="${p.grid}" stroke-opacity=".32"/>
    <path d="M444 361l541-56m-512 72 542-54m-518 63 542-52M480 330l77 52m-1-60 77 52m-1-60 77 52m-1-60 77 52m-1-60 77 52m-1-60 77 52" fill="none" stroke="${p.grid}" opacity=".22"/>
    <path d="M553 153L790 122" stroke="${p.grid}" opacity=".32" stroke-dasharray="3 7"/>
    <circle class="satellite" cx="553" cy="153" r="3.5" fill="${p.accent}"/>
    ${towers.map((tower, index) => building(tower, p, index)).join('\n    ')}
    <text x="47" y="80" class="mono" font-weight="700" letter-spacing="2.8" font-size="17" fill="${p.accent}">CIUDAD DE CÓDIGO</text>
    <text x="43" y="161" fill="${p.text}" font-size="77" font-weight="800" letter-spacing="-4">Thomas</text>
    <text x="46" y="220" fill="${p.accent}" font-size="49" font-weight="760" letter-spacing="-2.3">Serrano Jácome</text>
    <text x="48" y="266" fill="${p.text}" font-size="20" font-weight="650">Backend, datos y automatización</text>
    <text x="48" y="294" fill="${p.muted}" font-size="17">Bucaramanga, Colombia</text>
    <path d="M48 315h320" stroke="${p.grid}" opacity=".45"/>
    <text x="48" y="351" fill="${p.text}" font-size="20" font-weight="740">${format.format(repos.length)} <tspan font-size="15" font-weight="450" fill="${p.muted}">repos públicos</tspan></text>
    <text x="219" y="351" fill="${p.text}" font-size="20" font-weight="740">${format.format(total)} <tspan font-size="15" font-weight="450" fill="${p.muted}">commits</tspan></text>
  </g>
  <rect x=".5" y=".5" width="1039" height="414" rx="23.5" fill="none" stroke="${p.grid}" stroke-opacity=".4"/>
</svg>\n`;
}

function cuboid(x, y, z, width, depth, height) {
  const vertices = [[0, 0, 0], [width, 0, 0], [width, depth, 0], [0, depth, 0],
    [0, 0, height], [width, 0, height], [width, depth, height], [0, depth, height]];
  const faces = [[0, 0, -1, 0, 3, 2, 1], [0, 0, 1, 4, 5, 6, 7], [0, -1, 0, 0, 1, 5, 4],
    [1, 0, 0, 1, 2, 6, 5], [0, 1, 0, 2, 3, 7, 6], [-1, 0, 0, 3, 0, 4, 7]];
  return faces.flatMap(([nx, ny, nz, a, b, c, d]) => [[a, b, c], [a, c, d]].map((triangle) => {
    const rows = triangle.map((index) => {
      const [dx, dy, dz] = vertices[index];
      return `      vertex ${x + dx} ${y + dy} ${(z + dz).toFixed(2)}`;
    });
    return [`  facet normal ${nx} ${ny} ${nz}`, '    outer loop', ...rows, '    endloop', '  endfacet'].join('\n');
  })).join('\n');
}

export function renderModel(repos, now) {
  const towers = layout(repos, now);
  const width = Math.max(...towers.map((tower) => tower.col)) * 10 + 13;
  const depth = Math.max(...towers.map((tower) => tower.row)) * 11 + 12;
  const blocks = [cuboid(0, 0, 0, width, depth, 1.5),
    ...towers.map(({ row, col, height }) => cuboid(3 + col * 10, 3 + row * 11, 1.5, 7, 6, height / 5))];
  return `solid ciudad_de_codigo\n${blocks.join('\n')}\nendsolid ciudad_de_codigo\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const owner = process.argv[2];
  if (!owner || !/^[a-zA-Z0-9-]+$/.test(owner)) throw new Error('Indica el usuario de GitHub');
  const repos = await collectRepositories(owner);
  const now = Date.now();
  const folder = process.argv[3] ?? 'assets';
  await mkdir(folder, { recursive: true });
  await Promise.all([
    ...Object.keys(palettes).map((scene) => writeFile(join(folder, `ciudad-${scene}.svg`), renderCity(repos, now, scene))),
    writeFile(join(folder, 'ciudad.stl'), renderModel(repos, now)),
  ]);
  console.log(`Ciudad generada con ${repos.length} repositorios públicos.`);
}
