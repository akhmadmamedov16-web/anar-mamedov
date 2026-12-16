/* ============================================================
   madeby.mamedov — логика сайта
   ============================================================ */

const SOCIAL_LINKS = {
  telegram: 'https://t.me/madebyanar',
  instagram: 'https://www.instagram.com/madeby.anar?lqvp=MWV5bXhvMmJhaDg5bA==',
  max: 'https://max.ru/u/f9LHodD0cOIZoAbQhzXdZwnYCvfbZO1yMLaEd5uQrKlHWGlh69eEHZ3ENQE',
};

document.querySelectorAll('[data-social]').forEach((el) => {
  const url = SOCIAL_LINKS[el.dataset.social];
  if (url) el.href = url;
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionEase = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

/* Мобильное меню */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const mobileMenu = window.matchMedia('(max-width: 900px)');

function setMenu(open, returnFocus = false) {
  const shouldOpen = mobileMenu.matches && open;
  nav.classList.toggle('is-open', shouldOpen);
  burger.classList.toggle('is-open', shouldOpen);
  burger.setAttribute('aria-expanded', String(shouldOpen));
  burger.setAttribute('aria-label', shouldOpen ? 'Закрыть меню' : 'Открыть меню');
  document.body.classList.toggle('menu-open', shouldOpen);

  if (shouldOpen) {
    window.setTimeout(() => nav.querySelector('a').focus({ preventScroll: true }), 50);
  } else if (returnFocus) {
    burger.focus();
  }
}

burger.addEventListener('click', () => {
  setMenu(!nav.classList.contains('is-open'), nav.classList.contains('is-open'));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (!nav.classList.contains('is-open')) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    setMenu(false, true);
    return;
  }

  if (event.key !== 'Tab') return;
  const links = [...nav.querySelectorAll('a')];
  const firstLink = links[0];
  const lastLink = links[links.length - 1];

  if (event.shiftKey && document.activeElement === firstLink) {
    event.preventDefault();
    burger.focus();
  } else if (event.shiftKey && document.activeElement === burger) {
    event.preventDefault();
    lastLink.focus();
  } else if (!event.shiftKey && document.activeElement === burger) {
    event.preventDefault();
    firstLink.focus();
  } else if (!event.shiftKey && document.activeElement === lastLink) {
    event.preventDefault();
    burger.focus();
  }
});

mobileMenu.addEventListener('change', () => setMenu(false));

/* Появление блоков: исходное содержимое всегда видимо */
if (!reducedMotion.matches) {
  const heroTitle = document.querySelector('.hero__title');
  const heroPhoto = document.querySelector('.hero__photo');
  const heroContent = document.querySelector('.hero__content');

  heroTitle.animate(
    [{ opacity: 0, transform: 'scale(0.98)' }, { opacity: 1, transform: 'scale(1)' }],
    { duration: 520, easing: motionEase, fill: 'both' }
  );
  heroPhoto.animate(
    [{ opacity: 0, transform: 'scale(0.98)' }, { opacity: 1, transform: 'scale(1)' }],
    { duration: 560, delay: 80, easing: motionEase, fill: 'both' }
  );
  heroContent.animate(
    [{ opacity: 0, transform: 'scale(0.98)' }, { opacity: 1, transform: 'scale(1)' }],
    { duration: 520, delay: 140, easing: motionEase, fill: 'both' }
  );
}

const revealItems = [...document.querySelectorAll('.reveal')].filter((el) => !el.closest('.hero'));

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry, index) => {
        if (!entry.isIntersecting) return;
        entry.target.animate(
          [
            { opacity: 0, transform: 'scale(0.98)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          {
            duration: 480,
            delay: Math.min(index * 60, 180),
            easing: motionEase,
            fill: 'both',
          }
        );
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px 80px 0px' }
  );
  revealItems.forEach((el) => revealObserver.observe(el));
}

/* FAQ: плавное переключение, открыт только один вопрос */
const faqItems = [...document.querySelectorAll('.faq__item')];
const faqAnimations = new WeakMap();
const faqTargets = new WeakMap();

