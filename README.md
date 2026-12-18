# Portfólio · Matheus Gomes

Site estático em HTML, CSS e JavaScript puro, sem frameworks e sem etapa de build.

## Rodar no computador

Abrir o `index.html` direto no navegador funciona, mas use um servidor local para ver o site exatamente como vai ficar publicado:

```bash
cd ~/Documentos/portifolio
python3 -m http.server 8000
```

Depois abra http://localhost:8000. Outra opção é a extensão **Live Server** do VS Code (botão direito em `index.html` → "Open with Live Server").

## Onde editar

| O que                                                        | Arquivo                        |
|--------------------------------------------------------------|--------------------------------|
| Projetos (grade, modal, galeria, vídeos, destaques)          | `js/projetos.js`               |
| Contatos, frase, formação, processo, ferramentas, trajetória, comparador | `js/conteudo.js`   |
| Textos do hero e do "Sobre"                                   | `index.html`                   |
| Cores, fontes e espaçamentos                                  | `css/tokens.css`               |

Tudo que ainda tem **[PREENCHER]** aparece no site com um contorno amarelo. Para achar o que falta:

```bash
grep -rn "PREENCHER" index.html js/
```

### Adicionar um projeto
1. Crie `assets/projetos/nome-do-projeto/` e coloque as imagens.
2. Em `js/projetos.js`, copie um bloco `{ ... }`, cole no fim da lista e troque os campos (as instruções estão no topo do arquivo).
3. Em projetos de design, marque cada imagem com `formato`: `post`, `story`, `logo`, `banner`, `tela` ou `livre`. A galeria organiza tudo sem cortar as artes.

Quando seus projetos estiverem cadastrados, apague a pasta `assets/projetos/_exemplo/` e os 3 blocos de exemplo.

### Otimizar imagens antes de subir
Use imagens com até cerca de 1600 px no lado maior, em WebP ou JPG. Com ImageMagick:

```bash
magick original.png -resize 1600x1600\> -quality 80 assets/projetos/nome/imagem.webp
```

## Fotos
- **Hero:** `ZTT-806` (frontal, braços cruzados). Recortei localmente com o `rembg`, sem nenhuma alteração no rosto. O recorte em alta está em `assets/fotos/ZTT-806-recorte.png`; o site usa `assets/img/hero-1100.webp` e `hero-640.webp`.
- **Sobre:** `ZTT-808` (mãos para trás), convertida para `assets/img/sobre-*.webp`.
- Os JPGs originais (cerca de 10 MB cada) **não são usados pelo site**. Deixe-os fora da publicação (veja abaixo).

## Publicar

O site é só um conjunto de arquivos, então funciona em qualquer hospedagem estática. Antes de publicar:
- tire `assets/fotos/` do envio (são cerca de 65 MB de originais sem uso);
- em `index.html`, troque `og:image` por uma URL completa (ex.: `https://seudominio.com/assets/img/og.jpg`) para a prévia funcionar no WhatsApp e no LinkedIn.

**Netlify (mais simples):** acesse app.netlify.com → *Add new site → Deploy manually* e arraste a pasta do projeto (sem `assets/fotos`).

**GitHub Pages:**
```bash
cd ~/Documentos/portifolio
echo "assets/fotos/" > .gitignore
git init && git add . && git commit -m "Portfólio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main
```
Depois, no GitHub: *Settings → Pages → Branch: main / root*.

**Vercel:** `npx vercel` dentro da pasta, ou importe o repositório do GitHub.

Domínio próprio (ex.: `firmustech.com.br`): configure no painel da hospedagem escolhida.

**Docker (VPS, Coolify, Easypanel, Railway, Render…):**
```bash
docker build -t portfolio .
docker run -d --name portfolio --restart unless-stopped -p 8080:8080 portfolio
# → http://localhost:8080
```
A imagem usa o nginx sem root (porta 8080), com gzip e cache configurados em `nginx.conf`. Ela recebe só os arquivos que o site usa; os originais de `assets/fotos` e as capturas em alta ficam de fora. Depois de editar o site, rode o `build` de novo e recrie o container.

Com Podman, use `podman build --format docker -t portfolio .` para manter o healthcheck.

## Acessibilidade e desempenho
- HTML semântico, link "Pular para o conteúdo", foco visível, menu e modal utilizáveis pelo teclado (Esc fecha os dois), comparador controlável pelas setas.
- Todas as animações respeitam `prefers-reduced-motion`.
- Fontes hospedadas no próprio site (`assets/fontes`, cerca de 120 KB no total), imagens em WebP com `srcset` e carregamento tardio (lazy) fora da primeira tela. Vídeos do YouTube/Vimeo só carregam quando a pessoa clica em reproduzir.
