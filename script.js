// Demo content blocks for the main page sections.
const mapLocations = [
  {
    id: "kirill-mefody",
    title: "Святые Кирилл и Мефодий",
    city: "Коломна",
    description:
      "Двухфигурная композиция, которая показывает диапазон автора: монументальность, сложную пластику и религиозное направление.",
    previewLabel: "визитная карточка / мемориальная пластика",
    x: 22,
    y: 23,
    toneStart: "#8b735e",
    toneEnd: "#171a1f",
    primary: true,
  },
  {
    id: "tolstoy",
    title: "Лев Толстой",
    city: "Москва",
    description:
      "Знаковая фигура для культурного канона страны: спокойный образ, узнаваемый силуэт и ясная портретная подача.",
    previewLabel: "культурный образ / монументальная пластика",
    x: 30,
    y: 34,
    toneStart: "#7a7f8c",
    toneEnd: "#15181d",
  },
  {
    id: "ekaterina",
    title: "Екатерина Великая",
    city: "Краснодар",
    description:
      "Парадный исторический образ, в котором статус фигуры соединен с выразительной пластикой и устойчивой композицией.",
    previewLabel: "историческая фигура / памятник",
    x: 41,
    y: 44,
    toneStart: "#8c6f53",
    toneEnd: "#17191e",
  },
  {
    id: "blok",
    title: "Александр Блок",
    city: "Санкт-Петербург",
    description:
      "Поэтический образ для городской среды: более камерная интонация при сохранении монументальной собранности.",
    previewLabel: "поэт / городская скульптура",
    x: 58,
    y: 36,
    toneStart: "#6e7687",
    toneEnd: "#14181d",
  },
  {
    id: "tchaikovsky",
    title: "Петр Ильич Чайковский",
    city: "Клин",
    description:
      "Одна из культурно значимых фигур, которую важно показать в ряду главных работ как часть большого национального контекста.",
    previewLabel: "композитор / культурный код",
    x: 74,
    y: 28,
    toneStart: "#8c755f",
    toneEnd: "#15181d",
  },
  {
    id: "tchaikovsky-copenhagen",
    title: "П.И. Чайковский в Копенгагене",
    city: "Копенгаген",
    description:
      "Точка, которая добавляет международный контекст и подчеркивает, что практика читается не только внутри локального пространства.",
    previewLabel: "международный контекст / знаковая работа",
    x: 56,
    y: 66,
    toneStart: "#7f6a54",
    toneEnd: "#16181d",
  },
];

const directions = [
  {
    title: "Мемориалы и памятники",
    description:
      "Ключевое направление: память, исторический образ и крупная художественная форма.",
    modifier: "direction-card--wide direction-card--gold",
  },
  {
    title: "Монументальная скульптура",
    description:
      "Крупный формат для площадей, общественных зданий и точек архитектурного притяжения.",
    modifier: "direction-card--medium direction-card--stone",
  },
  {
    title: "Городская скульптура",
    description:
      "Работы для улиц, парков и набережных, где пластика работает вместе с городской средой.",
    modifier: "direction-card--half direction-card--stone",
  },
  {
    title: "Интерьерная скульптура",
    description:
      "Камерные объекты для частных интерьеров, коллекций и представительских пространств.",
    modifier: "direction-card--half direction-card--bronze",
  },
  {
    title: "Надгробия",
    description:
      "Деликатные мемориальные решения, где важны память семьи, достоинство образа и личная интонация.",
    modifier: "direction-card--medium direction-card--stone",
  },
  {
    title: "Призы и знаки",
    description:
      "Авторские наградные формы, памятные знаки и статусные объекты малой пластики.",
    modifier: "direction-card--wide direction-card--gold",
  },
];

