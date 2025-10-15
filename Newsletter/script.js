// Seleccionamos elementos del DOM
const form = document.getElementById('newsletterForm');
const message = document.getElementById('message');
const icon = document.getElementById('icon'); // para el check animado

// Evento submit del formulario
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Aqui evitamos  que la página se recargue

  const email = document.getElementById('emailInput').value.trim();

  // Inicializamos opacidad a 0 para la animación
  message.style.opacity = "0";
  icon.classList.remove('show');

  // Validación básica del email
  if (email.includes('@') && email.includes('.')) {
    message.textContent = "¡Gracias por suscribirte! 💌";
    message.style.color = "green";
    icon.classList.add('show'); // muestra el check
    form.reset(); // limpia formulario
  } else {
    message.textContent = "Por favor, introduce un correo válido.";
    message.style.color = "red";
  }

  // Aqui hacemos aparecer el mensaje de forma gradual
  setTimeout(() => {
    message.style.opacity = "1";
  }, 100);
});
