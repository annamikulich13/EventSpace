function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function showError(element, message) {
  if (!element) return;
  element.classList.add('error');
  const errorElement = document.createElement('div');
  errorElement.className = 'error-message';
  errorElement.textContent = message;
  element.parentNode.appendChild(errorElement);
}

function clearErrors(element) {
  if (!element) return;
  element.classList.remove('error');
  const errorElement = element.parentNode?.querySelector('.error-message');
  if (errorElement) {
    errorElement.remove();
  }
}
