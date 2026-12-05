// ==========================================
// 1. ДАННЫЕ: ТЕХНИКА БОЛИДА (РЕГЛАМЕНТ 2026)
// ==========================================
const techSpecs = {
  aero: {
    title: "Активная аэродинамика (Z-Mode / X-Mode)",
    badge: "ACTIVE AERO",
    desc: "Переднее и заднее антикрылья меняют угол атаки прямо по ходу круга: Z-Mode даёт максимальный прижим в поворотах, а X-Mode открывает плоскости на прямых для снижения сопротивления воздуха.",
    bar1: 92,
    bar2: 85
  },
  engine: {
    title: "Гибридная силовая установка 50/50",
    badge: "350 kW MGU-K",
    desc: "Мощность распределена почти поровну между 1.6-литровым турбодвигателем V6 и мощным электромотором MGU-K на 350 кВт (почти в три раза мощнее прежних генераторов).",
    bar1: 88,
    bar2: 95
  },
  override: {
    title: "Manual Override Mode (Режим обгона)",
    badge: "OVERRIDE BOOST",
    desc: "Система заменила классический DRS: если преследующий болид находится в пределах одной секунды, пилот получает дополнительный запас электроэнергии для атаки на высокой скорости.",
    bar1: 98,
    bar2: 70
  },
  chassis: {
    title: "Облегчённое и компактное шасси",
    badge: "-30 KG MASS",
    desc: "Болиды стали короче, уже и легче на 30 кг (минимальный вес 768 кг), что делает машины намного проворнее в медленных поворотах и улучшает контактную борьбу.",
    bar1: 80,
    bar2: 94
  }
};

document.querySelectorAll('.tech-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tech-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const item = techSpecs[btn.dataset.tech];
    document.getElementById('tech-title').textContent = item.title;
    document.getElementById('tech-badge').textContent = item.badge;
    document.getElementById('tech-desc').textContent = item.desc;
    document.getElementById('tech-bar-1').style.width = item.bar1 + '%';
    document.getElementById('tech-bar-2').style.width = item.bar2 + '%';
  });
});

// ==========================================
// 2. ДАННЫЕ: ШИНЫ PIRELLI
// ==========================================
const tiresSpecs = {
  soft: {
    title: "Soft — Красный ободок (Максимальный держак)",
    temp: "100–115°C",
    desc: "Самый мягкий состав резины. Обеспечивает феноменальное сцепление с асфальтом и лучшее время на одном круге (идеально для квалификации), но быстро перегревается и изнашивается в гонке.",
    grip: 96,
    life: 35,
    color: "#ff2800"
  },
  medium: {
    title: "Medium — Жёлтый ободок (Золотая середина)",
    temp: "95–110°C",
    desc: "Универсальный баланс между скоростью и ресурсом. Основной рабочий состав для большинства гоночных отрезков, позволяющий гибко менять тактику пит-стопов.",
    grip: 78,
    life: 68,
    color: "#ffd000"
  },
  hard: {
    title: "Hard — Белый ободок (Максимальная выносливость)",
    temp: "90–105°C",
    desc: "Самый жёсткий и долговечный состав. Дольше прогревается до рабочей температуры, но позволяет проехать большую часть дистанции без потери темпа.",
    grip: 60,
    life: 95,
    color: "#f0f0f0"
  }
};

function selectTire(type, el) {
  document.querySelectorAll('.tire-unit').forEach(u => u.classList.remove('active'));
  el.classList.add('active');
  const t = tiresSpecs[type];
  document.getElementById('tire-title').textContent = t.title;
  document.getElementById('tire-temp').textContent = t.temp;
  document.getElementById('tire-desc').textContent = t.desc;

  const gripBar = document.getElementById('tire-grip');
  const lifeBar = document.getElementById('tire-life');
  gripBar.style.width = t.grip + '%';
  gripBar.style.background = t.color;
  lifeBar.style.width = t.life + '%';
  lifeBar.style.background = t.color;
}

