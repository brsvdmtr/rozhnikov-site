// Demo content blocks for the main page sections.
const mapLocations = [
  {
    id: "moscow",
    title: "Памятный ансамбль «Линия времени»",
    city: "Москва",
    description:
      "Монументальная композиция для общественного пространства с акцентом на пластический ритм и спокойную торжественность.",
    previewLabel: "бронза / гранит / public space",
    x: 36,
    y: 34,
    toneStart: "#81715e",
    toneEnd: "#171a1f",
  },
  {
    id: "saint-petersburg",
    title: "Скульптурный акцент «Северный свет»",
    city: "Санкт-Петербург",
    description:
      "Городская пластика для ансамбля набережной, построенная на диалоге материала, воды и архитектурного силуэта.",
    previewLabel: "городская скульптура",
    x: 30,
    y: 25,
    toneStart: "#6e7687",
    toneEnd: "#13171d",
  },
  {
    id: "kazan",
    title: "Мемориальный знак «Память пространства»",
    city: "Казань",
    description:
      "Лаконичная мемориальная работа, где основой служит сдержанная форма и уважительная интонация образа.",
    previewLabel: "мемориальный проект",
    x: 46,
    y: 45,
    toneStart: "#7d6248",
    toneEnd: "#18191d",
  },
  {
    id: "yekaterinburg",
    title: "Композиция «Основание города»",
    city: "Екатеринбург",
    description:
      "Масштабная композиция для новой городской площади, рассчитанная на чтение с ближней и дальней дистанции.",
    previewLabel: "монументальная пластика",
    x: 62,
    y: 38,
    toneStart: "#6c7168",
    toneEnd: "#181b1f",
  },
  {
    id: "sochi",
    title: "Интерьерный цикл «Береговая форма»",
    city: "Сочи",
    description:
      "Серия пластических объектов для частной резиденции с мягкой световой работой и фактурной поверхностью.",
    previewLabel: "интерьерная скульптура",
    x: 40,
    y: 70,
    toneStart: "#8a7058",
    toneEnd: "#16181d",
  },
];

const directions = [
  {
    title: "Монументальная скульптура",
    description:
      "Крупный формат для площадей, общественных зданий и точек архитектурного притяжения.",
    modifier: "direction-card--wide direction-card--gold",
  },
  {
    title: "Городская скульптура",
    description:
      "Работы для улиц, парков и набережных, где пластика работает вместе с городской средой.",
    modifier: "direction-card--medium direction-card--stone",
  },
  {
    title: "Интерьерная скульптура",
    description:
      "Камерные объекты для частных интерьеров, коллекций и представительских пространств.",
    modifier: "direction-card--half direction-card--stone",
  },
  {
    title: "Мемориальные работы",
    description:
      "Проекты, где важны достоинство образа, память места и ясная художественная мера.",
    modifier: "direction-card--half direction-card--bronze",
  },
  {
    title: "Призы и знаки",
    description:
      "Авторские наградные формы, памятные знаки и статусные объекты малой пластики.",
    modifier: "direction-card--wide direction-card--gold",
  },
];

