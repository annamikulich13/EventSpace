document.addEventListener('DOMContentLoaded', function () {
  const container = document.querySelector('.container');

  const button = document.createElement('button');
  button.textContent = 'Нажми меня';
  container.appendChild(button);

  button.addEventListener('click', function () {
    alert('Привет! Всё работает!');
    console.log('Клик в ' + new Date().toLocaleTimeString());
  });

  console.log('Страница загружена');
});