// ==========================================
// 3. ДАННЫЕ: ФЛАГИ FIA И МАРШАЛЫ
// ==========================================
const flagsSpecs = {
  green: {
    code: "TRACK CLEAR",
    bg: "#00d26a",
    pillText: "#081c10",
    title: "Зелёный флаг — Трасса чиста",
    text: "Опасность на участке миновала. Пилотам разрешено атаковать на пределе, использовать режимы обгона и бороться за позиции."
  },
  yellow: {
    code: "SECTOR HAZARD",
    bg: "#ffd000",
    pillText: "#221b00",
    title: "Жёлтый флаг — Опасность на секторе",
    text: "Впереди разворот, обломки или вылет болида. Пилоты обязаны сбросить скорость и быть готовыми изменить траекторию. Обгоны строго запрещены!"
  },
  red: {
    code: "SESSION STOPPED",
    bg: "#ff2800",
    pillText: "#ffffff",
    title: "Красный флаг — Остановка гонки",
    text: "Серьёзная авария, заблокированная трасса или ливень. Все болиды обязаны немедленно снизить скорость и вернуться на пит-лейн."
  },
  blue: {
    code: "GIVE WAY",
    bg: "#0077ff",
    pillText: "#ffffff",
    title: "Синий флаг — Пропусти лидера",
    text: "Показывается круговому пилоту, которого догоняет более быстрый лидер на целый круг. Гонщик обязан безопасно уступить траекторию."
  },
  checkered: {
    code: "FINISH // END",
    bg: "repeating-conic-gradient(#111 0% 25%, #fff 0% 50%) 50% / 14px 14px",
    pillText: "#ffffff",
    title: "Клетчатый флаг — Финиш сессии",
    text: "Гонка, квалификация или тренировка официально завершена. После пересечения линии пилоты сбрасывают темп и возвращаются в закрытый парк."
  }
};

function changeFlag(type, btn) {
  document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const f = flagsSpecs[type];
  const cloth = document.getElementById('flag-cloth');
  const pill = document.getElementById('flag-code');

  cloth.style.background = f.bg;
  pill.style.background = type === 'checkered' ? '#e10600' : f.bg;
  pill.style.color = f.pillText;
  pill.textContent = f.code;

  document.getElementById('flag-title').textContent = f.title;
  document.getElementById('flag-text').textContent = f.text;
}

// ==========================================
// 4. БАЗА ТОП-5 ПИЛОТОВ (ЛЕГКО ПОПОЛНЯТЬ!)
// ==========================================
const driversData = [
  {
    num: "#5",
    name: "Себастьян Феттель",
    titles: "4-кратный чемпион мира",
    teams: "BMW Sauber, Toro Rosso, Red Bull, Ferrari, Aston Martin",
    img: "https://media.formula1.com/image/upload/t_16by9Centre/c_lfill,w_1200/q_auto/v1740000001/fom-website/manual/Hall%20of%20Fame%202024/GettyImages-82801122.webp",
    color: "#1e41ff",
    wins: "53",
    poles: "57",
    podiums: "122",
    bio: "Самый молодой чемпион мира в истории Формулы-1 — взял свой первый титул в 23 года. С 2010 по 2013 год доминировал вместе с Red Bull Racing, выиграв четыре чемпионата подряд, а позже боролся за корону в составе легендарной Scuderia Ferrari."
  },
  {
    num: "#1",
    name: "Макс Ферстаппен",
    titles: "4-кратный чемпион мира",
    teams: "Toro Rosso, Red Bull Racing",
    img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000001/common/f1/2026/redbullracing/maxver01/2026redbullracingmaxver01right.webp",
    color: "#0600ef",
    wins: "63+",
    poles: "40+",
    podiums: "112+",
    bio: "Дебютировал в Формуле-1 в рекордные 17 лет. Известен феноменальным контролем машины, агрессивным обгонным стилем и железным хладнокровием. Установил исторический рекорд по числу побед за один сезон (19 побед в 2023 году)."
  },
  {
    num: "#81",
    name: "Оскар Пиастри",
    titles: "Победитель Гран-при Ф1",
    teams: "McLaren",
    img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000001/common/f1/2026/mclaren/oscpia01/2026mclarenoscpia01right.webp",
    color: "#ff8000",
    wins: "2+",
    poles: "0+",
    podiums: "10+",
    bio: "Один из главных талантов нового поколения. Выиграл подряд титулы в Формуле-3 и Формуле-2 в дебютных сезонах, после чего ворвался в Формулу-1 в составе McLaren, сразу показав скорость и зрелость опытного топ-пилота."
  },
  {
    num: "#44",
    name: "Льюис Хэмилтон",
    titles: "7-кратный чемпион мира",
    teams: "McLaren, Mercedes, Ferrari",
    img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000001/common/f1/2026/ferrari/lewham01/2026ferrarilewham01right.webp",
    color: "#00d2be",
    wins: "105+",
    poles: "104+",
    podiums: "202+",
    bio: "Абсолютный рекордсмен Формулы-1 по количеству побед, поул-позиций и подиумов. Стал главным символом турбо-гибридной эры с Mercedes, повторив рекорд Михаэля Шумахера по чемпионским титулам, а затем открыл новую главу карьеры в Ferrari."
  },
  {
    num: "#16",
    name: "Шарль Леклер",
    titles: "Лидер Scuderia Ferrari",
    teams: "Sauber, Scuderia Ferrari",
    img: "https://media.formula1.com/image/upload/c_fill,w_720/q_auto/v1740000001/common/f1/2026/ferrari/chalec01/2026ferrarichalec01right.webp",
    color: "#dc0000",
    wins: "8+",
    poles: "26+",
    podiums: "43+",
    bio: "Воспитанник Академии Ferrari, прозванный тифози «Иль Предестинато» (Избранный). Славится невероятной скоростью на одном круге в квалификациях и эмоциональными победами за Скудерию в Монце и на родных улицах Монако."
  }
];