const works = [
  {
    title: "Страж времени",
    location: "Москва, деловой квартал",
    type: "Монументальная скульптура",
    year: "2022",
    summary:
      "Вертикальная композиция для общественного пространства с расчетом на круговой обход.",
    description:
      "Проект строится вокруг цельного пластического силуэта, который сохраняет выразительность как на городской дистанции, так и при близком рассмотрении. В прототипе карточка показывает формат, а позже легко заменяется на реальную работу, фото и параметры.",
    material: "Бронза, гранит",
    format: "6.8 м",
    context: "Площадь перед общественным центром",
    toneStart: "#7f725e",
    toneEnd: "#181b21",
  },
  {
    title: "Память реки",
    location: "Санкт-Петербург, набережная",
    type: "Городская скульптура",
    year: "2021",
    summary:
      "Пластический акцент для прогулочного маршрута, работающий с ритмом воды и камня.",
    description:
      "Композиция решена как сдержанный городской ориентир. Основная идея в том, чтобы не спорить с местом, а усиливать его характер через материал, тень и силуэт.",
    material: "Бронза, патина",
    format: "3.4 м",
    context: "Открытое общественное пространство",
    toneStart: "#697487",
    toneEnd: "#15181d",
  },
  {
    title: "Тихий знак",
    location: "Казань, мемориальный сад",
    type: "Мемориальная работа",
    year: "2020",
    summary:
      "Лаконичная мемориальная форма с акцентом на достоинство и устойчивый образ.",
    description:
      "Проект показывает, как можно говорить о памяти без избыточного жеста. Главный выразительный инструмент здесь не декор, а пропорция и пластическая сдержанность.",
    material: "Камень, металл",
    format: "4.1 м",
    context: "Мемориальный парк",
    toneStart: "#84715b",
    toneEnd: "#17191d",
  },
  {
    title: "Вертикаль света",
    location: "Екатеринбург, деловой центр",
    type: "Монументальная скульптура",
    year: "2023",
    summary:
      "Композиция для открытой площади, рассчитанная на взаимодействие с архитектурой и вечерним светом.",
    description:
      "В этом примере важна работа с архитектурной рамкой. Скульптура не изолирована, а встроена в пространство как его смысловой и визуальный центр.",
    material: "Нержавеющая сталь, бронза",
    format: "7.2 м",
    context: "Центральная площадь комплекса",
    toneStart: "#7a818e",
    toneEnd: "#12161b",
  },
  {
    title: "Внутренний жест",
    location: "Сочи, частная резиденция",
    type: "Интерьерная скульптура",
    year: "2024",
    summary:
      "Камерный объект для современного интерьера с акцентом на тактильность поверхности.",
    description:
      "Интерьерная пластика требует другого масштаба и другой дистанции чтения. Здесь внимание сосредоточено на светотени, фактуре и тихой выразительности формы.",
    material: "Бронза",
    format: "95 см",
    context: "Частная коллекция",
    toneStart: "#8a6c53",
    toneEnd: "#16181d",
  },
  {
    title: "Знак признания",
    location: "Москва, церемониальное пространство",
    type: "Приз и знак",
    year: "2019",
    summary:
      "Статусный объект малой пластики для премии и публичного вручения.",
    description:
      "Даже в малом формате сохраняется логика большой скульптуры: ясный силуэт, убедительная масса и аккуратная работа с материалом. В прототипе этот блок подчеркивает широту практики.",
    material: "Латунь, чернение",
    format: "38 см",
    context: "Наградной церемониальный формат",
    toneStart: "#8b735a",
    toneEnd: "#17191e",
  },
];

const aboutFacts = [
  {
    title: "Академическая школа",
    text: "Практика опирается на дисциплину формы, материала и архитектурного масштаба.",
  },
  {
    title: "Профессиональный статус",
    text: "Проекты воспринимаются как культурные объекты, а не как декоративные вставки.",
  },
  {
    title: "Музеи и коллекции",
    text: "Работы органично представлены как в публичном контексте, так и в частной среде.",
  },
  {
    title: "Города России",
    text: "Портфолио демонстрирует возможность работы с разными пространствами и задачами.",
  },
];

const recognitionItems = [
  {
    year: "Профессиональное признание",
    title: "Институциональный и культурный контекст",
    text:
      "Блок можно наполнить официальными званиями, членством в профессиональных объединениях и ключевыми институциональными подтверждениями статуса.",
  },
  {
    year: "Выставки",
    title: "Персональные и групповые показы",
    text:
      "Кураторская подача позволяет аккуратно показать выставочную активность без превращения страницы в хронику событий.",
  },
  {
    year: "Публикации",
    title: "Издания, каталоги, профильные медиа",
    text:
      "Подходит для ссылок на статьи, каталоги выставок, телевизионные сюжеты или редакционные материалы.",
  },
  {
    year: "Коллекции",
    title: "Частные и общественные собрания",
    text:
      "Раздел усиливает доверие и подчеркивает, что работы существуют в реальной культурной среде и после завершения проекта.",
  },
];

