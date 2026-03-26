document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM загружен, инициализация компонентов...');

  if (typeof createCalendar === 'function') {
    createCalendar();
  } else {
    console.error('Функция createCalendar не найдена');
  }

  if (typeof createRegistrationForm === 'function') {
    createRegistrationForm();
  } else {
    console.error('Функция createRegistrationForm не найдена');
  }

  if (typeof createCountdown === 'function') {
    createCountdown();
  } else {
    console.error('Функция createCountdown не найдена');
  }

  console.log('Все компоненты загружены');
});