const featuredStories = [
  {
    title: "Андрей Воробьев",
    location: "Вручение награды / Московская область",
    type: "Знаковая встреча",
    year: "Фотоархив",
    summary:
      "Кадр, который подчеркивает публичное признание и связь художественной практики с официальным культурным контекстом.",
    description:
      "В этой секции заказчик просил показать не только памятники, но и значимые встречи с людьми, которые усиливают доверие и статус. Такой материал помогает раскрывать автора через реальный профессиональный контекст.",
    toneStart: "#7a7f8e",
    toneEnd: "#181b21",
    details: [
      {
        label: "Контекст",
        value: "Публичная церемония и момент подтверждения профессионального статуса.",
      },
      {
        label: "Что показывает",
        value: "Институциональное признание и культурный вес художественной практики.",
      },
      {
        label: "Материал",
        value: "Фотография с церемонии награждения.",
      },
    ],
  },
  {
    title: "Виктор Золотов",
    location: "Около проекта «Память»",
    type: "Знаковая встреча",
    year: "Фотоархив",
    summary:
      "Фотография у готовой работы, где важен не только персонаж, но и сама среда, в которой проект существует.",
    description:
      "Такие кадры помогают соединить художественный результат с живым контекстом его присутствия. Это не заменяет портфолио работ, а усиливает доверие к автору и его профессиональному кругу.",
    toneStart: "#8a7059",
    toneEnd: "#17191e",
    details: [
      {
        label: "Контекст",
        value: "Проект показан вместе с фигурой, которая усиливает значимость события.",
      },
      {
        label: "Что показывает",
        value: "Работа существует не как рендер, а как реальный объект в культурном поле.",
      },
      {
        label: "Материал",
        value: "Фотография на площадке у установленной композиции.",
      },
    ],
  },
  {
    title: "Александр Шаганов",
    location: "Культурный диалог / личная встреча",
    type: "Знаковая встреча",
    year: "Фотоархив",
    summary:
      "Материал для блока о профессиональном и человеческом круге, в котором существует автор.",
    description:
      "Заказчик отдельно отметил, что хочет показать рядом с мастером не только его работы, но и знаковых людей. Это создает более живой и убедительный образ, чем еще одна повторяющаяся сетка скульптур.",
    toneStart: "#6e7688",
    toneEnd: "#14181d",
    details: [
      {
        label: "Контекст",
        value: "Встреча со значимой фигурой культурной среды.",
      },
      {
        label: "Что показывает",
        value: "Художник включен в профессиональный и общественный диалог.",
      },
      {
        label: "Материал",
        value: "Фотография из личного и публичного архива.",
      },
    ],
  },
  {
    title: "Открытие памятника",
    location: "Торжественная церемония",
    type: "Публичное событие",
    year: "Фотоархив",
    summary:
      "Кадр с открытия усиливает ощущение масштаба проекта и показывает момент его реального принятия средой.",
    description:
      "Важны не только сами скульптуры, но и ситуации, в которых они становятся частью общественной памяти. Фотографии с открытия позволяют донести этот смысл без длинного текста.",
    toneStart: "#86715d",
    toneEnd: "#17191e",
    details: [
      {
        label: "Контекст",
        value: "Публичное открытие установленного объекта.",
      },
      {
        label: "Что показывает",
        value: "Работа включается в культурную жизнь города и получает зрителя.",
      },
      {
        label: "Материал",
        value: "Репортажный кадр с церемонии.",
      },
    ],
  },
  {
    title: "Профессиональная награда",
    location: "Церемониальное пространство",
    type: "Награда",
    year: "Фотоархив",
    summary:
      "Визуальный аргумент в пользу доверия: официальная награда читается быстрее, чем длинный список регалий.",
    description:
      "Этот тип карточки можно потом заменить конкретным материалом: медалью, грамотой, наградной фотографией или коротким официальным комментарием.",
    toneStart: "#8a7058",
    toneEnd: "#171a1f",
    details: [
      {
        label: "Контекст",
        value: "Момент вручения профессиональной или государственной награды.",
      },
      {
        label: "Что показывает",
        value: "Подтверждение статуса, читаемое с первого взгляда.",
      },
      {
        label: "Материал",
        value: "Фотография награждения и наградной знак.",
      },
    ],
  },
  {
    title: "С авторитетными гостями проекта",
    location: "Установленная работа / фотоархив",
    type: "Культурный контекст",
    year: "Фотоархив",
    summary:
      "Карточка-заглушка под будущие фотографии с людьми, которые усиливают публичный вес проекта и его восприятие.",
    description:
      "Секция может гибко наполняться по мере отбора архива: важные встречи, открытие объектов, совместные кадры со значимыми фигурами и подтверждение культурного масштаба автора.",
    toneStart: "#737b6f",
    toneEnd: "#171a1f",
    details: [
      {
        label: "Контекст",
        value: "Фотографии у работ, на выставках, церемониях и личных встречах.",
      },
      {
        label: "Что показывает",
        value: "Широту профессиональных связей и уважение к мастеру.",
      },
      {
        label: "Материал",
        value: "Архивные фотографии, которые заказчик подберет отдельно.",
      },
    ],
  },
];

