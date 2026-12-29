
document.addEventListener('DOMContentLoaded', () => {

  const tabs = document.querySelectorAll('.account-tab');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const message = document.getElementById('account-message');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {

      tabs.forEach(item => item.classList.remove('active'));
      tab.classList.add('active');

      if (tab.dataset.tab === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
      } else {
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
      }

      message.textContent = '';
    });
  });

  registerForm.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.getElementById('register-name').value.trim();

    message.textContent =
      '¡Hola, ' + name + '! El formulario se ha completado correctamente.';

    registerForm.reset();
  });

  loginForm.addEventListener('submit', event => {
    event.preventDefault();

    message.textContent =
      'Formulario enviado correctamente. El acceso real todavía no está conectado.';

    loginForm.reset();
  });

});
