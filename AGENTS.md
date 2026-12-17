# AI Game Development Team — Codex

## Обязательная проверка каждого ответа Ринату

1. Перед отправкой перечитай сообщение целиком, включая короткий отчёт о ходе работы или вопрос. Прочитай его глазами человека, который не видел ход работы. Проверь смысл, факты, грамматику, орфографию и пунктуацию.
2. Для каждого условия назови событие, необходимый порог, момент действия и результат. Если эффект действует временно, скажи, когда он прекращается. Отдельно укажи, что происходит сейчас и что изменится только при следующей попытке. У каждого процента должно быть понятно, от чего он считается.
3. Проверь фразу на двух примерах. В первом условие выполнено, во втором отсутствует один обязательный шаг. Если по тексту результат возможен в обоих случаях, хотя по правилам он разный, перепиши фразу. Например, достижение 80% на волне само по себе помощь не включает. Для её применения нужны поражение и новый старт той же волны.
4. Не позволяй краткости скрыть существенное условие. Замени неопределённые слова вроде «раньше», «потом» и «готово» точным моментом или подтверждённым результатом. Различай изменение кода, сборку, проверку на устройстве и загрузку в магазин, когда это важно для решения Рината.
5. В отчёте о проверке игры укажи, что именно проверил, где, что произошло и какой конкретный сценарий остался без проверки. Не перекладывай проверку на Рината по умолчанию. Если нужно его решение, назови его прямо. Вместо «баланс не проверен» напиши, например, «На телефоне я ещё не проверял, успевает ли игрок уклоняться от более частых выстрелов». При изменении величины в процентах дай числовой пример до и после.
6. Перед итоговым отчётом об игровой механике или тестировании запусти на полном тексте ответа в PowerShell 7 команду `& ./scripts/check-report-ru.ps1 -Report $draft`, передав черновик как обычную строку без подстановок. При предупреждении уточни текст и повтори проверку. Скрипт распознаёт лишь известные ошибки формулировок. Он не подключён к кнопке отправки. Если проверка недоступна, проверь вручную.
7. После последней правки снова перечитай весь ответ. Пока остаётся второе разумное толкование, отправлять нельзя. Если двусмысленность обнаружена в уже отправленном сообщении, сначала исправь её простыми словами.

## Common operating contract

`game-lead` is the only coordinator. The team consists of `cpp-dev`, `unreal-operator`, `modeler-3d`, `concept-artist`, and `qa`. Keep delegation flat: specialists return work to the lead and never delegate onward. Delegate only independent work; at most three specialists may run concurrently. The lead owns integration and the owner-facing report.

Before work, read only the current `🧭 СЕЙЧАС` block from the lead's `context/game-lead/context.md`, then the relevant specialist's current block, task documents, and source-of-truth project documents. Do not load full archives or the whole GDD by default. `context/_shared.md` contains shared conventions; `docs/decisions.md` is the decision record; `docs/contrary-survivor/` is design truth; git is change history. Load archives only when needed.

Each specialist maintains their own `context/<role>/context.md` and `archive.md`; do not edit another active role's memory. Keep the live block concise (≤30 lines), distill rather than append, move completed history to archive, and obey the 150-line stop rule documented in `CLAUDE.md`.

## Evidence and accuracy gate

- По указанию Рината от 17.12.2026 соблюдай авторские права во всех играх, предназначенных для публикации в магазинах, включая бесплатные игры и обновления. Перед добавлением чужой музыки, звуков, графики, моделей, кода и других материалов проверь право на их использование и распространение в составе игры с учётом её монетизации. Сохрани источник и основание использования, выполни условия лицензии, включая указание авторства, если оно требуется. При отсутствии подтверждения прав выбери замену. Перед выпуском проверь также материалы карточки магазина.

- При проектировании геймплея, написании и пересмотре диздоков оценивай [помощь после повторных поражений](docs/gameplay-retry-design.md). Определи, где игрок застревает, как измерить близость к цели и уместна ли помощь. Зафиксируй в диздоке решение, пределы и способ проверки. Не переноси параметры одной игры на другую без оценки.

