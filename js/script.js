const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.barre-navigation .lien-nav').forEach((link) => {
  link.classList.toggle('actif', link.getAttribute('href') === page);
});