const aboutFacts = [
  {
    title: "Академическая школа",
    text: "История обучения и профессиональной школы скульптора.",
    details: [
      "Ранний этап — скульптурная студия в городском дворце культуры, где сформировалась базовая дисциплина формы.",
      "Далее — академическая художественная школа и Строгановка как фундамент профессионального мышления.",
      "Следующий этап — аспирантура и углубление в монументальной пластике, где укрепился масштаб мышления и отношение к материалу.",
    ],
  },
  {
    title: "Профессиональный статус",
    text: "Звания и подтверждения статуса, которые важно раскрывать отдельно.",
    details: [
      "Заслуженный художник Российской Федерации.",
      "Заслуженный художник Московской области.",
      "Академический статус и участие в профессиональных объединениях, подтверждающих уровень практики.",
    ],
  },
  {
    title: "Музеи и коллекции",
    text: "Работы существуют в публичном и частном культурном контексте.",
    details: [
      "Публичные пространства, мемориальные комплексы и городская среда.",
      "Частные коллекции и представительские интерьеры, где важны масштаб, фактура и статус объекта.",
      "Проекты воспринимаются как культурные объекты, а не как декоративные вставки.",
    ],
  },
  {
    title: "Производственная база",
    text: "Возможность вести проект от эскиза до установки готового изделия.",
    details: [
      "Работа с мягким материалом, металлом и камнем в рамках одной производственной цепочки.",
      "Подключение площадок и партнерских производств по мере масштаба и типа задачи.",
      "Финишная доработка и монтаж как часть авторского контроля качества.",
    ],
  },
];

const recognitionItems = [
  {
    year: "Звания",
    title: "Заслуженный художник Российской Федерации и Московской области",
    text:
      "Эти формулировки должны звучать ясно и без лишней воды: они быстро объясняют уровень доверия и профессионального признания.",
  },
  {
    year: "Академический статус",
    title: "Профессиональные академии и художественная школа",
    text:
      "Академический контекст важен не сам по себе, а как признак устойчивой школы, дисциплины и долгого профессионального пути.",
  },
  {
    year: "Награды",
    title: "Награды, знаки отличия и церемониальные подтверждения статуса",
    text:
      "Сюда логично вынести медали, официальные награды и фотоматериалы с церемоний, если заказчик захочет усилить блок не только текстом.",
  },
  {
    year: "Коллекции и публикации",
    title: "Работы в коллекциях, публикации, выставочный и общественный контекст",
    text:
      "Этот блок можно развивать дальше: музеи, частные собрания, каталоги, профильные публикации и выставочные проекты.",
  },
];

const processSteps = [
  {
    index: "01",
    title: "Обсуждение идеи (концепция)",
    text: "Фиксация контекста, задач пространства и смысловой рамки будущей работы.",
  },
  {
    index: "02",
    title: "Графический и объемный эскиз",
    text: "Поиск образа, пропорций и пластического решения в рисунке и объеме.",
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
    text: "Сначала мягкий материал, затем металл или камень, ручная доработка и подготовка к установке.",
  },
  {
    index: "06",
    title: "Установка готового изделия",
    text: "Монтаж на площадке, финальная проверка и передача готовой работы заказчику.",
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
    type: "VK / открытие",
    meta: "Будущее автоподтягивание / пост-событие",
    title: "Открытие памятника и короткий фотоотчет",
    text:
      "Прототип карточки под публикацию из VK: одна-две сильные фотографии, короткий текст и факт открытия объекта.",
  },
  {
    type: "VK / мастерская",
    meta: "Будущее автоподтягивание / рабочий процесс",
    title: "Работа в мастерской: модель, мягкий материал, подготовка",
    text:
      "Подходит для коротких, но регулярных обновлений, которые не стареют и продолжают работать на образ мастера.",
  },
  {
    type: "VK / культурное событие",
    meta: "Будущее автоподтягивание / значимая встреча",
    title: "Выставка, награждение или важная профессиональная встреча",
    text:
      "Такие записи могут автоматически наполнять раздел и сохранять живое ощущение текущей художественной практики.",
  },
  {
    type: "VK / архив",
    meta: "Будущее автоподтягивание / знаковая работа",
    title: "Архивный пост о знаковом проекте",
    text:
      "Карточка для важных публикаций из прошлых лет: открытие объекта, публикация в каталоге или сюжет о работе.",
  },
];

