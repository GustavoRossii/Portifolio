# Portfólio · Gustavo Rossi Silva

Site pessoal e currículo de Gustavo Rossi Silva, desenvolvedor web em Curitiba/PR.

**No ar:** https://gustavorossii.github.io/Portifolio/

Feito à mão em HTML, CSS e JavaScript, sem framework, sem build e sem
dependência externa além das fontes do Google Fonts.

## Estrutura

| Arquivo | O que é |
| --- | --- |
| `index.html` | Página principal do portfólio |
| `style.css` | Todo o estilo (paleta monocromática, layout, animações) |
| `script.js` | Reveal ao rolar, menu mobile, luz do cursor, copiar e-mail |
| `curriculo-print.html` | Versão do currículo em formato A4, pronta para imprimir |
| `CV-Gustavo-Rossi-Silva.pdf` | PDF gerado a partir de `curriculo-print.html` |
| `img/` | Foto, logo, capas dos projetos e certificados (veja `img/LEIA-ME.txt`) |

## Rodando localmente

Qualquer servidor estático serve. Com Python:

```bash
python -m http.server 5511
```

Depois abra `http://localhost:5511`.

## Gerando o PDF do currículo

O PDF é o `curriculo-print.html` impresso em A4. Com o servidor local rodando:

```bash
chrome --headless=new --no-pdf-header-footer --virtual-time-budget=15000 --print-to-pdf=CV-Gustavo-Rossi-Silva.pdf http://localhost:5511/curriculo-print.html
```

Ou abra a página no navegador e use Ctrl+P, Salvar como PDF, com margens
zeradas e "Gráficos de fundo" ligado.

## Editando o conteúdo

- **Projetos**: cada card fica na seção `<!-- ============ PROJETOS ============ -->`
  do `index.html`. Os dois primeiros são destaques, com screenshot do site
  do cliente; os outros usam uma capa em SVG desenhada ali mesmo.
- **Certificados**: instruções em `img/LEIA-ME.txt`.
- **Logo**: `img/logo-grs.svg` (claro) e `img/logo-grs-preto.svg` (para fundo
  claro), com os PNGs ao lado. O mesmo desenho está embutido no `index.html`
  (nav e rodapé) para herdar a cor do texto; o favicon usa só o G da marca.
- **Contato, formação e stack**: texto direto no `index.html`; lembre de
  refletir a mesma mudança no `curriculo-print.html` e gerar o PDF de novo.

## Paleta

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#08080a` | Fundo |
| `--bg-2` | `#0c0c0f` | Seções alternadas |
| `--panel` | `#111114` | Cards |
| `--text` | `#f2f2f3` | Texto principal |
| `--text-2` / `--text-3` | `#a4a4ab` / `#6d6d76` | Texto secundário |
| `--live` | `#7de2a4` | Único uso de cor: status "no ar" |
