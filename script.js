lucide.createIcons();

// Formulario de contacto
const messageForm = document.getElementById('messageForm');
const formMessage = document.getElementById('formMessage');

messageForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const submitButton = messageForm.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = 'Enviando...';
  submitButton.disabled = true;

  setTimeout(() => {
    formMessage.style.display = 'block';
    formMessage.textContent = '✓ Mensaje enviado exitosamente. ¡Gracias!';
    formMessage.style.color = '#10b981';
    messageForm.reset();
    submitButton.textContent = originalText;
    submitButton.disabled = false;

    setTimeout(() => formMessage.style.display = 'none', 5000);
  }, 1500);
});