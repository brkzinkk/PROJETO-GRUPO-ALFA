// -----------------------------
// MENU LATERAL
// -----------------------------

document.addEventListener('DOMContentLoaded', () => {
  const checkbox = document.getElementById('burger');
  const menu = document.querySelector('.menu-lateral');
  const header = document.querySelector('header'); // adiciona referência ao header

  if (checkbox && menu) {
    checkbox.addEventListener('change', () => {
      menu.classList.toggle('ativo', checkbox.checked);
      if (!checkbox.checked) {
        $('.sub-menu').slideUp();
        $('.dropdown').removeClass('rotate');
      }
    });
  }

  // SUB-MENU DO MENU LATERAL
  $('.sub-btn').click(function (e) {
    e.preventDefault();
    $('.sub-menu').not($(this).next()).slideUp();
    $('.dropdown').not($(this).find('.dropdown')).removeClass('rotate');
    $(this).next('.sub-menu').slideToggle();
    $(this).find('.dropdown').toggleClass('rotate');
  });

  // -----------------------------
  // HEADER INTELIGENTE
  // -----------------------------

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // se header não foi encontrado (por algum motivo), sai cedo
    if (!header) return;

    if (currentScroll <= 0) {
      header.classList.remove('hide');
      return;
    }

    if (currentScroll < lastScroll) {
      // rolando pra cima -> mostra header
      header.classList.remove('hide');
    } else {
      // rolando pra baixo -> esconde header
      header.classList.add('hide');
    }

    lastScroll = currentScroll;
  });
});

// -----------------------------
// BOTÃO WHATSAPP PISCANTE
// -----------------------------

const whatsappButton = document.querySelector('.whatsapp-button');

function toggleButton() {
  whatsappButton.style.opacity = '0';
  whatsappButton.style.pointerEvents = 'none';

  setTimeout(() => {
    whatsappButton.style.opacity = '1';
    whatsappButton.style.pointerEvents = 'auto';
  }, 8000);
}

setInterval(toggleButton, 15000);

document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.menu-fixo li a');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      if (link.getAttribute('href') === '#') e.preventDefault();

      links.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
});
