# Проверка Markdown — 12 декабря 2026

Рабочая копия по подтверждению пользователя: `former-field-main`, `main` 231ee97bfd83d6de3e7493e6a58d102969b69a7d, исходно чистая. В `former-field` оставлена `visual/reading-experience` 7c1faef672b84f2f0099ef9634bbe34a2b51682c, исходно M AGENTS.md, CLAUDE.md, src/components/landing/RelatedServices.astro, src/content/docs/{404,services}.mdx, src/pages/{human-design,therapy,typing}.astro и ?? docs/BACKLOG.md. Там guard и status: content_changed; VR06 запрещает изменение digest. Работа на main вне кампании. Защищённые файлы оставлены без правок.

412 файлов соответствует 412 записям docs в node_modules/.astro/data-store.json после сборки и 412 разным файлам HTML. draft:true — 0; категория draft не означает исключение. Путь от src/content/docs, маршруты относительно /socionics-wiki/. Включены 382 материала, в том числе главы, анонсы, медиа, обзоры 21, 215, 337 с самостоятельным текстом. Остальные 30 — специальные корневые страницы (включая /404), подборки, оглавления и навигация. ID — индекс в сортировке путей Python с нуля. Строки указаны по исходному коммиту.

Волны правок: 1 — 20 файлов (1171 + 137 пустых ненумерованных пунктов и 36 отдельных двойных звёздочек); 2 — 30 файлов (59 маркеров); 3 — 28 файлов (55 маркеров). Удалены также концевые пробелы и пустые строки у удаляемых маркеров. Каждая: git diff --check и npm.cmd run build прошли, по 418 страниц, исходное предупреждение о конкурирующем /404. Все 382 маршрута проверены локально в Chrome 1366 и 390 px, измерены блоки, пустые li и абзацы, переполнения документа нет. Скриншоты просмотрены выборочно: 8, 203, 137, 244, 303, 351. Внешние ресурсы не проверялись. Снимки не покрывают каждый экран. Сравнение исходников с точным перечнем удалённых строк; HTML article до/после без dateModified и удалённых маркеров, включая URL, код, таблицы и якоря. У 8 временно исчезли три пары ul, исправлено в волне 7. Фильтр маркеров сам по себе не доказывает их бессмысленности: проверены позиции и HTML. Старый audit-content перезаписывает отчёты, не запускался. Новых скриптов в репозитории нет. Изменены материалы с номером волны и этот отчёт. Коммита, push, публикации не было.

## Результаты

Проверены 382 материала. Изменены 212: 196 без открытых замечаний, 16 частично. Без правок: 153 не требовали изменений, 17 оставлены для сверки. Открытые вопросы на 33 страницах. Блокировок и непроверенных статей нет. Это структурная проверка, не литературная вычитка.

Структурный обзор исходников и статического HTML: группы ID 2–65 (кроме 8), 66–122, 131–179, 181–227 (кроме 203), 229–273, 274–305, 306–336, 337–370, 373–411, только статьи. Группы просматривали девять проверяющих без записи. ID 8 и 203 проверены отдельно. Часть проверки совпала с пересборкой, итоговые затронутые маршруты проверены повторно. Внешние iframe, PDF и их содержание вне области проверки. Не менялись пометки, даты переписки, формулировки, недостающие файлы и URL. Статус «спорно» включает также наблюдения, для которых нужно согласовать изменение шаблона, URL, формул или авторского текста.

## Дополнительные волны

4 — 24 материала, включая 4 из первых волн. Устранены слипания, разрывы, маркеры и неверное распознавание формул как кода. Проверены start=5,9 у 181, start=5,9,13 у 302, восстановлены три img у 150, ссылка у 332. Сверка последовательности символов без пробелов и конкретных разделителей, затем проверка DOM. Исключения: шаблонный жирный блок в нескольких абзацах и служебные символы Markdown не считаются текстом автоматически, их контекст просмотрен отдельно.

5 — 12 материалов: экранированные списки, заголовки, выделения, ссылки. Проверены исходники без синтаксического экранирования, DOM и оглавление. Временная регрессия у 278 (таблица стала частью списка) и слияние двух десяток у 205 выявлены сопоставлением с исходной сборкой.

6 — повторные правки 156, 205, 278. Восстановлены отдельная таблица 278 с шестью ячейками данных, 14 перечней по 10 пунктов у 205 (разные разделители Markdown для соседних списков), отделены 841 выделенная метка у 156. Сборка и git diff --check после каждой из волн 4–6 успешны, те же 418 страниц и предупреждение /404. Все изменённые маршруты повторно открыты на 390 и 1366 px после соответствующих правок. Скриншоты выборочно: 150,156,158,205,278,302. Таблица 278 имеет локальную прокрутку. Количество таблиц и ячеек данных, прежние id, frontmatter и fenced-блоки в сравнении с исходным состоянием сохранены. Ссылки оглавления проверены у 153,158,270,278,335,336. Внешние URL не запрашивались. Автосравнение с исключением пробелов не обнаруживает неудачных пробелов и не устанавливает смысл формул.

7 — независимая проверка diff и HTML первых 78 файлов подтвердила сохранность текста и нумерации, выявила вложение трёх h4 в предшествующие пункты у ID 8. Снято по два пробела перед заголовками в текущих строках 1192, 8335, 8395. Повторно: git diff --check, npm.cmd run build (418, прежнее предупреждение /404), Chrome 390 и 1366. HTML статьи совпал с исходным после исключения пустых li и даты изменения; все три заголовка вне li.

Независимая сверка волн 4–6 (24 и 12 страниц): проверяющие сопоставили git diff и HTML, не выявили утраты содержательного текста, проверили списки, таблицы и ссылки. Проверка не была посимвольной вычиткой и частично пересекалась с пересборкой. Итоговые состояния 205 и 278 проверены повторно. У 150 обнаружены пустые имена ссылок на формулы.

8–10 — ID 150, L64–132. При проверке PNG девять из одиннадцати файлов оказались сплошным непрозрачным чёрным прямоугольником. В 13 ссылках восстановлен математический набор из параметра latex соответствующего исходного href. Все 13 href и 11 определений адресов картинок сохранены в исходнике, сами картинки заменены в выводе на KaTeX. В волне 9 добавлены имена ссылок через title, в 10 предотвращён разрыв матрицы между строками. Все три сборки и git diff --check успешны, 418 страниц и прежнее предупреждение /404. Финальная самопроверка: 13 MathML-аннотаций совпали по порядку с декодированными формулами, все 13 доступных имён совпали по составу, ошибок KaTeX нет. На 390 px проверены обе темы и оба края матрицы при локальной прокрутке (503 px внутри 348 px); на 1366 px проверена геометрия. Скринридер не запускался. Повторный независимый осмотр волн 7–10 не проводился. После последней сборки: прежние id и число таблиц статей сохранены, нет абзацев только из `**`. Оставлены 38 пустых нумерованных пунктов ID 8 и 203, чтобы не сдвигать номера.

## Второй этап, 12 декабря 2026

Перед этапом — 110 изменённых материалов и этот отчёт. Повторно изменены 14 из них. Согласованы структурные исправления, восстановление вложений и однозначной ссылки, без исправления орфографии и пунктуации.

11–14: ID 22–43, 44–64, 373–392, 393–411. Один h1, прежний id оставлен на span, у 39 видеостраниц подписан iframe документа. У 397 исправлена ссылка на /socionics-wiki/theory/formal/doklad-yump/ (локально HTTP 200).

15: 11 статей. Убраны 15 и 23 пустых номера в обычных перечислениях ID 8 и 203, оставшиеся пункты нумерует браузер. Созданы 59 заголовков, проверены ссылки оглавления. Восстановлены 11 PNG в public/images/obsidian/ (список ниже). Уникальные совпадения имён в хранилище Obsidian, только чтение; SHA-256 исходника, копии и dist совпали, Chrome декодировал 11 из 11.

16: 24 статьи. Оформлены 176 пунктов, 95 меток переписки, 22 реплики и пометки; исправлено выделение в ID 247. Текст переписки сохранён.

В каждой волне 11–16 прошли git diff --check и npm.cmd run build, после волны 16 — 418 страниц, прежнее предупреждение /404. Сверены исходники с ожидаемыми правками, frontmatter, ограждённый код, HTML со снимками до этапа, прежние ID, количества таблиц, ячеек и pre, MathML-аннотации, адреса. Изменения адресов — три статьи с PNG и ID 397. Пустых li в статьях не найдено. Повторный DOM-контроль на 1366 и 390 px не выявил переполнения страницы; ручной просмотр снимков выборочный. Внешние iframe и доступность сторонних ресурсов не подтверждены. Независимо проверены diff и HTML всех 116 страниц второго этапа. У 82 медиастраниц сохранены 121 iframe и их src, 82 получили title. Удалена кнопка ссылки при дубле h1, якорь сохранён; у 379,386,400,405 кавычки или тире в дубле отличались от системного заголовка. На остальных 34 страницах выявлены две ошибки вложенности, иных потерь текста проверяющий не обнаружил.

17: добавлено по пустой строке после списков ID 258 и 275. Повторный самостоятельный контроль: в Chrome на 390 и 1366 px следующие абзацы находятся вне li, после ol из 4 и ul из 6 пунктов соответственно. Проверены мобильные снимки, текст HTML без тегов и пробельных символов и последовательность id/href/src совпали с волной 16. Нормализация не доказывает равенство пробелов: diff исходников отдельно показал только две пустые строки. git diff --check и сборка прошли, 418 страниц, прежнее предупреждение /404. В HTML материалов нет пустых li по шаблону без вложенной разметки.

Следующий шаг: сверить ID 201 и 307 с оригиналами (1,3,5 либо последовательная нумерация), формулы 157,249,262,270 — только по первоисточникам. Для остальных строк «частично» и «спорно» сохранить исходник до прояснения границ или получения недостающего материала. Редакторская очередь отдельно: ID 9,12,386. Перед продолжением проверить main, HEAD, git status -uall и diff; исходник — git show HEAD:src/content/docs/путь. Строки замечаний ориентировочные, до соответствующей волны. На момент завершения проверки изменения ещё не были отправлены в репозиторий.

### Вложения (ID, исходное имя → public/images/obsidian/)

- 67: `Pasted image 20260130114102.png` → `20260130114102.png`
- 67: `Pasted image 20241029170850.png` → `20241029170850.png`
- 67: `Pasted image 20250106033543.png` → `20250106033543.png`
- 140: `Pasted image 20231223222745.png` → `20231223222745.png`
- 140: `Pasted image 20231223222750.png` → `20231223222750.png`
- 179: `Pasted image 20241031102157.png` → `20241031102157.png`
- 179: `Pasted image 20241031102205.png` → `20241031102205.png`
- 179: `Pasted image 20241031102310.png` → `20241031102310.png`
- 179: `Pasted image 20241031102357.png` → `20241031102357.png`
- 179: `Pasted image 20241031102458.png` → `20241031102458.png`
- 179: `Pasted image 20241031102334.png` → `20241031102334.png`

## Реестр

