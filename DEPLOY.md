# Deploy Notes

## Что подготовлено

- Статический сайт упакован в Docker-образ через `nginx`.
- Можно запустить в открытом режиме или закрыть staging базовой авторизацией.
- Для staging сразу выставляется `X-Robots-Tag: noindex, nofollow, noarchive`.

## Локальная проверка

Открытый режим:

```bash
docker build -t rozhnikov-site:staging .
docker run --rm -p 8080:80 rozhnikov-site:staging
```

Закрытый staging:

```bash
docker build -t rozhnikov-site:staging .
docker run --rm -p 8080:80 \
  -e BASIC_AUTH_ENABLED=1 \
  -e BASIC_AUTH_USER=preview \
  -e BASIC_AUTH_PASSWORD=preview123 \
  rozhnikov-site:staging
```

## Рекомендованный путь для Timeweb Cloud

### Вариант 1. Cloud Server

Подходит, если нужен больший контроль, дальнейший backend и возможность гибко развивать инфраструктуру.

1. Создать небольшой `Cloud Server` с Docker.
2. Открыть порт `80` и при необходимости `443`.
3. Скопировать проект на сервер или подключить git-репозиторий.
4. Собрать образ:

```bash
docker build -t rozhnikov-site:staging .
```

5. Запустить контейнер:

```bash
docker run -d --restart unless-stopped \
  --name rozhnikov-site \
  -p 80:80 \
  -e BASIC_AUTH_ENABLED=1 \
  -e BASIC_AUTH_USER=preview \
  -e BASIC_AUTH_PASSWORD='change-me' \
  rozhnikov-site:staging
```

### Вариант 2. App Platform

Подходит, если важнее быстрый внешний URL и простой деплой из git.

1. Запушить проект в GitHub или GitLab.
2. Подключить репозиторий в `Timeweb Cloud App Platform`.
3. Выбрать деплой из `Dockerfile`.
4. Передать переменные окружения:
   - `BASIC_AUTH_ENABLED=1`
   - `BASIC_AUTH_USER=preview`
   - `BASIC_AUTH_PASSWORD=...`
5. Получить технический URL для показа заказчику.

## Что логично делать дальше

1. Поднять закрытый staging и отдать ссылку заказчику.
2. Собрать комментарии по структуре, тону и контенту.
3. После согласования решить, нужен ли backend.
4. Если нужен backend:
   - хранение изображений вынести в S3;
   - контент редактировать через админку;
   - заявки, уведомления, аналитика и SEO добавить следующими этапами.

## Минимальная будущая архитектура

- `Frontend`: текущий сайт.
- `Storage`: S3 для изображений и файлов.
- `Backend`: API и админка, только если подтвердится реальная потребность.
- `Analytics`: базовая веб-аналитика после выхода из стадии прототипа.
- `Notifications`: Telegram/email только если на сайте появятся реальные формы или заявки.
