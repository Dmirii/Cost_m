// ============ Расписание: вкладки и подсветка дня ============
import '@fontsource-variable/inter';
import '@fontsource-variable/manrope';
import '../scss/schedule-page.scss';

/* ---------- Вкладки «Евгения / Ульяна» ---------- */
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    panels.forEach((p) => p.classList.toggle('is-active', p.id === tab.dataset.tab));
    try {
      localStorage.setItem('schedule-tab', tab.dataset.tab);
    } catch {
      /* приватный режим — не страшно */
    }
  });
});

// Восстанавливаем последнюю открытую вкладку
try {
  const saved = localStorage.getItem('schedule-tab');
  if (saved) {
    const tab = document.querySelector(`.tab[data-tab="${saved}"]`);
    if (tab) tab.click();
  }
} catch {
  /* приватный режим — не страшно */
}

/* ---------- Подсветка «Сегодня» ---------- */
const today = new Date().getDay(); // 0 = воскресенье
document.querySelectorAll('.day').forEach((day) => {
  if (Number(day.dataset.day) === today) {
    day.classList.add('is-today');
    const badge = day.querySelector('.day__today');
    if (badge) badge.hidden = false;
  }
});

/* ---------- Год в подвале ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