|ID|Файл|Маршрут|Статус|Волны и изменения|Примечание|Исходный SHA256|
|---:|---|---|---|---|---|---|
|0|`404.mdx`|`/404.html`|служебная|—|корневая служебная страница|`34a0df99320c511ffd24e081575866023df2bbb787492c0fd901216024dabe72`|
|1|`applications.mdx`|`/applications/`|служебная|—|корневая служебная страница|`6d76ed04c6962ee7277e3effadfc6df26d9f139573eae869c4e5aa655e1c5c24`|
|2|`applied/analiz-ani-kozhanovoj-o-prinyatii.md`|`/applied/analiz-ani-kozhanovoj-o-prinyatii/`|без правок|—|—|`0cb9c1ab5dd5a8588f944f5334af0c4b9c903d14d83fa47e3ca8b3557acc7cc5`|
|3|`applied/bolevaya-na-praktike.md`|`/applied/bolevaya-na-praktike/`|без правок|—|—|`2eb44b374ee80d5c32e281a2149f605ce402ba9ec6a5c545cb9ca549c73dc864`|
|4|`applied/doklad-metodika-tipirovaniya.md`|`/applied/doklad-metodika-tipirovaniya/`|без правок|—|—|`062fce071fef3a6cc1357dc20b0f5e6e0356281f51009b98e49e7d1fed5443e7`|
|5|`applied/index.mdx`|`/applied/`|служебная|—|оглавление / навигация|`d4ebd8fbdd151f89cc5b32e3794f448caf494a1b0a0b295971581ba80b6a613d`|
|6|`applied/kak-prokachivat-bi.md`|`/applied/kak-prokachivat-bi/`|без правок|—|—|`90d513e2622d431a49438b5f4469e4183123e7e0c4ab632b6db1924650e24556`|
|7|`applied/konspekt-tipiruyushhie-don.md`|`/applied/konspekt-tipiruyushhie-don/`|исправлена|15: Заголовки L9,13,17,53,63,77|—|`e6c2ddd10bd0842f7f52bc87b32f1058661b6c1033528581ce1bf2c2372e606c`|
|8|`applied/lsp-bs-coaching.md`|`/applied/lsp-bs-coaching/`|частично|1: 1171 пунктов; 7: три отступа h4; 15: Убрано 15 пустых номеров, порядок задаёт ol|1871 и далее: вложенные 3.2; 6242: Вывод; 7063 и др.: буквальное выделение, сверить.|`2967d27ca334586c19bb08692c089e3d525da5fcf32ea69045f86b9b16555690`|
|9|`applied/oprosnik-ehkspress-tipirovanie-novoe.md`|`/applied/oprosnik-ehkspress-tipirovanie-novoe/`|спорно|—|370: запятая; 454,469: оба вопроса №1. Нужна ли общая нумерация?|`4f6b2df7a9e4aab7d01f238d496bb2b06c90cb03d420efb381f7cb6a21540af1`|
|10|`applied/oprosnik-ehkspress-tipirovanie.md`|`/applied/oprosnik-ehkspress-tipirovanie/`|без правок|—|—|`9fd327a404c47be45edd9b248e9e8fe29a84a3fd98a3849d7f8149d8b2f673ae`|
|11|`applied/razbor-urganta.md`|`/applied/razbor-urganta/`|спорно|—|54,158–205: списки или реплики с дефисом? Не угадывать.|`6a6331249b1637790a856e270c41732bf31ddcee576efb29ce05f0a9c76634c9`|
|12|`applied/struktury-dlya-tipirovaniya.md`|`/applied/struktury-dlya-tipirovaniya/`|частично|4: L68–71: список 1–4|84: фрагмент «На» — сверить оригинал.|`d91d60414520c8d6ccc80f9db14ce2c1664c6f76fa8940912c021867e97d66bf`|
|13|`applied/teni-i-dary-aspektov/be.md`|`/applied/teni-i-dary-aspektov/be/`|без правок|—|—|`a5e5c1b57d217253f656f5b4fb97ba8c038b3770d70d4d4526097b037bf826d1`|
|14|`applied/teni-i-dary-aspektov/bi.md`|`/applied/teni-i-dary-aspektov/bi/`|без правок|—|—|`3f55484af5be5b29b10544fabba8a1c8857388dafd9f8450194c78e93f4fbddd`|
|15|`applied/teni-i-dary-aspektov/bl.md`|`/applied/teni-i-dary-aspektov/bl/`|без правок|—|—|`049fd58bf292d0559469625de3cc4a1f2b648a1c0520011c017e9cba16c1aa9b`|
|16|`applied/teni-i-dary-aspektov/bs.md`|`/applied/teni-i-dary-aspektov/bs/`|без правок|—|—|`77a5d6255c41dcf709ef1935abd2388531043e1a9b08221249a8dde6f0258591`|
|17|`applied/teni-i-dary-aspektov/che.md`|`/applied/teni-i-dary-aspektov/che/`|без правок|—|—|`8c8faa5fd40b55aeb74278752ed0997b0976870b1c29fa50e4bf37091de24a99`|
|18|`applied/teni-i-dary-aspektov/chi.md`|`/applied/teni-i-dary-aspektov/chi/`|без правок|—|—|`de56e478ae6a500005fa539d91af70ce67dc7849ca907e917af84961a7e4b260`|
|19|`applied/teni-i-dary-aspektov/chl.md`|`/applied/teni-i-dary-aspektov/chl/`|без правок|—|—|`bdfe331bac2c9ee554502874656e3d6be9a1aced6cbdaa4d3f85e501f788b0b0`|
|20|`applied/teni-i-dary-aspektov/chs.md`|`/applied/teni-i-dary-aspektov/chs/`|без правок|—|—|`baa0dc356be96b1e8ac226f7a5e4cb689a7fa200ae6f29a209d1c9f2cfc4a407`|
|21|`applied/teni-i-dary-aspektov/index.mdx`|`/applied/teni-i-dary-aspektov/`|без правок|—|—|`98ce9c7a8e830517d865f55765691452a63fbf16256094823138b0c058643667`|
|22|`audio/близкие-ифо.mdx`|`/audio/близкие-ифо/`|исправлена|11: убран повтор h1, якорь сохранён|—|`54b2ec0d7e30f5d27f31d2504d8204eef8f83c80bad1b9ef7964715742448831`|
|23|`audio/блок-суперэго.mdx`|`/audio/блок-суперэго/`|исправлена|11: убран повтор h1, якорь сохранён|—|`b8778b3a84f5aec87edeca05d4e7df888acb1f0a4ca408e04bf35cdcb36d1ba9`|
|24|`audio/блок-эго-центр-психики.mdx`|`/audio/блок-эго-центр-психики/`|исправлена|11: убран повтор h1, якорь сохранён|—|`b7965f1dad2648f3ff9a67ac6e1dc277b3785ed52b359df2841c435f7facd763`|
|25|`audio/болевая-творческая-и-чс-ифо.mdx`|`/audio/болевая-творческая-и-чс-ифо/`|исправлена|11: убран повтор h1, якорь сохранён|—|`cc9328459ecb454771cc68d0622fb06d43aed8a6a82d7609d353ebaf3d1d64bc`|
|26|`audio/бс-и-чи-дюмы.mdx`|`/audio/бс-и-чи-дюмы/`|исправлена|11: убран повтор h1, якорь сохранён|—|`f22300f72b76c3a2fd49f9f12674fe7820df6b77f07308e9a4ddedc9a887fd43`|
|27|`audio/введение-в-дедуктивную-соционику-и-модель-а-драя.mdx`|`/audio/введение-в-дедуктивную-соционику-и-модель-а-драя/`|исправлена|11: убран повтор h1, якорь сохранён|—|`9a402b5f501fe55a0688bcc545d4cca4e0ef6261d76f20ce631ec88d4aed956c`|
|28|`audio/вертность-функций.mdx`|`/audio/вертность-функций/`|исправлена|11: убран повтор h1, якорь сохранён|—|`e0e87223c1f787685d5beb77358a8b63e62894f279c985eb9c419a36df028d79`|
|29|`audio/веторно-фрактальное-моделирование-арпов.mdx`|`/audio/веторно-фрактальное-моделирование-арпов/`|исправлена|11: убран повтор h1, якорь сохранён|—|`02904de4795f71671ec31f95db94d5354055f237f9855c0862df8079e7743d1d`|
|30|`audio/дежавю-би.mdx`|`/audio/дежавю-би/`|исправлена|11: убран повтор h1, якорь сохранён|—|`6c6b8a758585f1ede83774dadfc4537f1b8a09cba7e3679263d243de70901f1e`|
|31|`audio/деловые-роб-дост.mdx`|`/audio/деловые-роб-дост/`|исправлена|11: убран повтор h1, якорь сохранён|—|`f80a3f37cfe0cba9dc50eb4b2183e0be74c994cc4fbdb8b329b1939226511220`|
|32|`audio/дм-ар.mdx`|`/audio/дм-ар/`|исправлена|11: убран повтор h1, якорь сохранён|—|`41334c330076bb7c2f43d66807ca3b97d536c37700c3eb75c13e98ad5d14c257`|
|33|`audio/дополнение-чи-бс.mdx`|`/audio/дополнение-чи-бс/`|исправлена|11: убран повтор h1, якорь сохранён|—|`b9869debb7dfb3cc86f731c214f436e6df235b747f683c49f2fcba97b81e1a2e`|
|34|`audio/ито-между-субъектом-и-миром.mdx`|`/audio/ито-между-субъектом-и-миром/`|исправлена|11: убран повтор h1, якорь сохранён|—|`d342c6f91fba6ebc4b80aedaacb6d6214aae038bdad8854b2448e941cc044185`|
|35|`audio/ифо-особенно-бэ.mdx`|`/audio/ифо-особенно-бэ/`|исправлена|11: убран повтор h1, якорь сохранён|—|`e482a317cad760b9ed607561fd368f2c714951b055778101588a9e48245bd9a6`|
|36|`audio/как-исследовать-признаки-функций-и-рейнина.mdx`|`/audio/как-исследовать-признаки-функций-и-рейнина/`|исправлена|11: убран повтор h1, якорь сохранён|—|`0514562c3da3309479b458cffdb9fb240030cc01d79fc5b09c1ab3628d712342`|
|37|`audio/кв-дк.mdx`|`/audio/кв-дк/`|исправлена|11: убран повтор h1, якорь сохранён|—|`bc6cd747a064f792cea8193dfb81e902065a8cfce35f1daca102ee878f480e15`|
|38|`audio/мастерство-в-соционике.mdx`|`/audio/мастерство-в-соционике/`|исправлена|11: убран повтор h1, якорь сохранён|—|`2f2c0d80ad5fedf33caedaed0eda222fe8c7095420a3f2351884ceb9f20b3484`|
|39|`audio/мерности-чл-отношения.mdx`|`/audio/мерности-чл-отношения/`|исправлена|11: убран повтор h1, якорь сохранён|—|`bbf899e636ff6a3f629ef25d5a292e212bfc8709f4a570ac260ff0c73b3755c9`|
|40|`audio/мерности.mdx`|`/audio/мерности/`|исправлена|11: убран повтор h1, якорь сохранён|—|`21d08a2a55a6836844c88cb41f56d00d48cebc7177b7b0ce77cefac397529811`|
|41|`audio/мозг-фрактальная-граница-сознания.mdx`|`/audio/мозг-фрактальная-граница-сознания/`|исправлена|11: убран повтор h1, якорь сохранён|—|`c46bc4fa93691ccd72a19cf317260bea58072b5fa11601b294997520972a66df`|
|42|`audio/мэи-и-дихо-иа.mdx`|`/audio/мэи-и-дихо-иа/`|исправлена|11: убран повтор h1, якорь сохранён|—|`2b64393882f7b88c4dc209009b0377e47a73149aafdfe127f964af7ed772a7b5`|
|43|`audio/о-частоте-вибраций-и-высоких-вибрациях.mdx`|`/audio/о-частоте-вибраций-и-высоких-вибрациях/`|исправлена|11: убран повтор h1, якорь сохранён|—|`e78e529d7773ffcecf372401a3ad30edfc928ce0970a573b2937697b50ea4d5c`|
|44|`audio/объективизм-ценностность.mdx`|`/audio/объективизм-ценностность/`|исправлена|12: убран повтор h1, якорь сохранён|—|`f5c10a3560afcba63c99b088c0fe004ae845522c80a411c5cbbf93d0771431ff`|
|45|`audio/отличия-баз-и-твор-особенно-би.mdx`|`/audio/отличия-баз-и-твор-особенно-би/`|исправлена|12: убран повтор h1, якорь сохранён|—|`1c6dcbbaf76dd57e610f2d6c3ea94e277e29c76f3376dbecc44297b26c3e1a95`|
|46|`audio/падение-12-2-55-5.mdx`|`/audio/падение-12-2-55-5/`|исправлена|12: убран повтор h1, якорь сохранён|—|`4714c711f4a6148ab48b21fb9956291fc79d9a86f8160b0884502c968fd926f3`|
|47|`audio/падение-16-6.mdx`|`/audio/падение-16-6/`|исправлена|12: убран повтор h1, якорь сохранён|—|`3416a1d8e2d1264753962096d6f385d6727a3ee727fb209ee5fb7b95e218ee84`|
|48|`audio/падение-51-1-соположение-20-3.mdx`|`/audio/падение-51-1-соположение-20-3/`|исправлена|12: убран повтор h1, якорь сохранён|—|`3d379be58e0146b6efb2f99b5fc3841bd8ddf0576e4e0f145ec89208adda97e2`|
|49|`audio/перемножение-арпов-и-сплетенность-ито.mdx`|`/audio/перемножение-арпов-и-сплетенность-ито/`|исправлена|12: убран повтор h1, якорь сохранён|—|`8fdafa877004a336d69f46c8e70cbba20d4bfc5ffc39119092b4431f8a96fdb2`|
|50|`audio/перепрочтение-царя-эдипа-от-терри.mdx`|`/audio/перепрочтение-царя-эдипа-от-терри/`|исправлена|12: убран повтор h1, якорь сохранён|—|`45b96a5359d15a6ca1948f44bccc816e4236220f639019fba877a5dd49249e0d`|
|51|`audio/пз-нг.mdx`|`/audio/пз-нг/`|исправлена|12: убран повтор h1, якорь сохранён|—|`46c441b47fa035ab179db059c82744de0605bf6a8c526b56fb72d77d3a58e339`|
|52|`audio/прощение-и-бэ.mdx`|`/audio/прощение-и-бэ/`|исправлена|12: убран повтор h1, якорь сохранён|—|`c3a2234c9f848c055f1bbb5601364ceaa9815ed52fa3cb57bfe288e4fd13e9c0`|
|53|`audio/разница-общ-чел-и-тимное.mdx`|`/audio/разница-общ-чел-и-тимное/`|исправлена|12: убран повтор h1, якорь сохранён|—|`2d8b44af794ae79c64061c9c51d314d47ca28dde3d37804bd62e21db34888eb1`|
|54|`audio/соционика-и-отличия-от-психологии.mdx`|`/audio/соционика-и-отличия-от-психологии/`|исправлена|12: убран повтор h1, якорь сохранён|—|`42833464a549bd6a94d32c892a2d12ad428ce9c6238d394263110e4bd4598cb9`|
|55|`audio/суперэго-герой.mdx`|`/audio/суперэго-герой/`|исправлена|12: убран повтор h1, якорь сохранён|—|`98c2bf1e2454d28365e8efd63fe2e5f1cd2eca791a8c1a77db0cfb5f68167911`|
|56|`audio/типирование-никиты.mdx`|`/audio/типирование-никиты/`|исправлена|12: убран повтор h1, якорь сохранён|—|`16bcadb1022095769aaa81c85dfabd4d7bc26b52207c9d864c5708170d0cd4e8`|
|57|`audio/ус-уп.mdx`|`/audio/ус-уп/`|исправлена|12: убран повтор h1, якорь сохранён|—|`6b4dca61f2e4287a736f8bd08e5d68da94adc09de6f508095e4aed28a83ea9c9`|
|58|`audio/фрактальная-герменевтика-соционической-интерпретации.mdx`|`/audio/фрактальная-герменевтика-соционической-интерпретации/`|исправлена|12: убран повтор h1, якорь сохранён|—|`d0011014fb645039408606f3338a53c1c1ce77462c554cd4494971416f3e515e`|
|59|`audio/фрактальность-и-хаос-в-соционике.mdx`|`/audio/фрактальность-и-хаос-в-соционике/`|исправлена|12: убран повтор h1, якорь сохранён|—|`ac607442a16d9de9c76fb938f775bf2278bee732ff97adcd7d588a315eff7e5e`|
|60|`audio/чи-фракталы-и-соответствие-чурюмова.mdx`|`/audio/чи-фракталы-и-соответствие-чурюмова/`|исправлена|12: убран повтор h1, якорь сохранён|—|`039eef5e0d82e50969ec933ebe3c3c7dc1228e3ef702ea6a37e8940a496769e6`|
|61|`audio/чэ-бэ.mdx`|`/audio/чэ-бэ/`|исправлена|12: убран повтор h1, якорь сохранён|—|`c576c8afd096abbd429e67c7e17c2065e1bf096c53477e35ec412dbe3ac93a9c`|
|62|`audio/чэ-в-5-и-7.mdx`|`/audio/чэ-в-5-и-7/`|исправлена|12: убран повтор h1, якорь сохранён|—|`f3054c3245bc86232482664ba3d22ea9dffa8ed209d76c3c6cb135eb6b6cda43`|
|63|`audio/эго-в-соционике-и-духовности.mdx`|`/audio/эго-в-соционике-и-духовности/`|исправлена|12: убран повтор h1, якорь сохранён|—|`4786e2d30c97e9edb01f976fb654dbdfc2af65300b713e4568c19ec36df0d63e`|
|64|`audio/эгоистичность-и-альтруистичность.mdx`|`/audio/эгоистичность-и-альтруистичность/`|исправлена|12: убран повтор h1, якорь сохранён|—|`c4222d6ca71f5134eec72f6cd8feaf54c77af7a84065a99f23a70b7251aaee4f`|
|65|`beginners/davajte-obshhatsya-o-socionike.md`|`/beginners/davajte-obshhatsya-o-socionike/`|без правок|—|—|`2b1df300948000308c81aa7476ebb7037b5842d9a3bdef0302b8d413a39b8708`|
|66|`beginners/index.mdx`|`/beginners/`|служебная|—|оглавление / навигация|`318f4c056ba5d26f3847d054d4e462cb1adb18094318a50dbec0c129bee40cd3`|
|67|`beginners/metodichka.md`|`/beginners/metodichka/`|частично|1: 2 маркер(а) `**` L665,1059; 4: L69–71: сохранены переносы строк; 15: Obsidian: 3 PNG; 16: пометки и реплики 5, метки переписки 2|9–54,333,347: звёздочки без надёжной границы. 642–662: исходный текст распознавания сохранён. 723: №4, сверить.|`3224599b171201dbd82083fb87153056809466dabde78e382389999f3a4f0991`|
|68|`beginners/socionika-vvedenie-2016.md`|`/beginners/socionika-vvedenie-2016/`|без правок|—|—|`ecd46b67d29d71041a883efc3b4cfc0b5e854c4a194eeeeeedeaf94ea99ab0ef`|
|69|`beginners/vvedenie-vo-fraktalnuyu-socioniku.md`|`/beginners/vvedenie-vo-fraktalnuyu-socioniku/`|исправлена|4: L7–9: снят разрыв слова построить|—|`7cd10bee481de1327920894a94bbbfeed63eb780234278b7a8a472b991e1241e`|
|70|`beginners/zhil-byl-fraktal-2022.md`|`/beginners/zhil-byl-fraktal-2022/`|без правок|—|—|`d0d732128ed787c9c088d70ba6a25b204f22ceefc9d52af71ce2606597485de4`|
|71|`books/blin-1/00-0-titlist.mdx`|`/books/blin-1/00-0-titlist/`|без правок|—|—|`fa2f0d49880aa9c3db428529d1be0105ac9ffb67ab776d93703be299c801b141`|
|72|`books/blin-1/00-1-blagodarnosti.mdx`|`/books/blin-1/00-1-blagodarnosti/`|без правок|—|—|`45c6a908811c8d8139821e5645f592c404c4996e5321b00aa71b138d5b6b8c31`|
|73|`books/blin-1/00-2-nachalo.mdx`|`/books/blin-1/00-2-nachalo/`|спорно|—|8–10: заглушка без главы, нужен PDF.|`2bb6a6faaca74b19070ee3a54d067f1cd1f68bd3d68ffc4f8ea14762383dd070`|
|74|`books/blin-1/02-aushra.mdx`|`/books/blin-1/02-aushra/`|без правок|—|—|`b911c8dbae84fbc219f8e0da7783e1ee81327aa696b08bbf62a25a08cd3f0701`|
|75|`books/blin-1/03-yung.mdx`|`/books/blin-1/03-yung/`|без правок|—|—|`5ab63a2b5edb18a8df1b159f5037ca056fe535a749a2ad1bb4b5428b48f405aa`|
|76|`books/blin-1/04-afanasyev.mdx`|`/books/blin-1/04-afanasyev/`|без правок|—|—|`3057a3f22bf32e85a28bd2996e79e5948ea76bff1f94f6d9bd378ab84efd7e69`|
|77|`books/blin-1/05-kalinauskas.mdx`|`/books/blin-1/05-kalinauskas/`|без правок|—|—|`b987815567b62d9d1acdc56dcb68c9f3e72c04498664342fa80123451ea794a2`|
|78|`books/blin-1/06-litvinenko.mdx`|`/books/blin-1/06-litvinenko/`|без правок|—|—|`47ea23adc53422469374bc79cddc20b37d45df8738755c13fcc01048d7c11ac8`|
|79|`books/blin-1/07-talanov.mdx`|`/books/blin-1/07-talanov/`|без правок|—|—|`d6ac8d42a34f960a0386d806720c32ff49913ad37cdbcd06113d4b15649df3d1`|
|80|`books/blin-1/08-nebykova.mdx`|`/books/blin-1/08-nebykova/`|без правок|—|—|`c93853c17cc34222183172be6aec222c2a595c748d4330c510b669676e40f5bb`|
|81|`books/blin-1/09-reynin.mdx`|`/books/blin-1/09-reynin/`|без правок|—|—|`12984416c910ae8ff4b09ae3fd2d4620548ce83182e92247e11f8e4d29165135`|
|82|`books/blin-1/10-skripnik.mdx`|`/books/blin-1/10-skripnik/`|без правок|—|—|`da7afdaf2df8d24fff35d3eecd3802afb42a92018b172fa63070af926390fff9`|
|83|`books/blin-1/11-litr.mdx`|`/books/blin-1/11-litr/`|без правок|—|—|`bbc6a6247378e7c6907e2d9c11248b208c190543492e772fdcdf4d3c61f9f6c0`|
|84|`books/blin-1/12-eks-nauka.mdx`|`/books/blin-1/12-eks-nauka/`|без правок|—|—|`38b27c62b3663a31ef8a32a655ab93487fbb5bbabef3beffcddec48bf5f7d340`|
|85|`books/blin-1/index.mdx`|`/books/blin-1/`|служебная|—|оглавление / навигация|`bb719666e66f788508cb697734f2524a4128fd7536704c7312f4b7a8adfdda70`|
|86|`books/blin-2/00-1-vvedenie.mdx`|`/books/blin-2/00-1-vvedenie/`|без правок|—|—|`202e381d1924c9ccacd396dd484da20c512a42192826079e5fd114a03c2a6936`|
|87|`books/blin-2/01-ermak-gulenko-savchenko.mdx`|`/books/blin-2/01-ermak-gulenko-savchenko/`|без правок|—|—|`eaa1436f07efbeb5b79c41297bc55c4595736322baa93c989cc5e20afde20e21`|
|88|`books/blin-2/02-prokofeva.mdx`|`/books/blin-2/02-prokofeva/`|без правок|—|—|`2d12f19df2ddb57238ee9da8ec62ecd42a2ccde70b331e28a264d5e1b5c7a88f`|
|89|`books/blin-2/03-bukalov.mdx`|`/books/blin-2/03-bukalov/`|без правок|—|—|`e76deaf483b9e591a2eddd888221a08ae5d9bfcf93c7a4d404a37a5f27520ffa`|
|90|`books/blin-2/04-filimonov.mdx`|`/books/blin-2/04-filimonov/`|без правок|—|—|`707e2caf16be0948da1c6bb8944ff080db67b4754b11508fb58aab598674dc17`|
|91|`books/blin-2/05-kochubeeva.mdx`|`/books/blin-2/05-kochubeeva/`|без правок|—|—|`313563469dd6778aba905c99fd151e3b13fe0f0077cf0980016c06a28fbef1ed`|
|92|`books/blin-2/06-filatova.mdx`|`/books/blin-2/06-filatova/`|без правок|—|—|`6ceeeac10a02b6021d63a91186808831ed95d5101bdff04247d030e21181c71c`|
|93|`books/blin-2/07-matematika.mdx`|`/books/blin-2/07-matematika/`|без правок|—|—|`154effa97be7cbfb78dc06fb39e5b8f5266809342bbd70dd66d7df1facb9951d`|
|94|`books/blin-2/08-uroven-f.mdx`|`/books/blin-2/08-uroven-f/`|без правок|—|—|`6a1c668dbf7530ee127f47ea8ab70e18ce6abba9c84cfa7e79080f8da9d2a1d9`|
|95|`books/blin-2/09-istina-v-gum.mdx`|`/books/blin-2/09-istina-v-gum/`|без правок|—|—|`828292e0d1bbb7167780556b90c5675951b2404442881256510374e89e582b5f`|
|96|`books/blin-2/index.mdx`|`/books/blin-2/`|служебная|—|оглавление / навигация|`45a3b28ecef814fcb8a2cd4b5bd5be642a992421fae105650d1a907fdcfa488c`|
|97|`books/churiumov.md`|`/books/churiumov/`|без правок|—|—|`be7ea97327de8ac5b2d0e3ee04a357911e3b2567dbdeb151dbc97e19d40c7d1e`|
|98|`books/index.mdx`|`/books/`|служебная|—|оглавление / навигация|`d3c7abe7803449fddd46f44a35789b3a2042462a32a2edf9421af51439ee11e1`|
|99|`books/ulybka/01-predislovie.mdx`|`/books/ulybka/01-predislovie/`|без правок|—|—|`ea3069af2e6d37fb6cb9d492079e88377bac908af429dcbe76d979b358b5b9fb`|
|100|`books/ulybka/01-substrat.mdx`|`/books/ulybka/01-substrat/`|без правок|—|—|`9b770f80f1c8d5c0bda4d6928b1eac61c0d7d76bcb9dbecc54308022e5d755ae`|
|101|`books/ulybka/02-ia.mdx`|`/books/ulybka/02-ia/`|без правок|—|—|`4e6eeda44339640719490d1092b851300e9b383843fc1838e1fd1d2e1fd5e45a`|
|102|`books/ulybka/03-semantika-funk.mdx`|`/books/ulybka/03-semantika-funk/`|без правок|—|—|`1122bf696b06b523d05cfbf0d49537faf6f00226659557c7e894e82f90e64c3b`|
|103|`books/ulybka/03-vvedenie.mdx`|`/books/ulybka/03-vvedenie/`|без правок|—|—|`06cdd9e1cff6175620dfee442c974e8069a39650da0621787c44515f63d977b8`|
|104|`books/ulybka/04-modelirovanie-psi.mdx`|`/books/ulybka/04-modelirovanie-psi/`|без правок|—|—|`4fe0164076c859e30cdb57067edce338c83a22591f3aa8ba8a88013305ebefb4`|
|105|`books/ulybka/05-sushchestvovanie.mdx`|`/books/ulybka/05-sushchestvovanie/`|без правок|—|—|`787bc229b144039431ec5a2380a6ee1eda2cf9ac3631ffcae9ff12bc858cd82d`|
|106|`books/ulybka/06-arp.mdx`|`/books/ulybka/06-arp/`|без правок|—|—|`38670f28b85c0b1742bbede01f2aa0695169cd0d0f7d19c846e5f244caed4945`|
|107|`books/ulybka/07-pstim.mdx`|`/books/ulybka/07-pstim/`|без правок|—|—|`cb325fe777c19e47c58d10daf98190760de6378df6fe2f67249d358d98e6b202`|
|108|`books/ulybka/08-tip-i-harakter.mdx`|`/books/ulybka/08-tip-i-harakter/`|без правок|—|—|`fddfff22b6b3090efeba542d6301d8d41ded20477ab6f271d530d3fa2fd0df04`|
|109|`books/ulybka/09-konfiguratsii.mdx`|`/books/ulybka/09-konfiguratsii/`|без правок|—|—|`606da298211eb7089498ffd9cdecc6d8ef1a9b0a5c282166ada1e3b2f8e76965`|
|110|`books/ulybka/10-kontekst-i-kontekstualnaya-relativnost.mdx`|`/books/ulybka/10-kontekst-i-kontekstualnaya-relativnost/`|спорно|—|2–6: «Диагностика» и имя файла различаются. Сверить главу.|`26b1a77d79d24a06d39b65f306f549a7d8cb2b4f239d141cd4aeafa9e79ef4c0`|
|111|`books/ulybka/11-opisanie.mdx`|`/books/ulybka/11-opisanie/`|без правок|—|—|`1ae7afd22a765d7bfd46db60370d4cd00e8daf84590cab50601992923995bfc2`|
|112|`books/ulybka/12-otnosheniya.mdx`|`/books/ulybka/12-otnosheniya/`|без правок|—|—|`6385c6007b49d6264a7eefaba726d2f70d2a55eb78a82f45f5e91b0092de165a`|
|113|`books/ulybka/13-universalnost-t.mdx`|`/books/ulybka/13-universalnost-t/`|без правок|—|—|`93f7ac2a75661a338560b28ea52cf15ab9d22b7c2a9c7459bc53f9460a5edac3`|
|114|`books/ulybka/14-proishozhdenie-tima.mdx`|`/books/ulybka/14-proishozhdenie-tima/`|без правок|—|—|`34a34892453e9bb1c3ab3921f4042fbbcd39079806cdec2a339010fd98fb78f4`|
|115|`books/ulybka/15-scn-i-psi.mdx`|`/books/ulybka/15-scn-i-psi/`|без правок|—|—|`36c43d9b020c9f1de6fb64e55a438cab96f366530beefd48fcf8ee634e846987`|
|116|`books/ulybka/16-freyd-yung-aushra.mdx`|`/books/ulybka/16-freyd-yung-aushra/`|без правок|—|—|`e3eb6b6bbee106af3e51db30add316ff33037d976705d205c2f0240f5eb5f13a`|
|117|`books/ulybka/17-scn-i-fil.mdx`|`/books/ulybka/17-scn-i-fil/`|без правок|—|—|`255b30bd0df6493400d467c5b43a22ff8abec4ada3cdb9de5e86d626747a85d4`|
|118|`books/ulybka/18-seks-scn.mdx`|`/books/ulybka/18-seks-scn/`|без правок|—|—|`2bd3f6ab122d54b7b86ee4463fedc09bf783c82ba006bbe5a3ec4057fa5c21ef`|
|119|`books/ulybka/19-neizb-mtd.mdx`|`/books/ulybka/19-neizb-mtd/`|без правок|—|—|`b6fb5312f975e9832d6a34f4060bbae7abe43292f62999da348e2bcaef60024d`|
|120|`books/ulybka/20-mtd-potentsial.mdx`|`/books/ulybka/20-mtd-potentsial/`|без правок|—|—|`711fdd9c5cda19b926e96212b14ac4321acafaaf153e5e87b678b75362836f4a`|
|121|`books/ulybka/21-prilozheniya.mdx`|`/books/ulybka/21-prilozheniya/`|без правок|—|—|`14a754fe7b6560ec312b2e5db9396792d5663319a34645d26cf3f1c78a580f18`|
|122|`books/ulybka/index.mdx`|`/books/ulybka/`|служебная|—|оглавление / навигация|`42a6413694df1e626b73aab4cb0f6ce3b9c00affc9205c11111c38ef89699518`|
|123|`categories/chernoviki.mdx`|`/categories/chernoviki/`|служебная|—|категория|`c261b03954f0be03b5a37c99a316d01fbfa36c55f19c56948b4cb1e9b76c8207`|
|124|`categories/formalnaya-socionika.mdx`|`/categories/formalnaya-socionika/`|служебная|—|категория|`5389c80b51a5da7e3d6bc31df6507f09f76fa0d374bcda6a9fba05d0a8a8c844`|
|125|`categories/ii-kontent.mdx`|`/categories/ii-kontent/`|служебная|—|категория|`f281e4bc70c8d71b2d6dcab7af07d47413bf964b6d8e4f4304c7a816c312e12c`|
|126|`categories/metasocionika.mdx`|`/categories/metasocionika/`|служебная|—|категория|`f09d0a5f27df1e1587e72cc2b78fb8032026ed502f8ced5dc2bccc1dd622b614`|
|127|`categories/prikladnaya-socionika.mdx`|`/categories/prikladnaya-socionika/`|служебная|—|категория|`ed99ea3471dd2d007746af575f45dddb64ace388ea66672dcd844ee8d173fec8`|
|128|`categories/semanticheskaya-socionika.mdx`|`/categories/semanticheskaya-socionika/`|служебная|—|категория|`a02cda21f1d5c5b04f68b847ded92492ab6c42ceae67e8485ebd5449955ca6fb`|
|129|`categories/tipy.mdx`|`/categories/tipy/`|служебная|—|категория|`84cbe6a3cecbe8cf4962f25088fac98b5bec32d8e18894154ea27637469ad530`|
|130|`contact.mdx`|`/contact/`|служебная|—|корневая служебная страница|`632ee480728eecb1eae599ba51f50ca90b12cb9263111bbe64022fa370b1c1ae`|
|131|`english/Churiumov's Correspondence.md`|`/english/churiumovs-correspondence/`|без правок|—|—|`d4ee81e0c30216f651d70feba50435278ba103f12fdd07079def7b3905bfc245`|
|132|`english/DS Achievements (обрывок).md`|`/english/ds-achievements-обрывок/`|без правок|—|—|`9eb235ee1b53d1169be9c655656b4bf5b34c7eb4c105bf7430ff6ee2781e52fc`|
|133|`english/Demo-Ari formula.md`|`/english/demo-ari-formula/`|без правок|—|—|`38dc15c0895ca64433b29604a520c9765cb138dcb756a0d4423418150a24e3db`|
|134|`english/EII v1.5 2026.md`|`/english/eii-v15-2026/`|без правок|—|—|`7aa2031179fd88e38dfb09f3883dcfeacd93ca3d187ca58de0c3cdf8964c1fc6`|
|135|`english/English socionics обрывки.md`|`/english/english-socionics-обрывки/`|без правок|—|—|`e8542b2391c866ffcba18400f4bb81f783e45e33759680c2788c6552c74c0251`|
|136|`english/Formal Socionics.md`|`/english/formal-socionics/`|без правок|—|—|`783b3136283708707ae7b98550fb2f846b0d3343da5c89cbd97afa5a2d1c54f6`|
|137|`english/Fractal Socionics basics.md`|`/english/fractal-socionics-basics/`|исправлена|1: 2 маркер(а) `**` L6,416|—|`a87c7d2174acbc9fc6076832febad58b14d1d1aa5561c5fa42c392f469120e3a`|
|138|`english/Fractal logic of the paterns in hadamard matrix.md`|`/english/fractal-logic-of-the-paterns-in-hadamard-matrix/`|без правок|—|—|`604c9ecff64d0b70f2dd31a0da68fc8916b72b9b7ad17aaaf9fcfc5e5b8f73b9`|
|139|`english/ILI 2.1 machine translate.md`|`/english/ili-21-machine-translate/`|исправлена|1: 2 маркер(а) `**` L6,2451|—|`2c6f387aad8d6bf846a9eae6c4641c5c0812bb100d17979535139e7e93e68650`|
|140|`english/Minaev dichotomies - left right.md`|`/english/minaev-dichotomies---left-right/`|частично|15: Obsidian: 2 PNG|18,32,43: внешние изображения Discord. На мобильном снимке у L18 виден alt вместо картинки. Проверить доступность и оригинал отдельно; URL не менялись.|`043c3ddd5b322104485be48df6f8eaea66f5fd8a4d0c0ff9b06cac6ab3650d3f`|
|141|`english/Model A machinetranslated.md`|`/english/model-a-machinetranslated/`|исправлена|1: 2 маркер(а) `**` L6,120|—|`4ba036078ea9b5dbb237c03391c4e9f3f7e52aa0c85d5d1a85bccac0ff04c70b`|
|142|`english/Newman Dichotomies.md`|`/english/newman-dichotomies/`|исправлена|1: 2 маркер(а) `**` L8,436|—|`db3e04f7d3a220bf57139a318443e722d73da00bfc84e08a7b5b00e95968eebd`|
|143|`english/SEI semantics 2023.md`|`/english/sei-semantics-2023/`|исправлена|1: 2 маркер(а) `**` L6,250|—|`9cdc21d99570ef162dc70b47ad513c17b3e2c156dd9a34db565f2fa51f8142a5`|
|144|`english/Tetrachotomies classes (2023).md`|`/english/tetrachotomies-classes-2023/`|исправлена|1: 2 маркер(а) `**` L7,111|—|`b675e1410420ce65a780956ffb1693a69fc9e38f7f3ab5b84b627d265e0520e8`|
|145|`english/dichotomies-formulas.md`|`/english/dichotomies-formulas/`|без правок|—|—|`9e1d0000dbd85a36f25d98baadfab400b29b3a5c9177b103fac0fd7129e03a86`|
|146|`english/express-typing-questionaire.md`|`/english/express-typing-questionaire/`|без правок|—|—|`0e56e83c6ad08e10f78e023a8207070424f9ab1a23b4e756812c9aa00b3d7e94`|
|147|`english/formal-socionics-2022.md`|`/english/formal-socionics-2022/`|исправлена|16: пункты ul 1|—|`64a3979bc67aa7e54ff8f710e850d31687fc101bcd40211cc2c9dd09d95b36a1`|
|148|`english/fractal-socionics.md`|`/english/fractal-socionics/`|без правок|—|—|`f8f0287ddc5d4184a556ceaf778268aea2a3e1a60b5c5fcf2aa543acce9e560d`|
|149|`english/generations-list.md`|`/english/generations-list/`|без правок|—|—|`574bb3dd28ce243b18f20b92ba64cc10b615bb8477a2df8034e0fbcc428bca18`|
|150|`english/generations-therory-gemini-translation.md`|`/english/generations-therory-gemini-translation/`|исправлена|4: L64,76,90: снят отступ кода; 8–10: L64–132, 13 формул KaTeX, имена ссылок, локальная прокрутка|—|`ba72c7b4f9fef0e058df3df819f78f70adcac1d6b482337ad95aa9d01578e397`|
|151|`english/index.mdx`|`/english/`|служебная|—|оглавление / навигация|`0ea68d62bcbb4c54a2e5052447837aab822349d8507d3532f260d62bf94da0dd`|
|152|`english/itr-dichotomies-formulae.md`|`/english/itr-dichotomies-formulae/`|без правок|—|—|`5bbd4cc94ccb63609a3eae9b71ebaa468a3bb9cb678aac7ccd9deef081b37dc3`|
|153|`english/markdown-tables.md`|`/english/markdown-tables/`|исправлена|5: L9–99: выделение 68, заголовки 2|—|`9952adeb1cdc7c6332d527c6c4510f0cd76154f31911bfd8b42b301e5dbec395`|
|154|`english/model-a.md`|`/english/model-a/`|без правок|—|—|`badf51aa5b2cd525e88f16b30f764d8b09f92dabea04bbcc88cbca067ae80a7a`|
|155|`english/newman-dichotomies-draft.md`|`/english/newman-dichotomies-draft/`|без правок|—|—|`dc1baa0a31339f6e293a454f198dccdd1b45d18c0119133e83a6b97955fb96f4`|
|156|`english/ni-thesaurus.md`|`/english/ni-thesaurus/`|частично|5: L15–45: выделение 11; 6: L64 и далее: 841 пробел после жирной метки; 16: пометки и реплики 3|11,48–52: пустые заголовки; 64 и далее курсив слит с текстом. Сверить границы.|`7a082817e296b40e697b4f35ce0d860478d34e46c702f4e5e2bb6e7ff3766fbc`|
|157|`english/octa-chotomies-8.md`|`/english/octa-chotomies-8/`|спорно|—|967–1015,1631–1844: ** вокруг скобок в формулах. Сверить нотацию.|`b385270a031c916baa2df95d51733290f5964f433917af4c14767290a0bb3e3e`|
|158|`english/retyping-video-translate.md`|`/english/retyping-video-translate/`|исправлена|5: L17–107: заголовки 9, выделение 5; 16: пометки и реплики 1|—|`ee1ef9bc35228923f4be0df544a1f867c630cd430d6b4c061fb1c1e58281c36c`|
|159|`english/tencer-minaev-and-reinin-dichotomies-formulae.md`|`/english/tencer-minaev-and-reinin-dichotomies-formulae/`|без правок|—|—|`44c17db863b247bbf7e9c1efd8627a7f1bbf1da68baced99e71b9cedfd526b88`|
|160|`english/tetrachotomies-classes-v2.md`|`/english/tetrachotomies-classes-v2/`|без правок|—|—|`4e08a44393355f18ace671546fb989874c795d2d388674c1f52405b050e006bd`|
|161|`english/ti-te-language.md`|`/english/ti-te-language/`|без правок|—|—|`5d0bee2fb00102ec29bb612018be018915eea25cc38420a5b59d077eb674cbd4`|
|162|`functions/blok-ego.md`|`/functions/blok-ego/`|без правок|—|—|`6abb3084dc42b315d4acc3ca9e36fe9b90d0222ba8bc1291b958945c45227caa`|
|163|`functions/blok-id-semantika.md`|`/functions/blok-id-semantika/`|без правок|—|—|`7e68e70eb10f44002537cb480010547f7d93c93f12ac54ca2405cccb47e567d6`|
|164|`functions/blok-superego.md`|`/functions/blok-superego/`|без правок|—|—|`ecd87c168df8b44f97bc319d504b626e82550a55356838c4e1082a5449c0fc3b`|
|165|`functions/blok-superid.md`|`/functions/blok-superid/`|без правок|—|—|`1fcdc0bb8100adb2301d9696709310c0f35afe96145939b07ec11d2c9b35e595`|
|166|`functions/bolevaya-zametki.md`|`/functions/bolevaya-zametki/`|без правок|—|—|`c6c02b8dbd6dd2ede5a73fbca0355e616076b8763f6a671aa119843d1ce95282`|
|167|`functions/doklad-bolevaya.md`|`/functions/doklad-bolevaya/`|без правок|—|—|`d894f0203da8befb0aca63267dadfcd872e0015303ef46706436d2f7fb7c44e7`|
|168|`functions/funkcional.md`|`/functions/funkcional/`|без правок|—|—|`ccc4ef7a57f4f04d0dcea8381a47c6062b4007fbb5af641918a78ddf60e90c7d`|
|169|`functions/ifo-interfunkcionalnye-otnosheniya.md`|`/functions/ifo-interfunkcionalnye-otnosheniya/`|без правок|—|—|`e46db17162c97d454354b14aec12254a3ba5266c46f438bc8651df857c3253de`|
|170|`functions/index.mdx`|`/functions/`|служебная|—|оглавление / навигация|`ea9440ecdf536a5a80f277234bf8b5609c4ec3af69ac68b02acbef9e7716b086`|
|171|`functions/informacionnyj-metabolizm-funkcii-yunga.md`|`/functions/informacionnyj-metabolizm-funkcii-yunga/`|без правок|—|—|`0bee7d8218072c15c0658f3820c4fc53476aaa64687264fef0b079a50aa52aff`|
|172|`functions/kak-interpretirovat-model-a-ito.md`|`/functions/kak-interpretirovat-model-a-ito/`|спорно|—|8–48: один большой пункт. Уточнить границы.|`ca1fabf6f473c6371cd81aefa99909e5a0585e103757b3db61638322ab88ccc9`|
|173|`functions/model-a-2016.md`|`/functions/model-a-2016/`|исправлена|1: 2 маркер(а) `**` L7,105|—|`a5b30be721ceb5ab58ca870db27d4fd3d17f30650660790aa192cb0eb220b981`|
|174|`functions/model-a-ot-gemini.md`|`/functions/model-a-ot-gemini/`|спорно|—|25: неясен конец выделения вербализации.|`bff6a553a8218f477ff4e24cf0f1ecf14076ff494a7d9e55d4364e4d51dceba9`|
|175|`functions/odnomernye-funkcii.md`|`/functions/odnomernye-funkcii/`|исправлена|1: 2 маркер(а) `**` L7,77|—|`6bc3511f2dc08fbe61b685c1ef6c8e767cd0a33974dd4e76ee906250e85220ef`|
|176|`functions/polutakty.md`|`/functions/polutakty/`|исправлена|1: 2 маркер(а) `**` L7,51|—|`38821e3523f8fc21806e79dc9c3f4365eed98c1016e6d169260f097b9caa7ce9`|
|177|`functions/vital-q-a.md`|`/functions/vital-q-a/`|исправлена|4: L7,25 убраны видимые границы общего жирного блока|—|`158fd0c32faae9de7c2e59fafff58a85f92f380da77b195c921e69f3550c8726`|
|178|`functions/znaki-funkcij-novoe.md`|`/functions/znaki-funkcij-novoe/`|исправлена|5: L8–45: выделение 5, ссылки 2|—|`2dd035bb0fd6c6d2eba24ceb066f6bc19b4021b27ee1d95925195c3e01af81a3`|
|179|`functions/znaki-funkcij.md`|`/functions/znaki-funkcij/`|исправлена|15: Obsidian: 6 PNG|—|`ddbed873570008dca7587cddba79cf8056905ca07e2820ee21032720d7a3773a`|
|180|`index.mdx`|`/`|служебная|—|корневая служебная страница|`5f84288edcd57fff74c2e818b1fdd3599e5496111434a621c23e8b8405aa98e6`|
|181|`information-elements/2026 may/Базовые слова БС.md`|`/information-elements/2026/bs-basic/`|исправлена|4: L65–73: отделены списки 5–8, 9–11|—|`a4b5925ea1d25177fe427a3cebf67fde0d44079f3fd6a31fb99bc23a2c712688`|
|182|`information-elements/2026 may/Белая Интуиция (БИ).md`|`/information-elements/2026/bi/`|без правок|—|—|`f741257fd4e9b21d2cee0aef95f915443411cdeda0521ed2461fc89ff744a209`|
|183|`information-elements/2026 may/Белая Логика (БЛ) - упорядоченная.md`|`/information-elements/2026/bl/`|без правок|—|—|`68b28b0f2523d8eaf34b604681ab073a847b1a976b8a9148c04e96a2ae078733`|
|184|`information-elements/2026 may/Белая Сенсорика (БС).md`|`/information-elements/2026/bs/`|без правок|—|—|`09ec15fbc1cabbcc0419482fb2b6777e59105a5811cc93a985f89fdd1c99e9f2`|
|185|`information-elements/2026 may/Белая Этика (БЭ).md`|`/information-elements/2026/be/`|исправлена|16: пометки и реплики 2|—|`08ebf0c9e9b862f1daf20176a40777cc8a5dc5236963288b2e58f27f3766f2fb`|
|186|`information-elements/2026 may/Омонимы (полисемия).md`|`/information-elements/2026/polysemy/`|без правок|—|—|`cedaec74be596273fb069758796e48bb3a6d0173b0725b59a2c227a16d271f76`|
|187|`information-elements/2026 may/Черная Интуиция (ЧИ).md`|`/information-elements/2026/chi/`|без правок|—|—|`07268fa973fc69872db85841b10c35eb4cf93beffa5d2c65b8fb5f4d05b86e02`|
|188|`information-elements/2026 may/Черная Логика (ЧЛ) - упорядоченная.md`|`/information-elements/2026/chl/`|без правок|—|—|`aae7cca7d43960ab851c7c62d25b3d831e3a56a8ede65a2047e027c6526d17f8`|
|189|`information-elements/2026 may/Черная Сенсорика (ЧС).md`|`/information-elements/2026/chs/`|без правок|—|—|`972a6227905ce4afdc7d15b26220ae7deb0817a930aa69277d295a1be45a3169`|
|190|`information-elements/2026 may/Черная Этика (ЧЭ).md`|`/information-elements/2026/che/`|исправлена|16: пометки и реплики 1|—|`9859a0b57a318e22f910896b91e9ec5153ac35cd27e98b979b22996429922582`|
|191|`information-elements/aspekton-struktura.md`|`/information-elements/aspekton-struktura/`|без правок|—|—|`fa529a500c2e926a3f3332e3c63622d252bb8ece6d2e86990d441c9c3c6e0dbd`|
|192|`information-elements/aspekty-i-psihicheskie-funkcii.md`|`/information-elements/aspekty-i-psihicheskie-funkcii/`|исправлена|1: 2 маркер(а) `**` L7,38|—|`4c8aabbf36a051a1831782a0aaa9ab3a920258744466aac6fff133269d969c26`|
|193|`information-elements/beh-bl-razbor-po-mehi-2016.md`|`/information-elements/beh-bl-razbor-po-mehi-2016/`|исправлена|1: 2 маркер(а) `**` L7,85|—|`96e85f27d91f033d96742d454daa7ef3cc4628fab1f9efd6a07f7de7a9c6a49b`|
|194|`information-elements/beh-semantika-2016.md`|`/information-elements/beh-semantika-2016/`|исправлена|1: 2 маркер(а) `**` L7,311|—|`d9e4cf1aba942c0525cd1480e8924f394b6a793316ba535402b474c95379bf6d`|
|195|`information-elements/bi-semantika-vdohnovenie.md`|`/information-elements/bi-semantika-vdohnovenie/`|исправлена|1: 2 маркер(а) `**` L7,23|—|`1063ebafd527edb320762886dba7bcee620455d10fb024f2852ce2bb9adb0023`|
|196|`information-elements/bi-teni-dary-staroe.md`|`/information-elements/bi-teni-dary-staroe/`|без правок|—|—|`4012b81d4621eef43b0667497a61a3a7d0b669183e7f16429aed9ce96fcf4ed3`|
|197|`information-elements/bs-semantika-2016.md`|`/information-elements/bs-semantika-2016/`|исправлена|1: 2 маркер(а) `**` L7,135|—|`658f1c1ee1a9265c36aaef5483e191e59fdbb26515f2b416362f027868cf0e3a`|
|198|`information-elements/igry-po-aspektam-skb.md`|`/information-elements/igry-po-aspektam-skb/`|частично|16: пометки и реплики 5|29 и далее: буквальные разделители, точки; 1181–1183: неоднозначное выделение.|`0a3ba00e210d52dca8968f6694b93313f5a45cbb5c69152b9ce3e8e906c87742`|
|199|`information-elements/index.mdx`|`/information-elements/`|служебная|—|оглавление / навигация|`19df4a13da0f8bd9b051d976ba0d29fdb02a59bdb52d6b63cbad6c3728ce37d2`|
|200|`information-elements/intertipnye-otnosheniya-semantika-po-ehgo.md`|`/information-elements/intertipnye-otnosheniya-semantika-po-ehgo/`|исправлена|1: 2 маркер(а) `**` L7,185|—|`f9bbbc3af93b4448239b944e3e6176f3f5b9691cf4993830954a391c06a51ce6`|
|201|`information-elements/lsp-bi.md`|`/information-elements/lsp-bi/`|частично|16: пометки и реплики 1|15–34: явная нумерация 1,3,5 отражается как 1,2,3. Сверить смысл номеров.|`eb7f2bcfca1e9c018fe850bfc58bcec93adccdb7db13fa257fa06701ffccc219`|
|202|`information-elements/lsp-bl.md`|`/information-elements/lsp-bl/`|без правок|—|—|`5ca581a7a68373ec170d1ba78bc152a3c83c5a0f06b552c01c5a86356fad986a`|
|203|`information-elements/lsp-bs.md`|`/information-elements/lsp-bs/`|исправлена|1: 137 пунктов; 15: Убрано 23 пустых номеров, порядок задаёт ol|—|`d420e97202b42ca6286065a0819a5d0e984f3a2a1292a7b93550553cb149f981`|
|204|`information-elements/obuchenie-bi.md`|`/information-elements/obuchenie-bi/`|без правок|—|—|`6121c8aa64e92e25d3d1c33fd7ace5dba3f0d87b647a0c34401e6acc1f7d7ac6`|
|205|`information-elements/psihologicheskie-navyki-gemini.md`|`/information-elements/psihologicheskie-navyki-gemini/`|частично|5: L12–206: выделение 8, пункты 140; 6: L24–33: отделён повторный отсчёт 1–10; 16: метки переписки 4|8,10,35 и далее: решётки внутри заголовков, смешанные уровни, повторные разделы.|`ac74345a46f8094331f6e0e7fa68a48f3b94014e681b2b04b585c6bd5a9e3474`|
|206|`information-elements/semantika-arpov-2014.md`|`/information-elements/semantika-arpov-2014/`|исправлена|4: L7,182 убраны видимые границы общего жирного блока|—|`ed6f93c52c9ac28666ea9d6b910c617b75a02ebf69de67c496f58ca8bf9fe7ce`|
|207|`information-elements/semantika-aspekton.md`|`/information-elements/semantika-aspekton/`|исправлена|1: 2 маркер(а) `**` L7,866|—|`ca88219b081c4116802cb322f647a5968deee1a0e4f88d0b275782235ffab496`|
|208|`information-elements/tezaurus-bi.md`|`/information-elements/tezaurus-bi/`|частично|5: L9–39: выделение 11; 16: пометки и реплики 1|42,44,46: пустые заголовки, сверить назначение якорей.|`a38111c999855391a50f89da0ac53ea36695c16abfda39a0f4f3ba851eb42a75`|
|209|`information-elements/tezaurus-s-opredeleniyami-gemini.md`|`/information-elements/tezaurus-s-opredeleniyami-gemini/`|спорно|—|9: пустой заголовок, проверить назначение якоря.|`7b81faf2ee8f1a2b81f1ebc6e03dd87c96066189cc0f0cc618f535b0f2309e4b`|
|210|`information-elements/tezaurus-spiskom.md`|`/information-elements/tezaurus-spiskom/`|исправлена|5: L68–98: выделение 11|—|`abc2e9213eefa99d269c44f5e627d757901bea9c2ccdfd44ca3b3e8378155ecf`|
|211|`information-elements/vospriyatie-s-raznyh-ia.md`|`/information-elements/vospriyatie-s-raznyh-ia/`|исправлена|1: 2 маркер(а) `**` L7,219|—|`967020e4bc81d516dc01b6cc3a8d7a72641d1aad1f4603191e56963ebd19f922`|
|212|`podcast-human-design.mdx`|`/podcast-human-design/`|служебная|—|корневая служебная страница|`bb530aa1a4c2b86c318a7a033cabe70bfa4930b9083a0b43d125b63f3e647631`|
|213|`relations/asimmetrichnye-ito.md`|`/relations/asimmetrichnye-ito/`|без правок|—|—|`b9aa2f86eefb7e472972a3cd86d7d9b922c29e6fbcdb3d389698e62b9f7d4584`|
|214|`relations/asimmetrichnye-otnosheniya-po-funkciyam.md`|`/relations/asimmetrichnye-otnosheniya-po-funkciyam/`|исправлена|2: 2 маркер(а) `**` L7,143|—|`dd452961fe27952680c77c4a4291adaeb8aa5d2f92e399db9961036ada145475`|
|215|`relations/index.mdx`|`/relations/`|без правок|—|—|`17a1643b00ebc5702f311125bcc31010cc7387084280f9bf0a7a57aec8106598`|
|216|`relations/metodologiya-opisaniya-ito-po-churyumovu.md`|`/relations/metodologiya-opisaniya-ito-po-churyumovu/`|без правок|—|—|`bd5e05d926f8d2b448f7bd571d6d22347fa5f85d30ae5ffffce4de04c3d09d8c`|
|217|`relations/rodstvennye-ito-semantika.md`|`/relations/rodstvennye-ito-semantika/`|исправлена|2: 2 маркер(а) `**` L7,19|—|`7a992cc2d0513a850dea7f006e524a78ea1b30eeced8ab98545c12e0faaff71e`|
|218|`relations/Дуальные ИТО 2018.mdx`|`/relations/дуальные-ито-2018/`|исправлена|2: 2 маркер(а) `**` L8,379|—|`f345dff794893add66a4366cee8d380a7c1303e5b69077d25da9dd3bcb7a0973`|
|219|`relations/ИЛЭ-ЛСЭ Заказ ИТО.mdx`|`/relations/илэ-лсэ-заказ-ито/`|исправлена|2: 2 маркер(а) `**` L6,48|—|`c80c91138565e42c431d5e7a664b2060f85aa26c0aff88d1034f28905607553c`|
|220|`relations/ЛИИ ИЛИ Квазитождественные ИТО.mdx`|`/relations/лии-или-квазитождественные-ито/`|исправлена|2: 1 маркер(а) `**` L6|—|`386aad6ff9c71631fa7a0ea0bff80ade3722b124049d6909d3ac0ba80504efe4`|
|221|`relations/ЛСИ Прием Контроля Семантика.mdx`|`/relations/лси-прием-контроля-семантика/`|исправлена|2: 2 маркер(а) `**` L6,52|—|`c80ee6e8cac8b456feddf1c4df4a5da12c9b5e6bb80763be23aa1e215933f093`|
|222|`relations/СЛЭ ИЭИ Дуальные ИТО.mdx`|`/relations/слэ-иэи-дуальные-ито/`|исправлена|2: 2 маркер(а) `**` L6,26|—|`7d9259f9eb8014e252262be7753be19a5bad7e2d5bf4668e6610ff4e6ba9d86b`|
|223|`relations/ЭСИ Конфликт ИТО Семантика.mdx`|`/relations/эси-конфликт-ито-семантика/`|исправлена|2: 2 маркер(а) `**` L6,73|—|`cc979d02936df2689d76afa2855e1abb5446dd96327e14f8e81fc010658a74a6`|
|224|`relations/зеркальные-отношения-ИЭИ-ЭИЭ.md`|`/relations/зеркальные-отношения-иэи-эиэ/`|без правок|—|—|`e2d19a2fe09cfc247238d6e38d71b4cc20c6091795d2110c145e272d1faecac2`|
|225|`relations/зеркальные-отношения.md`|`/relations/зеркальные-отношения/`|без правок|—|—|`783961f35367fd1bd5d171cca7bcdc47f21aa490fa5ac3bc4baa8b0e44fcca05`|
|226|`relations/миражные-отношения.md`|`/relations/миражные-отношения/`|без правок|—|—|`f2172b0c5459d45373939cfc61985463935d988cb25e71c374d709f302d13642`|
|227|`relations/суперэго.md`|`/relations/суперэго/`|без правок|—|—|`089594790bf32b15b081af194dc67edcf11ca3487f0b1dc3accac9dfe82072eb`|
|228|`services.mdx`|`/services/`|служебная|—|корневая служебная страница|`1adadc2ba875682343ab49434d4c0586e2dc3a3e8eee20c066af6a2f4445c265`|
|229|`signs/4-svezhak.md`|`/signs/4-svezhak/`|спорно|—|30+: h1 внутри списков, уточнить структуру.|`e03d434e3088a5d0763d97a84dffe478bfc6f944f6fb5728cf5eff80c4d90750`|
|230|`signs/dihotomii-spravochnik.md`|`/signs/dihotomii-spravochnik/`|без правок|—|—|`b0ee55316af8f7dd3542d8ffd949d2677d12a0a80d9e67dfa0452a5d69d5a1aa`|
|231|`signs/dualnye-tetrahotomii-sociona.md`|`/signs/dualnye-tetrahotomii-sociona/`|исправлена|2: 2 маркер(а) `**` L9,1095|—|`0c1ee56e2f581f6326cd9ef2bb2e2feeb646f1cf8682689293b10807b30ffe86`|
|232|`signs/formuly-dihotomij-arp.md`|`/signs/formuly-dihotomij-arp/`|исправлена|16: пункты ol 16|—|`50b3f6847a3e9ef12974be7f83d266d603c3f2b4c2c5fffa3661865d138b2653`|
|233|`signs/formuly-kratii.md`|`/signs/formuly-kratii/`|исправлена|2: 2 маркер(а) `**` L7,223|—|`9ffe66c3903770ee696fba79baa8827b957bfe42323988b47215ada9e4e820fd`|
|234|`signs/index.mdx`|`/signs/`|служебная|—|оглавление / навигация|`9df275bcd0a1474bd447659c0ae1f0cf0998e3f574ce9fa26913481a33b4e210`|
|235|`signs/klassifikaciya-pravilnyh-razbienij-sociona.md`|`/signs/klassifikaciya-pravilnyh-razbienij-sociona/`|без правок|—|—|`d2dcb391ffa8c111761b4c0664419ac97d78ab6925bd47b560a42bfd16b5a4a2`|
|236|`signs/klassifikaciya-tetrahotomij-2022.md`|`/signs/klassifikaciya-tetrahotomij-2022/`|исправлена|4: L7,289 убраны видимые границы общего жирного блока|—|`e96bd9bb62f093402fa5cc06c8ede6c025ec98d4807752debbe58815fe2dfb58`|
|237|`signs/klassifikaciya-tetrahotomij-po-formulam.md`|`/signs/klassifikaciya-tetrahotomij-po-formulam/`|исправлена|16: пункты ol 16|—|`5c69083c38946000181f6cfdabfed681284f59e4a95a6e7f3fc037a6afa20b11`|
|238|`signs/logicheskoe-postroenie-formul-arp.md`|`/signs/logicheskoe-postroenie-formul-arp/`|без правок|—|—|`e0a8487d0289d855af21cd104ec485829cb11407c648e3b282171031b7bb91f6`|
|239|`signs/mehi-i-priznaki-funkcij.md`|`/signs/mehi-i-priznaki-funkcij/`|исправлена|2: 2 маркер(а) `**` L7,55|—|`0e317ee745f8d496de977c0aab2c2304970fa4f6e3a39364c640d040f68e5aa2`|
|240|`signs/metapriznaki-2022.md`|`/signs/metapriznaki-2022/`|исправлена|2: 2 маркер(а) `**` L7,815|—|`1cc4e6f91c0db79cf470c4ff0aedb6540eb6b705e80d21873866c6ab4683c1a7`|
|241|`signs/metapriznaki.md`|`/signs/metapriznaki/`|без правок|—|—|`8496fc56e07da2602faa690cf3e32f1e2be10286e74eeb534dfdcd72ec531f3d`|
|242|`signs/oktohotomii.md`|`/signs/oktohotomii/`|спорно|—|15+: h2 внутри отдельных списков, проверить уровни.|`f1b9e5c56d2dec470686dc3d1ca271e8abe97e499b1f9c97a436f2ec06440467`|
|243|`signs/rejnin-ito-formuly.md`|`/signs/rejnin-ito-formuly/`|исправлена|4: L7,428 убраны видимые границы общего жирного блока|—|`e630c246fb18f6f513bc75daadf4c893575128dae10470bba84acdc9459dad99`|
|244|`signs/rejnin-oktohotomii-formuly.md`|`/signs/rejnin-oktohotomii-formuly/`|исправлена|2: 2 маркер(а) `**` L8,357|—|`40741a17dc71cb1dcdf6f7927dd0a0ac6fc04ba6b10bd8fc62d12abf578f24b4`|
|245|`signs/socionicheskie-sistemy-dihotomij-nyumana.md`|`/signs/socionicheskie-sistemy-dihotomij-nyumana/`|без правок|—|—|`75977e2dc6ca44b5ad00a9e9f74fa491e87accd23a70c4e67ac24bec7c88b130`|
|246|`signs/socionika-i-psihologiya-vazhno-log-eht-dihotomii.md`|`/signs/socionika-i-psihologiya-vazhno-log-eht-dihotomii/`|исправлена|2: 2 маркер(а) `**` L7,26|—|`64d098e9445c7c70fb36ea949172791b0f21f325d8a63c5ad1aacf623d3ff85c`|
|247|`signs/sootvetstvie-formul-arp-tmp.md`|`/signs/sootvetstvie-formul-arp-tmp/`|исправлена|16: выделение аспектов 2|—|`dc3d2605056d0e228b3460f150b9b0a7a34961c9306678115b3a866704506272`|
|248|`signs/spisok-formul-arp.md`|`/signs/spisok-formul-arp/`|спорно|—|37: пустой заголовок, уточнить якорь.|`108517779f34feb8bda746106ed3f758adc1b7b3392982dc27c472c20325d1f8`|
|249|`signs/tm-sistema-priznaki-statya.md`|`/signs/tm-sistema-priznaki-statya/`|спорно|—|71,118,131,169–172: повторы LaTeX и код. Сверить оригинал.|`1a7038e03a3155d2826c337f6dff92c2745e46fcddd643dd7c5e8b9619841f67`|
|250|`test.mdx`|`/test/`|служебная|—|корневая служебная страница|`227e7a66b39b91d1bd0d1c61d445485be4f03259e8693caafa761a723bdc3c89`|
|251|`thanks.mdx`|`/thanks/`|служебная|—|корневая служебная страница|`56c4bdebfa9e43ad504d547d190a5b3adfeeef17a24d78f7011ea29d5dd9a679`|
|252|`theory/formal/cikly-perestanovok-modeli-a.md`|`/theory/formal/cikly-perestanovok-modeli-a/`|исправлена|2: 2 маркер(а) `**` L7,140|—|`5435f884ad2823e6466f6ac3d6547ca954127a6b3e6f11cc33ceafd97495945e`|
|253|`theory/formal/doklad-donocentrizm.md`|`/theory/formal/doklad-donocentrizm/`|исправлена|2: 2 маркер(а) `**` L7,564|—|`ac773ac093c3d70b320a33d37b0abe9954415e3cc4323f1654a62a04632955c5`|
|254|`theory/formal/doklad-dvojstvennost-churyumova-princip-sootvetsviya.md`|`/theory/formal/doklad-dvojstvennost-churyumova-princip-sootvetsviya/`|спорно|—|46: пустой заголовок, уточнить якорь.|`9f085059b9ca5d385c576818c0b756f4cb4b39a2a4e9f56867bad4a0bd887ecc`|
|255|`theory/formal/doklad-formalnaya-socionika-fevral-2023.md`|`/theory/formal/doklad-formalnaya-socionika-fevral-2023/`|исправлена|4: L8,342 убраны видимые границы общего жирного блока|—|`0e73f2c968c936c8718bced5b7daeb65f2ea69bf7e63e738040f2bc0b6a18b57`|
|256|`theory/formal/doklad-formalnaya-socionika.md`|`/theory/formal/doklad-formalnaya-socionika/`|частично|5: L14–120: пункты 22, выделение 26|45–120: нумерованные разделы с подписями. Решить, нужны ли заголовки.|`0b2777ff2f87a71a02ac46c6b51d747aa31c5e2986035fcb3c1b1f6a4663c15e`|
|257|`theory/formal/doklad-teoriya-spleteniya-shemy.md`|`/theory/formal/doklad-teoriya-spleteniya-shemy/`|без правок|—|—|`fc03a3508bbb0d2fa1de071d6879ad66764699e1352afd20685b3cfc025a2a24`|
|258|`theory/formal/doklad-teoriya-spleteniya.md`|`/theory/formal/doklad-teoriya-spleteniya/`|частично|16: пункты ol 4; 17: отделены абзац и схема после L23|66: пустой заголовок, уточнить якорь.|`aa5605e30c3307e9547f3e5590b436e3a5d3484aa5ab3162f0b79fa2d09623fa`|
|259|`theory/formal/doklad-yump.md`|`/theory/formal/doklad-yump/`|исправлена|16: пункты ol 5|—|`d5a8601dd5d66770c0652775715a3123238e1f581f65cd073de6fd59fa206c34`|
|260|`theory/formal/donocentrizm.md`|`/theory/formal/donocentrizm/`|исправлена|4: L45–60: отделена картинка, список 1–16|—|`576c9dd4db28ddacaaa3147c658cff115c3907f61f02306d17cdc05060c599a2`|
|261|`theory/formal/ehkstensivnye-harakteristiki.md`|`/theory/formal/ehkstensivnye-harakteristiki/`|исправлена|2: 2 маркер(а) `**` L7,77|—|`4a7eeeee2b3ef95f3bcfef057097a9be78e90b7a77f9ada064aed031065c366d`|
|262|`theory/formal/fraktalnaya-logika-patternov-matricy-adamara.md`|`/theory/formal/fraktalnaya-logika-patternov-matricy-adamara/`|спорно|—|7,421: ** в начале и n=** в конце. Проверить формулу.|`c1174cef76014c18bd71bf5b2397e4b75af91b9f3678e0548d0e63b117f368fe`|
|263|`theory/formal/fraktalnaya-socionika-2022.md`|`/theory/formal/fraktalnaya-socionika-2022/`|исправлена|4: L7,291 убраны видимые границы общего жирного блока|—|`1193f148ef784d02a48191fad1c7774e3b7bac7c774ed47379ae6ad874d01739`|
|264|`theory/formal/fraktalnost-scn-diskursa.md`|`/theory/formal/fraktalnost-scn-diskursa/`|исправлена|2: 2 маркер(а) `**` L7,61|—|`58fe30d6505441f92f07fd186c80b7c3a41c50221f440d79c57d97040c6c2f21`|
|265|`theory/formal/giperkompleksnaya-socionika.md`|`/theory/formal/giperkompleksnaya-socionika/`|исправлена|2: 2 маркер(а) `**` L7,127|—|`94e858a068e14caf0dfe00abe9f4bcf600ae8827a401881a91ec049cdfb86cae`|
|266|`theory/formal/illyustracii-doklad-formalnaya-socionika-fevral-2023.md`|`/theory/formal/illyustracii-doklad-formalnaya-socionika-fevral-2023/`|исправлена|2: 2 маркер(а) `**` L7,127|—|`aa86b8244928c2746f5e1323c545197b5c3d281df7a6fea0d5e5e16f9c91a5da`|
|267|`theory/formal/index.mdx`|`/theory/formal/`|служебная|—|оглавление / навигация|`9919fefe7d36fbaf654e2e1809b76dfb7b235ad1eca7b0bd6b1a01eee38b157b`|
|268|`theory/formal/istoriya-matematiki-v-socionike.md`|`/theory/formal/istoriya-matematiki-v-socionike/`|исправлена|2: 2 маркер(а) `**` L8,24|—|`833a4aa068b3b79e98890aa23998e9bd4591921424a0bd00fb8eb00515561707`|
|269|`theory/formal/logika-ehkvivalencii-i-razlicheniya.md`|`/theory/formal/logika-ehkvivalencii-i-razlicheniya/`|исправлена|2: 2 маркер(а) `**` L7,124|—|`ab924bfa1ef22691a9bf2f2791fef5dccb1617d4e778ac62552d0ee2f7b4ef14`|
|270|`theory/formal/markdown-tablicy.md`|`/theory/formal/markdown-tablicy/`|частично|5: L12–98: выделение 66, заголовки 1|51: ** рядом с матрицей, нет надёжной границы выделения.|`f233ecd18fbaeea038f9e8cb7ea992c4a4700a0ae1655ceece20c8d52e14130f`|
|271|`theory/formal/matematika-gde-ona-v-socionike-i-chto-daet.md`|`/theory/formal/matematika-gde-ona-v-socionike-i-chto-daet/`|исправлена|2: 2 маркер(а) `**` L7,61|—|`22b2ffb37b65b93e38c1d3c378654a8a1fddb33e1a2050e66d4e32f678172d95`|
|272|`theory/formal/metabon-struktura.md`|`/theory/formal/metabon-struktura/`|исправлена|2: 2 маркер(а) `**` L7,173|—|`b8a10620a5a2d09095ddfdeb4481fd1863f554248917c1f690aa29a26f1a00da`|
|273|`theory/formal/metabon.md`|`/theory/formal/metabon/`|исправлена|2: 2 маркер(а) `**` L7,107|—|`b876615cc2b18b541947f20be43231d2a829aeada6ae6c5f308c51406ee8d98a`|
|274|`theory/formal/otkrytyj-korpus-formalizacii-socioniki.md`|`/theory/formal/otkrytyj-korpus-formalizacii-socioniki/`|без правок|—|—|`5730db209fcbf0a261bcc2189cb514e06b89473045aea0e031374f364bf4bf8b`|
|275|`theory/formal/polnaya-formalizaciya-socioniki.md`|`/theory/formal/polnaya-formalizaciya-socioniki/`|исправлена|16: пункты ul 12; 17: отделено примечание после L33|—|`111a7c7d4dc599016c3bc6ac62f3e01437a65ee80411c6091edddefdeeb29b6d`|
|276|`theory/formal/poryadok-churyumova-novoe.md`|`/theory/formal/poryadok-churyumova-novoe/`|без правок|—|—|`478f3542304000e3d82e44a968c35a4daadf9c155037a31e1af16012d8962702`|
|277|`theory/formal/poryadok-churyumova.md`|`/theory/formal/poryadok-churyumova/`|исправлена|2: 2 маркер(а) `**` L7,89|—|`8db396b403d3941d5f0b91557d951f659868a50329933b504ad553a4830bb126`|
|278|`theory/formal/seminar-mat-scn.md`|`/theory/formal/seminar-mat-scn/`|исправлена|5: L9–588: выделение 323, заголовки 29, пункты 297, разделители 10; 6: L348–351: отделена таблица от списка|—|`b54124dae6ac173a54997520764b4860a37b65fce962c6e5d4c5739dc0ef0e7c`|
|279|`theory/formal/simmetrii-i-raspredeleniya.md`|`/theory/formal/simmetrii-i-raspredeleniya/`|исправлена|2: 2 маркер(а) `**` L7,39|—|`d53e6d53d656cefd906349a427a8fd5d9a7d619b93a4687a6c366fe037a67124`|
|280|`theory/formal/sistemy-imprimitivnosti-v-socionike.md`|`/theory/formal/sistemy-imprimitivnosti-v-socionike/`|без правок|—|—|`0385d2e40f24bea4f16c725ba7fd3e75c1017c0650cd5442c5922552bc0e3826`|
|281|`theory/formal/sootvetstvie-churyumova.md`|`/theory/formal/sootvetstvie-churyumova/`|исправлена|2: 2 маркер(а) `**` L7,146; 4: L49–79: единый список 1–16|—|`529734242329d35bac04d6dd7bf488b03b9335f550d6c3ea74953916e9162fd5`|
|282|`theory/formal/spisok-pokoleniya-novoe.md`|`/theory/formal/spisok-pokoleniya-novoe/`|исправлена|16: пункты ul 16|—|`4d5b6f7c2141d710727036374361163ed624dc232e71787c30ed1faa1958a923`|
|283|`theory/formal/spisok-pokoleniya.md`|`/theory/formal/spisok-pokoleniya/`|исправлена|4: L7,52 убраны видимые границы общего жирного блока|—|`eb2bffce1804cfc0c9c52e6d21d5e5aaf4a5a1856432076d9db0492d5d204c00`|
|284|`theory/formal/svyaz-yumpov-i-pravo-levo.md`|`/theory/formal/svyaz-yumpov-i-pravo-levo/`|без правок|—|—|`464964dd51c8e3d155564c0fbe8264241a887100f1351db2e6be63f3cf4768e9`|
|285|`theory/formal/teoriya-pokolenij-novoe.md`|`/theory/formal/teoriya-pokolenij-novoe/`|исправлена|4: L598,613: пробел перед подписью|—|`5f003e359c21ca52c33201eb3b5a871bfd4f7277a2fc55c5e84d98191d09baf3`|
|286|`theory/formal/teoriya-pokolenij.md`|`/theory/formal/teoriya-pokolenij/`|исправлена|4: L9,91 убраны видимые границы общего жирного блока|—|`e3cb47dcc12e71a51c18c27f7237feea1dc21c753f85ca51dc6f4b63dba4579c`|
|287|`theory/formal/teoriya-ritma.md`|`/theory/formal/teoriya-ritma/`|исправлена|2: 2 маркер(а) `**` L7,127|—|`9453eb2e1fa03fee9aab1f152d43c453f9b4bab9a45c4ac2cfc5c1da9dcb4c89`|
|288|`theory/formal/teoriya-spleteniya.md`|`/theory/formal/teoriya-spleteniya/`|исправлена|2: 2 маркер(а) `**` L7,31|—|`c076c3284d6d7ae24a159076ac2e5b2dc303e7624a3f1dbea8e11e2b0336bad7`|
|289|`theory/formal/vertnost-v-formalnoj-socionike.md`|`/theory/formal/vertnost-v-formalnoj-socionike/`|исправлена|3: 2 маркер(а) `**` L7,33|—|`89ab3e8564b40cb165e059fc9bd34000d602ae6043a930938e841575dfe261bf`|
|290|`theory/formal/zagadka-spletennosti.md`|`/theory/formal/zagadka-spletennosti/`|исправлена|3: 2 маркер(а) `**` L9,875|—|`83c71860b6b6c2ea207b6db552c8b6f371e50091ceead5aca081113f88fe6259`|
|291|`theory/formal/zametki-iyul-2022-socionicheskaya-matematika.md`|`/theory/formal/zametki-iyul-2022-socionicheskaya-matematika/`|исправлена|3: 2 маркер(а) `**` L7,206|—|`30d1956a4ef798b160abe731d3aead813c0a1fba505d7e8db187c0e517a0c1d8`|
|292|`theory/index.mdx`|`/theory/`|служебная|—|оглавление / навигация|`52b0d41e565a80e48a1c313e91e789f9bdc642b67803e0f29051d497d18b39a5`|
|293|`theory/meta/aksioma-tozhdestva.md`|`/theory/meta/aksioma-tozhdestva/`|исправлена|3: 2 маркер(а) `**` L12,338|—|`40ec10ccb00d021bf5a5e184b1b4f839809409144245f4325d30b85a86592f4b`|
|294|`theory/meta/aksiomatika-shanehri-2023.md`|`/theory/meta/aksiomatika-shanehri-2023/`|исправлена|3: 2 маркер(а) `**` L10,79|—|`a7d31bb1ec536a9bd28d51bb941ee46f1e33c164ece5db2df2686a782c70c311`|
|295|`theory/meta/aksiomatika-shanehri.md`|`/theory/meta/aksiomatika-shanehri/`|исправлена|3: 2 маркер(а) `**` L9,113|—|`5fe65494c67879229efeb23b7260e16ace914d20645e666bc0a20263689fdbc8`|
|296|`theory/meta/deduktivnaya-socionika-likbez.md`|`/theory/meta/deduktivnaya-socionika-likbez/`|исправлена|3: 2 маркер(а) `**` L7,220|—|`8bb341195b8eb9c911e5b2a5d1183b4775d7f3e78583962cc026523cd45c0533`|
|297|`theory/meta/dokazatelstvo-donocentrizma.md`|`/theory/meta/dokazatelstvo-donocentrizma/`|без правок|—|—|`cba194380501b14e1bf27ada273fd2981c4f5c5026a2246669e20965e186c96a`|
|298|`theory/meta/doklad-bazis-churyumova.md`|`/theory/meta/doklad-bazis-churyumova/`|без правок|—|—|`ec19a1d9f823fc566229689014c5dd35fc8dd2769ce86ff04f268cdbb08825f8`|
|299|`theory/meta/doklad-granicy-primenimosti.md`|`/theory/meta/doklad-granicy-primenimosti/`|без правок|—|—|`e9a88c0204c61550f7b75a28ff7c9c0eecd807e639d771dd4fc45e39c2a21656`|
|300|`theory/meta/doklad-ii-socionika.md`|`/theory/meta/doklad-ii-socionika/`|без правок|—|—|`fb832856aaf69d6ebfcfae3b25688f111f572ef2bd552ab5cfdaa563d05e7769`|
|301|`theory/meta/filosofiya-socioniki-gemini.md`|`/theory/meta/filosofiya-socioniki-gemini/`|частично|4: L521–526: сохранены переносы строк|521 и далее: подписи в диалоге, неясна иерархия.|`18952764f4cc0e2cee9db5c5d6baa37e01c13e524d516f7d82e8f241445fc07e`|
|302|`theory/meta/gipoteza-churyumova-gemini.md`|`/theory/meta/gipoteza-churyumova-gemini/`|частично|4: L342–357: списки 5–16; L597–600: переносы, тильды без зачёркивания|453: ** перед 1ое поколение. Уточнить границу.|`60c0eff661f1a7f5722305261260b19a4e37ae3f6e68dbb2370b8fb2814fb88f`|
|303|`theory/meta/granicy-primenimosti-socioniki.md`|`/theory/meta/granicy-primenimosti-socioniki/`|исправлена|3: 1 маркер(а) `**` L117; 4: L7–16: сохранены переносы строк, L19 снят парный маркер|—|`00d2a5ce245689cff44ebba1b50b9c8ff77b08d6cfba2ac07c4fb906cebc530b`|
|304|`theory/meta/index.mdx`|`/theory/meta/`|служебная|—|оглавление / навигация|`f6754abd02b66af2140c029b44f1016d1525c360518e07aa0b0342eedcab8b06`|
|305|`theory/meta/istoriya-nekotoryh-moih-otkrytij.md`|`/theory/meta/istoriya-nekotoryh-moih-otkrytij/`|исправлена|3: 2 маркер(а) `**` L7,57|—|`1d8c443249d6674a20a38d5466c498eeaa3bf31709df4b6cbb49398233608098`|
|306|`theory/meta/kvantovaya-socionika.md`|`/theory/meta/kvantovaya-socionika/`|исправлена|3: 2 маркер(а) `**` L7,233|—|`2658bbe828f71e3e84878c0dd4d24e63ed53a2aa26fb00613d91826a097efc07`|
|307|`theory/meta/kvantovoe-tipirovanie-gemini.md`|`/theory/meta/kvantovoe-tipirovanie-gemini/`|спорно|—|28–38: нечётные номера отображаются последовательно. Уточнить замысел.|`47e48e921f19f153f37c686af57f448b390cc8a43c9565db7ef3f1850ed3a0d0`|
|308|`theory/meta/kvantovoe-tipirovanie-novoe.md`|`/theory/meta/kvantovoe-tipirovanie-novoe/`|без правок|—|—|`29c68669e0c583d23d590450ed21526ca27ab986ece58c14924bc1287cc38dcb`|
|309|`theory/meta/kvantovoe-tipirovanie.md`|`/theory/meta/kvantovoe-tipirovanie/`|исправлена|3: 2 маркер(а) `**` L7,146|—|`3e85a455387b8b9beed7ac0b826feb604c0c0f8e91e8541f40a26555d94d2569`|
|310|`theory/meta/kvantovye-svojstva-socioniki.md`|`/theory/meta/kvantovye-svojstva-socioniki/`|без правок|—|—|`6766cbac6e0f609bd494ee1da455bce4bc8f92a341a40d9ecdafceeb9386ae39`|
|311|`theory/meta/lingvosocionika-2021.md`|`/theory/meta/lingvosocionika-2021/`|исправлена|4: L7,418 убраны видимые границы общего жирного блока|—|`e773b139cd4243730c064fe09fc84237ef6bb5d761c65e8b637335e993779607`|
|312|`theory/meta/metadologiya-socioniki-2022.md`|`/theory/meta/metadologiya-socioniki-2022/`|исправлена|3: 2 маркер(а) `**` L7,289|—|`e2d4828f0c03636cc464b09ff29b89b9237d84de4716df9785b8059e578ecbb6`|
|313|`theory/meta/metodologicheskie-problemy-socioniki.md`|`/theory/meta/metodologicheskie-problemy-socioniki/`|исправлена|3: 2 маркер(а) `**` L7,232|—|`b408f7e2b8424ddc2f1e10237687cd5678cac47c91d23b69ae787d2b924c9f58`|
|314|`theory/meta/metodologiya-2017.md`|`/theory/meta/metodologiya-2017/`|исправлена|3: 2 маркер(а) `**` L7,32|—|`7eb6949358a63e8a5e1bd294c436a4f6ce7f231ab958f8ae5079fb1dbd28da27`|
|315|`theory/meta/metodologiya-interpretacii-obryvki.md`|`/theory/meta/metodologiya-interpretacii-obryvki/`|исправлена|3: 2 маркер(а) `**` L7,52|—|`1f96366326df7ae85675c59e378185a6b2690bb5fcd3e8023379f92aae95f0cb`|
|316|`theory/meta/metodologiya-socioniki-2016.md`|`/theory/meta/metodologiya-socioniki-2016/`|исправлена|3: 2 маркер(а) `**` L7,419|—|`5fa381f0bb47bb98a812075e4c008fe295ef76e1be33fa18e595c8bc8bef7b51`|
|317|`theory/meta/metodologiya-socioniku-2015.md`|`/theory/meta/metodologiya-socioniku-2015/`|исправлена|3: 2 маркер(а) `**` L7,75|—|`24b8b2f54cd94c5fed73dc0222c8c127d21b3cfcfd0db7fdeee0e0b86bd6be8c`|
|318|`theory/meta/mnogomernost-bifurkacii-v-stanovlenii-novoe.md`|`/theory/meta/mnogomernost-bifurkacii-v-stanovlenii-novoe/`|спорно|—|9–83: конспект, выбрать между переносами и списком.|`2869d7d786fd7d2cd9b2e3ac51d8bf58182851d56e2de84dc36c7fed6e2deb2c`|
|319|`theory/meta/mnogomernost-bifurkacii-v-stanovlenii.md`|`/theory/meta/mnogomernost-bifurkacii-v-stanovlenii/`|исправлена|3: 2 маркер(а) `**` L7,295|—|`fee54375acc0edc47a14a600e4d9ccaeab69748bb16060db8f6804b64aece41d`|
|320|`theory/meta/mnogourovnevaya-aksiomatika-2024.md`|`/theory/meta/mnogourovnevaya-aksiomatika-2024/`|исправлена|15: Заголовки L8,40,67|—|`42a225565ea9473095bf9823bd7b9f554d7b6ac0cac4df14c66c8aa4492d2c7b`|
|321|`theory/meta/moj-put-v-socionike.md`|`/theory/meta/moj-put-v-socionike/`|без правок|—|—|`ddd558871d570ea6d80207ad565b115377bf444c1d9e63957a41d2c097885ff9`|
|322|`theory/meta/nabrosok-lsp-2017.md`|`/theory/meta/nabrosok-lsp-2017/`|исправлена|4: L8,513 убраны видимые границы общего жирного блока; ссылка отделена|—|`13eb2a7227acc08bb185e73f53e38eb7191d6f997a20426e4d346c836767a16d`|
|323|`theory/meta/novatorstvo-fraktalnoj-socioniki.md`|`/theory/meta/novatorstvo-fraktalnoj-socioniki/`|исправлена|3: 2 маркер(а) `**` L7,58|—|`e2be539b35a9bbde312acac6bd4ecf5914d164b9fb244587645365b1ca07be9f`|
|324|`theory/meta/pochemu-socionika-donkihotskaya-nauka.md`|`/theory/meta/pochemu-socionika-donkihotskaya-nauka/`|без правок|—|—|`3e3a5dd963366ecf1f9c793362eb527c9c42007bb1e36a1072c72fb18cc74f1a`|
|325|`theory/meta/semanticheskaya-socionika-doklad.md`|`/theory/meta/semanticheskaya-socionika-doklad/`|исправлена|3: 2 маркер(а) `**` L9,117|—|`d4e2d0788140524c3b16ebd516eff10b0437cbb63e199cd4420fe4fccb77f397`|
|326|`theory/meta/socion-prostym-yazykom-2017.md`|`/theory/meta/socion-prostym-yazykom-2017/`|исправлена|3: 2 маркер(а) `**` L7,51|—|`5aeda7f99b035d08f85e3733348515806c71d925d590a80b6fe345ff1c15dc57`|
|327|`theory/meta/socionika-i-otnosheniya-2018.md`|`/theory/meta/socionika-i-otnosheniya-2018/`|исправлена|3: 2 маркер(а) `**` L7,65|—|`2d06b14a38183914e946ff7302619dff35d6a25339e7f8a13b9e278baa0bfae3`|
|328|`theory/meta/spisok-otkrytij-churyumova.md`|`/theory/meta/spisok-otkrytij-churyumova/`|исправлена|3: 2 маркер(а) `**` L7,51|—|`07c6ac4974e16070a131821b42e578dcbf44a9362ee548e32d46fba0c4e6a8f4`|
|329|`theory/meta/spisok-otkrytij-shanehri.md`|`/theory/meta/spisok-otkrytij-shanehri/`|исправлена|3: 2 маркер(а) `**` L7,137|—|`1aad573277a6d76ec9ec992e48b677a74fe2a13e94d716b9efd4593a43cdd18d`|
|330|`theory/meta/tenser-istoriya-socioniki.md`|`/theory/meta/tenser-istoriya-socioniki/`|без правок|—|—|`e32d0eedcdffec821147739f6eeb94673e1922da0ea3be978df668c61243944c`|
|331|`theory/meta/teoriya-grupp-na-primere-socioniki.md`|`/theory/meta/teoriya-grupp-na-primere-socioniki/`|исправлена|16: метки переписки 49, пункты ol 16|—|`d4a6098180f15a2ddf6032d0bd0f4da0d87387fbeaa0236d53dbfea58c5b417e`|
|332|`theory/meta/terminosistema-socioniki.md`|`/theory/meta/terminosistema-socioniki/`|исправлена|3: 2 маркер(а) `**` L7,713; 4: L315–317: соединена разорванная ссылка|—|`d1a9772f4bd3c16abc7d21da8b3b07b4196e97682d6a903acbc7c18483839920`|
|333|`theory/meta/vvedenie-na-sajt.md`|`/theory/meta/vvedenie-na-sajt/`|без правок|—|—|`bf62b0c73dfe0972a7f8c7b3f881a2615b443e30287d1aa3f8f5c8086b6648c4`|
|334|`types/bal-2-1-lajt.md`|`/types/bal-2-1-lajt/`|спорно|—|225: Се**),** — уточнить границы.|`73e620e55aa1eea7a2f034ffa93a14f44c658964374c07048a8811826bc5b0b4`|
|335|`types/es-klod.md`|`/types/es-klod/`|исправлена|5: L8–186: заголовки 7, выделение 20, пункты 5; 16: метки переписки 5|—|`3b933ad687ff5e1e8859fc03d3356dff4f637897f84cd7b052706c23759a5001`|
|336|`types/gam-sonnet.md`|`/types/gam-sonnet/`|исправлена|5: L8–135: заголовки 7, выделение 3; 16: метки переписки 8|—|`fb31e98f3379d1c8b89b6512418d9a4e166562f2f23eed6cf7eeae5d214ef937`|
|337|`types/index.mdx`|`/types/`|без правок|—|—|`ddb20ad5c9ea7cbe3859f14cf0d01f2d9a9d7e63f7ff4939f476a7b8f05af9f0`|
|338|`types/kratko-obo-vseh-tipah.mdx`|`/types/kratko-obo-vseh-tipah/`|без правок|—|—|`07fc90adc272e2722e146736345aa1b038a424beb8db7007655f9a7ae17df281`|
|339|`types/lii-nerojnki.md`|`/types/lii-nerojnki/`|исправлена|16: пункты ol 90, метки переписки 1|—|`95ce79056a7b128013efd4740b6aa2762bb8287ceefa28d4f1338cf878aba3e0`|
|340|`types/lsi-kratko.mdx`|`/types/lsi-kratko/`|без правок|—|—|`4b5f0c02fb96bebd99b107e321f3dcd6b67f82fdebb36e45f26fe92e42f91afc`|
|341|`types/maksimus.md`|`/types/maksimus/`|исправлена|15: Заголовки L7,13,21,28,34,42,50,56,63,71,77,85,93|—|`9718fbe133add95c2c264fe65a8105e5c942944e5645f999c322df45b47e7340`|
|342|`types/opisaniya-timov-ot-nejronok.md`|`/types/opisaniya-timov-ot-nejronok/`|частично|4: L183,195,509,1101,1173: разделены пять пар пунктов; 16: метки переписки 21|13,75–89,177–201,261,319,441–446,757,2712–2769: повреждённый текст и неоднозначная иерархия; вложенные метки чата оставлены. Сверить оригинал.|`fe7b053251567679b300dc784e01a1057081eadddcbcad1e94d039d4f5adb045`|
|343|`types/see-kratko.mdx`|`/types/see-kratko/`|без правок|—|—|`f93e62abefe2c21e1d15ca36088fad3eeffdc882829744500db00fbf0699d3d5`|
|344|`types/Баль 2.1 Семантика.md`|`/types/баль-21-семантика/`|без правок|—|—|`dafd9d658b5e9e4270b729ac1d71c5126477ad1777bbb132d87a8eec97cd25aa`|
|345|`types/ИЛИ Семантика (2016).md`|`/types/или-семантика-2016/`|без правок|—|—|`ae23918c331dd11731ebf6e3ea246e0bd5b2fc3484488e4e196bb9ec43eea0c8`|
|346|`types/ИЛЭ Семантика 2016.md`|`/types/илэ-семантика-2016/`|без правок|—|—|`0f9da7dd43210da1f27557778161bea77ae7a932b0507683da27886c35fd026c`|
|347|`types/ИЭИ by opus 4.md`|`/types/иэи-by-opus-4/`|исправлена|4: L41–153: сохранены переносы строк; 16: метки переписки 5|—|`56933040ce4ea92572a6562e14a6b934e9542fb3f27a05a7dbbe82c2f9e12351`|
|348|`types/ИЭИ Семантика 2016.md`|`/types/иэи-семантика-2016/`|без правок|—|—|`e6805742f3b2d124f2944427865938683a86e51c9fbad011b8c1d5b54f84675a`|
|349|`types/ИЭЭ Семантика (2016).md`|`/types/иээ-семантика-2016/`|без правок|—|—|`3abc9af244de15f2879d7333080b378d99339655814273321723801b3975d4f3`|
|350|`types/ЛИИ v1.5 2026.md`|`/types/лии-v15-2026/`|без правок|—|—|`187cb7d53f49d7af67de41170a2d6ec33099bce740f60e036d759fca4151f14b`|
|351|`types/ЛИИ Семантика 2016.md`|`/types/лии-семантика-2016/`|исправлена|3: 2 маркер(а) `**` L6,347; 15: Заголовки L7,15,34,50,61,73,83,91,103,113,121,133,145,225|—|`f401a616bf66ca44fdc415aa515fec000865b29bfa70845d15de39b930237a7b`|
|352|`types/ЛИЭ Семантика (2016).md`|`/types/лиэ-семантика-2016/`|без правок|—|—|`83b59f5822ed9ff590b1a91c608a851d73c0f40359073e2872a9fa65b1ea74cd`|
|353|`types/ЛСИ Семантика 2016.mdx`|`/types/лси-семантика-2016/`|без правок|—|—|`8383dada58dc1be90c0ba6655796aff58740e0c4cad180dc9a185c40c05f0fa2`|
|354|`types/ЛСЭ Семантика 2016.md`|`/types/лсэ-семантика-2016/`|без правок|—|—|`2f0a36ffe4db3d62659c504dbd5b2ab9a16117e98b3d78c09cd7324f557fa7d1`|
|355|`types/Роб 2.0.md`|`/types/роб-20/`|исправлена|3: 2 маркер(а) `**` L6,1189; 15: Заголовки L21,177,312,427,538,668,767,881,1002|—|`b1141f55069e2c6acdc0346af6aebbef5305ebd051a14c835a7cfe3b50eef786`|
|356|`types/СЛИ by GEmini.md`|`/types/сли-by-gemini/`|исправлена|16: пометки и реплики 3|—|`438060e91d2d00f0101aa0c2d9b25d1c9c3fde403fb34e2e78f10592b31cdeaa`|
|357|`types/СЛИ Семантика (2016).md`|`/types/сли-семантика-2016/`|без правок|—|—|`d55674bc6f9b3efc45508b7cdb717f64eeaf98cd63eb4bc57ac03aabf2842c57`|
|358|`types/СЛЭ Семантика 2016.md`|`/types/слэ-семантика-2016/`|без правок|—|—|`121eda985328cbf6808bdf1ca599217c9bbf70dea1b920537726670232e6d2da`|
|359|`types/СЭИ Семантика 2016.md`|`/types/сэи-семантика-2016/`|без правок|—|—|`d11cc8f9cc1ed6350ebe4575599768f23bc2d042ee4bfc1d115efe8fae326369`|
|360|`types/СЭЭ Семантика 2016.md`|`/types/сээ-семантика-2016/`|без правок|—|—|`2af5a7622e6ae33c859b19e181aaf8ae6f449e76d718a3316e1024d16fcfcbe0`|
|361|`types/ЭИИ v1.5 2026.md`|`/types/эии-v15-2026/`|без правок|—|—|`668b6b03bb37ad370a034859b2f11300033be81dbd7c1dda76ef8379465b17e3`|
|362|`types/ЭИЭ v1.6 2026.md`|`/types/эиэ-v16-2026/`|без правок|—|—|`cfdcc8854647014623ba5ee08fec0d6d079068cd860a1be516075c214a3918a7`|
|363|`types/ЭИЭ Семантика 2016.md`|`/types/эиэ-семантика-2016/`|исправлена|3: 2 маркер(а) `**` L6,346; 15: Заголовки L7,15,27,37,45,57,69,79,91,101,108,120,136,212|—|`5212ab4f8c311b69b49ce0eacc2ac5fe045d4d7566cb11f0acac6b45ce047db0`|
|364|`types/ЭИЭ опус.md`|`/types/эиэ-опус/`|без правок|—|—|`dd6887d65d869911682161344590ac610b686e341d7599e231dd8304eb2cc44b`|
|365|`types/ЭСИ Семантика 2016.md`|`/types/эси-семантика-2016/`|без правок|—|—|`8cd9f159e1739fc8f754bf9b403eb7304e153648dd38d040d65137f724b3773e`|
|366|`types/ЭСЭ Семантика (2016).md`|`/types/эсэ-семантика-2016/`|без правок|—|—|`ffca5bab7e0f094fa6f858b3c0e6a0bb9a71331c6ae86bf19e2b845832a10c88`|
|367|`updates/2026-09-26-otnosheniya.mdx`|`/updates/2026-09-26-otnosheniya/`|без правок|—|—|`84ee849608423c078019a6ece05ff55358f35ecda226d6e4973647bc7ad16868`|
|368|`updates/2026-10-01-formalizaciya-i-prilozheniya.mdx`|`/updates/2026-10-01-formalizaciya-i-prilozheniya/`|без правок|—|—|`22268826ab3b2addc1d6abf471a42b1fd254e4d167677c84da0816f4a9f3d065`|
|369|`updates/2026-10-04-churiumov.mdx`|`/updates/2026-10-04-churiumov/`|без правок|—|—|`df95e964ee19da6839ec39e95e394cffb19b06b79d5010d143388be0a9a3fb25`|
|370|`updates/2026-11-20-bloki-i-oprosnik.mdx`|`/updates/2026-11-20-bloki-i-oprosnik/`|без правок|—|—|`5cc6e1cf05c8fb0c9464fa7e508e304bd84ab8401d3111725b913914f8c38fa7`|
|371|`updates/index.mdx`|`/updates/`|служебная|—|оглавление / навигация|`e4228cd8d2ccea9431ff08c3be718214b108ce4e138de7be0289483346b96ea4`|
|372|`video/index.mdx`|`/video/`|служебная|—|оглавление / навигация|`b1d183c4b2d2bee49fce5ac19d04c20ff62800ccae92cf247e7d70e5fef57164`|
|373|`video/алгебраическая-связь-признаков-рейнина.mdx`|`/video/алгебраическая-связь-признаков-рейнина/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`4a2e9074d68ed3e4c4b245ea4c2579bd882b74ad57a4186f885a4c6079d248e3`|
|374|`video/границы-применимости-соционики.mdx`|`/video/границы-применимости-соционики/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`e6a9bf5c3169bbb855debc1aea6a7fee7de7102574d21b45c7eb4d5e8a13517e`|
|375|`video/дон-кихот-рассказывает-о-боевой-бэ.mdx`|`/video/дон-кихот-рассказывает-о-боевой-бэ/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`239585d995edd9b0362c4fdd78a56c26c47b289a377b80149d0ab09ae9de8ead`|
|376|`video/интуиция-в-терапии.mdx`|`/video/интуиция-в-терапии/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`7f830b89f84033f83f6a6af53cab11bc964b917a5f8d64df77b790687c8fa750`|
|377|`video/информационные-аспекты-материя-энергия-информация.mdx`|`/video/информационные-аспекты-материя-энергия-информация/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`cdac1cedf6f5f0bf8f7bbbf3ef22bd9bdd48fb5b64538ebf633f19fcd4d19e82`|
|378|`video/информационные-аспекты-по-семену-чурюмову.mdx`|`/video/информационные-аспекты-по-семену-чурюмову/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`8a8fbff6a8870edb103ff4d18e7be1e0c4da5090ce742f196c8030f6d82b8a58`|
|379|`video/информационные-аспекты-шанэри.mdx`|`/video/информационные-аспекты-шанэри/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`e33d35a22d242039bb42c89981400df55709685f761a81cd5ed37bf7cff4e59f`|
|380|`video/как-отличить-робеспьера-от-достоевского.mdx`|`/video/как-отличить-робеспьера-от-достоевского/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`1a70ce6a27b0a5c5c84c7fcb6996c2a77ff0c775c081ebad6648446e8dabff53`|
|381|`video/как-отличить-тимное-от-индивидуального.mdx`|`/video/как-отличить-тимное-от-индивидуального/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`1b793d15eee1e458ef643c2f073541ce9887e058cfff8f16d4c861b7107027c5`|
|382|`video/как-понимать-информационные-аспекты-в-соционике.mdx`|`/video/как-понимать-информационные-аспекты-в-соционике/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`3b11ea9f674119d2f5a5d67037a240711a083577d0fb416af0332cfdecdffd22`|
|383|`video/как-понять-предназначение.mdx`|`/video/как-понять-предназначение/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`96d913479d629540233fc0d54d31810ad031210a9419dfd1d5d1f7b791976ae3`|
|384|`video/лингвосоционика-доклад-2021.mdx`|`/video/лингвосоционика-доклад-2021/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`c371bf5f5e16cf951d1a5a2d3ae528ea6c5a9c78c32e7c9f4baed12f577e62de`|
|385|`video/математическая-структура-соционики.mdx`|`/video/математическая-структура-соционики/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`10922ab566c81cd2411c5c37e1e9b9b9f52b3dfaf97c8a618c16ef8e4ae3c8e6`|
|386|`video/методика-исцеление-травм-души.mdx`|`/video/методика-исцеление-травм-души/`|частично|13: убран повтор h1, якорь сохранён, title iframe|L2: «Ицеление» — отложено для орфографической правки.|`745967d333fbc22f0e229f692a4901a066411a37ffe71ed8c3278f310fcdc07e`|
|387|`video/модель-а-соционика.mdx`|`/video/модель-а-соционика/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`c012aff2b0970ec3f2f80d8d656aabf43bc96dc8b4691663af59d8d1cba7f35b`|
|388|`video/насколько-важна-интуиция-в-определении-типа.mdx`|`/video/насколько-важна-интуиция-в-определении-типа/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`35996b89263ccf7fb651b1762aca2de0d5a7d4f80c79f982290521bc300a8774`|
|389|`video/ответы-на-вопросы-по-белой-интуиции.mdx`|`/video/ответы-на-вопросы-по-белой-интуиции/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`6b9cfbf6c89e0b932511cfe6645ae5faba6e3a1a25699b12c9f2c641dabf25f0`|
|390|`video/отличия-габена-от-бальзака.mdx`|`/video/отличия-габена-от-бальзака/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`be476b167923a04717f87b9b0de89d7f88a8d66ea3ec628579cc53104c98beab`|
|391|`video/отличия-чувств-и-эмоций.mdx`|`/video/отличия-чувств-и-эмоций/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`2b3bb93e70bcae9aaaa139a08731e64714bfb51c296a7018455cb1b16b1e650e`|
|392|`video/передовые-описания-типов.mdx`|`/video/передовые-описания-типов/`|исправлена|13: убран повтор h1, якорь сохранён, title iframe|—|`41eec5078edc676634a46dd8b0a3cf16828dcc239c7de49584c3bd105183d72f`|
|393|`video/перетипирование-как-убедиться-в-своем-настоящем-тиме.mdx`|`/video/перетипирование-как-убедиться-в-своем-настоящем-тиме/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`6bd936ddab6f75b45b71197ae6ec8c5ddef5b18791122632527a43b03faef8a6`|
|394|`video/польза-систем-самопознания.mdx`|`/video/польза-систем-самопознания/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`982e3f5d4adc496835f061ed4491ef71ad39126ad0ea0f2ad2f583e33d161db2`|
|395|`video/помогает-ли-соционика-в-личных-отношениях.mdx`|`/video/помогает-ли-соционика-в-личных-отношениях/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`7b38fc6d3cf079db88b365231393adb6f0b10afa6948b387a1554cf6f2e5571f`|
|396|`video/порядок-типов-и-периоды-развития.mdx`|`/video/порядок-типов-и-периоды-развития/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`f15cc3b93bdbeca2a0f2660707bc5f5ab859774c524ebc79464dfe944e23323a`|
|397|`video/признаки-юнга-минаева.mdx`|`/video/признаки-юнга-минаева/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe, исправлена ссылка на доклад|—|`7999b24191cc7b2a75c7acc43d2c16b295f813308e9d9592e076976a72e1659e`|
|398|`video/принцип-соответствия-типов-и-отношений.mdx`|`/video/принцип-соответствия-типов-и-отношений/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`e11615d26af6ed3d61abaf7f139ceec3c1079f643a690e1e14989bfb59a4a5c2`|
|399|`video/социальные-роли-типов.mdx`|`/video/социальные-роли-типов/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`f91d3fffbf004ed0d7b447bddb44b8bd3dcf1eb703f64b754d964cfe45635da4`|
|400|`video/соционика-для-целителей.mdx`|`/video/соционика-для-целителей/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`2055b179508f3302dd062ab63a315e2daac7dc9ff67acd09dc4b2d281c03811d`|
|401|`video/соционика-дон-кихотская-наука.mdx`|`/video/соционика-дон-кихотская-наука/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`ccf9d2c28e31ad7b4f2afa69de06e9475cac437b37d828f61e99f37f4d40bfbe`|
|402|`video/соционика-и-информатика.mdx`|`/video/соционика-и-информатика/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`06b31ae01f1c9f35612d597f9ce115e96eb1e2bfdcedad121fe99d801cbc0f42`|
|403|`video/соционика-и-нейросети-большие-языковые-модели-llm.mdx`|`/video/соционика-и-нейросети-большие-языковые-модели-llm/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`284a47c266a4f43eafd0d559003230af17dd077b3afc09529c8197dc75227981`|
|404|`video/соционика-и-психотерапия.mdx`|`/video/соционика-и-психотерапия/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`a0df21fd0081e5e4420a633386099b27b7087b8f06017286851b844b5a557de9`|
|405|`video/соционика-междисциплинарная-философия.mdx`|`/video/соционика-междисциплинарная-философия/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`0c0795ef24978ea3ee48b5e3d7a20625cd5755e5c636afbd91f9db0505e13850`|
|406|`video/соционическое-колесо-баланса-коучинг.mdx`|`/video/соционическое-колесо-баланса-коучинг/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`6ecd13a229d63adc2bbc13a65cab5e62bd0a43bb27f6b7b20f6a5d6da03ecec5`|
|407|`video/теория-поколений-передовой-подход-к-дихотомиям.mdx`|`/video/теория-поколений-передовой-подход-к-дихотомиям/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`fa04787fc09f1c31405fb039141c5957755950074f15842dc4196fc7b9dc55a2`|
|408|`video/читаем-описание-дюмы-сэи-по-чурюмову.mdx`|`/video/читаем-описание-дюмы-сэи-по-чурюмову/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`03dce2fc07e7affb44886e6009db9ed330f6c752809dc06c755882d0af84c977`|
|409|`video/читаем-описания-бальзака-или-по-чурюмову.mdx`|`/video/читаем-описания-бальзака-или-по-чурюмову/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`5c5b0f10d6da961d44eed9389e8cd1f9c3487e4be66ac3a7ce71602a02603006`|
|410|`video/читаем-описания-типов-чурюмова-ч1.mdx`|`/video/читаем-описания-типов-чурюмова-ч1/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`4b1d9455bd2aab0e251a1d93d8c5ada288fc5ad26842c7ea63b82e2a9efa9689`|
|411|`video/что-описывает-соционический-тип.mdx`|`/video/что-описывает-соционический-тип/`|исправлена|14: убран повтор h1, якорь сохранён, title iframe|—|`9dba7ae60f48a52b797dd2bfe5dca2d53652e57e4ac6e0a0de476e234fc7c483`|