const processSteps = [
  {
    index: "01",
    title: "Обсуждение идеи",
    text: "Фиксация контекста, задач пространства и смысловой рамки будущей работы.",
  },
  {
    index: "02",
    title: "Эскиз и концепция",
    text: "Поиск образа, пластического решения и художественного масштаба проекта.",
  },
  {
    index: "03",
    title: "Проектирование",
    text: "Уточнение конструкции, материалов и технических параметров исполнения.",
  },
  {
    index: "04",
    title: "Согласование",
    text: "Совместная работа по утверждению образа, бюджета и этапов производства.",
  },
  {
    index: "05",
    title: "Изготовление",
    text: "Модель, форма, отливка, ручная доработка и финальная пластическая отделка.",
  },
  {
    index: "06",
    title: "Установка / передача",
    text: "Монтаж на площадке или передача объектa в интерьер, коллекцию, институцию.",
  },
];

const workshopTiles = [
  { className: "workshop-tile workshop-tile--tall", toneStart: "#82705d", toneEnd: "#16191e" },
  { className: "workshop-tile workshop-tile--wide", toneStart: "#6f7a86", toneEnd: "#15181d" },
  { className: "workshop-tile workshop-tile--medium", toneStart: "#866c52", toneEnd: "#17191f" },
  { className: "workshop-tile workshop-tile--medium", toneStart: "#737b6f", toneEnd: "#171a1f" },
  { className: "workshop-tile workshop-tile--wide", toneStart: "#7f6852", toneEnd: "#16181d" },
];

const mediaItems = [
  {
    type: "Публикация",
    meta: "Каталог выставки / 2024",
    title: "Скульптура как архитектурная пауза",
    text:
      "Материал о роли пластики в общественных пространствах и о работе с масштабом в современной среде.",
  },
  {
    type: "Видео",
    meta: "Студийный просмотр / 2023",
    title: "В мастерской: путь от модели к материалу",
    text:
      "Визуальная история о производственном процессе, ручной доработке и отношении к фактуре.",
  },
  {
    type: "Выставка",
    meta: "Кураторский проект / 2022",
    title: "Пластика памяти и присутствия",
    text:
      "Краткий анонс выставочного события с акцентом на смысловой и визуальный контекст работ.",
  },
  {
    type: "Интервью",
    meta: "Профильное медиа / 2021",
    title: "О месте, материале и тишине формы",
    text:
      "Разговор о том, как художественный образ работает в городе, интерьере и мемориальном пространстве.",
  },
];

// Section roots.
const mapPointsContainer = document.querySelector("#mapPoints");
const mapCard = document.querySelector("#mapCard");
const directionsGrid = document.querySelector("#directionsGrid");
const worksGrid = document.querySelector("#worksGrid");
const aboutFactsGrid = document.querySelector("#aboutFacts");
const recognitionTimeline = document.querySelector("#recognitionTimeline");
const processLine = document.querySelector("#processLine");
const workshopGallery = document.querySelector("#workshopGallery");
const mediaGrid = document.querySelector("#mediaGrid");

const modal = document.querySelector("#workModal");
const modalTitle = document.querySelector("#modalTitle");
const modalMeta = document.querySelector("#modalMeta");
const modalDescription = document.querySelector("#modalDescription");
const modalDetails = document.querySelector("#modalDetails");
const modalVisual = document.querySelector("#modalVisual");

// Section rendering helpers.
function renderMapCard(location) {
  mapCard.innerHTML = `
    <div class="map-card__preview" style="--tone-start:${location.toneStart}; --tone-end:${location.toneEnd}">
      <span class="visually-hidden">${location.title}</span>
    </div>
    <div>
      <p class="map-card__city">${location.city}</p>
      <h3>${location.title}</h3>
      <p>${location.description}</p>
    </div>
    <div class="modal__detail">
      <span>Превью</span>
      <p>${location.previewLabel}</p>
    </div>
  `;
}

function renderMap() {
  mapLocations.forEach((location, index) => {
    const point = document.createElement("button");
    point.className = "map-point";
    point.type = "button";
    point.style.left = `${location.x}%`;
    point.style.top = `${location.y}%`;
    point.setAttribute("aria-label", `${location.city}: ${location.title}`);
    point.dataset.locationId = location.id;

    point.addEventListener("click", () => {
      document
        .querySelectorAll(".map-point")
        .forEach((item) => item.classList.remove("is-active"));
      point.classList.add("is-active");
      renderMapCard(location);
    });

    if (index === 0) {
      point.classList.add("is-active");
      renderMapCard(location);
    }

    mapPointsContainer.appendChild(point);
  });
}

