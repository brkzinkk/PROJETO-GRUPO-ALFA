// -----------------------------
// MENU LATERAL
// -----------------------------

// Helper: executa a função imediatamente se o DOM já estiver pronto,
// caso contrário aguarda o DOMContentLoaded. Evita handlers não serem
// executados se o script for inserido depois do evento.
function runWhenReady(fn) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fn);
  } else {
    fn();
  }
}

runWhenReady(() => {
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
// ...existing code...

// -----------------------------
// BOTÃO WHATSAPP PISCANTE (defensivo)
// -----------------------------

// Seleciona o botão — pode retornar null se o script executar antes do DOM.
const whatsappButton = document.querySelector('.whatsapp-button');

function toggleButton() {
  if (!whatsappButton) return; // sai se não existir
  whatsappButton.style.opacity = '0';
  whatsappButton.style.pointerEvents = 'none';

  setTimeout(() => {
    if (!whatsappButton) return;
    whatsappButton.style.opacity = '1';
    whatsappButton.style.pointerEvents = 'auto';
  }, 8000);
}

// Só inicia o interval se o botão existir (evita TypeError que interrompe o restante do script)
if (whatsappButton) {
  setInterval(toggleButton, 15000);
}

// -----------------------------
// LIGHTBOX (Projects)
// -----------------------------
runWhenReady(() => {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');

  if (!lightbox || !lightboxImg) return; // nada a fazer se não existir

  const galleryLinks = document.querySelectorAll('.gallery-item');
  galleryLinks.forEach((a) => {
    const img = a.querySelector('img');
    if (img) {
      img.setAttribute('draggable', 'false');
      img.addEventListener('dragstart', (ev) => ev.preventDefault());
    }

    a.addEventListener('click', (e) => {
      e.preventDefault();
      const src = a.getAttribute('href') || (img && img.src);
      if (!src) return;
      lightboxImg.src = src;
      // mostrar lightbox
      lightbox.style.display = 'flex';
      // bloquear scroll da página
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      // touch-action para prevenir arrasto indesejado
      lightbox.style.touchAction = 'none';
    });
  });

  // prevenir arrastar da imagem do lightbox
  lightboxImg.setAttribute('draggable', 'false');
  lightboxImg.addEventListener('dragstart', (ev) => ev.preventDefault());

  const closeLightbox = () => {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    lightbox.style.touchAction = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
});
