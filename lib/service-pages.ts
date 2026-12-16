type Translation = readonly [ru: string, ky: string, en: string];
type ServicePage = {
  slug: string;
  priceId: "landing" | "shop";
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
    title: ["Создание сайтов в Бишкеке", "Бишкекте сайттарды түзүү", "Website development in Bishkek"],
    description: [
      "Разрабатываем лендинги и сайты компаний в Бишкеке. Покажите свои услуги, ответьте на частые вопросы и принимайте заявки через WhatsApp.",
      "Бишкекте лендингдерди жана компаниялар үчүн сайттарды жасайбыз. Кызматтарыңызды көрсөтүп, суроолорго жооп берип, WhatsApp аркылуу өтүнмөлөрдү кабыл алыңыз.",
      "Landing pages and company websites in Bishkek. Present your services, answer common questions and receive enquiries through WhatsApp.",
    ],
    scope: [
      "Для лендинга разрабатываем структуру одной страницы, адаптируем её под телефон и добавляем способ связаться. Для сайта компании согласуем отдельные разделы для услуг, работ и контактов.",
      "Лендингдин түзүмүн даярдап, телефонго ылайыктап, байланыш баскычын кошобуз. Компаниянын сайты үчүн кызматтар, иштер жана байланыштар бөлүмдөрүн макулдашабыз.",
      "A landing page includes a single-page structure, a mobile layout and a way to get in touch. For a company site, we agree on separate sections for services, projects and contacts.",
    ],
    example: [
      "Например, для ремонтной компании можно показать виды ремонта, фотографии работ и форму, которая готовит заявку в WhatsApp.",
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
];

export const servicePagePath = (slug: string) => `/uslugi/${slug}`;
