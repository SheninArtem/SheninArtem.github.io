// ---------- Data ----------
const tech = ['JavaScript', 'Python', 'HTML', 'CSS', 'Bootstrap', 'Flask', 'API', 'Linux', 'Git', 'WordPress', 'Tilda', 'Joomla', 'Taplink', 'PHP', 'JSON', 'PostgreSQL', 'Docker', 'Figma'];

const cases = [
  {
    title: 'Коммерческий сайт "BIMPRO"',
    tag: 'Коммерческий сайт',
    color: 'linear-gradient(to right, rgba(236,72,153,.25), rgba(244,63,94,.1))',
    tagColor: '#f9a8d4',
    task: 'Создать информационный сайт, удобной и понятной навигацией',
    stack: 'WordPress',
    solution: 'Масштабный сайт компании',
    link: "https://bimpro.ru/",
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '55000' },
      { label: 'Срок', value: '2 недели' },
    ],
  },
   {
    title: 'Сайт визитка',
    tag: 'Сайт визитка',
    color: 'linear-gradient(to right, rgba(236,72,153,.25), rgba(244,63,94,.1))',
    tagColor: '#f9a8d4',
    task: 'Создать модную визитку с анимациями',
    stack: 'JavaScript',
    solution: 'Минимализм, плавность',
    link: "./works/vizitka1/index.html",
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '4000' },
      { label: 'Срок', value: '2 дня' },
    ],
  },
  {
    title: 'Сайт визитка',
    tag: 'Сайт визитка',
    color: 'linear-gradient(to right, rgba(236,72,153,.25), rgba(244,63,94,.1))',
    tagColor: '#f9a8d4',
    task: 'Создать визитку',
    stack: 'JavaScript',
    solution: 'Минимализм',
    link: "./works/vizitka2/index.html",
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '3000' },
      { label: 'Срок', value: '2 дня' },
    ],
  },
  {
    title: 'Письмо',
    tag: 'Верстка письма',
    color: 'linear-gradient(to right, rgba(236,72,153,.25), rgba(244,63,94,.1))',
    tagColor: '#f9a8d4',
    task: 'Сверстать письмо',
    stack: 'Html, css',
    solution: 'легковесное письмо',
    link: "./works/pismo1/index.html",
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '3000' },
      { label: 'Срок', value: '2 дня' },
    ],
  },
  {
    title: 'Стоматологическая клиника',
    tag: 'Коммерческий сайт',
    color: 'linear-gradient(to right, rgba(245,158,11,.25), rgba(249,115,22,.1))',
    tagColor: '#fcd34d',
    task: 'информационный сайт',
    stack: 'WordPress',
    solution: 'Сайт под ключ',
    link: "https://zubnov-clinic.ru/",
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '30000' },
      { label: 'Срок', value: '2 недели' },
    ],
  },
  {
    title: 'Лендинг кадрового агенства',
    tag: 'Лендинг',
    color: 'linear-gradient(to right, rgba(34,211,238,.25), rgba(14,165,233,.1))',
    tagColor: '#67e8f9',
    task: 'Реклама приводила трафик, заинтересованные лица находили необходимую информацию.',
    stack: 'Самописный сайт, с натяжкой на CMS, html, css, js',
    solution: 'Разбор информации о бизнесе, наполнение контентом, понятная навигация, поисковики, скорость сайта.',
    link: 'https://rekrutiya.ru/?ysclid=mxebj9cmif400528578',
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '12000' },
      { label: 'Срок', value: '4 дня' },
    ],
  },
   {
    title: 'Лендинг "System Design Service"',
    tag: 'Лендинг',
    color: 'linear-gradient(to right, rgba(34,211,238,.25), rgba(14,165,233,.1))',
    tagColor: '#67e8f9',
    task: 'Реклама приводила трафик, заинтересованные лица находили необходимую информацию.',
    stack: 'Самописный сайт, html, css, js',
    solution: 'Разбор информации о бизнесе, наполнение контентом, понятная навигация, поисковики, скорость сайта.',
    link: './works/landing1/index.html',
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '9000' },
      { label: 'Срок', value: '3 дня' },
    ],
  },
  {
    title: 'Лендинг "Рыбкин дом"',
    tag: 'Лендинг',
    color: 'linear-gradient(to right, rgba(34,211,238,.25), rgba(14,165,233,.1))',
    tagColor: '#67e8f9',
    task: 'Реклама приводила трафик, заинтересованные лица находили необходимую информацию. PIXEL PERFECT',
    stack: 'Самописный сайт, html, css, js',
    solution: 'Разбор информации о бизнесе, наполнение контентом, понятная навигация, поисковики, скорость сайта.',
    link: './works/landing2/index.html',
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '13000' },
      { label: 'Срок', value: '3 дня' },
    ],
  },
  {
    title: 'Интернет магазин "В ПРУД"',
    tag: 'Интернет магазин',
    color: 'linear-gradient(to right, rgba(14,165,233,.25), rgba(59,130,246,.1))',
    tagColor: '#7dd3fc',
    task: 'Необходим интернет магазин, с обратной связью, каталогом, доставкой, отзывами',
    stack: 'WordPress, JavaScript',
    solution: 'Создание интернет магазин с помощью WordPress',
    link: "https://vprud.ru/",
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '35000' },
      { label: 'Срок', value: '2 недели' },
    ],
  },
   {
    title: 'Интернет магазин одежды',
    tag: 'Интернет магазин',
    color: 'linear-gradient(to right, rgba(14,165,233,.25), rgba(59,130,246,.1))',
    tagColor: '#7dd3fc',
    task: 'Необходим интернет магазин, с обратной связью, каталогом, доставкой, отзывами',
    stack: 'JavaScript',
    solution: 'Интернет магазин под ключ',
    link: "./works/shop1/index.html",
    metrics: [
      { label: 'Отзыв клиента', value: '10/10' },
      { label: 'Стоимость', value: '30000' },
      { label: 'Срок', value: '2 недели' },
    ],
  },


];

