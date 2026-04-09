// js/script.js

import { createCalendar } from './components/calendar.js';
import { createRegistrationForm } from './components/registrationForm.js';
import { createCountdown } from './components/countdown.js';

class ApiService {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }

  async searchEvents(keyword) {
    const url = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${this.apiKey}&keyword=${encodeURIComponent(keyword)}&countryCode=US&size=20`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return data._embedded?.events || [];
  }
}

class Storage {
  get(key) {
    const d = localStorage.getItem(key);
    return d ? JSON.parse(d) : null;
  }
  set(key, v) {
    localStorage.setItem(key, JSON.stringify(v));
  }
  remove(key) {
    localStorage.removeItem(key);
  }
}

class App {
  constructor() {
    this.storage = new Storage();
    this.api = new ApiService('ueD8cctyY4PK9YFeZa3NKu8FFXzjYws7');
    this.currentSearchTerm = '';
    this.init();
  }

  async init() {
    console.log(
      '%c🚀 ПРИЛОЖЕНИЕ ЗАПУЩЕНО',
      'color: green; font-size: 16px; font-weight: bold'
    );
    await this.loadEvents('festival');
    this.setupSearch();
  }

  async loadEvents(search) {
    console.log(`%c🔍 ПОИСК: "${search}"`, 'color: blue; font-size: 14px');
    const container = document.getElementById('results');
    if (!container) {
      console.error('❌ Контейнер results не найден!');
      return;
    }

    this.currentSearchTerm = search;

    container.innerHTML =
      '<div style="text-align:center;padding:20px;">⏳ Загрузка мероприятий...</div>';

    try {
      const cacheKey = `events_cache_${search}`;
      const cached = this.storage.get(cacheKey);

      if (cached && Date.now() - cached.time < 3600000) {
        console.log(
          `%c📦 КЭШ: Данные для "${search}" загружены из кэша (возраст: ${Math.round((Date.now() - cached.time) / 1000 / 60)} мин)`,
          'color: green; font-weight: bold'
        );
        this.showEvents(cached.data);
        return;
      }

      if (cached && Date.now() - cached.time >= 3600000) {
        console.log(
          `%c⏰ КЭШ: Данные для "${search}" устарели (старше 1 часа), загружаем из API`,
          'color: orange'
        );
      } else {
        console.log(
          `%c💾 КЭШ: Данных для "${search}" нет, загружаем из API`,
          'color: blue'
        );
      }

      console.log(
        `%c🌐 API: Отправляем запрос к Ticketmaster для "${search}"...`,
        'color: purple'
      );
      const events = await this.api.searchEvents(search || 'festival');
      console.log(
        `%c✅ API: Получено ${events.length} событий для "${search}"`,
        'color: purple'
      );

      if (events.length > 0) {
        const formattedEvents = events.map((e) => ({
          id: e.id,
          name: e.name,
          description: e.info || e.description?.text || 'Описание отсутствует',
          date: e.dates?.start?.localDate || 'Дата не указана',
          time: e.dates?.start?.localTime || '',
          url: e.url,
        }));

        this.storage.set(cacheKey, {
          data: formattedEvents,
          time: Date.now(),
        });
        console.log(
          `%c💾 КЭШ: Данные для "${search}" сохранены (${formattedEvents.length} событий)`,
          'color: green'
        );

        const offlineKey = `offline_events_${search}`;
        this.storage.set(offlineKey, formattedEvents);
        console.log(
          `%c📱 ОФЛАЙН: Копия для "${search}" сохранена`,
          'color: cyan'
        );

        this.showEvents(formattedEvents);
      } else {
        console.log(
          `%c⚠️ API: Событий для "${search}" не найдено`,
          'color: orange'
        );
        container.innerHTML =
          '<p style="text-align:center">😕 Событий не найдено</p>';
      }
    } catch (error) {
      console.error(`%c❌ ОШИБКА API: ${error.message}`, 'color: red');

      const offlineKey = `offline_events_${search}`;
      const offline = this.storage.get(offlineKey);

      if (offline && offline.length) {
        console.log(
          `%c📱 ОФЛАЙН РЕЖИМ: Показаны сохраненные данные для "${search}" (${offline.length} событий)`,
          'color: orange; font-weight: bold'
        );
        this.showEvents(offline);
      } else {
        console.log(
          `%c❌ ОФЛАЙН РЕЖИМ: Нет сохраненных данных для "${search}"`,
          'color: red'
        );
        container.innerHTML =
          '<p style="text-align:center">❌ Ошибка загрузки. Проверьте интернет.</p>';
      }
    }
  }

  showEvents(events) {
    const container = document.getElementById('results');
    if (!events || !events.length) {
      container.innerHTML =
        '<p style="text-align:center">😕 Событий не найдено</p>';
      return;
    }

    console.log(
      `%c🎨 ОТОБРАЖЕНИЕ: Показано ${events.length} событий`,
      'color: gray'
    );

    container.innerHTML = events
      .map(
        (e) => `
      <div style="border:1px solid #ddd;border-radius:8px;padding:15px;margin-bottom:10px;background:white">
        <h3 style="margin:0 0 10px 0">${e.name}</h3>
        <p style="margin:0 0 8px 0;color:#666">${(e.description || '').substring(0, 120)}</p>
        <div style="color:#007bff;font-size:14px">📅 ${e.date} ${e.time ? `⏰ ${e.time}` : ''}</div>
        ${e.url ? `<a href="${e.url}" target="_blank" style="display:inline-block;margin-top:10px;color:#28a745">Подробнее →</a>` : ''}
      </div>
    `
      )
      .join('');
  }

  setupSearch() {
    const form = document.getElementById('searchForm');
    const input = document.getElementById('searchInput');

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const searchTerm = input.value.trim();
        if (searchTerm) {
          console.log(
            `%c🔘 НАЖАТА КНОПКА ПОИСКА: "${searchTerm}"`,
            'color: blue; font-weight: bold'
          );
          this.loadEvents(searchTerm);
        }
      });
    }

    const refreshBtn = document.getElementById('refresh-btn');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        const cacheKey = `events_cache_${this.currentSearchTerm}`;
        this.storage.remove(cacheKey);
        console.log(
          `%c🔄 ОБНОВЛЕНИЕ: Кэш для "${this.currentSearchTerm}" удалён, загружаем свежие данные`,
          'color: orange'
        );
        this.loadEvents(this.currentSearchTerm);
      });
    }

    const clearCacheBtn = document.getElementById('clear-cache-btn');
    if (clearCacheBtn) {
      clearCacheBtn.addEventListener('click', () => {
        let count = 0;
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (
            key &&
            (key.startsWith('events_cache_') ||
              key.startsWith('offline_events_'))
          ) {
            this.storage.remove(key);
            count++;
          }
        }
        console.log(
          `%c🗑️ ОЧИСТКА КЭША: Удалено ${count} записей`,
          'color: red; font-weight: bold'
        );
        this.loadEvents(this.currentSearchTerm);
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('%c📄 DOM загружен, инициализация компонентов...', 'color: gray');

  if (typeof createCalendar === 'function') {
    createCalendar();
    console.log('✅ Календарь создан');
  } else {
    console.error('❌ Функция createCalendar не найдена');
  }

  if (typeof createRegistrationForm === 'function') {
    createRegistrationForm();
    console.log('✅ Форма регистрации создана');
  } else {
    console.error('❌ Функция createRegistrationForm не найдена');
  }

  if (typeof createCountdown === 'function') {
    createCountdown();
    console.log('✅ Счётчик запущен');
  } else {
    console.error('❌ Функция createCountdown не найдена');
  }

  new App();
});
