const burger = document.querySelector(".burger");
const mobileMenu = document.getElementById("mobileMenu");
const fabToggle = document.getElementById("fabToggle");
const fabMenu = document.getElementById("fabMenu");

function toggleMenu(forceState) {
  const nextState = typeof forceState === "boolean" ? forceState : !mobileMenu.classList.contains("is-active");
  mobileMenu.classList.toggle("is-active", nextState);
  burger.classList.toggle("is-active", nextState);
  burger.setAttribute("aria-expanded", String(nextState));
}

function toggleFab(forceState) {
  const nextState = typeof forceState === "boolean" ? forceState : !fabMenu.classList.contains("is-active");
  fabMenu.classList.toggle("is-active", nextState);
  fabToggle.classList.toggle("is-active", nextState);
  fabToggle.setAttribute("aria-expanded", String(nextState));
  fabToggle.setAttribute("aria-label", nextState ? "Закрыть контакты" : "Открыть контакты");
  fabToggle.querySelector(".fab-main__text").textContent = nextState ? "Закрыть" : "Связь";
}

burger?.addEventListener("click", () => toggleMenu());
fabToggle?.addEventListener("click", () => toggleFab());

mobileMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => toggleMenu(false));
});

document.addEventListener("click", (event) => {
  if (!fabMenu.contains(event.target) && !fabToggle.contains(event.target)) {
    toggleFab(false);
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.18 }
);

document.querySelectorAll("section").forEach((section) => observer.observe(section));

// Ниже редактируются описания и характеристики отдельных позиций котлов Titan.
const boilerData = {
  "Энергонезависимые": [
    {
      name: "TITAN N 30T",
      price: "75 000 ₽",
      images: [
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg"
      ],
      description: "Компактный энергонезависимый котел для объектов, где важна надежная работа без привязки к сложной автоматике.",
      specs: [
        "Подходит для частных домов, дач и помещений с базовой инженерной схемой",
        "Простая эксплуатация и понятная логика обслуживания",
        "Удобен как для новой установки, так и для замены существующего оборудования"
      ],
      characteristics: [
        "Тип: газовый",
        "Тип камеры сгорания: открытая",
        "Мощность (кВт): 22",
        "Температура (отопление): от 50 до 90 °С",
        "Число контуров: одноконтурный",
        "Энергонезависимый: да",
        "Подключение отопления: 2 дюйма",
        "Встроенный циркуляционный насос: нет",
        "Количество ступеней горелки: одноступенчатая",
        "КПД при 100% тепловой мощности: 91 %",
        "Высота: 955 мм",
        "Ширина: 295 мм",
        "Глубина: 575 мм",
        "Тип монтажа: напольный",
        "Турбированный: нет",
        "Тип теплообменника: традиционный",
        "Парапетный: нет",
        "Max расход природного газа: 2.5 м³/ч",
        "Подключение газа: 1/2 дюйма",
        "Цифровое управление: нет",
        "Наличие пульта ДУ: нет",
        "Дымоход в комплекте: нет",
        "Вес нетто: 112 кг"
      ],
      availability: "В наличии",
      warranty: "Гарантия производителя",
      delivery: "Доставка по Москве",
      certificateUrl: "#"
    },
    {
      name: "TITAN N 40T",
      price: "85 000 ₽",
      images: [
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg"
      ],
      description: "Решение с повышенным запасом мощности для объектов, где нужна стабильная работа и надежная конструкция.",
      specs: [
        "Подходит для домов с большей площадью или более высокой нагрузкой",
        "Удобен при комплектации котельных под типовые задачи",
      ],
      characteristics: [
        "Тип: газовый",
        "Тип камеры сгорания: открытая",
        "Мощность (кВт): 32",
        "Температура (отопление): от 50 до 90 °С",
        "Число контуров: одноконтурный",
        "Энергонезависимый: да",
        "Подключение отопления: 2 дюйма",
        "Встроенный циркуляционный насос: нет",
        "Количество ступеней горелки: одноступенчатая",
        "КПД при 100% тепловой мощности: 91 %",
        "Материал: чугун",
        "Высота: 955 мм",
        "Ширина: 370 мм",
        "Глубина: 575 мм",
        "Тип монтажа: напольный",
        "Турбированный: нет",
        "Тип теплообменника: традиционный",
        "Парапетный: нет",
        "Max расход природного газа: 3.6 м³/ч",
        "Подключение газа: 1/2 дюйма",
        "Цифровое управление: нет",
        "Наличие пульта ДУ: нет",
        "Дымоход в комплекте: нет",
        "Вес нетто: 136 кг"
      ],
      availability: "В наличии",
      warranty: "Гарантия производителя",
      delivery: "Доставка по Москве",
      certificateUrl: "#"
    }
  ],
  "Энергозависимые": [
    {
      name: "TITAN Z 30M",
      price: "96 000 ₽",
      images: [
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg"
      ],
      description: "Энергозависимая модель для объектов, где требуется более гибкая работа системы и современная схема управления.",
      specs: [
        "Подходит для домов с продуманной инженерной конфигурацией",
        "Хорошо встраивается в систему с дополнительной автоматикой",
        "Удобен для тех, кто хочет получить расширенный контроль над работой оборудования"
      ],
      characteristics: [
        "Тип: газовый",
        "Тип камеры сгорания: открытая",
        "Мощность (кВт): 22",
        "Напряжение: 220/230 В",
        "Температура (отопление): от 35 до 95 °С",
        "Число контуров: одноконтурный",
        "Энергонезависимый: нет",
        "Подключение водопровода или бойлера: 2 дюйма",
        "Подключение отопления: 2 дюйма",
        "Встроенный циркуляционный насос: нет",
        "Количество ступеней горелки: модулируемая",
        "КПД при 100% тепловой мощности: 91 %",
        "Высота: 955 мм",
        "Ширина: 295 мм",
        "Глубина: 575 мм",
        "Тип монтажа: напольный",
        "Турбированный: нет",
        "Тип теплообменника: традиционный",
        "Парапетный: нет",
        "Max расход природного газа: 2.5 м³/ч",
        "Подключение газа: 1/2 дюйма",
        "Наличие пульта ДУ: нет",
        "Дымоход в комплекте: нет",
        "Материал теплообменника: чугун",
        "Вес нетто: 112 кг"
      ],
      availability: "В наличии",
      warranty: "Гарантия производителя",
      delivery: "Доставка по Москве",
      certificateUrl: "#"
    },
    {
      name: "TITAN Z 40M",
      price: "105 000 ₽",
      images: [
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg"
      ],
      description: "Сбалансированная модель для домов и объектов с повышенными требованиями к распределению тепловой нагрузки.",
      specs: [
        "Подходит для объектов со стабильным постоянным проживанием",
        "Удобен при подборе оборудования в составе котельной",
        "Помогает собрать аккуратную и понятную инженерную систему"
      ],
      characteristics: [
        "Тип: газовый",
        "Тип камеры сгорания: открытая",
        "Мощность (кВт): 32",
        "Напряжение: 220/230 В",
        "Температура (отопление): от 35 до 95 °С",
        "Число контуров: одноконтурный",
        "Энергонезависимый: нет",
        "Подключение водопровода или бойлера: 2 дюйма",
        "Подключение отопления: 2 дюйма",
        "Встроенный циркуляционный насос: нет",
        "Количество ступеней горелки: модулируемая",
        "КПД при 100% тепловой мощности: 91 %",
        "Высота: 955 мм",
        "Ширина: 370 мм",
        "Глубина: 575 мм",
        "Тип монтажа: напольный",
        "Турбированный: нет",
        "Тип теплообменника: традиционный",
        "Парапетный: нет",
        "Max расход природного газа: 3.6 м³/ч",
        "Подключение газа: 1/2 дюйма",
        "Наличие пульта ДУ: нет",
        "Дымоход в комплекте: нет",
        "Материал теплообменника: чугун",
        "Вес нетто: 136 кг"
      ],
      availability: "В наличии",
      warranty: "Гарантия производителя",
      delivery: "Доставка по Москве",
      certificateUrl: "#"
    },
    {
      name: "TITAN Z 50M",
      price: "119 500 ₽",
      images: [
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg"
      ],
      description: "Модель под более серьезные нагрузки, когда требуется запас по мощности и уверенная работа оборудования.",
      specs: [
        "Подходит для домов увеличенной площади и сложных систем отопления",
        "Удобен при комплектации объектов с несколькими потребителями",
        "Используется как надежная основа для собранной котельной"
      ],
      characteristics: [
        "Тип: газовый",
        "Тип камеры сгорания: открытая",
        "Мощность (кВт): 42",
        "Напряжение: 220/230 В",
        "Температура (отопление): от 35 до 95 °С",
        "Число контуров: одноконтурный",
        "Энергонезависимый: нет",
        "Подключение водопровода или бойлера: 2 дюйма",
        "Подключение отопления: 2 дюйма",
        "Встроенный циркуляционный насос: нет",
        "Количество ступеней горелки: модулируемая",
        "КПД при 100% тепловой мощности: 91 %",
        "Высота: 955 мм",
        "Ширина: 445 мм",
        "Глубина: 575 мм",
        "Тип монтажа: напольный",
        "Турбированный: нет",
        "Тип теплообменника: традиционный",
        "Парапетный: нет",
        "Max расход природного газа: 4.8 м³/ч",
        "Подключение газа: 1/2 дюйма",
        "Наличие пульта ДУ: нет",
        "Дымоход в комплекте: нет",
        "Материал теплообменника: чугун",
        "Вес нетто: 160 кг"
      ],
      availability: "В наличии",
      warranty: "Гарантия производителя",
      delivery: "Доставка по Москве",
      certificateUrl: "#"
    },
    {
      name: "TITAN Z 60M",
      price: "128 000 ₽",
      images: [
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg",
        "img/kotel/photo_titan.jpg"
      ],
      description: "Старшая модель в линейке для объектов, где важен уверенный резерв по мощности и рабочей стабильности.",
      specs: [
        "Подходит для больших частных домов и объектов с интенсивной нагрузкой",
        "Уместен в проектах, где требуется надежная и понятная компоновка оборудования",
        "Помогает закрыть задачу по поставке котла без компромиссов по происхождению товара"
      ],
      characteristics: [
         "Тип: газовый",
        "Тип камеры сгорания: открытая",
        "Мощность (кВт): 52",
        "Напряжение: 220/230 В",
        "Температура (отопление): от 35 до 95 °С",
        "Число контуров: одноконтурный",
        "Энергонезависимый: нет",
        "Подключение водопровода или бойлера: 2 дюйма",
        "Подключение отопления: 2 дюйма",
        "Встроенный циркуляционный насос: нет",
        "Количество ступеней горелки: модулируемая",
        "КПД при 100% тепловой мощности: 91 %",
        "Высота: 955 мм",
        "Ширина: 520 мм",
        "Глубина: 575 мм",
        "Тип монтажа: напольный",
        "Турбированный: нет",
        "Тип теплообменника: традиционный",
        "Парапетный: нет",
        "Max расход природного газа: 5.9 м³/ч",
        "Подключение газа: 1/2 дюйма",
        "Наличие пульта ДУ: нет",
        "Дымоход в комплекте: нет",
        "Материал теплообменника: чугун",
        "Вес нетто: 184 кг"
      ],
      availability: "В наличии",
      warranty: "Гарантия производителя",
      delivery: "Доставка по Москве",
      certificateUrl: "#"
    }
  ]
};

// Ниже редактируются описания и характеристики отдельных позиций гидролоков.
const gidroData = [
  {
    name: "G-Lock",
    images: [
      "img/gidrolock/photo_G_Lock.jpg",
      "img/gidrolock/photo_G_Lock.jpg",
      "img/gidrolock/photo_G_Lock.jpg"
    ],
    description: "Система защиты от протечек для тех, кому нужен понятный базовый вариант с надежной логикой перекрытия воды.",
    specs: [
      "Подходит для квартир, домов и отдельных узлов водоснабжения",
      "Удобен для интеграции в новый монтаж или модернизацию существующей схемы",
      "Помогает снизить риски аварий и повреждения отделки"
    ],
    characteristics: [
      "Тип: проводной",
      "Max кол-во подключаемых датчиков протечки: 200 шт",
      "Напряжение питания: 220 В",
      "Мах кол-во подключаемых кранов: 20 шт",
      "Диаметр вводных труб: 1/2 дюйм",
      "Материал: ABS-пластик/латунь",
      "Цвет: белый",
      "Габариты без упаковки: 285х210х75 мм",
      "Серия: Standard G-LocK",
      "Питание: сеть",
      "WIFI-модуль: нет",
      "Беспроводной: нет",
      "Тип GSM-модуля: нет",
      "Световой сигнал: есть",
      "Звуковой сигнал: есть"
    ],
    availability: "В наличии",
    warranty: "Гарантия производителя",
    delivery: "Доставка по Москве",
    certificateUrl: "#"
  },
  {
    name: "Tiemme",
    images: [
      "img/gidrolock/photo_tiemme.png",
      "img/gidrolock/photo_tiemme.png",
      "img/gidrolock/photo_tiemme.png"
    ],
    description: "Практичное решение для объектов, где важна совместимость с инженерной сантехникой и аккуратная сборка системы.",
    specs: [
      "Подходит для частных домов и квартир с продуманной разводкой",
      "Удобен для комплектации узла защиты от протечек под ключ",
      "Позволяет собрать решение на базе проверенного оборудования"
    ],
    characteristics: [
      "Тип: проводной",
      "Max кол-во подключаемых датчиков протечки: 200 шт",
      "Напряжение питания: 220 В",
      "Мах кол-во подключаемых кранов: 20 шт",
      "Диаметр вводных труб: 1/2 дюйм",
      "Материал: ABS-пластик/латунь",
      "Цвет: белый",
      "Габариты без упаковки: 285x210x75 мм",
      "Серия: Standard TIEMME",
      "Питание: сеть",
      "WIFI-модуль: нет",
      "Беспроводной: нет",
      "Тип GSM-модуля: нет",
      "Световой сигнал: есть",
      "Звуковой сигнал: есть"
    ],
    availability: "В наличии",
    warranty: "Гарантия производителя",
    delivery: "Доставка по Москве",
    certificateUrl: "#"
  },
  {
    name: "Bugatti",
    images: [
      "img/gidrolock/photo_bugatti.jpg",
      "img/gidrolock/photo_bugatti.jpg",
      "img/gidrolock/photo_bugatti.jpg"
    ],
    description: "Популярная линейка защиты от протечек для объектов, где ценится узнаваемый бренд и надежное исполнение комплектующих.",
    specs: [
      "Подходит для монтажа в жилых и технических помещениях",
      "Хорошо вписывается в систему с современными инженерными узлами",
      "Удобен при подборе оборудования в составе общей комплектации объекта"
    ],
    characteristics: [
      "Тип: проводной",
      "Max кол-во подключаемых датчиков протечки: 200 шт",
      "Напряжение питания: 12 В",
      "Мах кол-во подключаемых кранов: 20 шт",
      "Диаметр вводных труб: 1/2 дюйм",
      "Материал: ABS- пластик/металл",
      "Цвет: белый/металлик",
      "Питание: сеть/батарейки",
      "WIFI-модуль: нет",
      "Беспроводной: нет",
      "Тип GSM-модуля: нет",
      "Световой сигнал: есть",
      "Звуковой сигнал: есть"
    ],
    availability: "В наличии",
    warranty: "Гарантия производителя",
    delivery: "Доставка по Москве",
    certificateUrl: "#"
  },
  {
    name: "Bonomi",
    images: [
      "img/gidrolock/photo_bonomi.jpg",
      "img/gidrolock/photo_bonomi.jpg",
      "img/gidrolock/photo_bonomi.jpg"
    ],
    description: "Вариант для заказчиков, которым нужна надежная защита от протечек с аккуратным комплектованием и понятной подачей по позициям.",
    specs: [
      "Подходит для домов, квартир и небольших коммерческих объектов",
      "Можно подобрать как готовое решение, так и отдельные компоненты",
      "Удобен при работе с объектами, где важна гарантийная поддержка оборудования"
    ],
    characteristics: [
      "Тип: проводной",
      "Max кол-во подключаемых датчиков протечки: 200 шт",
      "Напряжение питания: 220; 12 В",
      "Мах кол-во подключаемых кранов: 6 шт",
      "Диаметр вводных труб: 1/2 дюйм",
      "Материал: ABS-пластик/латунь",
      "Цвет: белый",
      "Габариты без упаковки: 285х210х75 мм",
      "Серия: Premium BONOMI",
      "Питание: сеть/аккумулятор",
      "WIFI-модуль: нет",
      "Беспроводной: нет",
      "Тип GSM-модуля: нет",
      "Световой сигнал: есть",
      "Звуковой сигнал: есть"
    ],
    availability: "В наличии",
    warranty: "Гарантия производителя",
    delivery: "Доставка по Москве",
    certificateUrl: "#"
  }
];

const boilerNodes = {
  typeSwitch: document.getElementById("typeSwitch"),
  modelSwitch: document.getElementById("modelSwitch"),
  image: document.getElementById("boilerImage"),
  carousel: document.getElementById("boilerCarousel"),
  title: document.getElementById("boilerTitle"),
  price: document.getElementById("boilerPrice"),
  desc: document.getElementById("boilerDesc"),
  specs: document.getElementById("boilerSpecs"),
  availability: document.getElementById("boilerAvailability"),
  warranty: document.getElementById("boilerWarranty"),
  delivery: document.getElementById("boilerDelivery"),
  specsToggle: document.getElementById("boilerSpecsToggle"),
  specsPanel: document.getElementById("boilerSpecsPanel"),
  characteristics: document.getElementById("boilerCharacteristics"),
  certificate: document.getElementById("boilerCertificate")
};

const gidroNodes = {
  switch: document.getElementById("gidroSwitch"),
  image: document.getElementById("gidroImage"),
  carousel: document.getElementById("gidroCarousel"),
  title: document.getElementById("gidroTitle"),
  desc: document.getElementById("gidroDesc"),
  specs: document.getElementById("gidroSpecs"),
  availability: document.getElementById("gidroAvailability"),
  warranty: document.getElementById("gidroWarranty"),
  delivery: document.getElementById("gidroDelivery"),
  specsToggle: document.getElementById("gidroSpecsToggle"),
  specsPanel: document.getElementById("gidroSpecsPanel"),
  characteristics: document.getElementById("gidroCharacteristics"),
  certificate: document.getElementById("gidroCertificate")
};

let currentBoilerType = Object.keys(boilerData)[0];
let currentBoilerModel = 0;
let currentBoilerImage = 0;
let boilerSpecsExpanded = false;

let currentGidro = 0;
let currentGidroImage = 0;
let gidroSpecsExpanded = false;

function renderList(target, items) {
  target.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
}

function setImageWithFade(node, src, alt) {
  node.style.opacity = "0";
  window.setTimeout(() => {
    node.src = src;
    node.alt = alt;
    node.style.opacity = "1";
  }, 140);
}

function renderThumbs(target, images, activeIndex, onSelect, alt) {
  target.innerHTML = "";

  images.forEach((src, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `thumb${index === activeIndex ? " is-active" : ""}`;
    button.setAttribute("aria-label", `${alt} ${index + 1}`);
    button.innerHTML = `<img src="${src}" alt="">`;
    button.addEventListener("click", () => onSelect(index));
    target.appendChild(button);
  });
}

function setSpecsState(button, panel, expanded) {
  button.classList.toggle("is-active", expanded);
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "Скрыть характеристики" : "Показать характеристики";
  panel.hidden = !expanded;
}

function setupDeliveryCalculator(rangeId, distanceId, priceId, basePrice = 1000, perKmPrice = 40) {
  const range = document.getElementById(rangeId);
  const distance = document.getElementById(distanceId);
  const price = document.getElementById(priceId);

  if (!range || !distance || !price) {
    return;
  }

  const formatPrice = (value) => `${value.toLocaleString("ru-RU")} ₽`;

  const update = () => {
    const km = Number(range.value);
    const total = basePrice + km * perKmPrice;
    distance.textContent = `${km} км`;
    price.textContent = formatPrice(total);
  };

  range.addEventListener("input", update);
  update();
}

function renderBoilers() {
  const typeNames = Object.keys(boilerData);
  const currentSet = boilerData[currentBoilerType];
  const currentItem = currentSet[currentBoilerModel];

  boilerNodes.typeSwitch.innerHTML = "";
  typeNames.forEach((typeName) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = typeName;
    button.classList.toggle("active", typeName === currentBoilerType);
    button.addEventListener("click", () => {
      currentBoilerType = typeName;
      currentBoilerModel = 0;
      currentBoilerImage = 0;
      renderBoilers();
    });
    boilerNodes.typeSwitch.appendChild(button);
  });

  boilerNodes.modelSwitch.innerHTML = "";
  currentSet.forEach((model, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = model.name;
    button.classList.toggle("active", index === currentBoilerModel);
    button.addEventListener("click", () => {
      currentBoilerModel = index;
      currentBoilerImage = 0;
      renderBoilers();
    });
    boilerNodes.modelSwitch.appendChild(button);
  });

  boilerNodes.title.textContent = currentItem.name;
  boilerNodes.price.textContent = currentItem.price;
  boilerNodes.desc.textContent = currentItem.description;
  renderList(boilerNodes.specs, currentItem.specs);
  renderList(boilerNodes.characteristics, currentItem.characteristics || []);
  boilerNodes.availability.textContent = currentItem.availability || "В наличии";
  boilerNodes.warranty.textContent = currentItem.warranty || "Гарантия производителя";
  boilerNodes.delivery.textContent = currentItem.delivery || "Доставка по Москве";
  boilerNodes.certificate.href = currentItem.certificateUrl || "#";
  setSpecsState(boilerNodes.specsToggle, boilerNodes.specsPanel, boilerSpecsExpanded);

  setImageWithFade(boilerNodes.image, currentItem.images[currentBoilerImage], currentItem.name);
  renderThumbs(
    boilerNodes.carousel,
    currentItem.images,
    currentBoilerImage,
    (index) => {
      currentBoilerImage = index;
      renderBoilers();
    },
    currentItem.name
  );
}

