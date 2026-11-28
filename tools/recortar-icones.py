"""Gera o recorte do Bootstrap Icons com só os ícones usados no site.

Uso (precisa do fonttools: pip install fonttools brotli):
    python3 tools/recortar-icones.py

Procura as classes bi-* nas páginas, no CSS e no JS, e os códigos usados direto
no CSS (content: '\\f26e'), e reescreve
assets/vendor/bootstrap-icons/bootstrap-icons-site.min.css e fonts/bootstrap-icons-site.woff2.
"""
import glob, os, re, subprocess

RAIZ = os.path.join(os.path.dirname(__file__), '..')
PASTA = os.path.join(RAIZ, 'assets', 'vendor', 'bootstrap-icons')

arquivos = glob.glob(os.path.join(RAIZ, '*.html')) + glob.glob(os.path.join(RAIZ, 'assets', 'css', '*.css')) + glob.glob(os.path.join(RAIZ, 'assets', 'js', '*.js'))
nomes = sorted({m for f in arquivos for m in re.findall(r'\bbi-([a-z0-9-]+)', open(f, encoding='utf-8').read())})

css = open(os.path.join(PASTA, 'bootstrap-icons.min.css'), encoding='utf-8').read()
codigos = {}
for n in nomes:
    m = re.search(r'\.bi-' + re.escape(n) + r'::before\{content:"\\([0-9a-f]+)"\}', css)
    if m:
        codigos[n] = m.group(1)
    else:
        print('ícone não encontrado no Bootstrap Icons:', n)

# Ícones usados direto no CSS do site (content: '\f26e' com font-family bootstrap-icons)
extras = sorted({c for f in glob.glob(os.path.join(RAIZ, 'assets', 'css', '*.css'))
                 for c in re.findall(r"content:\s*'\\(f[0-9a-f]{3})'", open(f, encoding='utf-8').read())})

base = re.search(r'\.bi::before,\[class\*=" bi-"\]::before,\[class\^=bi-\]::before\{[^}]*\}', css).group(0)
subprocess.run(['pyftsubset', os.path.join(PASTA, 'fonts', 'bootstrap-icons.woff2'),
                '--unicodes=' + ','.join('U+' + c for c in list(codigos.values()) + extras), '--flavor=woff2', '--no-hinting',
                '--layout-features=*', '--output-file=' + os.path.join(PASTA, 'fonts', 'bootstrap-icons-site.woff2')], check=True)

saida = ('/*!\n * Bootstrap Icons v1.11.3 (https://icons.getbootstrap.com/), recortado para o site do ForLabs.\n'
         ' * Copyright 2019-2024 The Bootstrap Authors. Licensed under MIT (LICENSE).\n'
         ' * Só os ícones usados nas páginas; gerado por tools/recortar-icones.py.\n'
         ' */@font-face{font-display:block;font-family:bootstrap-icons;src:url("fonts/bootstrap-icons-site.woff2") format("woff2")}'
         + base + ''.join('.bi-%s::before{content:"\\%s"}' % (n, c) for n, c in codigos.items()) + '\n')
open(os.path.join(PASTA, 'bootstrap-icons-site.min.css'), 'w', encoding='utf-8').write(saida)
print(len(codigos), 'ícones:', ', '.join(codigos), '| no CSS:', ', '.join(extras))
