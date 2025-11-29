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
  let ticking = false;
  const tolerance = 20; // ignora micro scrolls até 20px

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleHeader(currentScroll, header);
        ticking = false;
      });
      ticking = true;
    }
  });

  function handleHeader(currentScroll, header) {
    if (currentScroll <= 0) {
      header.classList.remove('hide');
      if (header) header.style.transform = '';
      lastScroll = 0;
      return;
    }

    if (currentScroll > lastScroll + tolerance && currentScroll > 150) {
      header.classList.add('hide');
      try {
        const docStyle = getComputedStyle(document.documentElement);
        const topOffsetRaw =
          docStyle.getPropertyValue('--header-top-offset') || '0px';
        const topOffset = parseFloat(topOffsetRaw) || 0;
        const headerHeight = header.offsetHeight || 0;
        header.style.transform = `translateY(-${headerHeight + topOffset}px)`;
      } catch (e) {
        header.style.transform = 'translateY(-100%)';
      }
    } else if (currentScroll < lastScroll - tolerance) {
      header.classList.remove('hide');
      if (header) header.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
  }
});

// -----------------------------
// BANNER DE CONSENTIMENTO
// -----------------------------
document.addEventListener('DOMContentLoaded', () => {
  const consentBanner = document.getElementById('consent-banner');
  const acceptBtn = document.querySelector('.accept-button');
  const moreOptionsBtn = document.querySelector('.more-options');
  const privacyLink = document.querySelector('.privacy-link');

  function aceitar() {
    localStorage.setItem('aceitouTermos', 'sim');
    if (consentBanner) consentBanner.style.display = 'none';
  }

  function recusar() {
    alert('Você precisa aceitar os termos para usar o formulário de contato.');
  }

  if (acceptBtn) acceptBtn.addEventListener('click', aceitar);
  if (moreOptionsBtn) moreOptionsBtn.addEventListener('click', recusar);
  if (privacyLink) {
    privacyLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.open('politicas.html', '_blank');
    });
  }

  if (localStorage.getItem('aceitouTermos') === 'sim') {
    if (consentBanner) consentBanner.style.display = 'none';
  }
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

// -----------------------------
// SWIPERS SERVIÇOS, PRODUTOS, PROJETOS E CLIENTES
// -----------------------------
const swiper = new Swiper('.mySwiper1', {
  loop: true,
  autoplay: {
    delay: 8000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.mySwiper1 .swiper-pagination',
    clickable: true,
  },
  observer: true,
  observeParents: true,
});

const swiper2 = new Swiper('.mySwiper2', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 16,
  autoplay: {
    delay: 8300,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.mySwiper2 .swiper-pagination',
    clickable: false,
  },
  observer: true,
  observeParents: true,
  autoHeight: false,
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 20 },
    1366: { slidesPerView: 3, spaceBetween: 30 },
  },
});

const swiper3 = new Swiper('.mySwiper3', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 16,
  autoplay: {
    delay: 8300,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.mySwiper3 .swiper-pagination',
    clickable: false,
  },
  observer: true,
  observeParents: true,
  autoHeight: false,
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 20 },
    1366: { slidesPerView: 3, spaceBetween: 30 },
  },
});

const swiper4 = new Swiper('.mySwiper4', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 16,
  autoplay: {
    delay: 10000,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.mySwiper4 .swiper-pagination',
    clickable: false,
  },
  observer: true,
  observeParents: true,
  autoHeight: false,
  breakpoints: {
    768: { slidesPerView: 2, spaceBetween: 20 },
    1366: { slidesPerView: 3, spaceBetween: 30 },
  },
});

const swiper5 = new Swiper('.swiper5', {
  loop: true,
  autoHeight: true,
  autoplay: {
    delay: 8800,
    disableOnInteraction: false,
  },
  pagination: {
    el: '.swiper-pagination4',
    clickable: true,
  },
});

// -----------------------------
// CONTROLAR AUTOPLAY CONFORME VISIBILIDADE (ScrollReveal + Swiper compatível)
// -----------------------------
function controlarAutoplay(swiper, elemento) {
  if (!swiper || !elemento) return;

  // Começa pausado
  swiper.autoplay.stop();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          swiper.autoplay.start();
        } else {
          swiper.autoplay.stop();
        }
      });
    },
    { threshold: 0.3 } // só ativa se 30% estiver visível
  );

  observer.observe(elemento);
}

// Aplica o controle de visibilidade para cada swiper
controlarAutoplay(swiper, document.querySelector('.mySwiper1'));
controlarAutoplay(swiper2, document.querySelector('.mySwiper2'));
controlarAutoplay(swiper3, document.querySelector('.mySwiper3'));
controlarAutoplay(swiper4, document.querySelector('.mySwiper4'));
controlarAutoplay(swiper5, document.querySelector('.swiper5'));
