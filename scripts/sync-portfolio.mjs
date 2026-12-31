import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const check = args.includes('--check');
const source = resolve(args.find((arg) => !arg.startsWith('--')) ?? join(root, '..', 'Portfolio'));
const decode = (value) => value.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"');
const plain = (value) => decode(value.replace(/<[^>]*>/g, '').trim());
const required = (value, label) => {
  if (!value) throw new Error(`Cannot sync: missing ${label}. Review the freelance HTML structure.`);
  return value;
};
// Import presentation facts only. Corporate case studies remain reviewed, authored content.
const html = await readFile(join(source, 'index.html'), 'utf8');
const snapshot = { projects: {} };
const assets = [];
const destination = join(root, 'lib', 'freelance-snapshot.json');
const existing = await readFile(destination, 'utf8').catch(() => '');
const previous = JSON.parse(existing || '{}');
for (const id of ['alumni', 'alder']) {
  // The freelance page shows each project on its "desk": a screenshot and a note with the demo link.
  const item = required(html.match(new RegExp(`<article class="desk-item" id="desk-${id}"[^>]*>([\\s\\S]*?)<\\/article>`))?.[1], `${id} desk entry`);
  const imageTag = required(item.match(/<div class="laptop">(<img\b[^>]*>)/)?.[1], `${id} screenshot`);
  const image = basename(required(imageTag.match(/src="assets\/optimized\/([^"/]+)"/)?.[1], `${id} image path`));
  const liveUrl = required(item.match(/<div class="desk-note">[\s\S]*?<a href="(https:[^"]+)"/)?.[1], `${id} live demo`);
  // The desk's image descriptions are short, so keep the fuller one while the screenshot is the same.
  const before = previous.projects?.[id];
  snapshot.projects[id] = {
    name: plain(required(item.match(/<h3>(.*?)<\/h3>/)?.[1], `${id} name`)),
    image: `/project-images/${image}`,
    imageAlt: before?.image === `/project-images/${image}` ? before.imageAlt
      : decode(required(imageTag.match(/alt="([^"]+)"/)?.[1], `${id} image description`)),
    liveUrl: decode(liveUrl),
  };
  assets.push([join(source, 'assets', 'optimized', image), join(root, 'public', 'project-images', image)]);
}

// Only projects are synced. Everything else in the snapshot belongs to this site and is edited here.
snapshot.technologyGroups = previous.technologyGroups ?? [];
const output = `${JSON.stringify(snapshot, null, 2)}\n`;
if (check) {
  if (existing !== output) throw new Error('Portfolio content is out of sync. Run npm run sync:portfolio and review the changes.');
  for (const [from, to] of assets) {
    const original = await readFile(from);
    const copied = await readFile(to).catch(() => Buffer.alloc(0));
    if (!original.equals(copied)) throw new Error(`Asset is out of sync: ${to}`);
  }
  console.log('Recent projects and their screenshots match the freelance portfolio.');
} else {
  for (const [from, to] of assets) {
    await mkdir(dirname(to), { recursive: true });
    await copyFile(from, to);
  }
  if (existing !== output) await writeFile(destination, output);
  console.log(`Synced 2 recent projects and ${assets.length} screenshots. Review case-study copy separately before publishing.`);
}
