/* ============================================================
   Анар Мамедов — логика сайта
   ============================================================ */

/* ------------------------------------------------------------
   ССЫЛКИ НА МЕССЕНДЖЕРЫ
   Здесь ваши настоящие ссылки. Поменяете — обновятся все кнопки на сайте.
   ------------------------------------------------------------ */
const SOCIAL_LINKS = {
  telegram: 'https://t.me/madebyanar',
  instagram: 'https://www.instagram.com/madeby.anar?lqvp=MWV5bXhvMmJhaDg5bA==',
  max: 'https://max.ru/u/f9LHodD0cOIZoAbQhzXdZwnYCvfbZO1yMLaEd5uQrKlHWGlh69eEHZ3ENQE',
};

document.querySelectorAll('[data-social]').forEach((el) => {
  const url = SOCIAL_LINKS[el.dataset.social];
  if (url) el.href = url;
});

/* ------------------------------------------------------------
   МОБИЛЬНОЕ МЕНЮ
   ------------------------------------------------------------ */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ------------------------------------------------------------
   ПОЯВЛЕНИЕ БЛОКОВ ПРИ СКРОЛЛЕ
   ------------------------------------------------------------ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ------------------------------------------------------------
   FAQ: открыт только один вопрос за раз
   ------------------------------------------------------------ */
document.querySelectorAll('.faq__item').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (item.open) {
      document.querySelectorAll('.faq__item[open]').forEach((other) => {
        if (other !== item) other.open = false;
      });
    }
  });
});

/* ------------------------------------------------------------
   ФОРМА: собирает сообщение и открывает Telegram
   ------------------------------------------------------------ */
const form = document.getElementById('leadForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nameField = form.querySelector('#f-name');
  const taskField = form.querySelector('#f-task');
  const messenger = form.querySelector('#f-messenger').value;

  [nameField, taskField].forEach((field) => {
    field.closest('.field').classList.remove('is-error');
  });
  status.className = 'form-status';
  status.textContent = '';

  const missing = [];
  if (!nameField.value.trim()) { missing.push(nameField); }
  if (!taskField.value.trim()) { missing.push(taskField); }

  if (missing.length) {
    missing.forEach((field) => field.closest('.field').classList.add('is-error'));
    missing[0].focus();
    status.classList.add('is-err');
    status.textContent = 'Заполните, пожалуйста, имя и описание задачи.';
    return;
  }

  const text =
    `Здравствуйте, Анар! Меня зовут ${nameField.value.trim()}.\n` +
    `Задача: ${taskField.value.trim()}\n` +
    `Связь предпочитаю: ${messenger}`;

  const tgUrl = `https://t.me/${SOCIAL_LINKS.telegram.replace('https://t.me/', '')}?text=${encodeURIComponent(text)}`;
  window.open(tgUrl, '_blank', 'noopener');

  status.classList.add('is-ok');
  status.textContent = 'Заявка открылась в Telegram. Если этого не произошло — напишите мне в мессенджере напрямую.';
  form.reset();
});
