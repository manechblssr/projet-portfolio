const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.barre-navigation .lien-nav').forEach((link) => {
  link.classList.toggle('actif', link.getAttribute('href') === page);
});

// Après l'envoi, FormSubmit renvoie sur contact.html?envoye=1 : on affiche un message de confirmation
const formulaire = document.querySelector('.formulaire');
if (formulaire && new URLSearchParams(location.search).has('envoye')) {
  const merci = document.createElement('p');
  merci.className = 'message-envoye';
  merci.setAttribute('role', 'status');
  merci.textContent = 'Merci ! Votre message a bien été envoyé, je vous réponds vite.';
  formulaire.prepend(merci);
}
