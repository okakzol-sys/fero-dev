# FERO.DEV

Сайт студии разработки в Кыргызстане. Одна страница на Next.js App Router, React и TypeScript с Tailwind CSS, Motion, Lucide и Recharts. Локальные шрифты Inter и оригинальные модели товаров входят в проект.

## Запуск

Установите Node.js 24 LTS и npm. Откройте каталог с `package.json` и выполните команды.

```sh
npm ci
npm run dev
```

Перейдите по адресу [http://localhost:3000](http://localhost:3000). Для проверки production-версии сначала остановите сервер разработки и выполните следующие команды.

```sh
npm run check
npm run build
npm start
```

## Бренд, цены и контакты

Откройте [lib/config.ts](lib/config.ts). Измените поля в объекте `site`. После изменений на опубликованном сайте нужна новая сборка.

| Поле | Что указать |
| --- | --- |
| `brand` | Название студии. Логотип в угловых скобках выводится в нижнем регистре. Заголовок страницы и обложка Open Graph обновятся вместе с названием. |
| `contacts.whatsapp` | Действующий номер бизнеса в международном формате, включая код страны. Для ссылки останутся только цифры. |
| `contacts.phone` | Номер для звонка с кодом страны и знаком плюс. |
| `contacts.telegram`, `contacts.instagram` | Полные HTTPS-ссылки на профили. |
| `prices` | Начальная цена разработки в сомах целым числом. Значение `null` означает индивидуальный расчёт. Поле `support` задаёт ежемесячную цену поддержки. |
| `smartMonthly` | Ежемесячная подписка смартсайта после запуска. |
| `url` | Канонический адрес с протоколом. Можно задать через `NEXT_PUBLIC_SITE_URL`. Без настройки сайт использует production-домен Vercel или адрес запроса. |

**Перед приёмом заявок заполните WhatsApp.** Пока номер пустой, прямой ссылки на бизнес и плавающей кнопки нет. Действия WhatsApp открывают выбор чата с готовым текстом. Получателя выбирает посетитель. Без его подтверждения сообщение не отправляется. Остальные пустые контакты скрыты.

Калькулятор использует базовую цену пакета, выделяет подписку отдельно и не придумывает доплат. Список уже включённых возможностей хранится в `included` в [components/Calculator.tsx](components/Calculator.tsx). При изменении состава пакетов сверяйте его с [lib/services.ts](lib/services.ts). Тесты сверяют утверждённые цены с исходным прайсом. При намеренном изменении цен обновите соответствующие ожидания в [tests/site.spec.ts](tests/site.spec.ts).

## Данные и языки

- Русский выбран по умолчанию. Выбор языка хранится в cookie `language`, чтобы сервер сразу отдал верный язык. Режим «Код» хранится в `localStorage` под ключом `code`.
- Демо работает в памяти вкладки. Заказы, цены демонстрационных товаров и график в интерфейсе иллюстрируют работу магазина. Перезагрузка или кнопка сброса возвращает исходное состояние. Демо не проводит платежи и не отправляет заказы.
- Данные формы используются для подготовки ссылки WhatsApp. Сервер сайта их не сохраняет. Перед открытием ссылки посетитель может проверить поля. Перед отправкой он проверяет текст в WhatsApp.
- Ответы помощника формируются локально в [lib/faq.ts](lib/faq.ts). При отсутствии ответа предлагается WhatsApp. Для подключения внешнего помощника реализуйте серверный обработчик, например `app/api/assistant/route.ts`, и задайте `assistantEndpoint` как `/api/assistant`. Клиент отправляет POST с JSON `{ "question": "...", "lang": "ru" }` только для нераспознанных вопросов. Ожидается JSON `{ "answer": "..." }`. Таймаут составляет 10 секунд. Храните ключи провайдера только на сервере. До подключения обработчика оставьте поле пустым.
- Изображения в `public` уже готовы для веба. Исходная сцена Blender 4.3 находится в [design/headset.py](design/headset.py). Для запуска сайта Blender не нужен.

## Проверка в браузере

Запустите production-версию. Во втором терминале в папке проекта установите Chromium для Playwright и запустите тесты.

```sh
npx playwright install chromium
npm test
```

Если Chromium уже установлен, можно указать его путь в переменной `CHROMIUM_PATH`. Чтобы проверить другой адрес, задайте `TEST_URL`. Тесты проверяют вёрстку на ширинах 320, 360, 390, 430, 768, 1024, 1440 и 1920 пикселей, три языка, два режима, навигацию, калькулятор, FAQ, демо, заполнение формы и подготовку сообщений. Отправка сообщений не выполняется.

## Публикация на Vercel

1. Укажите рабочие контакты. Проверьте проект локально.
2. Загрузите содержимое проекта в свой репозиторий. Папки `node_modules` и `.next` исключены в `.gitignore`.
3. В Vercel выберите **Add New → Project** и импортируйте репозиторий. В **Root Directory** укажите папку с `package.json`. Выберите Next.js и Node.js 24.
4. Если известен основной домен, добавьте его полный HTTPS-адрес как `NEXT_PUBLIC_SITE_URL` в настройках окружения **Production**. Для собственного домена настройте DNS согласно разделу **Settings → Domains**.
5. Нажмите **Deploy**. После публикации откройте главную страницу, `/robots.txt`, `/sitemap.xml` и `/opengraph-image`. Проверьте, что форма и расчёт открывают чат именно с вашим номером. При смене домена обновите переменную и запустите новую сборку.

### Legal pages and privacy review

The website includes `/privacy`, `/cookies`, and `/terms` in Russian, Kyrgyz and English. The contact form requires explicit consent before opening the WhatsApp draft; the draft contains the consent statement. No consent database has been introduced. Before publication, verify the legal identity and address of the actual data controller, retention periods, hosting/logging settings, international transfers and any required consent records or registrations. Update `lib/legal.ts` to reflect verified practices. These pages are a starting draft, not a legal compliance certification. If an external assistant endpoint or analytics is enabled, revisit the notices and consent flow.
