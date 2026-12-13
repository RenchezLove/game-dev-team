# Игры Рината Гусева

Для всех языков «Марева» показывать десять оригинальных скриншотов из [опубликованной карточки RuStore](https://www.rustore.ru/catalog/app/com.renchezlove.contrarysurvivor) в порядке магазина. Снимки, исходные ссылки и SHA-256 от 12.12.2026 находятся в E:\Publisher\RinatGames\sources\marevo-rustore. При замене обновить source.json и проверить каждый кадр после нажатия ▶. Варианты из AppGallery для галереи «Марева» не использовать.

Локальный мини-сайт. После трёх игр размещены портрет со скруглёнными углами, обращение к игрокам и партнёрам и прямая ссылка на Telegram. На телефоне текст начинается под фотографией и именем. Верхний знак и надпись взяты из заставки Orbital Run. Кнопки воспроизведения открывают слайд-шоу. Для «Ралли пустошей» заменить «Скоро» ссылкой только после проверки опубликованной карточки.

Из папки E:\game-dev-team\apps\rinat-games запустить node build.cjs, затем node check.cjs с доступным Playwright и локальным Chrome. Результат в E:\Publisher\RinatGames\Rinat-Gusev-Games.html. Проверка работает без сети. Ссылки на внешние ресурсы перед публикацией проверить отдельно.

Оригиналы хранятся вне Git в E:\Publisher\RinatGames\sources и папке материалов AppGallery. Сборка использует портрет из RG_PHOTO или локальный оригинал. Автономный HTML и исходники в публичный репозиторий не добавлять.

## GitHub Pages

13.12.2026. В [профиле Рината](https://t.me/Rinat_Gamedev) опубликовано «🎮 Solo Game Developer & Publisher https://renchezlove.github.io/games/». Повторный users.getFullUser подтвердил все 70 символов, Telegram заменил перенос строки пробелом. Ринат сообщил, что адрес не нажимается. В публичной веб-карточке адрес выведен простым текстом, сайт отвечает HTTP 200. [Telegram Desktop](https://github.com/telegramdesktop/tdesktop/blob/dev/Telegram/SourceFiles/info/profile/info_profile_values.cpp#L243-L264) отключает внешние ссылки в описаниях обычных личных аккаунтов без [Premium](https://telegram.org/blog/700-million-and-premium/ru). Перед рекомендацией и после правки проверять и [лимит](https://core.telegram.org/api/config#about-length-limit-default), и переход со стороны посетителя.

13.12.2026. Предложение без Premium, публикация не согласована. В [личном профиле](https://telegram.org/blog/my-profile-and-15-more/ru) можно показать канал «Марева». Над описанием виден последний пост, который меняется с каждой публикацией. Во всех трёх игровых каналах предложено добавить сайт в описание и [закрепить](https://telegram.org/blog/pinned-messages-locations-playlists/ru) пост с портфолио, сохранив прежние закрепления. В [Telegram Desktop](https://github.com/telegramdesktop/tdesktop/blob/dev/Telegram/SourceFiles/info/profile/info_profile_values.cpp#L243-L264) для обычных публичных каналов внешние ссылки в описании разрешены.

13.12.2026. У трёх игровых каналов по данным premium.getBoostsStatus был уровень 0, до первого уровня требовался один голос каждому. Перед настройкой [историй](https://telegram.org/blog/channel-stories/ru) и [оформления каналов](https://telegram.org/blog/posts-in-stories-and-more/ru) проверять уровень и пороги заново. Подписку и распределение голосов Ринат пока не поручал.

13.12.2026. Годовой тариф 1 990 ₽ получен через help.getPremiumPromo, не из счёта на оплату. Для [официального бота](https://telegram.org/faq_premium) уточнять цену по счёту в Telegram Desktop. [Редакция vc.ru](https://vc.ru/telegram/3315006-problemy-s-oplatoy-podpiski-premium-v-telegram) 11 декабря подтвердила успешные платежи картами трёх банков РФ. Оплата конкретной картой Рината не проверялась.

13.12.2026 Ринат поручил опубликовать [сайт](https://renchezlove.github.io/games/) в отдельном [репозитории](https://github.com/RenchezLove/games). Ветка main, корень, первая версия 661fc603. В папке E:\Publisher\RinatGames находится подпапка pages с отдельным Git. Не заменять её репозиторием игры. Изменения в main обновляют публичный сайт.

Из E:\game-dev-team\apps\rinat-games запустить node pages.cjs с доступным sharp, затем node pages-check.cjs с Playwright и Chrome. Шрифты WOFF2 готовит Python с fonttools и brotli из E:\Publisher\RinatGames\font-tools. Веб-версия использует WebP, уменьшенную копию портрета и загружает галереи по запросу. До отправки просмотреть список файлов в pages, включая устаревшие изображения. После разрешённого обновления сверить хеши Git и выполнить node pages-check.cjs --live. [Настройка публикации GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