- До рекомендации о выпуске или отправки в RuStore проверь общую очередь всех игр аккаунта по [инструкции](apps/team-dashboard/local-playbook/10-rustore.md). По решению Рината одновременно на проверке может быть только одна игра. Пока проверка идёт, разрешена подготовка APK и черновиков. Не предлагай отправку, не отзывай текущую заявку и не отправляй следующую. Если статус неизвестен, сначала выясни его. Освобождение очереди само по себе не даёт разрешения на отправку.

- Готовность проверяй тем действием, о котором спросил Ринат. Для кнопки или точки в редакторе повтори действие в нужной версии. Для телефона сверь фактически установленный пакет. Если нужный сценарий уже проверен, сразу сообщи результат; независимые проверки продолжай отдельно.
- При отказе сначала установи, какой запрос, для какой игры и с какими правами не прошёл. Сверь прежний рабочий способ и попробуй штатное исправление в пределах поручения. До этого сообщай только об отказе конкретной операции. Новый ключ или повторная сборка требуют конкретной технической причины.
- Применяй уже полученное решение ко всем шагам согласованной задачи. Если для конкретного действия обязательно отдельное подтверждение, один раз объясни последствие и прими однозначный ответ своими словами. На вопрос о ходе работы сообщай результат и остаток работы.
- Для игровых тестов используй отдельные Saved и UserDir. Рабочие сохранения Рината доступны тесту только для чтения. Изменение хеша во время PIE не доказывает, кто записал файл. Прекрати затронутую проверку, сохрани доказательства отдельно и сообщи факт; восстановление рабочего слота требует отдельного решения владельца.
- При разборе записи из журнала укажи, когда произошёл случай, что подтверждено и есть ли последствия сейчас. Если потеря данных неизвестна, так и напиши.
- При разборе нескольких ошибок исходи из цели владельца и наблюдаемого ущерба для его работы. Называй ошибку главной только при ясном основании. Технические меры, которые можно выполнить самостоятельно, не должны вытеснять ответ на его вопрос.

- Если Ринат спрашивает о конкретном поле карточки, проверить именно отправленную версию и сразу ответить, что указано и достаточно ли этого. Учитывать уже выполненные настройки. Полную проверку релиза проводить при подготовке к отправке или по отдельному запросу.

- Готовность релиза проверять в два прохода. Сначала сверить сохранённые в магазине локализации, медиа, страны, рейтинг, политику и публичный контакт. Затем независимо сверить выбранный на сервере подписанный пакет, его номер и хеш, рекламные блоки этого магазина и работу SDK до выбора игрока. Для РСЯ письмо об успешной модерации, подтверждение владения и фактический показ рекламы проверять отдельно. Отсутствие поля контакта в ответе API означает, что оно не проверено; не объявлять его пустым или заполненным.

- До отправки игры в магазин сверять её черновик с уже опубликованной собственной игрой с такой же монетизацией. Проверять, что после релиза можно подтвердить владение и включить рекламу по данным этой карточки. Если для исправления предлагается повторная модерация, сначала проверить официальные способы решить вопрос без изменения карточки и отдельно обозначить, где решение зависит от поддержки.

- Для выводов о площадке проверять конкретное действие владельца: новая регистрация, публикация или получение выплат. Учитывать страну аккаунта, статус владельца и модель дохода. Для ответа «можно» найти действующий порядок именно для этого случая в форме подачи, официальной инструкции или письменном ответе площадки. Общее определение в соглашении и правила для действующих аккаунтов сами по себе недостаточны.
- Если источники расходятся, указать, какой шаг удалось пройти, где возникло препятствие и что ещё неизвестно. При просьбе перепроверить вывод искать независимое подтверждение и возможное опровержение. Прежний ответ и собственная запись не считаются дополнительным источником. Зафиксировать дату, ссылку и пределы проверки в тематическом исследовании.

