// js/components/registrationForm.js

export function createRegistrationForm() {
  const events = [
    { id: 1, title: 'Открытие фестиваля', date: '2026-06-15', time: '18:00' },
    { id: 2, title: 'Рок-день', date: '2026-06-16', time: '19:00' },
    { id: 3, title: 'Электронный день', date: '2026-06-17', time: '20:00' },
    { id: 4, title: 'Закрытие фестиваля', date: '2026-06-18', time: '21:00' },
  ];

  const form = document.getElementById('registrationForm');
  const eventSelect = document.getElementById('eventSelect');

  if (!form || !eventSelect) {
    console.error('Форма или select не найдены');
    return;
  }

  eventSelect.innerHTML = '<option value="">-- Выберите --</option>';

  events.forEach((event) => {
    const option = document.createElement('option');
    option.value = event.id;
    option.textContent = `${event.title} (${event.date} ${event.time})`;
    eventSelect.appendChild(option);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    const selectedEvent = events.find((e) => e.id === parseInt(data.event));

    if (!selectedEvent) {
      alert('Пожалуйста, выберите мероприятие');
      return;
    }

    alert(
      `Регистрация успешно завершена!\n\n📌 Мероприятие: ${selectedEvent.title}\n👤 Имя: ${data.name}\n📧 Email: ${data.email}\n📞 Телефон: ${data.phone}\n🎫 Билетов: ${data.tickets}`
    );

    form.reset();
    eventSelect.value = '';
  });

  console.log('Форма регистрации создана');
}