// Резервный SVG-портрет на случай отсутствия интернета на уроке
function getFallbackAvatar(driver) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="450" viewBox="0 0 400 450">
    <rect width="400" height="450" fill="#1a1d26"/>
    <circle cx="200" cy="155" r="65" fill="${driver.color}" opacity="0.85"/>
    <path d="M90 390 C90 285, 310 285, 310 390" fill="${driver.color}" opacity="0.85"/>
    <text x="200" y="170" font-family="sans-serif" font-size="42" font-weight="bold" fill="#fff" text-anchor="middle">${driver.num}</text>
    <text x="200" y="425" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ccc" text-anchor="middle">${driver.name}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// Отрисовка карточек пилотов
const driversGrid = document.getElementById('drivers-grid');

driversData.forEach((driver, index) => {
  const card = document.createElement('div');
  card.className = 'driver-card';
  card.onclick = () => openDriverModal(index);

  const fallback = getFallbackAvatar(driver);

  card.innerHTML = `
    <div class="driver-img-wrap">
      <img src="${driver.img}" alt="${driver.name}" onerror="this.onerror=null; this.src='${fallback}';">
      <div class="driver-num-badge">${driver.num}</div>
    </div>
    <div class="driver-info">
      <h3>${driver.name}</h3>
      <span>${driver.titles}</span>
    </div>
  `;
  driversGrid.appendChild(card);
});

// Управление модальным окном
function openDriverModal(index) {
  const d = driversData[index];
  const fallback = getFallbackAvatar(d);

  document.getElementById('modal-photo-box').innerHTML = `
    <img src="${d.img}" alt="${d.name}" onerror="this.onerror=null; this.src='${fallback}';">
  `;
  document.getElementById('modal-num').textContent = d.num;
  document.getElementById('modal-titles').textContent = d.titles;
  document.getElementById('modal-name').textContent = d.name;
  document.getElementById('modal-teams').textContent = "Команды: " + d.teams;
  document.getElementById('modal-bio').textContent = d.bio;
  document.getElementById('modal-wins').textContent = d.wins;
  document.getElementById('modal-poles').textContent = d.poles;
  document.getElementById('modal-podiums').textContent = d.podiums;

  document.getElementById('driver-modal').classList.add('active');
}

function closeDriverModal() {
  document.getElementById('driver-modal').classList.remove('active');
}

function handleBackdropClick(e) {
  if (e.target.id === 'driver-modal') {
    closeDriverModal();
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDriverModal();
});