const services = [
  {
    icon: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    title: 'Разработка с нуля',
    desc: 'Лендинг, корпоративный сайт или интернет-магазин под ключ: от прототипа до запуска.',
    formats: ['Лендинг', 'Сайт-визитка', 'Корпоративный сайт', 'Интернет-магазин'],
    budget: 'от 5000 ₽',
    term: 'от 2 дней',
  },
  {
    icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    title: 'Доработка существующего сайта',
    desc: 'Новые разделы, интеграции с CRM, ускорение, редизайн.',
    formats: ['Новый функционал', 'Редизайн', 'Интеграции'],
    budget: 'от 2000 ₽',
    term: 'от 1 дня',
  },
  {
    icon: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    title: 'Аудит',
    desc: 'Разбираю скорость, UX, конверсию и техдолг. На выходе — список улучшений с приоритетами.',
    formats: ['UX-аудит', 'Технический аудит', 'Аудит конверсии'],
    budget: 'от 1500 ₽',
    term: 'до 5 дней',
  },
  {
    icon: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4 3-6 1 3h5.27"/>',
    title: 'Поддержка',
    desc: 'Ежемесячное сопровождение: правки, мониторинг, обновления, резервные копии.',
    formats: ['Правки по запросу', 'Мониторинг 24/7', 'Обновления и бэкапы'],
    budget: 'от 15 000 ₽/мес',
    term: 'постоянно',
  },
];

const steps = [
  { n: '01', title: 'Бриф и задачи бизнеса', desc: 'Созваниваемся на 30–40 минут, фиксирую цели, аудиторию и ограничения. Бесплатно и без обязательств.', time: '1 день' },
  { n: '02', title: 'Прототип и смета', desc: 'Показываю структуру страниц и точную смету в договоре. Правки на этом этапе бесплатны.', time: '1 день' },
  { n: '03', title: 'Дизайн', desc: 'Фирменный стиль, макеты ключевых экранов. Согласуем каждый экран до вёрстки. (Дизайн с помощью ИИ)', time: '1 день' },
  { n: '04', title: 'Разработка и контент', desc: 'Вёрстка, программирование, подключение оплаты и CRM, наполнение контентом.', time: 'от 2-ух дней' },
  { n: '05', title: 'Запуск и обучение', desc: 'Переносим сайт на ваш домен, подключаем аналитику, записываю видеоинструкцию по админке (если потребуется).', time: '1 день' },
  { n: '06', title: 'Сопровождение', desc: 'Месяц бесплатной поддержки после запуска. Дальше — по пакету сопровождения, если нужно.', time: '30 дней' },
];

