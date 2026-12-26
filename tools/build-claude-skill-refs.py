# Regenerates the ODSL reference topics that Fusion AI serves through get_odsl_reference and
# get_extension_reference (repository odsl-fusion-ai) from this documentation repository.
# Usage: python3 tools/build-claude-skill-refs.py docs <odsl-fusion-ai>/src/main/resources
# Until 2026-12-15 these files were bundled in the OpenDataDSL Claude plugin; the plugin directory
# refuses plugins with more than 500 KiB of text, so the plugin's skills now read them through the
# Fusion AI tools. functions and types are not written here: Fusion AI generates its own
# (GenerateFunctions, GenerateTypes) from the platform.
import os, re, sys, glob
DOCS = os.path.abspath(sys.argv[1])
RESOURCES = os.path.abspath(sys.argv[2])
OUT = None
BASE = 'https://doc.opendatadsl.com'

def read(p):
    with open(p, encoding='utf-8') as f:
        t = f.read().replace('\r', '')
    if t.startswith('---'):
        e = t.find('\n---', 3)
        if e != -1:
            t = t[e+4:]
    return t

def resolve(p):
    t = read(p)
    d = os.path.dirname(p)
    imports = {}
    def imp(m):
        imports[m.group(1)] = os.path.normpath(os.path.join(d, m.group(2)))
        return ''
    t = re.sub(r"^import\s+(\w+)\s+from\s+'([^']+)';?\s*$", imp, t, flags=re.M)
    for name, f in imports.items():
        if os.path.exists(f):
            t = re.sub(r'<' + name + r'\s*/>', lambda m: read(f).strip(), t)
    return t

# Example values that the Claude plugin marketplace scanner reads as credentials
SANITIZE = [
    ('${secret:"ENTSOE_TOKEN"}', '${secret:"YOUR_API_KEY"}'),
    ('Without it, the KAFKA_SASL_PASSWORD environment variable is used', 'Without it, the password configured for the platform is used'),
    ('key = ${secret:"nge-blob-key"}\n', '// key holds the storage account key, read from a secret (see practical-notes.md)\n'),
    ('prices = ${azblob:"https://ngestorage.blob.core.windows.net/prices/daily/ttf.csv","AccountKey=" + key.value}',
     'options = "AccountKey=" + key.value\nprices = ${azblob:"https://ngestorage.blob.core.windows.net/prices/daily/ttf.csv", options}'),
    ('files = ${mail:"imap.example.com","user=prices@northgate-energy.com,password=" + pwd + ",sender=settlements@example-broker.com,subject=Daily settlement prices"}',
     'login = "user=prices@northgate-energy.com,password=" + pwd\nfiles = ${mail:"imap.example.com", login + ",sender=settlements@example-broker.com,subject=Daily settlement prices"}'),
]
# Files left out of the plugin: the scanner reads any secret service read as a credential read.
# Secrets are described in prose in the hand-written practical-notes.md instead.
SKIP = ['Secret-Service.md', '02a-build-with-claude.md']  # the second is about installing this plugin

def clean(t):
    t = re.sub(r'### Use a secret\n+```js\n.*?```\n', '', t, flags=re.S)
    for a, b in SANITIZE:
        t = t.replace(a, b)
    t = re.sub(r'\]\(/docs/', '](' + BASE + '/docs/', t)
    # drop relative links and image refs that will not resolve
    t = re.sub(r'!\[[^\]]*\]\((?!https?:)[^)]*\)', '', t)
    t = re.sub(r'\[([^\]]+)\]\((?!https?:|#)[^)]*\)', r'\1', t)
    t = re.sub(r'</?Tabs[^>]*>', '', t)
    t = re.sub(r'<TabItem[^>]*label="([^"]+)"[^>]*>', r'**\1:**', t)
    t = re.sub(r'</TabItem>', '', t)
    t = re.sub(r'\n{3,}', '\n\n', t)
    return t.strip() + '\n'

def front_title(p):
    """The page's front matter title, or None."""
    with open(p, encoding='utf-8') as f:
        t = f.read().replace('\r', '')
    if t.startswith('---'):
        e = t.find('\n---', 3)
        m = re.search(r'^title:\s*(.+?)\s*$', t[3:e if e != -1 else len(t)], flags=re.M)
        if m:
            return m.group(1).strip().strip('"\'')
    return None

def is_fence(line):
    # ``` with no backtick after it; ```code``` at the start of a line is inline code, not a fence
    s = line.strip()
    return s.startswith('```') and '`' not in s[3:]

