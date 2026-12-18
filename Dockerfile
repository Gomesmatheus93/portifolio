# Portfólio estático servido pelo nginx (sem etapa de build)
#
#   docker build -t portfolio .
#   docker run -d --name portfolio -p 8080:8080 portfolio
#   → http://localhost:8080
#
# Imagem "unprivileged": o nginx roda sem root e escuta na porta 8080.
FROM docker.io/nginxinc/nginx-unprivileged:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Só o que o site usa. Os originais (assets/fotos, capturas e esboços
# em alta) ficam fora da imagem.
COPY --chown=nginx:nginx index.html          /usr/share/nginx/html/
COPY --chown=nginx:nginx css/                /usr/share/nginx/html/css/
COPY --chown=nginx:nginx js/                 /usr/share/nginx/html/js/
COPY --chown=nginx:nginx assets/img/         /usr/share/nginx/html/assets/img/
COPY --chown=nginx:nginx assets/fontes/      /usr/share/nginx/html/assets/fontes/
COPY --chown=nginx:nginx assets/icones/      /usr/share/nginx/html/assets/icones/
COPY --chown=nginx:nginx assets/projetos/    /usr/share/nginx/html/assets/projetos/
COPY --chown=nginx:nginx assets/comparador/  /usr/share/nginx/html/assets/comparador/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