const testimonials = [
  { name: '<a href="https://www.fl.ru/users/alekseybimpro50/" target="_blank" rel="noopener noreferrer">alekseybimpro50 </a>', role: '<a href="https://bimpro.ru/" class="btn btn-primary btn-lg btn-callback">Владелец сайта BIMPRO</a>', text: 'Работа выполнена качественно, с учетом изменений и дополнений, которые возникли в процессе. Мастер ответил на все вопросы, был в постоянной доступности и предлагал свои варианты и видения решения той или иной задачи. Рекомендую' },
  { name: '<a href="https://www.fl.ru/users/havefound/" target="_blank" rel="noopener noreferrer">havefound</a>', role: '<a href="https://rekrutiya.ru/" class="btn btn-primary btn-lg btn-callback">Владелец сайта подбора персонала РЕКРУТИЯ</a>', text: 'Артём ответственно относится к работе. Предлагает варианты. Сдал проект в срок. Работой доволен. Понимает что делает. Сверстал по макету дизайна и выложил уже готовый сайт в сеть. Настроил работу. Артём - спасибо!' },
  { name: '<a href="https://www.fl.ru/users/pansolight/" target="_blank" rel="noopener noreferrer">pansolight</a>', role: '<a href="./works/landing1/index.html" class="btn btn-primary btn-lg btn-callback">Владелец сайта SDS</a>', text: 'Очень хороший специалист. Выполняет свою работу качественно и своевременно. Артем выполнил мой заказ, во многом лучше, чем я ожидал. Спасибо ему за это. Человек который заинтересован, чтобы заказ выполнился лучше , ищет разные варианты качественного выполнения работ. Он будто читал мои мысли, и сам же подсказывал то, что хотел увидеть.' },
  { name: '<a href="https://www.fl.ru/users/youngdeks/" target="_blank" rel="noopener noreferrer">Vadim Y</a>', role: '<a href="https://www.bigcompanyjob.com/" class="btn btn-primary btn-lg btn-callback">Владелец BigCompanyJob<a/>', text: 'Артём отлично справился с поставленной задачей. Был постоянно на связи. Оперативно реагировал на комментарии и даже помог решить незапланированную проблему. Спасибо! Надеюсь, поработаем ещё.' },
];

const projects = [
  { name: 'bimpro.ru', desc: 'Технологии проектирования' },
  { name: 'zubnov-clinic.ru', desc: 'Стоматология' },
  { name: 'vprud.ru', desc: 'зарыбление прудов' },
];

const faqs = [
  { q: 'Сколько стоит сайт?', a: 'Лендинг — от 5000 ₽, корпоративный сайт — от 40 000 ₽, интернет-магазин — от 35 000 ₽. Точная смета фиксируется в договоре после брифа и не меняется в процессе работы.' },
  { q: 'Сколько времени занимает разработка?', a: 'Лендинг — около 4-х дней, корпоративный сайт — 2–4 недель, интернет-магазин — 2–4 недель. Дедлайн прописывается в договоре; за срыв сроков предусмотрен штраф с моей стороны.' },
  { q: 'Что нужно от меня на старте?', a: 'Информация о бизнесе: чем занимаетесь, кто клиенты, примеры сайтов, которые нравятся. Тексты и фото можно подготовить вместе — помогаю и с этим. Имеющиеся исходники, дизайн, материалы, задумки.' },
  { q: 'Смогу ли я сам менять контент на сайте?', a: 'Да. Каждый сайт оснащается простой админкой, а после запуска вы получаете видеоинструкцию: как менять тексты, добавлять товары и смотреть заявки. Так же добавляются пункты индивидуально.' },
  { q: 'Что будет после запуска, если что-то сломается?', a: 'Месяц после запуска поддержка бесплатна — правлю любые баги по сайту в приоритетном порядке. Дальше можно взять пакет сопровождения от 15 000 ₽ в месяц.' },
  { q: 'Работаете ли вы по договору и с НДС?', a: 'Да, работаю официально по договору с ИП, для юрлиц — с закрывающими документами и счётом. Являюсь самозанятым. По желанию — оплата частями по этапам. Так же работаю через безопасную сделку. Этот пункт открыт для обсуждения, все опасения будут учитываться и предоставленны какие то варианты решения.' },
  { q: 'Делаете ли SEO и продвижение?', a: 'Базовую SEO-подготовку включаю в каждый проект: скорость, семантическая разметка, корректные заголовки. Полноценным SEO-продвижением передаю компетентным специалистам.' },
];

