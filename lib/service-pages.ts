type Translation = readonly [ru: string, ky: string, en: string];
type ServicePage = {
  slug: string;
  priceId: "landing" | "shop" | "crm" | "automation";
  title: Translation;
  description: Translation;
  scope: Translation;
  example: Translation;
  demo: string;
};


export const servicePages: readonly ServicePage[] = [
  {
    slug: "sozdanie-saytov",
    priceId: "landing",
    title: ["Разработка сайтов в Бишкеке под ключ", "Бишкекте сайттарды түзүү", "Website development in Bishkek"],
    description: [
      "Создаём лендинги и корпоративные сайты для бизнеса в Бишкеке и по всему Кыргызстану. Лендинг — от 25 000 сом. Заявки с сайта поступают в WhatsApp.",
      "Бишкекте лендингдерди жана компаниялар үчүн сайттарды жасайбыз. Кызматтарыңызды көрсөтүп, суроолорго жооп берип, WhatsApp аркылуу өтүнмөлөрдү кабыл алыңыз.",
      "Landing pages and company websites in Bishkek. Present your services, answer common questions and receive enquiries through WhatsApp.",
    ],
    scope: [
      "Если вы продвигаете одну услугу, соберём лендинг с ценами, примерами работ и формой заявки. Для компании с несколькими направлениями сделаем отдельные страницы услуг. Адаптируем сайт под телефоны, подключим WhatsApp и проверим форму перед запуском. Стоимость разработки зависит от числа страниц и функций, например калькулятора или онлайн-записи.",
      "Лендингдин түзүмүн даярдап, телефонго ылайыктап, байланыш баскычын кошобуз. Компаниянын сайты үчүн кызматтар, иштер жана байланыштар бөлүмдөрүн макулдашабыз.",
      "A landing page includes a single-page structure, a mobile layout and a way to get in touch. For a company site, we agree on separate sections for services, projects and contacts.",
    ],
    example: [
      "Для автосервиса в Бишкеке можно добавить выбор услуги, марки автомобиля и удобного времени. Клиент отправит эти данные в WhatsApp, а администратор подтвердит запись. Чтобы заказать сайт, напишите, чем занимается ваша компания и какие данные нужны вам от клиента.",
      "Мисалы, оңдоо компаниясы үчүн кызматтарды, иштердин сүрөттөрүн жана WhatsApp билдирүүсүн даярдай турган форманы жайгаштырса болот.",
      "A renovation company could show its services and project photos, then give visitors a form that prepares a WhatsApp enquiry.",
    ],
    demo: "/#contacts",
  },
  {
    slug: "internet-magazin",
    priceId: "shop",
    title: ["Разработка интернет-магазинов в Бишкеке", "Бишкекте интернет-дүкөн иштеп чыгуу", "Online store development in Bishkek"],
    description: [
      "Создаём интернет-магазины с каталогом, корзиной и оформлением заказа на сайте или через WhatsApp.",
      "Каталогу, себети жана сайттан же WhatsApp аркылуу буйрутма берүү мүмкүнчүлүгү бар интернет-дүкөндөрдү жасайбыз.",
      "We build online stores with a catalogue, cart and checkout on the site or through WhatsApp.",
    ],
    scope: [
      "При расчёте уточняем количество товаров, варианты размеров и цветов, доставку и способ оплаты. Интеграции со складом и платёжной системой согласуем отдельно.",
      "Бааны эсептөө үчүн товарлардын санын, өлчөмдөрүн, түстөрүн, жеткирүүнү жана төлөм ыкмасын тактайбыз. Кампа менен төлөм системасын туташтырууну өзүнчө макулдашабыз.",
      "We quote based on catalogue size, product variants, delivery and payment requirements. Inventory and payment integrations are scoped separately.",
    ],
    example: [
      "В интерактивном примере можно добавить товар в корзину, оформить тестовый заказ и увидеть, как меняются остатки.",
      "Интерактивдүү мисалда товарды себетке кошуп, сыноо буйрутмасын берип, кампадагы калдыктар кантип өзгөрөрүн көрө аласыз.",
      "In the interactive demo, add a product to your cart, place a test order and see how stock levels change.",
    ],
    demo: "/#demo",
  },
  {
    slug: "crm-bishkek",
    priceId: "crm",
    title: ["Разработка CRM в Бишкеке","Бишкекте CRM иштеп чыгуу","Custom CRM development in Bishkek"],
    description: ["Создаём CRM для отделов продаж в Бишкеке. В карточке клиента видны история обращений, ответственный менеджер и дата следующего звонка.","Бишкектеги сатуу бөлүмдөрү үчүн CRM түзөбүз. Кардардын тарыхы, жооптуу кызматкер жана кийинки чалуунун күнү бир жерде көрүнөт.","We build CRM systems for sales teams in Bishkek. Each record shows past enquiries, the assigned manager and the next call date."],
    scope: ["Опишем этапы сделки, настроим права сотрудников и напоминания. Для переноса базы проверим образец таблицы и согласуем правила объединения дублей.","Сатуу этаптарын, кызматкерлердин укуктарын жана эскертмелерди жөндөйбүз. Маалыматтарды көчүрүүдө кайталанган жазууларды бириктирүү эрежелерин макулдашабыз.","We map sales stages, set permissions and configure reminders. Before importing records, we agree on how to merge duplicates."],
    example: ["После отправки сметы менеджер назначает звонок на пятницу. Если клиент не ответил, сделка остаётся в списке задач.","Сметаны жөнөткөн кызматкер жума күнү чалууну пландайт. Кардар жооп бербесе, тапшырма тизмеде калат.","After sending a quote, a rep schedules a Friday call. If the customer misses the call, the task stays open."],
    demo: "/#contacts",
  },
  {
    slug: "avtomatizatsiya-biznesa",
    priceId: "automation",
    title: ["Автоматизация бизнеса в Кыргызстане","Кыргызстанда бизнести автоматташтыруу","Business automation in Kyrgyzstan"],
    description: ["Свяжем сайт, склад и отдел продаж, чтобы сотрудники не переносили заказы вручную. Проверим возможности ваших программ до расчёта стоимости.","Буйрутмаларды кол менен көчүрбөш үчүн сайтты, кампаны жана сатуу бөлүмүн байланыштырабыз. Бааны эсептөөдөн мурун программаларыңызды текшеребиз.","Connect your website, inventory and sales team to avoid retyping orders. We check compatibility before quoting."],
    scope: ["Разберём путь одного заказа, определим источник остатков и настроим уведомления об ошибках. Проверим отмену и повторную отправку заявки.","Буйрутманын жолун талдап, калдыктар кайдан алынарын аныктайбыз. Ката тууралуу билдирүүлөрдү жөндөп, буйрутманы жокко чыгарууну жана кайра жөнөтүүнү текшеребиз.","We trace an order, identify the inventory source and set up error alerts. We test cancellations and duplicate submissions."],
    example: ["Если последнюю пару обуви уже продали в магазине, сайт помечает заказ для проверки, а менеджер получает уведомление.","Акыркы түгөй дүкөндө сатылып кетсе, сайт буйрутманы текшерүүгө белгилеп, менеджерге кабарлайт.","If the last pair of shoes sold in store, the website flags the order for review and alerts the manager."],
    demo: "/#contacts",
  },
  {
    slug: "sozdanie-saytov-karakol",
    priceId: "landing",
    title: ["Создание сайтов в Караколе для гостевых домов","Караколдогу конок үйлөр үчүн сайт түзүү","Guesthouse websites in Karakol"],
    description: ["Сделаем сайт гостевого дома в Караколе с фотографиями номеров, сезонными ценами, схемой проезда и заявкой в WhatsApp.","Караколдогу конок үйүңүзгө бөлмөлөрдүн сүрөттөрү, мезгилдик баалар, жол картасы жана WhatsApp аркылуу өтүнмө берүү мүмкүнчүлүгү бар сайт түзөбүз.","Show rooms, seasonal rates and directions to your Karakol guesthouse. Guests can request dates via WhatsApp."],
    scope: ["На одной странице разместим варианты проживания, условия заезда и маршрут от центра Каракола. В форму добавим даты и число гостей.","Бир баракка бөлмөлөрдү, жайгашуу шарттарын жана Караколдун борборунан келүү жолун кошобуз. Формада күндөр жана коноктордун саны көрсөтүлөт.","One page covers accommodation, check-in rules and directions from central Karakol. Guests enter dates and group size."],
    example: ["Гость выбирает семейный номер и отправляет даты в WhatsApp. Хозяин проверяет свободные места и подтверждает бронь лично.","Конок үй-бүлөлүк бөлмөнү тандап, күндөрдү WhatsApp аркылуу жөнөтөт. Үй ээси бош орундарды текшерип, өзү ырастайт.","A guest selects a family room and sends dates via WhatsApp. The host checks availability and confirms the booking personally."],
    demo: "/#contacts",
  },
];


export const servicePagePath = (slug: string) => `/uslugi/${slug}`;