// Section roots.
const mapPointsContainer = document.querySelector("#mapPoints");
const mapLinksContainer = document.querySelector("#mapLinks");
const mapCanvas = document.querySelector(".map-canvas");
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

function createMapLink(start, end) {
  const startX = (mapCanvas.clientWidth * start.x) / 100;
  const startY = (mapCanvas.clientHeight * start.y) / 100;
  const endX = (mapCanvas.clientWidth * end.x) / 100;
  const endY = (mapCanvas.clientHeight * end.y) / 100;
  const dx = endX - startX;
  const dy = endY - startY;
  const length = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx) * (180 / Math.PI);
  const link = document.createElement("span");

  link.className = "map-link";
  link.style.left = `${startX}px`;
  link.style.top = `${startY}px`;
  link.style.width = `${length}px`;
  link.style.transform = `rotate(${angle}deg)`;

  return link;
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

    if (location.primary) {
      point.classList.add("map-point--primary");
    }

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

    if (index > 0) {
      mapLinksContainer.appendChild(createMapLink(mapLocations[index - 1], location));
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

function renderStories() {
  featuredStories.forEach((story) => {
    const article = document.createElement("article");
    article.className = "work-card";
    article.innerHTML = `
      <button class="work-card__button" type="button" aria-label="Открыть ${story.title}">
        <div class="work-card__visual" style="--tone-start:${story.toneStart}; --tone-end:${story.toneEnd}"></div>
        <div class="work-card__content">
          <p class="work-card__meta">${story.location}</p>
          <h3>${story.title}</h3>
          <div class="work-card__info">
            <span>${story.type}</span>
            <span>${story.year}</span>
          </div>
          <p>${story.summary}</p>
        </div>
      </button>
    `;

    article.querySelector("button").addEventListener("click", () => openModal(story));
    worksGrid.appendChild(article);
  });
}

function renderAboutFacts() {
  aboutFacts.forEach((fact, index) => {
    const details = document.createElement("details");
    details.className = "about-fact";

    if (index === 0) {
      details.open = true;
    }

    details.innerHTML = `
      <summary class="about-fact__summary">
        <div>
          <strong>${fact.title}</strong>
          <p>${fact.text}</p>
        </div>
        <span class="about-fact__toggle" aria-hidden="true"></span>
      </summary>
      <div class="about-fact__body">
        ${fact.details.map((detail) => `<p>${detail}</p>`).join("")}
      </div>
    `;

    aboutFactsGrid.appendChild(details);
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

function setupFactsAccordion() {
  const facts = document.querySelectorAll(".about-fact");

  facts.forEach((fact) => {
    fact.addEventListener("toggle", () => {
      if (!fact.open) {
        return;
      }

      facts.forEach((otherFact) => {
        if (otherFact !== fact) {
          otherFact.open = false;
        }
      });
    });
  });
}

// Featured story modal interactions.
function openModal(item) {
  modalTitle.textContent = item.title;
  modalMeta.textContent = [item.type, item.location, item.year].filter(Boolean).join(" / ");
  modalDescription.textContent = item.description;
  modalVisual.style.setProperty("--tone-start", item.toneStart);
  modalVisual.style.setProperty("--tone-end", item.toneEnd);

  modalDetails.innerHTML = item.details
    .map(
      (detail) => `
        <div class="modal__detail">
          <span>${detail.label}</span>
          <p>${detail.value}</p>
        </div>
      `,
    )
    .join("");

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

  revealItems.forEach((item) => {
    if (item.getBoundingClientRect().top < window.innerHeight * 0.9) {
      item.classList.add("is-visible");
      return;
    }

    observer.observe(item);
  });
}

// Initial page render.
renderMap();
renderDirections();
renderStories();
renderAboutFacts();
renderRecognition();
renderProcess();
renderWorkshop();
renderMedia();
setupFactsAccordion();
setupModal();
setupReveal();
