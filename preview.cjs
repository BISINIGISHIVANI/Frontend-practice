const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const markdown = require('markdown-it')({ html: false });
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 3001);
const notesDirectory = process.env.FOUNDATION_NOTES_DIRECTORY ?? __dirname;
const title = process.env.FOUNDATION_NOTES_TITLE ?? 'Foundation Notes';
const quizDirectory = process.env.FOUNDATION_QUIZ_DIRECTORY;
const paperOneCourse = process.env.FOUNDATION_PAPER_I_COURSE;
const assetTypes = new Map([
  ['/listen.js', 'text/javascript'],
  ['/notes.css', 'text/css']
]);

function label(file) {
  return file.replace(/_(?:Pro_)?Notion_.*\.md$|\.md$/i, '').replaceAll('_', ' ');
}

function link(href, name, active) {
  return `<a href="${href}"${active ? ' aria-current="page"' : ''}>${markdown.utils.escapeHtml(name)}</a>`;
}

function noteLink(file, name, selected) {
  return link(`/?file=${encodeURIComponent(file)}`, name, file === selected);
}

async function civilNavigation(notes, selected) {
  const paperNotes = new Set(notes.filter(file => file.startsWith('Paper_I_')));
  paperNotes.delete(paperOneCourse);
  const sections = new Map();
  const source = await fs.readFile(path.join(notesDirectory, paperOneCourse), 'utf8');
  const tokens = markdown.parse(source, {});
  let section = 'Topics';

  for (const [index, token] of tokens.entries()) {
    if (token.type === 'heading_open' && token.tag === 'h2') {
      section = tokens[index + 1].content;
    }
    if (token.type !== 'inline') continue;

    for (const [childIndex, child] of token.children.entries()) {
      const href = child.type === 'link_open' && child.attrGet('href');
      if (!href || !href.startsWith('/?file=')) continue;
      const file = new URL(href, 'http://localhost').searchParams.get('file');
      if (!paperNotes.delete(file)) continue;

      const name = token.children[childIndex + 1]?.content || label(file);
      if (!sections.has(section)) sections.set(section, []);
      sections.get(section).push(noteLink(file, name, selected));
    }
  }

  if (paperNotes.size) {
    sections.set('More Paper I notes', [...paperNotes].map(file => noteLink(file, label(file), selected)));
  }

  const referenceNames = {
    'APPSC_AEE_Civil_Syllabus.md': 'Exam syllabus',
    'APPSC_AEE_Civil_Syllabus_Post_Codes.md': 'Post codes'
  };
  const references = notes.filter(file => !file.startsWith('Paper_I_'))
    .map(file => noteLink(file, referenceNames[file] ?? label(file), selected)).join('');
  const topics = [...sections].map(([name, links]) => `
    <div class="topic-group">
      <p>${markdown.utils.escapeHtml(name)}</p>
      ${links.join('')}
    </div>`).join('');
  const expanded = !selected || /^(?:quizzes\/)?Paper_I_/.test(selected);

  return `${references}
    <details class="course-menu"${expanded ? ' open' : ''}>
      <summary>Paper I</summary>
      <div class="course-items">
        ${noteLink(paperOneCourse, 'Course overview', selected)}
        ${topics}
      </div>
    </details>`;
}

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const assetType = assetTypes.get(url.pathname);
    if (assetType) {
      const asset = await fs.readFile(path.join(__dirname, url.pathname.slice(1)));
      response.writeHead(200, { 'Content-Type': `${assetType}; charset=utf-8` }).end(asset);
      return;
    }
    if (url.pathname !== '/') {
      response.writeHead(404).end();
      return;
    }

    const directories = quizDirectory ? ['', quizDirectory] : [''];
    const groups = await Promise.all(directories.map(async directory => {
      const entries = await fs.readdir(path.join(notesDirectory, directory), { withFileTypes: true });
      return entries
        .filter(entry => entry.isFile() && /\.md$/i.test(entry.name))
        .map(entry => path.posix.join(directory, entry.name))
        .sort((a, b) => a.localeCompare(b));
    }));
    const [notes] = groups;
    const selected = url.searchParams.get('file');
    const all = selected === null || url.searchParams.has('all');
    const visible = all ? notes : groups.flat().filter(file => file === selected);
    const articles = await Promise.all(visible.map(async file => {
      const source = await fs.readFile(path.join(notesDirectory, file), 'utf8');
      const rendered = markdown.render(source).replace(/<li>\[ \] /g, '<li>☐ ');
      return `<article id="note-${markdown.utils.escapeHtml(file)}">${rendered}</article>`;
    }));
    const hasCivilMenu = notes.includes(paperOneCourse);
    const navigation = hasCivilMenu ? await civilNavigation(notes, all ? null : selected) : notes.map(file => {
      const encoded = encodeURIComponent(file);
      const href = all ? `#note-${encoded}` : `/?file=${encoded}`;
      return link(href, label(file), !all && file === selected);
    }).join('');

    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(`<!doctype html>
<html lang="en" data-theme="dark">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${markdown.utils.escapeHtml(title)}</title>
<script src="listen.js" defer></script>
<link rel="stylesheet" href="notes.css">
<nav${hasCivilMenu ? ' class="civil-nav" aria-label="Civil AEE course"' : ' aria-label="Markdown files"'}>
  <strong>${markdown.utils.escapeHtml(title)}</strong>
  ${link('/', hasCivilMenu ? 'All notes' : 'All files', all)}
  ${navigation}
</nav>
<main>${articles.join('') || '<p>No matching Markdown files.</p>'}</main>
</html>`);
  } catch (error) {
    console.error(error);
    response.writeHead(500).end('Could not load the Markdown files.');
  }
});

server.on('error', error => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Open http://${host}:${port}/ if the preview is already running, or set PORT to a free port.`);
  } else {
    console.error(error.message);
  }
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`${title}: http://${host}:${server.address().port}/`);
});
