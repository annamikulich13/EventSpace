const events = [
  { id: 1, title: 'Открытие фестиваля', date: '2026-06-15', time: '18:00' },
  { id: 2, title: 'Рок-день', date: '2026-06-16', time: '19:00' },
  { id: 3, title: 'Электронный день', date: '2026-06-17', time: '20:00' },
  { id: 4, title: 'Закрытие фестиваля', date: '2026-06-18', time: '21:00' },
];

function createCalendar() {
  const currentDate = '2026-06-16';
  //const today = new Date().toISOString().split('T')[0]; // автоматически
  //const currentDate = today;
  const calendarContainer = document.getElementById('calendar');

  if (!calendarContainer) {
    console.error('Контейнер календаря не найден');
    return;
  }

  calendarContainer.innerHTML = '';

  events.forEach((event) => {
    const eventElement = document.createElement('div');
    eventElement.className = 'event-item';

    if (event.date === currentDate) {
      eventElement.classList.add('today');
    }

    eventElement.innerHTML = `
            <div class="event-info">
                <span class="event-date">${event.date}</span>
                <span class="event-title">${event.title}</span>
                <span class="event-time">${event.time}</span>
            </div>
            <button class="select-btn" data-id="${event.id}">Выбрать</button>
        `;

    const button = eventElement.querySelector('.select-btn');
    button.onclick = () => {
      alert(
        `Вы выбрали мероприятие:\n\n${event.title}\n📅 ${event.date}\n⏰ ${event.time}`
      );
    };

    calendarContainer.appendChild(eventElement);
  });

  console.log('Календарь создан');
}