const calcBases = [
  { id: 'landing', name: 'Лендинг', desc: 'Одностраничный сайт под рекламу или продукт', price: 80000, weeks: 2 },
  { id: 'corp', name: 'Корпоративный сайт', desc: 'Многостраничный сайт компании с каталогом услуг', price: 150000, weeks: 4 },
  { id: 'shop', name: 'Интернет-магазин', desc: 'Каталог, корзина, оформление заказа', price: 250000, weeks: 6 },
];

const calcExtras = [
  { id: 'catalog', name: 'Расширенный каталог с фильтрами', price: 45000, weeks: 1 },
  { id: 'payment', name: 'Онлайн-оплата', price: 30000, weeks: 0.5 },
  { id: 'account', name: 'Личный кабинет клиента', price: 60000, weeks: 1.5 },
  { id: 'crm', name: 'Интеграция с CRM', price: 35000, weeks: 0.5 },
  { id: 'blog', name: 'Блог / раздел новостей', price: 20000, weeks: 0.5 },
  { id: 'seo', name: 'Продвинутая SEO-настройка', price: 25000, weeks: 0.5 },
];

// ---------- Helpers ----------
const $ = (sel) => document.querySelector(sel);
const fmt = (n) => n.toLocaleString('ru-RU');
const icons = {
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  trend: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
  calendar: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  wallet: '<path d="M12 12h.01"/><path d="M16 6.07A1 1 0 0 0 15.11 4H7.82a2 2 0 0 0-1.83 1.21l-2.63 5.21a4.06 4.06 0 0 0-.28 3.29 3.7 3.7 0 0 0 3.49 2.29h1.19a2.8 2.8 0 0 1 0 5.6H6.5a2 2 0 0 1-1.83-1.21"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
};
const svg = (path, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// ---------- Header ----------
const header = $('#site-header');
const burger = $('#burger');
const mobileNav = $('#mobile-nav');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 24);
}, { passive: true });

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileNav.classList.remove('open');
  }),
);

// ---------- Marquee ----------
$('#marquee-track').innerHTML = [...tech, ...tech]
  .map((t) => `<span class="marquee-item">${t}</span>`)
  .join('');

// ---------- Cases carousel ----------
const CASE_CATEGORIES = ['Все', 'Коммерческий сайт', 'Интернет магазин', 'Лендинг',  'Сайт визитка', 'Верстка письма'];
let activeCat = 'Все';
let caseIndex = 0;
let paused = false;
let autoTimer = null;

const filtersEl = $('#case-filters');
const trackEl = $('#cases-track');
const dotsEl = $('#cases-dots');
const counterEl = $('#cases-counter');

const filteredCases = () =>
  activeCat === 'Все' ? cases : cases.filter((c) => c.tag === activeCat);

const caseCardHTML = (c) => `
  <article class="case-card glow-card">
    <div class="case-stripe" style="background:${c.color}"></div>
    <div class="case-body">
      <div class="case-main">
        <span class="case-tag" style="color:${c.tagColor}">${c.tag}</span>
        <h3 class="case-title">${c.title}</h3>
        <div class="case-rows">
          <div class="case-row">${svg(icons.target)}<p><b>Задача: </b><span>${c.task}</span></p></div>
          <div class="case-row">${svg(icons.layers)}<p><b>Стек: </b><span>${c.stack}</span></p></div>
          <div class="case-row">${svg(icons.trend)}<p><b>Решение: </b><span>${c.solution}</span></p></div>
          <div class="case-row">${svg(icons.calendar)}<p><b>Срок: </b><span>${c.metrics[c.metrics.length - 1].value}</span></p></div>
        </div>
        <a href="${c.link}" class="case-link" target="_blank" rel="noopener noreferrer">${svg(icons.external, 15)}Посмотреть проект</a>
      </div>
      <div class="case-metrics">
        ${c.metrics.map((m) => `
          <div class="case-metric">
            <div class="case-metric-value text-gradient">${m.value}</div>
            <div class="case-metric-label">${m.label}</div>
          </div>`).join('')}
      </div>
    </div>
  </article>`;

