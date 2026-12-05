# Waflya Games

Статический сайт студии на HTML, CSS и JavaScript. Файлы публикации лежат в `site/`.

## Локальный просмотр

В корне репозитория запустите:

```powershell
python -m http.server 49327 --bind 127.0.0.1 --directory site
```

Откройте [главную](http://127.0.0.1:49327/), [Night Relay](http://127.0.0.1:49327/games/night-relay/) или [английскую главную](http://127.0.0.1:49327/en/?lang=en). Прямой параметр `?lang=ru` или `?lang=en` позволяет открыть нужную локализацию. Кнопки RU/EN запоминают только выбор языка через localStorage.

## Как обновить сайт

- Главные страницы — `site/index.html` и `site/en/index.html`. Контакты обновляются в секции `#support` обеих страниц.
- Чтобы добавить игру, добавьте карточку в обе версии каталога и при необходимости создайте `site/games/<slug>/index.html` и `site/en/games/<slug>/index.html` по примеру Night Relay. Укажите статус, описание, заголовок, метаданные, относительную ссылку на другую локализацию и изображения из `site/assets/`.
- Обновляйте ссылки магазинов в секции `#stores` обеих страниц игры после появления публичных карточек. Проверьте правильность издателя и страницы в каждом магазине.
- Юридические адреса Night Relay относительно корня сайта — `games/night-relay/privacy/ru/`, `games/night-relay/privacy/en/`, `games/night-relay/licenses/`. Сохраняйте маршруты. При смене комплектации обновите обе политики по фактическому составу пакета и укажите дату действия. Сверьте уведомления с лицензиями из финального APK/AAB. Если в выпуске есть Yandex Mobile Ads SDK, добавьте требуемую атрибуцию в игру, карточку скачивания и сопровождающее описание в пакете, если оно создано.

## Публикация на GitHub Pages

Сайт: https://uroldneighbor.github.io/waflya-games/. Репозиторий: https://github.com/UrOldNeighbor/waflya-games.

Отправьте согласованные изменения в main и запустите Actions → Publish website → Run workflow. Источник Pages — GitHub Actions. Workflow публикует только site/. Перед отправкой проверяйте индекс Git.

Обе страницы содержат действующую политику закрытого тестирования Google Play без рекламы. Политика рекламной версии готовится отдельно. При изменении области действия синхронизируйте RU/EN с игрой и обновите проверку статуса в workflow. Сохраняйте маршруты.

## app-ads.txt для РСЯ

После регистрации приложения в РСЯ возьмите актуальные строки продавцов из кабинета. Для https://uroldneighbor.github.io/app-ads.txt создайте при необходимости отдельный репозиторий UrOldNeighbor/UrOldNeighbor.github.io. Поместите фактический app-ads.txt в корень его источника Pages, включите Pages и проверьте ответ HTTPS со всеми строками. Основной сайт продолжает работать из UrOldNeighbor/waflya-games. Укажите сайт разработчика в карточках и дождитесь проверки РСЯ.

При подключении своего домена используйте Settings → Pages → Custom domain, добавьте DNS-записи согласно GitHub Docs и включите Enforce HTTPS. Пути внутри сайта относительные. Для предпросмотра ссылок в соцсетях замените значения `og:image` на абсолютные HTTPS-адреса после выбора домена. При смене домена обновите ссылки в игре и магазинах.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) · [Настройка домена](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)