function renderDirections() {
  directions.forEach((direction) => {
    const article = document.createElement("article");
    article.className = `direction-card ${direction.modifier}`;
    article.innerHTML = `
      <h3>${direction.title}</h3>
      <p>${direction.description}</p>
      <span class="direction-card__hint">Подробнее в полном портфолио</span>
    `;
    directionsGrid.appendChild(article);
  });
}

function renderWorks() {
  works.forEach((work) => {
    const article = document.createElement("article");
    article.className = "work-card";
    article.innerHTML = `
      <button class="work-card__button" type="button" aria-label="Открыть ${work.title}">
        <div class="work-card__visual" style="--tone-start:${work.toneStart}; --tone-end:${work.toneEnd}"></div>
        <div class="work-card__content">
          <p class="work-card__meta">${work.location}</p>
          <h3>${work.title}</h3>
          <div class="work-card__info">
            <span>${work.type}</span>
            <span>${work.year}</span>
          </div>
          <p>${work.summary}</p>
        </div>
      </button>
    `;

    article.querySelector("button").addEventListener("click", () => openModal(work));
    worksGrid.appendChild(article);
  });
}

function renderAboutFacts() {
  aboutFacts.forEach((fact) => {
    const article = document.createElement("article");
    article.className = "about-fact";
    article.innerHTML = `
      <strong>${fact.title}</strong>
      <p>${fact.text}</p>
    `;
    aboutFactsGrid.appendChild(article);
  });
}

function renderRecognition() {
  recognitionItems.forEach((item) => {
    const article = document.createElement("article");
    article.className = "recognition-card";
    article.innerHTML = `
      <div class="recognition-card__year">${item.year}</div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;
    recognitionTimeline.appendChild(article);
  });
}

function renderProcess() {
  processSteps.forEach((step) => {
    const article = document.createElement("article");
    article.className = "process-card";
    article.dataset.step = step.index;
    article.innerHTML = `
      <span class="process-card__index">${step.index}</span>
      <h3>${step.title}</h3>
      <p>${step.text}</p>
    `;
    processLine.appendChild(article);
  });
}

function renderWorkshop() {
  workshopTiles.forEach((tile) => {
    const div = document.createElement("div");
    div.className = tile.className;
    div.style.setProperty("--tone-start", tile.toneStart);
    div.style.setProperty("--tone-end", tile.toneEnd);
    workshopGallery.appendChild(div);
  });
}

function renderMedia() {
  mediaItems.forEach((item) => {
    const article = document.createElement("article");
    article.className = "media-card";
    article.innerHTML = `
      <span class="media-card__type">${item.type}</span>
      <p class="media-card__meta">${item.meta}</p>
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    `;
    mediaGrid.appendChild(article);
  });
}

// Featured work modal interactions.
function openModal(work) {
  modalTitle.textContent = work.title;
  modalMeta.textContent = `${work.type} / ${work.location} / ${work.year}`;
  modalDescription.textContent = work.description;
  modalVisual.style.setProperty("--tone-start", work.toneStart);
  modalVisual.style.setProperty("--tone-end", work.toneEnd);

  modalDetails.innerHTML = `
    <div class="modal__detail">
      <span>Материал</span>
      <p>${work.material}</p>
    </div>
    <div class="modal__detail">
      <span>Формат</span>
      <p>${work.format}</p>
    </div>
    <div class="modal__detail">
      <span>Контекст</span>
      <p>${work.context}</p>
    </div>
  `;

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function setupModal() {
  document.querySelectorAll("[data-close-modal]").forEach((element) => {
    element.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

// Scroll-based reveal for editorial pacing.
function setupReveal() {
  const revealItems = document.querySelectorAll("[data-reveal]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealItems.forEach((item) => observer.observe(item));
}

// Initial page render.
renderMap();
renderDirections();
renderWorks();
renderAboutFacts();
renderRecognition();
renderProcess();
renderWorkshop();
renderMedia();
setupModal();
setupReveal();