function setFaqState(item, open) {
  faqTargets.set(item, open);
  const previousAnimation = faqAnimations.get(item);

  if (reducedMotion.matches) {
    previousAnimation?.cancel();
    item.style.removeProperty('height');
    item.style.removeProperty('overflow');
    item.open = open;
    return;
  }

  const startHeight = item.getBoundingClientRect().height;
  previousAnimation?.cancel();
  item.style.removeProperty('height');
  item.style.removeProperty('overflow');
  item.open = true;

  let endHeight = item.getBoundingClientRect().height;
  if (!open) {
    item.open = false;
    endHeight = item.getBoundingClientRect().height;
    item.open = true;
  }

  item.style.height = `${startHeight}px`;
  item.style.overflow = 'hidden';
  const animation = item.animate(
    [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
    { duration: 260, easing: motionEase, fill: 'both' }
  );
  faqAnimations.set(item, animation);

  const answer = item.querySelector('.faq__answer');
  answer.getAnimations().forEach((answerAnimation) => answerAnimation.cancel());
  answer.animate(
    [
      { opacity: open ? 0 : 1, transform: open ? 'translateY(-6px)' : 'translateY(0)' },
      { opacity: open ? 1 : 0, transform: open ? 'translateY(0)' : 'translateY(-6px)' },
    ],
    { duration: 200, easing: motionEase }
  );

  animation.addEventListener('finish', () => {
    if (faqAnimations.get(item) !== animation) return;
    item.open = open;
    item.style.removeProperty('height');
    item.style.removeProperty('overflow');
    faqAnimations.delete(item);
  }, { once: true });
}

faqItems.forEach((item) => {
  item.querySelector('summary').addEventListener('click', (event) => {
    event.preventDefault();
    const open = faqTargets.has(item) ? !faqTargets.get(item) : !item.open;

    if (open) {
      faqItems.forEach((other) => {
        if (other !== item && (other.open || faqTargets.get(other))) setFaqState(other, false);
      });
    }
    setFaqState(item, open);
  });
});

/* Форма: собирает сообщение и открывает Telegram */
const form = document.getElementById('leadForm');
const status = document.getElementById('formStatus');
const submitButton = form.querySelector('.form__submit');
const submitLabel = submitButton.querySelector('.btn__label');
const nameField = document.getElementById('f-name');
const taskField = document.getElementById('f-task');
const consentField = document.getElementById('f-consent');

function setError(field, errorId, message) {
  field.setAttribute('aria-invalid', 'true');
  document.getElementById(errorId).textContent = message;
}

function clearError(field, errorId) {
  field.removeAttribute('aria-invalid');
  document.getElementById(errorId).textContent = '';
}

function setStatus(type, message) {
  status.className = `form__note${type ? ` is-${type}` : ''}`;
  status.textContent = message;
}

nameField.addEventListener('input', () => clearError(nameField, 'nameError'));
taskField.addEventListener('input', () => clearError(taskField, 'taskError'));
consentField.addEventListener('change', () => clearError(consentField, 'consentError'));

form.addEventListener('submit', (event) => {
  event.preventDefault();

  clearError(nameField, 'nameError');
  clearError(taskField, 'taskError');
  clearError(consentField, 'consentError');
  setStatus('', '');

  const invalidFields = [];
  if (!nameField.value.trim()) {
    setError(nameField, 'nameError', 'Укажите имя.');
    invalidFields.push(nameField);
  }
  if (!taskField.value.trim()) {
    setError(taskField, 'taskError', 'Коротко опишите задачу.');
    invalidFields.push(taskField);
  }
  if (!consentField.checked) {
    setError(consentField, 'consentError', 'Подтвердите согласие с политикой конфиденциальности.');
    invalidFields.push(consentField);
  }

  if (invalidFields.length) {
    setStatus('err', 'Заполните обязательные поля и подтвердите согласие.');
    invalidFields[0].focus();
    return;
  }

  const messenger = document.getElementById('f-messenger').value;
  const text =
    `Здравствуйте! Меня зовут ${nameField.value.trim()}.\n` +
    `Задача: ${taskField.value.trim()}\n` +
    `Связь предпочитаю: ${messenger}`;
  const tgUrl = `${SOCIAL_LINKS.telegram}?text=${encodeURIComponent(text)}`;
  const telegramWindow = window.open(tgUrl, '_blank');

  if (telegramWindow) {
    telegramWindow.opener = null;
    setStatus('ok', 'Сообщение открыто в Telegram. Проверьте текст и отправьте его в чат.');
    form.reset();
    submitLabel.textContent = 'Telegram открыт';
  } else {
    setStatus('err', 'Браузер заблокировал новую вкладку. ');
    const fallbackLink = document.createElement('a');
    fallbackLink.href = tgUrl;
    fallbackLink.target = '_blank';
    fallbackLink.rel = 'noopener';
    fallbackLink.textContent = 'Откройте готовое сообщение в Telegram';
    status.append(fallbackLink);
  }

  submitButton.disabled = true;
  window.setTimeout(() => {
    submitButton.disabled = false;
    submitLabel.textContent = 'Открыть сообщение в Telegram';
  }, 900);
});
