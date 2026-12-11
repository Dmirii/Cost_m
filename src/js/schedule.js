// ============ Расписание: вкладки, выбор дня, фильтры ============
import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import '../scss/schedule-page.scss';

const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');
const dayPills = document.querySelectorAll('.day-pill');
const extrasTitle = document.querySelector('.extras__day');
const extrasEmpty = document.querySelector('.extras__empty');
const mqMobile = window.matchMedia('(max-width: 899px)');

const DAY_NAMES = ['', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'];
const todayNum = new Date().getDay(); // 0 = воскресенье

let selectedGirl = 'evgenia';
let selectedDay = todayNum >= 1 && todayNum <= 5 ? todayNum : 1;

/* ---------- Применить фильтры и подсветку ---------- */
function applyFilters() {
  const mobile = mqMobile.matches;

  // Карточки дней: выбранный день + подсветка «Сегодня»
  document.querySelectorAll('.day').forEach((day) => {
    const n = Number(day.dataset.day);
    day.classList.toggle('is-picked', n === selectedDay);
    day.classList.toggle('is-today', n === todayNum);
    const badge = day.querySelector('.day__today');
    if (badge) badge.hidden = n !== todayNum;
  });

  // Доп. занятия: на мобильных — только выбранный день и выбранная девочка
  let visibleSessions = 0;
  document.querySelectorAll('.extra__sessions li').forEach((li) => {
    const dayOk = Number(li.dataset.day) === selectedDay;
    const whoOk = li.dataset.who === 'both' || li.dataset.who === selectedGirl;
    const hide = mobile && !(dayOk && whoOk);
    li.classList.toggle('is-hidden', hide);
    if (!hide) visibleSessions += 1;
  });

  document.querySelectorAll('.extra').forEach((card) => {
    const anyVisible = [...card.querySelectorAll('.extra__sessions li')].some(
      (li) => !li.classList.contains('is-hidden'),
    );
    card.classList.toggle('is-hidden', mobile && !anyVisible);
  });

  if (extrasTitle) extrasTitle.textContent = mobile ? ` · ${DAY_NAMES[selectedDay]}` : '';
  if (extrasEmpty) extrasEmpty.hidden = !(mobile && visibleSessions === 0);

  // Пилюли дней
  dayPills.forEach((pill) => {
    const n = Number(pill.dataset.day);
    const active = n === selectedDay;
    pill.classList.toggle('is-active', active);
    pill.classList.toggle('is-today', n === todayNum);
    pill.setAttribute('aria-selected', String(active));
  });
}

/* ---------- Вкладки девочек ---------- */
function selectGirl(girl) {
  selectedGirl = girl;
  tabs.forEach((t) => {
    const active = t.dataset.tab === girl;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });
  panels.forEach((p) => p.classList.toggle('is-active', p.id === girl));
  applyFilters();
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    selectGirl(tab.dataset.tab);
    try {
      localStorage.setItem('schedule-tab', tab.dataset.tab);
    } catch {
      /* приватный режим — не страшно */
    }
  });
});

/* ---------- Выбор дня ---------- */
dayPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    selectedDay = Number(pill.dataset.day);
    applyFilters();
  });
});

/* ---------- Инициализация ---------- */
try {
  const savedGirl = localStorage.getItem('schedule-tab');
  if (savedGirl === 'evgenia' || savedGirl === 'ulyana') selectedGirl = savedGirl;
} catch {
  /* приватный режим — не страшно */
}

selectGirl(selectedGirl);

// При смене ширины экрана пересчитываем фильтры
mqMobile.addEventListener('change', applyFilters);

// Открываем страницу от текущего дня
requestAnimationFrame(() => {
  const activePanel = document.querySelector('.panel.is-active');
  const card = activePanel && activePanel.querySelector('.day.is-picked');
  if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

/* ---------- Год в подвале ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