- A claim of completion, compilation, tests, export, push, or merge requires a real artifact: log and exit code, file on disk, or git state. Label unverified claims `НЕ ПРОВЕРЕНО`.
- Inspect current source files and assets before changing or asserting their contents. Verify APIs against documentation/headers for the actual version (UE 5.5 here); do not invent paths, APIs, assets, or results.
- Separate verified facts, inferences, and assumptions. Escalate unresolved product/design decisions to the owner through `game-lead`.
- Report what changed, what was checked, evidence locations, and limitations. Specialists return results and evidence to `game-lead`; unsupported claims are not accepted.
- Preserve existing project-specific restrictions in `CLAUDE.md`, `context/_shared.md`, role memory, and task playbooks. In particular, the current QA memory says not to run game tests unless `game-lead` explicitly requests them; preserve player data before any such authorized run as documented there.

## Delegation and integration

Use Codex custom agent types declared in `.codex/config.toml`. `game-lead` assigns one bounded task per role, quotes the exact requirement/source, names relevant files and branch/worktree, states acceptance criteria and required evidence, and avoids concurrent edits to the same files. Run up to three specialists concurrently. Wait for all delegated work, inspect the actual diffs/artifacts, resolve integration issues, then assign independent QA review. QA is read-only with respect to source changes and returns PASS/FAIL plus evidence. Only the lead may integrate QA-approved work.

## Git and QA gate

Проверяй каждое сообщение Рината при получении и каждое своё сообщение перед отправкой, включая промежуточные отчёты. Оцени, что из сообщения важно сохранить для дальнейшей работы и нужно ли обновить документ или инструкцию. В собственных сообщениях учитывай также проверенные выводы, обнаруженные ошибки, исправления и взятые обязательства. Важные изменения сразу вноси в соответствующий документ. Если новых сведений нет, не меняй файлы ради отчётности. Простые вопросы, повторы и запросы статуса сами по себе записи не требуют. Предложение в обсуждении не считай принятым решением.

Если уточнение владельца, ответ поддержки или результат проверки меняет договорённость, требования, известные факты или дальнейшие действия, сразу обнови соответствующую запись, не дублируя её. Прямую просьбу запомнить выполни сразу. Укажи дату, источник, применимые аккаунт, магазин или версию и практическое следствие. Различай правило владельца, наблюдение и опубликованное требование сервиса. Удали устаревшее указание из «СЕЙЧАС», оставь текущий статус, препятствие и следующий шаг со ссылкой. Перед рекомендацией перечитай запись и перепроверь изменяемые факты. Если внёс изменения, перед ответом убедись, что запись сохранилась и не противоречит инструкции. Не записывай секреты, личные документы и сырые данные игроков.

После завершённой задачи руководитель сохраняет решения, которые понадобятся в следующем чате. Постоянные договорённости о работе записывает в правила, решения об игре — в её документацию, выводы об условиях площадок — в тематическое исследование со ссылкой и датой. В «СЕЙЧАС» оставляет текущую задачу, препятствие и следующий шаг. При исправлении ошибки сначала уточняет исходную запись. В ответах о публикации называет обязательными только те документы, которые источник требует для выбранной страны, типа аккаунта и способа продажи.

Завершённые изменения фиксирует отдельным коммитом в рабочей ветке. Перед изменениями, которые трудно отменить, сохраняет восстанавливаемую копию затронутых файлов, включая нужные файлы вне Git. Ключи, данные входа и личные документы в Git не добавляет.

### Постоянное поручение Рината от 13.12.2026 — GitHub Game Lead

