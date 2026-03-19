#!/bin/sh
set -eu

AUTH_ENABLED="${BASIC_AUTH_ENABLED:-0}"
AUTH_USER="${BASIC_AUTH_USER:-}"
AUTH_PASSWORD="${BASIC_AUTH_PASSWORD:-}"

rm -f /etc/nginx/conf.d/default.conf /etc/nginx/.htpasswd

if [ "$AUTH_ENABLED" = "1" ]; then
  if [ -z "$AUTH_USER" ] || [ -z "$AUTH_PASSWORD" ]; then
    echo "BASIC_AUTH_ENABLED=1 requires BASIC_AUTH_USER and BASIC_AUTH_PASSWORD" >&2
    exit 1
  fi

  htpasswd -bc /etc/nginx/.htpasswd "$AUTH_USER" "$AUTH_PASSWORD"
  cp /etc/nginx/templates/default.auth.conf /etc/nginx/conf.d/default.conf
else
  cp /etc/nginx/templates/default.conf /etc/nginx/conf.d/default.conf
fi

exec nginx -g "daemon off;"
