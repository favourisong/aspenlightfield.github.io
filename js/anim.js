const logo = document.getElementById('logo');

logo.addEventListener('click', () => {
  logo.style.transform = 'scale(1.2)';
  logo.style.borderColor = 'red';
  setTimeout(() => {
    logo.style.transform = 'scale(1)';
    logo.style.borderColor = 'white';
    window.location.href = 'dashboard.html'; 
  }, 400);
});
