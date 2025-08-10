// script.js

// Défilement fluide vers les sections
const liensMenu = document.querySelectorAll('nav a');
liensMenu.forEach(lien => {
  lien.addEventListener('click', function (e) {
    e.preventDefault();
    const section = document.querySelector(this.getAttribute('href'));
    section.scrollIntoView({ behavior: 'smooth' });
  });
});

// Validation du formulaire de contact
const formulaire = document.getElementById('formulaire-contact');
const confirmation = document.getElementById('confirmation');

formulaire.addEventListener('submit', function (e) {
  e.preventDefault();
  const nom = document.getElementById('nom').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!nom || !email || !message) {
    alert('Veuillez remplir tous les champs.');
    return;
  }

  if (!emailRegex.test(email)) {
    alert("Veuillez entrer un email valide.");
    return;
  }

  confirmation.style.display = 'block';
  formulaire.reset();
});

// Bouton retour en haut de page
const btnTop = document.getElementById('btn-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    btnTop.style.display = 'block';
  } else {
    btnTop.style.display = 'none';
  }
});

btnTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
