import { Id, Lang, tr, price } from "./config";
import {
  PanelsTopLeft,
  Building2,
  Blocks,
  ShoppingBag,
  Sparkles,
  LayoutDashboard,
  Smartphone,
  Workflow,
  Headset,
} from "lucide-react";
export const icons = {
  landing: PanelsTopLeft,
  company: Building2,
  estate: Blocks,
  shop: ShoppingBag,
  smart: Sparkles,
  crm: LayoutDashboard,
  app: Smartphone,
  automation: Workflow,
  support: Headset,
};

export function services(lang: Lang) {
  const t = tr(lang);
  function service(ru: string, ky: string, en: string) {
    const [name, about, ...features] = t(ru, ky, en).split("|");
    return { name, about, features };
  }
  return {
    landing: service(
      "Лендинг|Одна страница для презентации продукта, услуги или акции и сбора заявок.|Индивидуальный дизайн|Одностраничный сайт|Адаптивная вёрстка|Форма заявки|Интеграция WhatsApp|Базовая SEO-оптимизация",
      "Лендинг|Товарды, кызматты же акцияны тааныштырып, өтүнмөлөрдү топтогон бир барак.|Жеке дизайн|Бир барактуу сайт|Экранга ылайыкташкан көрүнүш|Өтүнмө формасы|WhatsApp менен байланыш|Негизги SEO жөндөөлөрү",
      "Landing page|A focused page that introduces a product, service or offer and collects enquiries.|Custom design|Single-page website|Responsive layout|Enquiry form|WhatsApp integration|Basic SEO",
    ),
    company: service(
      "Корпоративный сайт|Представьте компанию, расскажите об услугах и помогите клиентам найти ваш офис.|Многостраничный сайт компании|Разделы услуг|Информация о компании|Контакты и карта|Формы обратной связи|Адаптивная версия|SEO-оптимизация",
      "Компаниянын сайты|Компанияны жана кызматтарды тааныштырып, кардарларга кеңсеңизди табууга жардам бериңиз.|Көп барактуу сайт|Кызматтар бөлүмү|Компания тууралуу маалымат|Байланыш жана карта|Кайрылуу формалары|Мобилдик версия|SEO жөндөөлөрү",
      "Company website|Introduce your company, explain your services and help people find your office.|Multi-page website|Service pages|Company information|Contacts and map|Contact forms|Responsive design|SEO",
    ),
    estate: service(
      "Сайт застройщика|Покупатель сравнивает квартиры и отправляет заявку на конкретный объект.|Каталог недвижимости|Планировки квартир|Фильтры и поиск|Карточки объектов|Интерактивная карта|Заявки в отдел продаж",
      "Курулуш компаниясынын сайты|Сатып алуучу батирлерди салыштырып, тандаган батирине өтүнмө берет.|Кыймылсыз мүлк каталогу|Батирлердин пландары|Чыпкалар жана издөө|Объекттердин барактары|Интерактивдүү карта|Сатуу бөлүмүнө өтүнмөлөр",
      "Real estate website|Buyers compare floor plans and enquire about a specific property.|Property catalogue|Floor plans|Filters and search|Property pages|Interactive map|Sales enquiries",
    ),
    shop: service(
      "Интернет-магазин|Путь от поиска товара до заказа на сайте или в WhatsApp.|Каталог товаров|Категории и фильтры|Корзина|Оформление заказов|Заказы через WhatsApp|Возможность подключения онлайн-оплаты|Административная панель|Управление товарами|Возможность автоматизации склада",
      "Интернет-дүкөн|Кардар товарды таап, сайттан же WhatsApp аркылуу буйрутма берет.|Товарлар каталогу|Категориялар жана чыпкалар|Себет|Буйрутма берүү|WhatsApp аркылуу буйрутмалар|Онлайн төлөмдү кошуу мүмкүнчүлүгү|Башкаруу панели|Товарларды башкаруу|Кампаны автоматташтыруу мүмкүнчүлүгү",
      "Online store|From product discovery to checkout on your site or via WhatsApp.|Product catalogue|Categories and filters|Cart|Checkout|WhatsApp orders|Optional online payments|Admin panel|Product management|Optional inventory automation",
    ),
    smart: service(
      "Смартсайт с AI-ассистентом|Помощник подбирает товары из вашего каталога, уточняет детали и собирает заявки.|Интеллектуальный помощник|Ответы на вопросы покупателей|Работа с каталогом и ценами|Автоматизация заявок|Возможность онлайн-записи|Персонализированные рекомендации",
      "AI жардамчысы бар смартсайт|Жардамчы каталогуңуздан товарларды тандап, маалыматты тактап, өтүнмөлөрдү чогултат.|Акылдуу жардамчы|Кардарлардын суроолоруна жооп берүү|Каталог жана баалар менен иштөө|Өтүнмөлөрдү автоматташтыруу|Онлайн жазылуу мүмкүнчүлүгү|Жекече сунуштар",
      "Smart site with an AI assistant|An assistant recommends items from your catalogue, asks follow-up questions and collects leads.|Intelligent assistant|Answers to buyer questions|Catalogue and price lookup|Automated enquiries|Optional online booking|Personalised recommendations",
    ),
    crm: service(
      "CRM и веб-сервисы|Заявки, история общения и задачи менеджеров в одном рабочем пространстве.|Управление клиентами|Учёт заявок|Управление заказами|Статусы продаж|Личные кабинеты|Аналитика и отчётность|Интеграции с внешними сервисами",
      "CRM жана веб-сервистер|Өтүнмөлөр, кат алышуу тарыхы жана менеджерлердин тапшырмалары бир жерде.|Кардарларды башкаруу|Өтүнмөлөрдү каттоо|Буйрутмаларды башкаруу|Сатуунун этаптары|Жеке кабинеттер|Талдоо жана отчёттор|Тышкы сервистер менен интеграция",
      "CRM and web services|Keep enquiries, conversation history and tasks together in one workspace.|Customer management|Lead tracking|Order management|Sales stages|User accounts|Analytics and reports|Third-party integrations",
    ),
    app: service(
      "Мобильное приложение|Сервис для клиентов и сотрудников с доступом прямо с экрана телефона.|Разработка для Android и iOS|Проектирование интерфейса|Авторизация пользователей|Личный кабинет|Push-уведомления|Серверная часть по согласованному объёму",
      "Мобилдик тиркеме|Кардарлар жана кызматкерлер телефонунан түз колдоно турган сервис.|Android жана iOS үчүн иштеп чыгуу|Интерфейс дизайны|Колдонуучуларды таануу|Жеке кабинет|Push-билдирмелер|Макулдашылган көлөмдө сервердик бөлүк",
      "Mobile app|Give customers and staff direct access to your service on their phones.|Android and iOS development|Interface design|User sign-in|User account|Push notifications|Backend based on agreed scope",
    ),
    automation: service(
      "Автоматизация бизнеса|Свяжите продажи и склад, чтобы не переносить данные вручную между таблицами.|Автоматический учёт товаров|Контроль складских остатков|Управление продажами|Аналитика доходов и расходов|Автоматические уведомления|Интеграция с CRM",
      "Бизнести автоматташтыруу|Маалыматты кол менен көчүрбөш үчүн сатууну кампага туташтырыңыз.|Товарларды автоматтык эсепке алуу|Кампа калдыктарын көзөмөлдөө|Сатууну башкаруу|Киреше жана чыгашаны талдоо|Автоматтык билдирмелер|CRM менен интеграция",
      "Business automation|Connect sales and inventory to stop copying data between spreadsheets.|Automated inventory|Stock monitoring|Sales management|Income and expense analysis|Automated notifications|CRM integration",
    ),
    support: service(
      "Техническая поддержка|Поможем поддерживать сайт в рабочем состоянии и обновлять информацию.|Обслуживание сайта|Исправление технических ошибок|Обновление контента|Контроль работоспособности|Технические консультации",
      "Техникалык колдоо|Сайттын үзгүлтүксүз иштешине жана маалыматты жаңыртууга жардам беребиз.|Сайтты тейлөө|Техникалык каталарды оңдоо|Мазмунду жаңыртуу|Ишинин туруктуулугун текшерүү|Техникалык кеңештер",
      "Technical support|Keep your website running smoothly and its content up to date.|Site maintenance|Bug fixes|Content updates|Availability monitoring|Technical advice",
    ),
  } satisfies Record<Id, unknown>;
}
export function serviceText(id: Id, lang: Lang) {
  const info = services(lang)[id];
  return (
    info.name +
    " — " +
    price(id, lang) +
    ". " +
    info.about +
    (id === "smart"
      ? " " +
        tr(lang)(
          "Подписка после запуска",
          "Ишке киргенден кийинки жазылуу",
          "Subscription after launch",
        ) +
        " — " +
        price(id, lang, true) +
        "."
      : "")
  );
}
