import { Id, Lang, tr, price } from "./config";
import { serviceText } from "./services";
export function questions(lang: Lang) {
  const t = tr(lang);
  const basic = price("landing", lang),
    company = price("company", lang);
  return [
    [
      t("Сколько стоит создание сайта?", "Сайт жасатуу канча турат?", "How much does a website cost?"),
      t(
        `Лендинг — ${basic}, корпоративный сайт — ${company}. Для интернет-магазина учитываем объём каталога и нужные интеграции. Выберите функции в калькуляторе, чтобы получить предварительный расчёт.`,
        `Лендинг ${basic}, компаниянын сайты ${company}. Интернет-дүкөн үчүн каталогдун көлөмүн жана интеграцияларды эске алабыз. Алдын ала эсептөө үчүн калькулятордон функцияларды тандаңыз.`,
        `Landing pages start at ${basic.replace("from ", "")} and company websites at ${company.replace("from ", "")}. Store quotes depend on catalogue size and integrations. Select features in the calculator for a preliminary estimate.`,
      ),
    ],
    [
      t(
        "Сколько времени занимает разработка?",
        "Иштеп чыгууга канча убакыт кетет?",
        "How long does development take?",
      ),
      t(
        "Срок зависит от числа страниц, готовности материалов и интеграций. После обсуждения задачи составим график и согласуем дату запуска до начала разработки.",
        "Мөөнөт барактардын санына, материалдардын даярдыгына жана интеграцияларга жараша болот. Ишти баштаардан мурун планды жана ишке киргизүү күнүн тактайбыз.",
        "The timeline depends on page count, available content and integrations. Once we understand the scope, we agree on milestones and a target launch date before development starts.",
      ),
    ],
    [
      t(
        "Можно ли работать полностью дистанционно?",
        "Толугу менен аралыктан иштешсе болобу?",
        "Can we work entirely remotely?",
      ),
      t(
        "Да. Обсудим задачу в переписке или на видеозвонке. Дизайн и тестовую версию можно посмотреть по ссылке, а правки собрать в одном документе.",
        "Ооба. Маселени жазышып же видео чалууда талкуулайбыз. Дизайнды жана сыноо нускасын шилтеме аркылуу көрүп, түзөтүүлөрдү бир документке топтойбуз.",
        "Yes. We can plan by chat or video call, share design and staging links, and collect feedback in one document.",
      ),
    ],
    [
      t(
        "Что делать, если у меня нет фотографий?",
        "Сүрөттөрүм жок болсо эмне кылам?",
        "What if I have no photos?",
      ),
      t(
        "Опишите продукт. Составим список нужных кадров, подскажем, как их снять, или обсудим иллюстрации и изображения с подходящей лицензией. Объём подготовки согласуем заранее.",
        "Товарды сүрөттөп бериңиз. Керектүү кадрлардын тизмесин түзүп, тартуу жолун же лицензиясы ылайыктуу сүрөттөрдү талкуулайбыз. Көлөмүн алдын ала тактайбыз.",
        "Tell us about your product. We can prepare a shot list, advise on photography or discuss illustrations and licensed images. We agree on content work in advance.",
      ),
    ],
    [
      t(
        "Смогу ли я самостоятельно добавлять товары?",
        "Товарларды өзүм кошо аламбы?",
        "Can I add products myself?",
      ),
      t(
        "Да, в интернет-магазине есть панель управления. В ней можно добавить карточку товара, загрузить фотографии, изменить цену и наличие без редактирования кода.",
        "Ооба. Дүкөндүн башкаруу панелинде кодду өзгөртпөй товар кошуп, сүрөт жүктөп, баасын жана калдыгын өзгөртө аласыз.",
        "Yes. The store admin panel lets you add listings, upload photos and update pricing and availability without editing code.",
      ),
    ],
    [
      t("Можно ли подключить WhatsApp?", "WhatsApp туташтырса болобу?", "Can you integrate WhatsApp?"),
      t(
        "Да. На лендинге подключим переход в чат. В магазине можно передать в WhatsApp состав корзины и количество товаров. Покупатель проверяет сообщение и сам отправляет его.",
        "Ооба. Лендингден чатка өтүүгө болот. Дүкөндө себеттеги товарларды жана санын WhatsApp билдирүүсүнө кошобуз. Кардар билдирүүнү текшерип, өзү жөнөтөт.",
        "Yes. A landing page can open a chat. A store can also include cart items and quantities in a WhatsApp draft. The customer reviews and sends it.",
      ),
    ],
    [
      t(
        "Можно ли автоматизировать склад?",
        "Кампаны автоматташтырса болобу?",
        "Can inventory be automated?",
      ),
      t(
        "Да. Свяжем каталог с системой учёта и согласуем, когда резервировать и списывать товар. Для возвратов и отмен зададим отдельные правила. Стоимость зависит от вашей системы.",
        "Ооба. Каталогду эсепке алуу системасына туташтырып, товарды качан ээлеп жана эсептен чыгарууну аныктайбыз. Кайтаруу жана жокко чыгаруу эрежелерин тактайбыз. Баа системага жараша болот.",
        "Yes. We can link the catalogue to your inventory system and decide when to reserve or deduct items. Returns and cancellations need separate rules. Pricing depends on your system.",
      ),
    ],
    [
      t(
        "Как оплачивается домен и хостинг?",
        "Домен жана хостинг кантип төлөнөт?",
        "How are domain and hosting billed?",
      ),
      t(
        "Домен продлевают у регистратора, хостинг оплачивают провайдеру по его тарифу. Поможем подобрать вариант и оформить аккаунты на вас. Эти расходы обсуждаются отдельно.",
        "Домен каттоочудан узартылат, хостинг провайдердин тарифи боюнча төлөнөт. Аккаунттарды өзүңүзгө каттоого жардам беребиз. Бул чыгымдар өзүнчө талкууланат.",
        "You renew the domain with the registrar and pay the hosting provider at its rates. We can help choose a plan and set up accounts in your name. These costs are discussed separately.",
      ),
    ],
    [
      t(
        "Можно ли добавить новые функции после запуска?",
        "Ишке киргенден кийин функцияларды кошсо болобу?",
        "Can we add features after launch?",
      ),
      t(
        "Да. Расскажите, что планируете развивать. Учтём это в структуре, а перед доработкой оценим совместимость, сроки и стоимость.",
        "Ооба. Кийинки пландарды түзүмдө эске алабыз. Өзгөртүүдөн мурда шайкештигин, мөөнөтүн жана баасын баалайбыз.",
        "Yes. Tell us what you may need later so we can plan the structure. Before implementation we review compatibility, timing and costs.",
      ),
    ],
    [
      t(
        "Будет ли сайт работать на телефоне?",
        "Сайт телефондо иштейби?",
        "Will the site work on phones?",
      ),
      t(
        "Да. Адаптируем навигацию, формы и контент под сенсорное управление. Перед запуском проверяем основные действия на разных размерах экрана.",
        "Ооба. Менюну, формаларды жана мазмунду сенсордук экранга ылайыкташтырабыз. Ишке киргизерден мурда ар кандай экрандарда текшеребиз.",
        "Yes. Navigation, forms and content are designed for touch. We check the main tasks at different screen sizes before launch.",
      ),
    ],
  ];
}
export function hints(lang: Lang) {
  const t = tr(lang);
  return [
    t(
      "Сколько стоит интернет-магазин?",
      "Интернет-дүкөн канча турат?",
      "How much does an online store cost?",
    ),
    t(
      "Можно ли принимать заказы через WhatsApp?",
      "WhatsApp аркылуу буйрутма алса болобу?",
      "Can I take orders via WhatsApp?",
    ),
    t(
      "Как подключить автоматический учёт товаров?",
      "Товарларды автоматтык эсепке алууну кантип кошом?",
      "How do I automate inventory tracking?",
    ),
    questions(lang)[1][0],
    t(
      "Сколько стоит корпоративный сайт?",
      "Компаниянын сайты канча турат?",
      "How much is a company website?",
    ),
    t("Что такое смартсайт?", "Смартсайт деген эмне?", "What is a smart site?"),
  ];
}
export function localAnswer(q: string, lang: Lang) {
  const s = q.toLowerCase().replace(/ё/g, "е");
  const faq = questions(lang);
  const exact = faq.find(([title]) => title.toLowerCase().replace(/ё/g, "е") === s);
  if (exact) return exact[1];
  const keys = [
    /стоимост|сколько стоит|цен[ау]|баа|канча турат|cost|pricing|price/,
    /долго|срок|времен|сколько дн|убакыт|мөөнөт|how long|timeline/,
    /дистанц|удален|аралыктан|remot/,
    /фото|снимк|сүрөт|photo|picture/,
    /сам.*товар|добав.*товар|товар.*өзүм|add product/,
    /whats|ва[тц]с?ап/,
    /склад|уч[её]т товар|остатк|кампа|эсепке алуу|inventory|stock/,
    /домен|хостинг|domain|hosting/,
    /новые функц|доработ|функцияларды|add feature/,
    /телефон|смартфон|адаптив|on phones|responsive/,
  ];
  const patterns: Record<Id, RegExp> = {
    smart: /смарт|smart ?site|ai[- ]|ассистент/,
    support: /поддерж|колдоо|support/,
    estate: /застрой|недвижим|курулуш|real estate/,
    crm: /crm|срм|веб.сервис|web service/,
    shop: /магазин|дүкөн|store|e-?commerce|shop/,
    company: /корпорат|сайт компании|компаниянын|company|corporate/,
    landing: /лендинг|лэндинг|landing/,
    app: /приложен|тиркеме|mobile app|android|ios/,
    automation: /автоматизац|автоматташтыруу|automation/,
  };
  const service = (Object.keys(patterns) as Id[]).find((id) => patterns[id].test(s));
  const other = keys.findIndex((key, i) => i > 0 && key.test(s));
  if (other >= 0 && (!service || !keys[0].test(s))) return faq[other][1];
  if (service) return serviceText(service, lang);
  if (keys[0].test(s) && /сайт|website|web site|услуг|кызмат|service/.test(s)) return faq[0][1];
  return null;
}