function renderGidro() {
  const currentItem = gidroData[currentGidro];

  gidroNodes.switch.innerHTML = "";
  gidroData.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = item.name;
    button.classList.toggle("active", index === currentGidro);
    button.addEventListener("click", () => {
      currentGidro = index;
      currentGidroImage = 0;
      renderGidro();
    });
    gidroNodes.switch.appendChild(button);
  });

  gidroNodes.title.textContent = currentItem.name;
  gidroNodes.desc.textContent = currentItem.description;
  renderList(gidroNodes.specs, currentItem.specs);
  renderList(gidroNodes.characteristics, currentItem.characteristics || []);
  gidroNodes.availability.textContent = currentItem.availability || "В наличии";
  gidroNodes.warranty.textContent = currentItem.warranty || "Гарантия производителя";
  gidroNodes.delivery.textContent = currentItem.delivery || "Доставка по Москве";
  gidroNodes.certificate.href = currentItem.certificateUrl || "#";
  setSpecsState(gidroNodes.specsToggle, gidroNodes.specsPanel, gidroSpecsExpanded);

  setImageWithFade(gidroNodes.image, currentItem.images[currentGidroImage], currentItem.name);
  renderThumbs(
    gidroNodes.carousel,
    currentItem.images,
    currentGidroImage,
    (index) => {
      currentGidroImage = index;
      renderGidro();
    },
    currentItem.name
  );
}

boilerNodes.specsToggle?.addEventListener("click", () => {
  boilerSpecsExpanded = !boilerSpecsExpanded;
  setSpecsState(boilerNodes.specsToggle, boilerNodes.specsPanel, boilerSpecsExpanded);
});

gidroNodes.specsToggle?.addEventListener("click", () => {
  gidroSpecsExpanded = !gidroSpecsExpanded;
  setSpecsState(gidroNodes.specsToggle, gidroNodes.specsPanel, gidroSpecsExpanded);
});

setupDeliveryCalculator("deliveryRange", "deliveryKm", "deliveryPrice");

renderBoilers();
renderGidro();
