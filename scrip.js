const form = document.getElementById('loginForm');
const errorText = document.getElementById('error');

form.addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  // Dummy validation for testing
  if (username === 'admin' && password === '1234') {
    alert('Login Successful 🎉');
    errorText.style.display = 'none';
    form.reset();
  } else {
    errorText.style.display = 'block';
  }
});
