# RuStore

Скрипт: `E:/game-dev-team/scripts/rustore/rustore-publish.ps1`. Ключ лежит в `E:/ContrarySurvior/ContrarySurvivor/Saved/RuStoreAPIKey.txt`, скрипт его не печатает. Пакет игры по умолчанию `com.renchezlove.contrarysurvivor`.
Запуск: `powershell -NoProfile -ExecutionPolicy Bypass -File E:/game-dev-team/scripts/rustore/rustore-publish.ps1 -Step <шаг> [параметры]`

Для другой игры указывай её `-Package` и проверяй доступ командой `-Step status`. 11.12.2026 действующему ключу ContrarySurvior предоставлен доступ ко всем трём играм и всем 53 методам по решению Рината. Список приложений аккаунта доступен и при частичном доступе, поэтому проверяй метод для нужного пакета. Для будущих игр и новых методов расширяй область этого же ключа согласно документации. [Как проверить область доступа в RuStore](https://www.rustore.ru/help/work-with-rustore-api/api-authorization-process).

Если нужен только черновик, сначала проверь существующие версии: создание через API может удалить предыдущий черновик. Для новой версии задай `-PublishType MANUAL`, загрузи APK, проверь поле `whatsNew` и статус. Отправка на модерацию — отдельное действие. [Справка RuStore](https://www.rustore.ru/help/work-with-rustore-api/api-upload-publication-app/create-draft-version).

Шаги по порядку выпуска:
1. `-Step status` — три последних версии и их состояние (только чтение, безопасно). Поля: versionId, versionName, versionCode, versionStatus (DRAFT черновик, AUTO_CHECK/MODERATION на проверке, PUBLISHED опубликована, REJECTED отклонена).
2. `-Step draft -WhatsNewFile <файл.txt в UTF-8>` — создать черновик новой версии, в ответе его versionId. Пока прошлая версия на проверке, черновик может не создаться — так и сообщи.
3. `-Step apk -VersionId <id> -File <путь к .apk>` — загрузить файл игры (5–15 минут, timeout_min 30).
4. `-Step detail -VersionId <id>` — проверить черновик. Поле packages после загрузки бывает пустым — это норма.
   Для игры с рекламой РСЯ перед первой отправкой проверь в самом черновике «Информация → Способы связи → E-mail». Укажи согласованную публичную почту поддержки, к которой есть доступ для получения кода Яндекса. Если выбран способ через app-ads.txt, проверь адрес сайта разработчика и размещённый на нём файл. Одной ссылки на Telegram для подтверждения недостаточно. После публикации сверь контакты в открытой карточке и проверь статус именно этой игры и магазина в РСЯ. [Подтверждение в РСЯ](https://ads.yandex.com/helpcenter/ru/monetization/app/add#verify-app).
5. `-Step commit -VersionId <id>` — ОТПРАВИТЬ НА ПРОВЕРКУ. Только по прямому слову владельца. После — снова `-Step status`.

Если игра уже опубликована и оба способа подтверждения недоступны, Яндекс рекомендует [обратиться в поддержку](https://ads.yandex.com/helpcenter/ru/support/contact). Для запроса сверить ID площадки РСЯ, пакет и ссылку на игру. Подтверждение вручную при отсутствии почты и сайта в карточке не гарантировано. В консоли Orbital Run 11.12.2026 проверено: «Версии → Действия для версии → Редактировать описание» позволяет добавить почту с уже прикреплённым APK; для публикации правки форма требует отправить её на модерацию.

Файл «Что нового» пиши в UTF-8, короткими строками со значком в начале, как в `E:/game-dev-team/scripts/rustore/release-0.4.1/whatsnew.txt`. Ответы сохраняй в папку `E:/game-dev-team/scripts/rustore/release-<версия>/`.
Номер версии (versionCode) должен быть больше, чем у последней версии в RuStore. Он задаётся в `Config/DefaultEngine.ini` копии `E:/ContrarySurvior/pack-android` (строки StoreVersion и VersionDisplayName) — см. 11-android-build.md.