function renderCases() {
  const list = filteredCases();
  caseIndex = Math.min(caseIndex, list.length - 1);

  filtersEl.innerHTML = CASE_CATEGORIES.map(
    (cat) => `<button type="button" class="chip ${cat === activeCat ? 'active' : ''}" data-cat="${cat}">${cat}</button>`,
  ).join('');

  trackEl.innerHTML = list.map(caseCardHTML).join('');
  trackEl.style.transform = `translateX(-${caseIndex * 100}%)`;

  dotsEl.innerHTML = list
    .map((c, i) => `<button type="button" class="dot ${i === caseIndex ? 'active' : ''}" data-i="${i}" aria-label="Кейс ${i + 1}"></button>`)
    .join('');
  counterEl.textContent = `${caseIndex + 1} / ${list.length}`;

  filtersEl.querySelectorAll('.chip').forEach((btn) =>
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      caseIndex = 0;
      renderCases();
    }),
  );
  dotsEl.querySelectorAll('.dot').forEach((btn) =>
    btn.addEventListener('click', () => {
      caseIndex = Number(btn.dataset.i);
      renderCases();
    }),
  );
}

function moveCase(dir) {
  const len = filteredCases().length;
  if (len < 2) return;
  caseIndex = (caseIndex + dir + len) % len;
  renderCases();
}

function startAuto() {
  clearInterval(autoTimer);
  if (paused) return;
  autoTimer = setInterval(() => moveCase(1), 7000);
}

$('#cases-prev').addEventListener('click', () => moveCase(-1));
$('#cases-next').addEventListener('click', () => moveCase(1));
$('#cases-carousel').addEventListener('mouseenter', () => { paused = true; startAuto(); });
$('#cases-carousel').addEventListener('mouseleave', () => { paused = false; startAuto(); });

renderCases();
startAuto();

// ---------- Services ----------
$('#services-grid').innerHTML = services.map((s, i) => `
  <div class="reveal" style="transition-delay:${i * 80}ms">
    <div class="service-card glow-card">
      <div class="service-top">
        <div class="service-icon">${svg(s.icon, 26)}</div>
        <div class="service-price">
          <div class="service-price-value">${s.budget}</div>
          <div class="service-price-term">срок: ${s.term}</div>
        </div>
      </div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.desc}</p>
      <div class="service-formats">${s.formats.map((f) => `<span class="service-format">${f}</span>`).join('')}</div>
    </div>
  </div>`).join('');

// ---------- Process ----------
$('#process-grid').innerHTML = steps.map((s, i) => `
  <div class="reveal" style="transition-delay:${i * 60}ms">
    <div class="process-card glow-card">
      <span class="process-num">${s.n}</span>
      <div class="process-inner">
        <span class="process-time">${s.time}</span>
        <h3 class="process-title">${s.title}</h3>
        <p class="process-desc">${s.desc}</p>
      </div>
    </div>
  </div>`).join('');

// ---------- Testimonials + trust ----------
const starSvg = svg(icons.star, 14);
$('#testimonials-grid').innerHTML = testimonials.map((t, i) => `
  <div class="reveal" style="transition-delay:${i * 80}ms">
    <figure class="testimonial-card glow-card">
      <div class="testimonial-quote">${svg(icons.quote, 28)}</div>
      <blockquote class="testimonial-text">${t.text}</blockquote>
      <div class="stars">${starSvg.repeat(5)}</div>
      <figcaption>
        <div class="testimonial-name">${t.name}</div>
        <div class="testimonial-role">${t.role}</div>
      </figcaption>
    </figure>
  </div>`).join('');

$('#projects-list').innerHTML = projects.map((p) => `
  <li>
    <a href='https://${p.name}' class="project-row" target="_blank" rel="noopener noreferrer">
      <div>
        <div class="project-name">${p.name}</div>
        <div class="project-desc">${p.desc}</div>
      </div>
      ${svg(icons.external, 16)}
    </a>
  </li>`).join('');

