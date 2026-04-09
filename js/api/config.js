export const API_CONFIG = {
  eventspace: {
    url: 'https://app.ticketmaster.com/discovery/v2',
    apikey: 'ueD8cctyY4PK9YFeZa3NKu8FFXzjYws7',
    endpoints: {
      searchEvents: '/events.json',
      getEventById: '/events/{id}.json',
    },
  },
};

export const FALLBACK_DATA = {
  eventspace: {
    events: [
      {
        id: 'fallback_1',
        name: '🎸 Открытие музыкального фестиваля',
        description: 'Грандиозное открытие с фейерверком',
        date: '2026-06-15',
      },
      {
        id: 'fallback_2',
        name: '🤘 Рок-день',
        description: 'Выступления рок-групп',
        date: '2026-06-16',
      },
      {
        id: 'fallback_3',
        name: '🕺 Электронный день',
        description: 'Лазерное шоу и диджеи',
        date: '2026-06-17',
      },
      {
        id: 'fallback_4',
        name: '🎉 Закрытие фестиваля',
        description: 'Финальный концерт и салют',
        date: '2026-06-18',
      },
    ],
  },
};
