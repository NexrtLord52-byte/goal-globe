const sidebar = document.querySelector('.sidebar');
const menuButton = document.querySelector('.menu-button');

menuButton.addEventListener('click', () => {
  sidebar.classList.toggle('show');
});


document.querySelectorAll('.sidebar a').forEach(link => {
  link.addEventListener('click', () => {
    sidebar.classList.remove('show');
  });
});
