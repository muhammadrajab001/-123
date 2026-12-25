// Уникальное имя для твоего сайта (придумай своё!)
const NAMESPACE = 'my-site-2025-unique-name';  // ← ИЗМЕНИ на своё
const KEY = 'visits';

const counterEl = document.getElementById('counter');

async function getCount() {
  const res = await fetch(`https://abacus.jasoncameron.dev/get/${NAMESPACE}/${KEY}`);
  const data = await res.json();
  return data.value || 0;
}

async function increment() {
  const res = await fetch(`https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${KEY}`);
  const data = await res.json();
  return data.value || 0;
}

async function registerVisit() {
  // Проверяем: не заходил ли уже сегодня
  const lastVisit = localStorage.getItem('last_visit');
  const now = Date.now();
  const DAY = 24 * 60 * 60 * 1000;

  if (!lastVisit || now - Number(lastVisit) > DAY) {
    await increment();
    localStorage.setItem('last_visit', now);
  }
}

async function show() {
  counterEl.textContent = 'загрузка...';
  try {
    await registerVisit();
    const count = await getCount();
    counterEl.textContent = count.toLocaleString('ru-RU');
  } catch (e) {
    counterEl.textContent = 'ошибка';
    console.error(e);
  }
}

show();
document.getElementById('refreshBtn').onclick = show;