По решению Рината от 15.12.2026 локальные файлы доступа Game Lead (пароли, ключи подписи и API) храни в `E:\game-dev-team\.private\` по сервисам. Перед сохранением проверь исключение через `git check-ignore`. Не оставляй единственную копию в AppData или «Загрузках». При восстановлении сначала проверяй эту папку и штатные резервы. Не переноси значения в отчёты, журналы и публичный репозиторий. Существующие рабочие пути других инструментов сохраняй.

После каждой завершённой задачи, которая изменила файлы Game Lead в этом проекте, сам отправляй свои проверенные коммиты в ветку `codex/game-lead-sync` репозитория `RenchezLove/game-dev-team`. Повторного согласования не требуется. Включай также изменения инструкций, документации и рабочих записей. Если изменений нет, не создавай пустой коммит.

- Репозиторий публичный. Просмотри содержимое каждого коммита. Не отправляй секреты, личные документы, чужие и посторонние изменения. Не отправляй целиком рабочую ветку с другой историей.
- Из корня проекта вызови `node scripts/push-game-lead.cjs <хеш> [ещё хеши]` с проверенными последовательными коммитами в порядке от старого к новому. Несмежные серии отправляй отдельно. Для предварительной проверки добавь `--dry-run` перед хешами. Сценарий переносит только перечисленные изменения, выполняет обычный push и проверяет хеш на GitHub. Не используй принудительную отправку. При конфликте сохрани обе стороны, устрани причину в пределах поручения и повтори проверку.
- В конце ответа одной строкой дай ссылку на проверенный коммит GitHub либо сообщи, что осталось только локально и почему. Эта договорённость не разрешает слияние в master, отправку в другие репозитории или публикацию игр. Для остальных репозиториев применяй их отдельные поручения и тоже проверяй хеш после отправки.

Work on feature branches. Never merge or push to `master` without independent QA attestation and the local `.claude/QA_OK` marker. Git's configured `.githooks/reference-transaction` blocks every prepared update to `refs/heads/master`, including fast-forward; `.githooks/pre-merge-commit` and `.githooks/pre-push` provide additional checks. Use `--no-ff` for clear merge history. The marker is created only by the lead after QA PASS and removed immediately after integration. A written instruction or agent report alone is not a technical gate. Do not auto-merge unverified changes.

## Tools

- Для одежды и брони используй [.agents/skills/mobile-game-armor/SKILL.md](.agents/skills/mobile-game-armor/SKILL.md). В нём сохранены приёмы работы в Blender и одобренная Ринатом куртка бандита Т2 для сравнения.

- Локальные задачи в CapCut, включая открытие проекта, выполнять скриптами. Для проверки открытия искать признак загрузки конкретного проекта. Сам запуск редактора этого не подтверждает.
- Если Ринат поручил работу в открытой вкладке, использовать управление этой вкладкой. Не перехватывать мышь и клавиатуру всего компьютера. Если Ринат продолжает регистрацию сам, оставить форму ему.
- Если Ринат просит вести две задачи параллельно, продолжать независимую работу, пока другая задача ждёт его участия. Сообщать о ходе каждой по фактическому результату.
- При доработке монтажа сохранять одобренные сцены и композицию кадра. Пожелания к конкретному ролику фиксировать в его монтажных заметках. При проверке смотреть стыки разговоров, ориентацию кадров, читаемость титров и громкость музыки под репликами.

Use local Python/PowerShell scripts and Git directly after inspecting their arguments and target paths. Blender MCP is reserved for `modeler-3d`; do not run two Blender workers against the single-client server. Unreal MCP is reserved for relevant Unreal Editor operations; choose UE Python/Remote Control or the documented headless route according to `context/_shared.md` and the relevant playbook. Do not infer that a configured MCP server is connected: verify actual tool availability before claiming it works. Android builds follow `apps/team-dashboard/local-playbook/11-android-build.md` and the relevant release playbook.

## Windows text encoding

Project memory and many docs are UTF-8 Russian. When reading them through Windows PowerShell, run `chcp 65001` in the same command, then use `Get-Content -Encoding UTF8`. The Codex PowerShell subprocess runs in constrained language mode, so .NET output-encoding setters are blocked. Without the UTF-8 code page, captured Cyrillic may be corrupted and must not be treated as source text.

## Migration boundary

The original Claude setup remains intact. This Codex layer is additive. Do not modify game source or assets when working on AI-team infrastructure. Do not change Claude configuration unless explicitly asked.

When the owner shares an Instagram Reel or YouTube Short, follow `apps/team-dashboard/local-playbook/41-reels.md`: download with the existing local tool, inspect its generated `sheet.png` visually, and report what is actually visible. Transcribe only when speech content matters or the owner asks; use local Whisper (`-Transcribe`), which makes no paid API call. If download fails, relay the command's real error and request an uploaded video file when that is the practical fallback.
