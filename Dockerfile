FROM nginx:1.27-alpine

RUN apk add --no-cache apache2-utils

WORKDIR /usr/share/nginx/html

COPY index.html ./index.html
COPY styles.css ./styles.css
COPY script.js ./script.js

COPY deploy/nginx/default.conf /etc/nginx/templates/default.conf
COPY deploy/nginx/default.auth.conf /etc/nginx/templates/default.auth.conf
COPY deploy/entrypoint.sh /entrypoint.sh

RUN chmod +x /entrypoint.sh

EXPOSE 80

ENTRYPOINT ["/entrypoint.sh"]