$('#stack-chips').innerHTML = tech.map((t) => `<span class="stack-chip">${t}</span>`).join('');

// ---------- FAQ ----------
$('#faq-list').innerHTML = faqs.map((f, i) => `
  <div class="reveal" style="transition-delay:${i * 40}ms">
    <div class="faq-item glow-card">
      <button type="button" class="faq-q">
        <span>${f.q}</span>
        ${svg(icons.chevron, 20)}
      </button>
      <div class="faq-a-wrap"><div class="faq-a-clip"><p class="faq-a">${f.a}</p></div></div>
    </div>
  </div>`).join('');

document.querySelectorAll('.faq-item').forEach((item) => {
  item.querySelector('.faq-q').addEventListener('click', () => item.classList.toggle('open'));
});

// ---------- Calculator ----------
let calcBaseId = 'corp';
let calcPicked = ['payment'];

const modal = $('#calc-modal');

const calcResult = () => {
  const base = calcBases.find((b) => b.id === calcBaseId);
  const chosen = calcExtras.filter((e) => calcPicked.includes(e.id));
  const low = base.price + chosen.reduce((s, e) => s + e.price, 0);
  const high = Math.ceil((low * 1.15) / 10000) * 10000;
  const weeks = base.weeks + chosen.reduce((s, e) => s + e.weeks, 0);
  const parts = [base.name, ...chosen.map((e) => e.name.toLowerCase())];
  return {
    low,
    high,
    weeks,
    text: `${parts.join(', ')} — ориентир ${fmt(low)}–${fmt(high)} ₽, срок ~${Math.round(weeks)}–${Math.round(weeks) + 2} недель`,
  };
};

function renderCalc() {
  $('#calc-bases').innerHTML = calcBases
    .map((b) => {
      const active = b.id === calcBaseId;
      return `
      <button type="button" class="base-btn ${active ? 'active' : ''}" data-id="${b.id}">
        <div class="base-top">
          <span class="base-name">${b.name}</span>
          <span class="base-check">${svg(icons.check, 11)}</span>
        </div>
        <div class="base-desc">${b.desc}</div>
        <div class="base-price">от ${fmt(b.price)} ₽</div>
      </button>`;
    })
    .join('');

  $('#calc-extras').innerHTML = calcExtras
    .map((e) => {
      const active = calcPicked.includes(e.id);
      return `
      <button type="button" class="extra-btn ${active ? 'active' : ''}" data-id="${e.id}">
        <span class="extra-name">${e.name}</span>
        <span class="extra-price">+${fmt(e.price)} ₽</span>
      </button>`;
    })
    .join('');

  const r = calcResult();
  $('#calc-low').textContent = fmt(r.low);
  $('#calc-high').textContent = fmt(r.high);
  $('#calc-weeks').textContent = `~${Math.round(r.weeks)}–${Math.round(r.weeks) + 2} нед.`;

  $('#calc-bases').querySelectorAll('.base-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      calcBaseId = btn.dataset.id;
      renderCalc();
    }),
  );
  $('#calc-extras').querySelectorAll('.extra-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      calcPicked = calcPicked.includes(id)
        ? calcPicked.filter((x) => x !== id)
        : [...calcPicked, id];
      renderCalc();
    }),
  );
}

function openCalc() {
  renderCalc();
  modal.classList.remove('hidden');
  document.body.classList.add('modal-open');
}

function closeCalc() {
  modal.classList.add('hidden');
  document.body.classList.remove('modal-open');
}

// $('#open-calc-hero').addEventListener('click', openCalc);
// $('#open-calc-lead').addEventListener('click', openCalc);
$('#calc-close').addEventListener('click', closeCalc);
$('#calc-backdrop').addEventListener('click', closeCalc);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeCalc();
});

$('#calc-apply').addEventListener('click', () => {
  closeCalc();
  setTimeout(() => $('#lead').scrollIntoView({ behavior: 'smooth' }), 100);
});

// ---------- Footer ----------
$('#footer-year').textContent = new Date().getFullYear();

// Re-observe dynamically added reveal elements
document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
  if (!el.classList.contains('is-visible')) revealObserver.observe(el);
});
