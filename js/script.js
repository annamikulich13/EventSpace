// Простой скрипт
document.addEventListener('DOMContentLoaded', function() {
    // Находим контейнер
    const container = document.querySelector('.container');
    
    // Создаем кнопку
    const button = document.createElement('button');
    button.textContent = 'Нажми меня';
    container.appendChild(button);
    
    // Обработчик клика
    button.addEventListener('click', function() {
        alert('Привет! Всё работает!');
        console.log('Клик в ' + new Date().toLocaleTimeString());
    });
    
    console.log('Страница загружена');
});