function createRegistrationForm() {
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

  // ОЧИЩАЕМ SELECT перед добавлением (избавляемся от дублей)
  eventSelect.innerHTML = '<option value="">-- Выберите --</option>';

  // Заполняем select событиями
  events.forEach((event) => {
    const option = document.createElement('option');
    option.value = event.id;
    option.textContent = `${event.title} (${event.date} ${event.time})`;
    eventSelect.appendChild(option);
  });

  // Обработка отправки формы
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    const selectedEvent = events.find((e) => e.id === parseInt(data.event));

    // Проверка, что мероприятие выбрано
    if (!selectedEvent) {
      alert('Пожалуйста, выберите мероприятие');
      return;
    }

    // ИСПРАВЛЕНО: используем обратные кавычки для шаблонной строки
    alert(
      `Регистрация успешно завершена!\n\n📌 Мероприятие: ${selectedEvent.title}\n👤 Имя: ${data.name}\n📧 Email: ${data.email}\n📞 Телефон: ${data.phone}\n🎫 Билетов: ${data.tickets}`
    );

    form.reset();
    // Сбрасываем select на пустое значение
    eventSelect.value = '';
  });

  console.log(' Форма регистрации создана');
}