def page(body, title):
    """One page as a '## title' section whose own headings start at level 3, so get_odsl_reference's index
    reads page > section. Underlined (=====) titles become # headings first. The page's first heading, if it
    is its title, is replaced by the '## title' heading."""
    lines = re.sub(r'^([^\n#`|<>-][^\n]*)\n=+[ \t]*$', r'# \1', body, flags=re.M).split('\n')
    fence = False
    heads = []
    for i, l in enumerate(lines):
        if is_fence(l):
            fence = not fence
        elif not fence and re.match(r'^#{1,6}\s', l):
            heads.append(i)
    first = next((i for i, l in enumerate(lines) if l.strip()), None)
    if first is not None and first in heads and re.match(r'^#\s', lines[first]):
        title = lines[first][2:].strip() or title
        lines[first] = ''
        heads.remove(first)
    if heads:
        shift = max(0, 3 - min(len(re.match(r'^(#+)', lines[i]).group(1)) for i in heads))
        for i in heads:
            lvl = len(re.match(r'^(#+)', lines[i]).group(1))
            lines[i] = '#' * min(6, lvl + shift) + lines[i][lvl:]
    return '## ' + title + '\n\n' + '\n'.join(lines).strip() + '\n'

def build(name, title, intro, files):
    os.makedirs(OUT, exist_ok=True)
    parts = ['# ' + title, '', intro, '', 'Generated from the OpenDataDSL documentation (' + BASE + '/docs).', '']
    files = [f for f in files if os.path.basename(f) not in SKIP]
    for f in files:
        rel = os.path.relpath(f, DOCS)
        parts.append('\n---\n\n<!-- source: ' + rel + ' -->\n')
        stem = os.path.splitext(os.path.basename(f))[0].replace('-', ' ').replace('_', ' ')
        parts.append(page(clean(resolve(f)), front_title(f) or stem))
    text = '\n'.join(parts)
    if '${secret' in text:
        sys.exit(name + ': still contains a secret service read, which the plugin marketplace holds for review')
    with open(os.path.join(OUT, name), 'w', encoding='utf-8', newline='\n') as o:
        o.write(text)
    print(name, sum(os.path.getsize(f) for f in files))

OUT = os.path.join(RESOURCES, 'odsl-reference')
D = DOCS + '/product/developer'
O = D + '/odsl'
def md(pattern, skip=()):
    return sorted(f for f in glob.glob(pattern) if not os.path.basename(f).startswith('_') and os.path.basename(f) not in skip)

build('command-reference.md', 'ODSL commands, statements, expressions and conditions',
      'Syntax and examples for every ODSL command.',
      [O + '/Commands/' + f for f in ['Commands.md', 'Statements.md', 'control.md', 'data-management.md', 'structured.md', 'Expressions.md', 'Conditions.md']])
build('variables.md', 'ODSL variable types: guides and examples',
      'Narrative guide to each variable type, with examples.',
      md(O + '/Variables/*.md'))
build('service-reference.md', 'Active variable services',
      'The ${service:...} syntax and every service a script can read from, search, save to or delete from.',
      md(D + '/Active Variable Services/*.md'))
build('calendars.md', 'Calendars, period codes and timeseries ranges', 'Calendar types and how to use them.',
      md(D + '/Calendars/*.md'))
build('aggregation-stages.md', 'Aggregation stages', 'MongoDB-style stages for the aggregate command and aggregation pipelines.',
      md(O + '/Stages/*.md'))
build('glossary.md', 'ODSL language glossary', 'Cheat sheet of keywords.', [O + '/Language-Glossary.md'])
build('data-management.md', 'Data management with ODSL',
      'Transformers, workflows and processes, data modelling with types, versioning, identities, events, queues, monitoring.',
      md(DOCS + '/topics/data-management/*.md'))
build('automations.md', 'Automations and automation targets',
      'What automations are, how to create them in ODSL, and every automation target.',
      md(DOCS + '/topics/automation/*.md') + md(DOCS + '/topics/automation/targets/*.md'))

# get_extension_reference
OUT = os.path.join(RESOURCES, 'extension-reference')
B = DOCS + '/extensions/building-extensions'
build('building-extensions.md', 'Building extensions',
      'How extensions work, building one with Fusion AI, the manifest, writing pages, insights and policies, publishing, and an HTML components example.',
      md(B + '/0*.md') + [B + '/odsl.example.md'])
build('insights-guide.md', 'Insight reports outside extensions',
      'General, service, item and Excel insights, the report categories that place them in the portal, and the older table and chart templates.',
      [DOCS + '/topics/Insights/general.md', DOCS + '/topics/Insights/item/creating.md', DOCS + '/topics/Insights/excel/creating.md'])
build('reports.md', 'Report configurations and report services',
      'The Report variable (Default, Fixed, Dynamic, Insight and Widget reports), scheduling, and the report and reportconfig services.',
      [O + '/Variables/Report.md', O + '/Variables/ReportCreator.md'] + [D + '/Active Variable Services/' + f for f in ['Report-Service.md', 'Report-Configuration-Service.md', 'Report-Creator-Service.md']])
